import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';
import Toast from './components/common/Toast';
import InstallPWABanner from './components/common/InstallPWABanner';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

// Layouts
import UserLayout from './components/common/UserLayout';
import AdminLayout from './components/common/AdminLayout';

// Peserta Pages
import DashboardPeserta from './pages/peserta/DashboardPeserta';
import Biodata from './pages/peserta/Biodata';
import OrangTua from './pages/peserta/OrangTua';
import DataSekolah from './pages/peserta/DataSekolah';
import UploadBerkas from './pages/peserta/UploadBerkas';
import StatusVerifikasi from './pages/peserta/StatusVerifikasi';
import HasilSeleksi from './pages/peserta/HasilSeleksi';

// Admin Pages
import DashboardAdmin from './pages/admin/DashboardAdmin';
import DataPeserta from './pages/admin/DataPeserta';
import VerifikasiBerkas from './pages/admin/VerifikasiBerkas';
import Seleksi from './pages/admin/Seleksi';
import AnalisisData from './pages/admin/AnalisisData';

function App() {
  const { toast } = useApp();

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Peserta Routes */}
        <Route path="/peserta" element={<UserLayout />}>
          <Route index element={<Navigate to="/peserta/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPeserta />} />
          <Route path="biodata" element={<Biodata />} />
          <Route path="orang-tua" element={<OrangTua />} />
          <Route path="sekolah" element={<DataSekolah />} />
          <Route path="berkas" element={<UploadBerkas />} />
          <Route path="status" element={<StatusVerifikasi />} />
          <Route path="hasil" element={<HasilSeleksi />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardAdmin />} />
          <Route path="peserta" element={<DataPeserta />} />
          <Route path="verifikasi" element={<VerifikasiBerkas />} />
          <Route path="seleksi" element={<Seleksi />} />
          <Route path="analisis" element={<AnalisisData />} />
        </Route>

        {/* Catch-all Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Banner Instalasi PWA di HP */}
      <InstallPWABanner />

      {/* Global Toast */}
      <Toast toast={toast} />
    </>
  );
}

export default App;