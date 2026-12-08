import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, User, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Logo from './Logo';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { userRole, switchUser, activePeserta } = useApp();
  const navigate = useNavigate();

  const handleQuickRole = (role) => {
    switchUser(role);
    if (role === 'admin') {
      navigate('/admin/dashboard');
    } else {
      navigate('/peserta/dashboard');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Logo Brand */}
          <Link to="/" className="group">
            <Logo size="lg" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <NavLink 
              to="/" 
              className={({ isActive }) => `transition-colors hover:text-indigo-600 ${isActive ? 'text-indigo-600 font-semibold' : ''}`}
            >
              Beranda
            </NavLink>
            <a href="#alur" className="transition-colors hover:text-indigo-600">Alur Pendaftaran</a>
            <a href="#jalur" className="transition-colors hover:text-indigo-600">Jalur Masuk</a>
            <a href="#jadwal" className="transition-colors hover:text-indigo-600">Jadwal Seleksi</a>
            <a href="#kuota" className="transition-colors hover:text-indigo-600">Kuota Siswa</a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Quick Demo Switcher */}
            <div className="flex items-center bg-slate-100/90 border border-slate-200/70 p-1 rounded-xl text-xs font-medium mr-1">
              <button
                onClick={() => handleQuickRole('peserta')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  userRole === 'peserta' ? 'bg-white text-slate-800 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Buka portal sebagai Siswa/Peserta"
              >
                <User className="w-3.5 h-3.5 text-indigo-600" />
                Demo Peserta
              </button>
              <button
                onClick={() => handleQuickRole('admin')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  userRole === 'admin' ? 'bg-white text-slate-800 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Buka portal sebagai Administrator PPDB"
              >
                <Shield className="w-3.5 h-3.5 text-indigo-600" />
                Demo Admin
              </button>
            </div>

            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 rounded-xl transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm shadow-indigo-600/20 transition-all"
            >
              Daftar Sekarang
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white px-4 pt-4 pb-6 space-y-4 shadow-lg">
          <nav className="flex flex-col space-y-1 text-sm font-medium text-slate-700">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors">Beranda</Link>
            <a href="#alur" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors">Alur Pendaftaran</a>
            <a href="#jalur" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors">Jalur Masuk</a>
            <a href="#jadwal" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors">Jadwal Seleksi</a>
            <a href="#kuota" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors">Kuota Siswa</a>
          </nav>
          <div className="pt-3 border-t border-slate-200/80 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold mb-1">
              <button
                onClick={() => { handleQuickRole('peserta'); setMobileMenuOpen(false); }}
                className="p-2.5 text-center rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200/80"
              >
                Masuk Siswa
              </button>
              <button
                onClick={() => { handleQuickRole('admin'); setMobileMenuOpen(false); }}
                className="p-2.5 text-center rounded-xl bg-slate-100 text-slate-700 border border-slate-200/80"
              >
                Masuk Admin
              </button>
            </div>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 border border-slate-200/80 rounded-xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Halaman Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm shadow-sm shadow-indigo-600/20 transition-colors"
            >
              Registrasi Akun
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

