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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <Link to="/" className="group">
            <Logo size="lg" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <NavLink 
              to="/" 
              className={({ isActive }) => `transition hover:text-teal-600 ${isActive ? 'text-teal-700 font-bold' : ''}`}
            >
              Beranda
            </NavLink>
            <a href="#alur" className="transition hover:text-teal-600">Alur PPDB</a>
            <a href="#jalur" className="transition hover:text-teal-600">Jalur Masuk</a>
            <a href="#jadwal" className="transition hover:text-teal-600">Jadwal Seleksi</a>
            <a href="#kuota" className="transition hover:text-teal-600">Kuota Siswa</a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Quick Demo Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold mr-2">
              <button
                onClick={() => handleQuickRole('peserta')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  userRole === 'peserta' ? 'bg-white text-teal-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Buka portal sebagai Siswa/Peserta"
              >
                <User className="w-3.5 h-3.5 text-teal-600" />
                Demo Peserta
              </button>
              <button
                onClick={() => handleQuickRole('admin')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  userRole === 'admin' ? 'bg-white text-blue-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Buka portal sebagai Administrator PPDB"
              >
                <Shield className="w-3.5 h-3.5 text-blue-600" />
                Demo Admin
              </button>
            </div>

            <Link
              to="/login"
              className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-teal-600 hover:bg-slate-50 rounded-xl transition"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white font-bold text-sm shadow-md shadow-teal-600/20 hover:from-teal-700 hover:to-blue-700 transition hover:shadow-lg hover:shadow-teal-700/30"
            >
              Daftar Sekarang
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-2 text-sm font-semibold text-slate-700">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-50">Beranda</Link>
            <a href="#alur" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-50">Alur PPDB</a>
            <a href="#jalur" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-50">Jalur Masuk</a>
            <a href="#jadwal" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-50">Jadwal Seleksi</a>
            <a href="#kuota" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-50">Kuota Siswa</a>
          </nav>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold mb-2">
              <button
                onClick={() => { handleQuickRole('peserta'); setMobileMenuOpen(false); }}
                className="p-2 text-center rounded-lg bg-teal-50 text-teal-700 border border-teal-200"
              >
                Masuk Siswa
              </button>
              <button
                onClick={() => { handleQuickRole('admin'); setMobileMenuOpen(false); }}
                className="p-2 text-center rounded-lg bg-blue-50 text-blue-700 border border-blue-200"
              >
                Masuk Admin
              </button>
            </div>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 border border-slate-300 rounded-xl font-bold text-slate-700"
            >
              Halaman Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 bg-teal-600 text-white rounded-xl font-bold shadow-md shadow-teal-600/20"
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

