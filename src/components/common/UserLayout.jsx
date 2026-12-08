import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  Users, 
  GraduationCap, 
  FileUp, 
  CheckCircle2, 
  Award, 
  LogOut, 
  Shield, 
  Menu, 
  X, 
  ChevronRight,
  ShieldCheck,
  Bell,
  Sparkles,
  ArrowRightLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from './Badge';
import Logo from './Logo';

const navItems = [
  { path: '/peserta/dashboard', label: 'Dashboard Peserta', icon: LayoutDashboard },
  { path: '/peserta/biodata', label: '1. Pendaftaran / Biodata', icon: User },
  { path: '/peserta/orang-tua', label: '2. Orang Tua / Wali', icon: Users },
  { path: '/peserta/sekolah', label: '3. Data Sekolah Asal', icon: GraduationCap },
  { path: '/peserta/berkas', label: '4. Upload Berkas', icon: FileUp },
  { path: '/peserta/status', label: 'Status Verifikasi', icon: CheckCircle2 },
  { path: '/peserta/hasil', label: 'Hasil Seleksi', icon: Award },
];

const UserLayout = () => {
  const { activePeserta, pesertaList, setActivePesertaId, switchUser } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleSelectPeserta = (e) => {
    setActivePesertaId(e.target.value);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const handleSwitchToAdmin = () => {
    switchUser('admin');
    navigate('/admin/dashboard');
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

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200/80 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-0 max-lg:-translate-x-full'
      }`}>
        {/* Brand */}
        <div className="h-[72px] px-6 flex items-center justify-between border-b border-slate-200/80">
          <Link to="/" className="flex items-center">
            <Logo size="md" tagline="Portal Siswa" />
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Mini Profile Card */}
        <div className="p-4 mx-4 my-3 bg-slate-50/90 border border-slate-200/80 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm shrink-0">
              {activePeserta?.nama?.charAt(0) || 'P'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-800 truncate">{activePeserta?.nama}</p>
              <p className="text-xs text-slate-500 font-mono">NISN: {activePeserta?.nisn}</p>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Status:</span>
            <Badge status={activePeserta?.statusVerifikasi} size="sm" />
          </div>
        </div>

        {/* Quick Demo Switcher within Peserta */}
        <div className="px-4 mb-2">
          <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
            Simulasi Akun Siswa:
          </label>
          <select
            value={activePeserta?.id || ''}
            onChange={handleSelectPeserta}
            className="w-full text-xs font-medium bg-white border border-slate-200/80 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          >
            {pesertaList.map(p => (
              <option key={p.id} value={p.id}>
                {p.id} - {p.nama} ({p.jalur})
              </option>
            ))}
          </select>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 py-1.5">
            Menu Pendaftaran
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white font-semibold shadow-sm shadow-indigo-600/20'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Switcher & Logout */}
        <div className="p-4 border-t border-slate-200/80 space-y-2 bg-slate-50/70">
          <button
            onClick={handleSwitchToAdmin}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200/80 rounded-xl transition-colors"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Beralih ke Admin PPDB
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar Portal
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
                <span>Halo, {activePeserta?.nama?.split(' ')[0]}</span>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                  Jalur {activePeserta?.jalur}
                </span>
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                No. Registrasi: <span className="font-mono font-semibold">{activePeserta?.id}</span> • PPDB TP 2025/2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/peserta/status" 
              className="hidden sm:flex items-center gap-2 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-sm text-xs font-medium text-slate-700 transition-colors"
            >
              <span>Verifikasi:</span>
              <Badge status={activePeserta?.statusVerifikasi} size="sm" />
            </Link>

            <button
              onClick={handleSwitchToAdmin}
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 rounded-xl shadow-sm shadow-indigo-600/20 transition-all"
            >
              <Shield className="w-3.5 h-3.5" />
              Mode Admin
            </button>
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

export default UserLayout;

