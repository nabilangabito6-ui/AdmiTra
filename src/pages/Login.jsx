import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Shield, ArrowRight, Lock, Mail, Eye, EyeOff, Sparkles, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Logo from '../components/common/Logo';

const Login = () => {
  const [role, setRole] = useState('peserta'); // 'peserta' | 'admin'
  const [identifier, setIdentifier] = useState('0071234561'); // default NISN Ahmad
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const { loginWithJWT, switchUser, showToast, pesertaList } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginWithJWT(identifier, password, role);
      if (res && res.user) {
        if (res.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/peserta/dashboard');
        }
      }
    } catch (err) {
      // Error is handled with toast in context
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (demoType, id = 'P001') => {
    setLoading(true);
    try {
      if (demoType === 'admin') {
        setRole('admin');
        setIdentifier('admin@admitra-ppdb.id');
        await loginWithJWT('admin@admitra-ppdb.id', 'password123', 'admin');
        navigate('/admin/dashboard');
      } else {
        setRole('peserta');
        const target = pesertaList.find(p => p.id === id) || pesertaList[0];
        setIdentifier(target.nisn);
        await loginWithJWT(target.nisn, 'password123', 'peserta');
        navigate('/peserta/dashboard');
      }
    } catch (err) {
      // Fallback to switchUser if backend is not reachable
      if (demoType === 'admin') {
        switchUser('admin');
        navigate('/admin/dashboard');
      } else {
        switchUser('peserta', id);
        navigate('/peserta/dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background soft ambient */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header Brand */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center justify-center group mb-2">
          <Logo size="xl" showTagline={false} />
        </Link>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
          Masuk ke Akun Anda
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Akses portal pendaftaran siswa atau panel verifikasi panitia
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl px-4 sm:px-0">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl border border-slate-200/80 rounded-3xl">
          
          {/* Role Tabs */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => { setRole('peserta'); setIdentifier('0071234561'); }}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition ${
                role === 'peserta'
                  ? 'bg-white text-teal-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4 text-teal-600" />
              Siswa / Peserta PPDB
            </button>
            <button
              type="button"
              onClick={() => { setRole('admin'); setIdentifier('admin@admitra-ppdb.id'); }}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition ${
                role === 'admin'
                  ? 'bg-white text-blue-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Shield className="w-4 h-4 text-blue-600" />
              Panitia / Admin
            </button>
          </div>

          {/* Preset Quick Demo Login (Helpful for evaluator) */}
          <div className="mb-6 p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200/80">
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-900 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Akses Cepat Pengujian (Simulasi Prototype):</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleQuickDemo('peserta', 'P001')}
                className="text-left p-2 rounded-xl bg-white border border-teal-100 hover:border-teal-400 font-semibold text-slate-700 shadow-2xs transition"
              >
                <div className="font-bold text-teal-800">Ahmad Rizki (P001)</div>
                <div className="text-[11px] text-slate-500">Zonasi • Terverifikasi • Lolos</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('peserta', 'P003')}
                className="text-left p-2 rounded-xl bg-white border border-teal-100 hover:border-teal-400 font-semibold text-slate-700 shadow-2xs transition"
              >
                <div className="font-bold text-amber-800">Budi Santoso (P003)</div>
                <div className="text-[11px] text-slate-500">Afirmasi • Perbaikan Berkas</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('peserta', 'P008')}
                className="text-left p-2 rounded-xl bg-white border border-teal-100 hover:border-teal-400 font-semibold text-slate-700 shadow-2xs transition"
              >
                <div className="font-bold text-rose-800">Hana (P008)</div>
                <div className="text-[11px] text-slate-500">Zonasi • Ditolak / Tidak Lolos</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('admin')}
                className="text-left p-2 rounded-xl bg-blue-900 text-white hover:bg-blue-800 font-semibold shadow-2xs transition"
              >
                <div className="font-bold text-blue-200">Admin PPDB</div>
                <div className="text-[11px] text-blue-300">Verifikasi, Kuota, Seleksi</div>
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                {role === 'peserta' ? 'NISN atau Email' : 'Email Administrator'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  {role === 'peserta' ? <User className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                </div>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={role === 'peserta' ? 'Contoh: 0071234561' : 'admin@admitra-ppdb.id'}
                  className="block w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition text-slate-800"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Kata Sandi
                </label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); showToast('Fitur reset sandi: Hubungi panitia via WhatsApp'); }} className="text-xs font-medium text-teal-600 hover:text-teal-700">
                  Lupa sandi?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition text-slate-800"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
                <span>Ingat saya di perangkat ini</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 shadow-md shadow-teal-600/20 hover:shadow-lg transition"
            >
              <span>Masuk Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Footer link */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-500">
            {role === 'peserta' ? (
              <p>
                Belum memiliki akun pendaftaran?{' '}
                <Link to="/register" className="font-bold text-teal-600 hover:text-teal-700 underline">
                  Daftar Akun Baru
                </Link>
              </p>
            ) : (
              <p>
                Akses panel panitia dilindungi hak verifikasi dinas.
              </p>
            )}
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-xs font-semibold text-slate-500 hover:text-teal-700">
            ← Kembali ke Halaman Utama
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

