import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileCheck2, 
  Trophy, 
  BarChart3, 
  LogOut, 
  User, 
  Menu, 
  X, 
  ArrowRightLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Logo from './Logo';

const adminNavItems = [
  { path: '/admin/dashboard', label: 'Dashboard Admin', icon: LayoutDashboard },
  { path: '/admin/peserta', label: 'Data Peserta', icon: Users },
  { path: '/admin/verifikasi', label: 'Verifikasi Berkas', icon: FileCheck2 },
  { path: '/admin/seleksi', label: 'Seleksi & Perankingan', icon: Trophy },
  { path: '/admin/analisis', label: 'Analisis Data', icon: BarChart3 },
];

const AdminLayout = () => {
  const { pesertaList, currentUser, switchUser, logoutUser, showToast } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Proteksi halaman: hanya boleh diakses jika sudah login sebagai admin
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login', { replace: true });
    }
  }, [currentUser, navigate]);

  // Baca kolom snake_case dari Supabase
  const pendingVerificationCount = pesertaList.filter(
    p => p.status_verifikasi === 'Menunggu' || p.status_verifikasi === 'Perbaikan'
  ).length;

  const handleSwitchToPeserta = () => {
    const firstPeserta = pesertaList[0];
    if (!firstPeserta) {
      showToast('Belum ada data peserta untuk ditinjau.', 'warning');
      return;
    }
    switchUser('peserta', firstPeserta.id);
    navigate('/peserta/dashboard');
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Admin Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800/80 text-slate-300 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-0 max-lg:-translate-x-full'
      }`}>
        {/* Brand */}
        <div className="h-[72px] px-6 flex items-center justify-between border-b border-slate-800/80">
          <Link to="/" className="flex items-center">
            <Logo size="md" variant="dark" tagline="Admin Panel PPDB" />
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin Profile Card */}
        <div className="p-4 mx-4 my-3 bg-slate-800/60 border border-slate-700/70 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-sm shrink-0">
              ADM
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white truncate">Panitia PPDB 2025</p>
              <p className="text-xs text-indigo-400 font-medium">Super Administrator</p>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-700/70 flex items-center justify-between text-xs text-slate-400">
            <span>Antrean Verifikasi:</span>
            <span className="px-2 py-0.5 rounded-full font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25">
              {pendingVerificationCount} Peserta
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-3 py-1.5">
            Menu Manajemen PPDB
          </p>
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const isVerification = item.path === '/admin/verifikasi';

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white font-semibold shadow-sm shadow-indigo-600/25'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {isVerification && pendingVerificationCount > 0 && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-400 text-slate-900">
                    {pendingVerificationCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800/80 space-y-2 bg-slate-950/40">
          <button
            onClick={handleSwitchToPeserta}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 rounded-xl transition-colors"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Pratinjau Portal Siswa
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar Sistem
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-[72px] bg-white/85 backdrop-blur-xl border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2.5 tracking-tight">
                <span>Panel Administrator PPDB</span>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                  T.A 2025/2026
                </span>
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Total {pesertaList.length} Peserta Terdaftar • Sistem Seleksi Otomatis & Verifikasi Manual
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSwitchToPeserta}
              className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-sm px-3.5 py-2 rounded-xl transition-colors"
            >
              <User className="w-3.5 h-3.5 text-indigo-600" />
              Pratinjau Siswa
            </button>
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-semibold flex items-center justify-center text-xs shadow-sm">
              AD
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;