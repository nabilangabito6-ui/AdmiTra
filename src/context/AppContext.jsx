import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialPesertaList, kuotaPenerimaan, jadwalPPDB } from '../data/dummyData';
import { api } from '../services/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [pesertaList, setPesertaList] = useState(initialPesertaList);
  const [userRole, setUserRole] = useState(() => localStorage.getItem('admitra_role') || 'peserta');
  const [activePesertaId, setActivePesertaId] = useState(() => localStorage.getItem('admitra_active_id') || 'P001');
  const [currentUser, setCurrentUser] = useState(null);
  const [jwtToken, setJwtToken] = useState(() => localStorage.getItem('admitra_jwt_token') || null);
  const [toast, setToast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Sync token & user
  useEffect(() => {
    if (jwtToken) {
      localStorage.setItem('admitra_jwt_token', jwtToken);
    } else {
      localStorage.removeItem('admitra_jwt_token');
    }
  }, [jwtToken]);

  useEffect(() => {
    localStorage.setItem('admitra_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('admitra_active_id', activePesertaId);
  }, [activePesertaId]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Fetch participants from Backend API
  const refreshPesertaList = async () => {
    try {
      setIsLoading(true);
      const res = await api.peserta.getAll();
      if (res.success && Array.isArray(res.data)) {
        setPesertaList(res.data);
      }
    } catch (err) {
      console.warn('Backend API tidak tersambung, menggunakan data lokal cache:', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Load initial data on mount
  useEffect(() => {
    refreshPesertaList();

    // Check existing session
    const token = localStorage.getItem('admitra_jwt_token');
    if (token) {
      api.auth.me()
        .then(res => {
          if (res.success && res.user) {
            setCurrentUser(res.user);
            if (res.user.role) setUserRole(res.user.role);
            if (res.user.pesertaId) setActivePesertaId(res.user.pesertaId);
          }
        })
        .catch(() => {
          // Token expired or invalid
          setJwtToken(null);
        });
    }
  }, []);

  const activePeserta = pesertaList.find(p => p.id === activePesertaId) || pesertaList[0];

  // Update active peserta profile (API)
  const updatePesertaProfile = async (updatedFields) => {
    try {
      const res = await api.peserta.updateProfile(activePesertaId, updatedFields);
      if (res.success) {
        setPesertaList(prev => prev.map(p => p.id === activePesertaId ? res.data : p));
        showToast('Data berhasil diperbarui dan disimpan ke backend!');
        return res.data;
      }
    } catch (err) {
      // Local fallback
      setPesertaList(prev => prev.map(p => {
        if (p.id === activePesertaId) {
          return { ...p, ...updatedFields };
        }
        return p;
      }));
      showToast('Data diperbarui (mode lokal): ' + err.message, 'warning');
    }
  };

  // Admin update verification (API)
  const updateVerification = async (pesertaId, { statusVerifikasi, catatanAdmin, berkasUpdates }) => {
    try {
      const res = await api.peserta.updateVerifikasi(pesertaId, { statusVerifikasi, catatanAdmin, berkasUpdates });
      if (res.success) {
        setPesertaList(prev => prev.map(p => p.id === pesertaId ? res.data : p));
        showToast(`Status verifikasi peserta ${pesertaId} berhasil diperbarui di server.`);
        return res.data;
      }
    } catch (err) {
      setPesertaList(prev => prev.map(p => {
        if (p.id === pesertaId) {
          return {
            ...p,
            statusVerifikasi: statusVerifikasi || p.statusVerifikasi,
            catatanAdmin: catatanAdmin !== undefined ? catatanAdmin : p.catatanAdmin,
            berkas: berkasUpdates ? { ...p.berkas, ...berkasUpdates } : p.berkas
          };
        }
        return p;
      }));
      showToast(`Status verifikasi diperbarui (lokal): ${err.message}`, 'warning');
    }
  };

  // Admin update selection (API)
  const updateSeleksiStatus = async (pesertaId, statusSeleksi, ranking, skorAkhir) => {
    try {
      const res = await api.peserta.updateSeleksi(pesertaId, { statusSeleksi, ranking, skorAkhir });
      if (res.success) {
        setPesertaList(prev => prev.map(p => p.id === pesertaId ? res.data : p));
        showToast(`Keputusan seleksi peserta ${pesertaId} berhasil diperbarui di server.`);
        return res.data;
      }
    } catch (err) {
      setPesertaList(prev => prev.map(p => {
        if (p.id === pesertaId) {
          return {
            ...p,
            statusSeleksi: statusSeleksi !== undefined ? statusSeleksi : p.statusSeleksi,
            ranking: ranking !== undefined ? ranking : p.ranking,
            skorAkhir: skorAkhir !== undefined ? skorAkhir : p.skorAkhir
          };
        }
        return p;
      }));
      showToast(`Keputusan seleksi diperbarui (lokal): ${err.message}`, 'warning');
    }
  };

  // Upload physical file via Multer
  const uploadBerkasFile = async (pesertaId, docKey, file) => {
    try {
      const res = await api.upload.uploadBerkas(pesertaId, docKey, file);
      if (res.success) {
        setPesertaList(prev => prev.map(p => p.id === pesertaId ? res.data : p));
        showToast(`Berkas ${docKey} berhasil diunggah ke server!`);
        return res;
      }
    } catch (err) {
      showToast(`Gagal mengunggah berkas: ${err.message}`, 'error');
      throw err;
    }
  };

  // Login handler with JWT
  const loginWithJWT = async (identifier, password, role) => {
    try {
      const res = await api.auth.login(identifier, password, role);
      if (res.success) {
        setJwtToken(res.token);
        setCurrentUser(res.user);
        setUserRole(res.user.role);
        if (res.user.pesertaId) {
          setActivePesertaId(res.user.pesertaId);
        }
        showToast(res.message);
        return res;
      }
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  // Register handler with JWT
  const registerWithJWT = async (formData) => {
    try {
      const res = await api.auth.register(formData);
      if (res.success) {
        setJwtToken(res.token);
        setCurrentUser(res.user);
        setUserRole('peserta');
        if (res.user.pesertaId) {
          setActivePesertaId(res.user.pesertaId);
        }
        await refreshPesertaList();
        showToast(res.message);
        return res;
      }
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const logoutUser = () => {
    setJwtToken(null);
    setCurrentUser(null);
    localStorage.removeItem('admitra_jwt_token');
    showToast('Anda telah keluar dari sistem.');
  };

  const switchUser = (role, id = 'P001') => {
    setUserRole(role);
    if (id) setActivePesertaId(id);
  };

  const resetAllData = async () => {
    try {
      const res = await api.peserta.reset();
      if (res.success) {
        setPesertaList(res.data);
        setActivePesertaId('P001');
        setUserRole('peserta');
        showToast('Data backend telah di-reset ke nilai default.');
        return;
      }
    } catch (err) {
      setPesertaList(initialPesertaList);
      setActivePesertaId('P001');
      setUserRole('peserta');
      showToast('Data lokal telah di-reset ke nilai default.');
    }
  };

  return (
    <AppContext.Provider
      value={{
        pesertaList,
        activePeserta,
        activePesertaId,
        setActivePesertaId,
        userRole,
        setUserRole,
        currentUser,
        jwtToken,
        isLoading,
        updatePesertaProfile,
        updateVerification,
        updateSeleksiStatus,
        uploadBerkasFile,
        loginWithJWT,
        registerWithJWT,
        logoutUser,
        switchUser,
        resetAllData,
        refreshPesertaList,
        showToast,
        toast,
        kuotaPenerimaan,
        jadwalPPDB
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
