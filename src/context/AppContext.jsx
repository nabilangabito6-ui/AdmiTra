import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { jadwalPPDB, kuotaPenerimaan } from '../data/dummyData';

const AppContext = createContext();

// Kredensial Admin Panitia PPDB
const ADMIN_CREDENTIALS = {
  email: 'admin@admitra-ppdb.id',
  password: 'admin123',
};

export const AppProvider = ({ children }) => {
  // State utama
  const [pesertaList, setPesertaList] = useState([]);
  const [userRole, setUserRole] = useState(() => localStorage.getItem('admitra_role') || 'peserta');
  const [activePesertaId, setActivePesertaId] = useState(() => {
    const stored = localStorage.getItem('admitra_active_id');
    return stored ? Number(stored) : null;
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('admitra_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Fungsi Notifikasi Toast
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  };

  // Sync ke local storage
  useEffect(() => {
    localStorage.setItem('admitra_role', userRole);
  }, [userRole]);

  useEffect(() => {
    if (activePesertaId !== null) {
      localStorage.setItem('admitra_active_id', activePesertaId);
    } else {
      localStorage.removeItem('admitra_active_id');
    }
  }, [activePesertaId]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('admitra_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('admitra_user');
    }
  }, [currentUser]);

  // ==========================================
  // 1. AMBIL DATA DARI SUPABASE
  // ==========================================
  const refreshPesertaList = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('pendaftar')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;
      if (data) setPesertaList(data);
    } catch (err) {
      console.warn('Gagal mengambil data dari Supabase:', err.message);
      showToast('Gagal mengambil data dari database', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshPesertaList();
  }, []);

  // Cari peserta yang sedang aktif
  const activePeserta =
    pesertaList.find((p) => p.id === activePesertaId) || null;

  // ==========================================
  // 2. UPDATE PROFIL (PESERTA)
  // ==========================================
  const updatePesertaProfile = async (updatedFields) => {
    try {
      const { data, error } = await supabase
        .from('pendaftar')
        .update(updatedFields)
        .eq('id', activePesertaId)
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        setPesertaList((prev) =>
          prev.map((p) => (p.id === activePesertaId ? data[0] : p))
        );
        showToast('Data berhasil disimpan ke Database Supabase!');
        return data[0];
      }
    } catch (err) {
      showToast('Gagal update data: ' + err.message, 'error');
    }
  };

// ==========================================
  // 3. UPDATE VERIFIKASI (ADMIN)
  // ==========================================
  const updateVerification = async (
    pesertaId,
    { statusVerifikasi, catatanAdmin, berkasUpdates, manualFields }
  ) => {
    try {
      const updateData = {};
      if (statusVerifikasi !== undefined) updateData.status_verifikasi = statusVerifikasi;
      if (catatanAdmin !== undefined) updateData.catatan_admin = catatanAdmin;
      if (berkasUpdates !== undefined) updateData.berkas = berkasUpdates;
      if (manualFields !== undefined) Object.assign(updateData, manualFields);

      const { data, error } = await supabase
        .from('pendaftar')
        .update(updateData)
        .eq('id', pesertaId)
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        setPesertaList((prev) =>
          prev.map((p) => (p.id === pesertaId ? data[0] : p))
        );
        showToast('Perubahan verifikasi berhasil disimpan ke Supabase.');
        return data[0];
      }
    } catch (err) {
      showToast(`Gagal update verifikasi: ${err.message}`, 'error');
    }
  };

  // ==========================================
  // 4. UPDATE SELEKSI (ADMIN)
  // ==========================================
  const updateSeleksiStatus = async (pesertaId, { statusSeleksi, ranking, skorAkhir }) => {
    try {
      const updateData = {};
      if (statusSeleksi !== undefined) updateData.status_seleksi = statusSeleksi;
      if (ranking     !== undefined)   updateData.ranking        = ranking;
      if (skorAkhir   !== undefined)   updateData.skor_akhir     = skorAkhir;

      const { data, error } = await supabase
        .from('pendaftar')
        .update(updateData)
        .eq('id', pesertaId)
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        setPesertaList((prev) =>
          prev.map((p) => (p.id === pesertaId ? data[0] : p))
        );
        showToast('Keputusan seleksi berhasil disimpan.');
        return data[0];
      }
    } catch (err) {
      showToast(`Gagal update seleksi: ${err.message}`, 'error');
    }
  };

  // ==========================================
  // 5. AUTH: LOGIN / LOGOUT / REGISTER
  // ==========================================
  const loginWithJWT = async (identifier, password, role) => {
    try {
      const cleanId = identifier.trim();

      if (role === 'peserta') {
        const { data, error } = await supabase
          .from('pendaftar')
          .select('*')
          .or(`nisn.eq.${cleanId},email.eq.${cleanId}`)
          .limit(1);

        if (error) throw error;

        if (!data || data.length === 0) {
          showToast('NISN atau Email tidak ditemukan. Silakan daftar terlebih dahulu.', 'error');
          return null;
        }

        const peserta = data[0];

        // Validasi kata sandi
        if (peserta.password && peserta.password !== password) {
          showToast('Kata sandi salah. Silakan periksa kembali.', 'error');
          return null;
        }

        setActivePesertaId(peserta.id);
        setUserRole('peserta');
        const userObj = { id: peserta.id, name: peserta.nama, email: peserta.email, role: 'peserta' };
        setCurrentUser(userObj);
        showToast(`Selamat datang kembali, ${peserta.nama}!`);
        return { success: true, user: userObj };
      }

      // Login Admin / Panitia
      if (
        cleanId.toLowerCase() !== ADMIN_CREDENTIALS.email ||
        password !== ADMIN_CREDENTIALS.password
      ) {
        showToast('Email atau kata sandi Admin tidak valid.', 'error');
        return null;
      }

      setUserRole('admin');
      const adminObj = { name: 'Panitia PPDB', email: cleanId, role: 'admin' };
      setCurrentUser(adminObj);
      showToast('Berhasil masuk ke panel Admin.');
      return { success: true, user: adminObj };
    } catch (err) {
      showToast('Gagal masuk: ' + err.message, 'error');
      throw err;
    }
  };

  const registerWithJWT = async (formData) => {
    try {
      // Cek duplikasi NISN atau Email
      const { data: existing } = await supabase
        .from('pendaftar')
        .select('id')
        .or(`nisn.eq.${formData.nisn.trim()},email.eq.${formData.email.trim()}`)
        .limit(1);

      if (existing && existing.length > 0) {
        showToast('NISN atau Email sudah terdaftar. Silakan langsung masuk.', 'error');
        throw new Error('Akun sudah terdaftar');
      }

      const { data, error } = await supabase
        .from('pendaftar')
        .insert([{
          nisn:              formData.nisn.trim(),
          nik:               formData.nik.trim(),
          nama:              formData.nama.trim(),
          email:             formData.email.trim(),
          no_hp:             formData.noHp.trim(),
          jalur:             formData.jalur || 'Prestasi',
          password:          formData.password,
          status_verifikasi: 'Menunggu',
          nilai_rapor:       0,
        }])
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        await refreshPesertaList();
        const baru = data[0];
        setActivePesertaId(baru.id);
        setUserRole('peserta');
        setCurrentUser({ id: baru.id, name: baru.nama, email: baru.email, role: 'peserta' });
        showToast('Pendaftaran berhasil!');
        return { success: true, data: baru };
      }
    } catch (err) {
      if (err.message !== 'Akun sudah terdaftar') {
        showToast('Gagal mendaftar: ' + err.message, 'error');
      }
      throw err;
    }
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setUserRole('peserta');
    setActivePesertaId(null);
    localStorage.removeItem('admitra_active_id');
    localStorage.removeItem('admitra_user');
    showToast('Anda telah keluar dari sistem.');
  };

  const switchUser = (role, id = null) => {
    setUserRole(role);
    if (id !== null) setActivePesertaId(id);
  };

  // ==========================================
  // 6. UPLOAD BERKAS
  // ==========================================
  const uploadBerkasFile = async (pesertaId, docKey, file) => {
    showToast('Fitur upload berkas belum terhubung ke storage.', 'warning');
  };

  const resetAllData = async () => {
    showToast('Data tidak bisa di-reset dari sini karena terhubung ke Database.', 'warning');
  };

  // ==========================================
  // PROVIDER EXPORT
  // ==========================================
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
        jadwalPPDB,
        kuotaPenerimaan,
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