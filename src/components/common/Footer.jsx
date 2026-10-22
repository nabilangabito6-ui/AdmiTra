import React from 'react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 */}
          <div>
            <div className="mb-4">
              <Logo size="lg" variant="dark" tagline="Sistem PPDB Digital Terpadu" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Platform modern Penerimaan Peserta Didik Baru (PPDB). Memberikan transparansi, kemudahan pendaftaran, verifikasi berkas cepat, dan seleksi objektif.
            </p>
            <div className="flex items-center gap-3 text-xs text-teal-400 font-semibold bg-teal-950/60 p-2.5 rounded-xl border border-teal-800/60 inline-flex">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
              Sistem Aktif Tahun Ajaran 2025/2026
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Navigasi Utama</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#alur" className="hover:text-teal-400 transition">Alur Pendaftaran</a></li>
              <li><a href="#jalur" className="hover:text-teal-400 transition">Jalur & Ketentuan</a></li>
              <li><a href="#jadwal" className="hover:text-teal-400 transition">Jadwal Seleksi Resmi</a></li>
              <li><a href="#kuota" className="hover:text-teal-400 transition">Daya Tampung / Kuota</a></li>
              <li><a href="#faq" className="hover:text-teal-400 transition">Tanya Jawab (FAQ)</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Portal Layanan</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/login" className="hover:text-teal-400 transition">Masuk Akun Peserta</a></li>
              <li><a href="/register" className="hover:text-teal-400 transition">Pendaftaran Akun Baru</a></li>
              <li><a href="/peserta/status" className="hover:text-teal-400 transition">Cek Status Verifikasi</a></li>
              <li><a href="/peserta/hasil" className="hover:text-teal-400 transition">Pengumuman Kelulusan</a></li>
              <li><a href="/admin/dashboard" className="hover:text-teal-400 transition">Dashboard Panitia PPDB</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Pusat Bantuan</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Gedung Pelayanan Terpadu PPDB, Jl. Merdeka Pendidikan No. 1, Jakarta</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>(021) 7890-1234 / 0812-9988-7766</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>helpdesk@admitra-ppdb.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2025 AdmiTra PPDB Prototype. Hak Cipta Dilindungi Undang-Undang.</p>
          <p className="flex items-center gap-1.5">
            Dibuat dengan komitmen transparansi & keterbukaan pendidikan.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

