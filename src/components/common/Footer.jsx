import React from 'react';
import { Mail } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-10 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          {/* Deskripsi Singkat AdmiTra */}
          <div className="md:col-span-6 space-y-4">
            <Logo size="lg" variant="dark" tagline="PPDB Swasta, Madrasah & Yayasan" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Platform Penerimaan Peserta Didik Baru (PPDB) modern khusus untuk sekolah swasta, madrasah, dan yayasan mandiri. Dirancang untuk kemudahan pendaftaran, verifikasi berkas cepat, dan seleksi yang transparan.
            </p>
          </div>

          {/* Tautan Cepat */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4">Tautan Cepat</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#alur" className="hover:text-indigo-400 transition-colors">Alur Pendaftaran</a></li>
              <li><a href="#jalur" className="hover:text-indigo-400 transition-colors">Jalur Seleksi</a></li>
              <li><a href="/peserta/status" className="hover:text-indigo-400 transition-colors">Cek Status</a></li>
            </ul>
          </div>

          {/* Kontak Bantuan Umum */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4">Kontak Bantuan</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:halo@admitra.id"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-indigo-400 transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>halo@admitra.id</span>
                </a>
              </li>
              <li className="text-xs text-slate-500 leading-relaxed">
                Layanan bantuan umum pendaftaran sekolah swasta, madrasah, dan yayasan mandiri.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 AdmiTra - Proyek Fundamen Sains Data</p>
          <p className="text-slate-500">
            Sistem PPDB Sekolah Swasta, Madrasah & Yayasan Mandiri
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

