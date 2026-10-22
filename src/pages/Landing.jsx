import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Trophy, 
  HeartHandshake, 
  Briefcase, 
  FileText, 
  Calendar, 
  ChevronRight, 
  Sparkles, 
  FileCheck, 
  Users, 
  GraduationCap,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useApp } from '../context/AppContext';

const Landing = () => {
  const { kuotaPenerimaan, jadwalPPDB, switchUser } = useApp();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const jalurData = [
    {
      title: 'Jalur Zonasi',
      persen: '50%',
      kuota: 180,
      icon: MapPin,
      badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
      desc: 'Diperuntukkan bagi calon peserta didik baru yang berdomisili di dalam wilayah zonasi radius terdekat dengan sekolah.',
      syarat: ['Kartu Keluarga minimal 1 tahun', 'Titik koordinat domisili valid', 'Jarak terukur sistem koordinat'],
    },
    {
      title: 'Jalur Prestasi',
      persen: '30%',
      kuota: 108,
      icon: Trophy,
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
      desc: 'Bagi peserta didik berprestasi akademik (nilai rapor & ujian) maupun non-akademik (olimpiade, seni, olahraga) tingkat kota hingga internasional.',
      syarat: ['Rata-rata nilai rapor min. 85.0', 'Sertifikat/piagam kejuaraan resmi', 'Portofolio prestasi terakreditasi'],
    },
    {
      title: 'Jalur Afirmasi',
      persen: '15%',
      kuota: 54,
      icon: HeartHandshake,
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
      desc: 'Dikhususkan bagi calon peserta didik dari keluarga ekonomi tidak mampu dan penyandang disabilitas.',
      syarat: ['Kartu KIP / PKH / KKS valid', 'Surat Keterangan Tidak Mampu (SKTM)', 'Terdata dalam DTKS Kemensos'],
    },
    {
      title: 'Perpindahan Tugas Orang Tua',
      persen: '5%',
      kuota: 18,
      icon: Briefcase,
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
      desc: 'Untuk calon peserta didik yang mengikuti mutasi atau perpindahan domisili tugas instansi, kantor, TNI/Polri, atau BUMN.',
      syarat: ['Surat Keputusan (SK) Mutasi resmi', 'Surat penugasan instansi minimal 6 bulan', 'Surat keterangan domisili baru'],
    },
  ];

  const faqs = [
    {
      q: 'Bagaimana cara mendaftar akun PPDB di AdmiTra?',
      a: 'Klik tombol "Daftar Sekarang", masukkan NISN aktif, NIK, nama lengkap, nomor WhatsApp, serta buat kata sandi akun Anda. Setelah itu Anda langsung dapat mengisi formulir 4 langkah.'
    },
    {
      q: 'Dokumen apa saja yang wajib diunggah dalam format digital?',
      a: 'Dokumen utama meliputi Kartu Keluarga (KK), Akta Kelahiran, Surat Keterangan Lulus (SKL) / Ijazah, Pas Foto formal terbaru (3x4), dan Piagam/Sertifikat Kejuaraan bagi pendaftar jalur Prestasi.'
    },
    {
      q: 'Berapa lama proses verifikasi berkas oleh panitia?',
      a: 'Proses verifikasi berkas dilakukan secara berkala maksimal 1x24 jam hari kerja setelah berkas selesai diunggah. Status berkas dapat dipantau langsung pada menu Status Verifikasi.'
    },
    {
      q: 'Apakah bisa mendaftar di 2 jalur berbeda secara bersamaan?',
      a: 'Tidak, setiap calon siswa hanya dapat memilih 1 jalur pendaftaran aktif per periode gelombang untuk menjaga keadilan kuota seleksi.'
    },
    {
      q: 'Bagaimana jika salah satu berkas saya ditolak verifikator?',
      a: 'Status Anda akan berubah menjadi "Perbaikan". Anda akan menerima catatan revisi dari admin dan dapat mengunggah ulang dokumen perbaikan sebelum batas pendaftaran ditutup.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-teal-50/70 via-white to-slate-50">
        {/* Glow ambient background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-teal-200/30 via-blue-200/20 to-teal-100/10 blur-3xl pointer-events-none -z-10 rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/70 border border-teal-200 text-teal-800 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>PPDB Terbuka Tahun Ajaran 2025/2026</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Penerimaan Siswa Baru yang{' '}
                <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  Mudah, Transparan,
                </span>{' '}
                dan Terpercaya.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                AdmiTra memberikan kemudahan pendaftaran daring, verifikasi berkas real-time, transparansi perankingan seleksi, hingga pengumuman kelulusan dalam satu portal terpadu.
              </p>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white font-bold text-sm shadow-lg shadow-teal-600/25 hover:from-teal-700 hover:to-blue-700 transition hover:shadow-xl"
                >
                  Mulai Pendaftaran
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 hover:border-slate-400 transition shadow-sm"
                >
                  Masuk ke Akun
                </Link>

                <button
                  onClick={() => { switchUser('admin'); navigate('/admin/dashboard'); }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 text-teal-300 font-bold text-sm hover:bg-slate-800 transition"
                >
                  Demo Admin PPDB
                </button>
              </div>

              {/* Badges / Guarantees */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-teal-700">100%</div>
                  <div className="text-xs text-slate-500 font-medium">Online & Digital</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-blue-700">360</div>
                  <div className="text-xs text-slate-500 font-medium">Total Kuota Siswa</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-800">&lt; 24 Jam</div>
                  <div className="text-xs text-slate-500 font-medium">Verifikasi Berkas</div>
                </div>
              </div>
            </div>

            {/* Right Card Mockup Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-6 relative">
                {/* Header card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold">
                      AD
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Kartu Pendaftaran Siswa</p>
                      <p className="text-[11px] text-slate-400 font-mono">No: REG-2025-001</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                    ● Terverifikasi
                  </span>
                </div>

                {/* Progress bar preview */}
                <div className="my-5">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-2">
                    <span>Kelengkapan Pendaftaran</span>
                    <span className="text-teal-600 font-bold">100% Selesai</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"></div>
                  </div>
                </div>

                {/* Checklist items */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>1. Biodata Pribadi Peserta</span>
                    </div>
                    <span className="text-emerald-700 font-bold">Lengkap</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>2. Identitas Orang Tua / Wali</span>
                    </div>
                    <span className="text-emerald-700 font-bold">Lengkap</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>3. Riwayat Asal Sekolah & Nilai</span>
                    </div>
                    <span className="text-emerald-700 font-bold">Lengkap</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>4. Berkas Digital (KK, Akta, SKL)</span>
                    </div>
                    <span className="text-emerald-700 font-bold">5 Berkas Valid</span>
                  </div>
                </div>

                {/* Status Box */}
                <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Pilihan Jalur</p>
                      <p className="text-sm font-bold text-teal-800">Zonasi (1.2 km dari sekolah)</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 font-medium">Skor Seleksi</p>
                      <p className="text-sm font-black text-blue-700 font-mono">88.75</p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/peserta/dashboard"
                  className="mt-4 w-full py-2.5 text-center block text-xs font-bold text-teal-700 bg-white border border-teal-200 rounded-xl hover:bg-teal-50 transition"
                >
                  Lihat Contoh Dashboard Peserta →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Alur Pendaftaran Section */}
      <section id="alur" className="py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Panduan Praktis
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3">
              5 Langkah Mudah Mengikuti Seleksi PPDB
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Seluruh alur pendaftaran dilaksanakan secara digital demi efisiensi dan transparansi proses seleksi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { num: '01', title: 'Buat Akun', desc: 'Daftar menggunakan NISN aktif, NIK, dan nomor WhatsApp.', icon: Users },
              { num: '02', title: 'Isi Formulir', desc: 'Lengkapi biodata siswa, identitas orang tua, dan nilai sekolah.', icon: FileText },
              { num: '03', title: 'Unggah Berkas', desc: 'Upload scan KK, Akta, SKL, Foto, dan sertifikat prestasi.', icon: FileCheck },
              { num: '04', title: 'Verifikasi Panitia', desc: 'Admin memvalidasi keabsahan dokumen dalam 24 jam.', icon: ShieldCheck },
              { num: '05', title: 'Pengumuman Hasil', desc: 'Lihat status kelulusan dan unduh surat bukti penerimaan resmi.', icon: Trophy },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:border-teal-300 hover:shadow-md transition group">
                  <div className="text-3xl font-black text-slate-300 group-hover:text-teal-600 transition mb-3 font-mono">
                    {step.num}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-teal-700 shadow-sm mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jalur Pendaftaran Section */}
      <section id="jalur" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Ketentuan Kuota
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3">
              Jalur Pendaftaran & Persyaratan
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Pilih satu jalur pendaftaran yang sesuai dengan kondisi domisili atau portofolio prestasi Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jalurData.map((jalur, idx) => {
              const Icon = jalur.icon;
              return (
                <div key={idx} className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{jalur.title}</h3>
                        <p className="text-xs text-slate-400">Kuota Terbuka: <span className="font-bold text-slate-700">{jalur.kuota} Siswa</span></p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-teal-600 text-white shadow-sm">
                      {jalur.persen}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 mb-6 leading-relaxed">{jalur.desc}</p>

                  <div className="border-t border-slate-100 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Persyaratan Dokumen:</p>
                    <ul className="space-y-2">
                      {jalur.syarat.map((item, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jadwal Seleksi PPDB */}
      <section id="jadwal" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                Timeline Resmi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Jadwal Pelaksanaan PPDB 2025
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Harap perhatikan tanggal-tanggal penting berikut. Keterlambatan pengunggahan berkas atau daftar ulang di luar jadwal yang ditentukan dapat membatalkan kelulusan.
              </p>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <span>Seluruh tahapan menggunakan zona Waktu Indonesia Barat (WIB). Penutupan berkas otomatis sistem pada 25 Jan 2025 pukul 23:59 WIB.</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-200">
                {jadwalPPDB.map((item, idx) => (
                  <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white hover:bg-slate-50/80 transition">
                    <div>
                      <span className="text-xs font-bold text-teal-700 font-mono block mb-1">
                        {item.tanggal}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-slate-800">{item.kegiatan}</h4>
                    </div>
                    <div>
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                        item.status === 'Selesai'
                          ? 'bg-slate-100 text-slate-600'
                          : item.status === 'Berlangsung'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 animate-pulse'
                          : 'bg-blue-50 text-blue-700'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Kuota Penerimaan Realtime Indicator */}
      <section id="kuota" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-950 px-3 py-1 rounded-full border border-teal-800">
              Daya Tampung
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-3">
              Distribusi Kuota Penerimaan
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              Total daya tampung 360 siswa baru terbagi dalam 10 rombongan belajar (rombel).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {kuotaPenerimaan.jalur.map((item, idx) => {
              const persentaseTerisi = Math.round((item.terisi / item.kuota) * 100);
              return (
                <div key={idx} className="bg-slate-800/80 rounded-2xl border border-slate-700 p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-white text-base">{item.nama}</h3>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300">
                      {item.persen}%
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-extrabold text-white font-mono">{item.kuota}</span>
                    <span className="text-xs text-slate-400 font-medium">Kursi Tersedia</span>
                  </div>

                  {/* Progress bar kuota */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                      <span>Pendaftar Terverifikasi:</span>
                      <span className="text-teal-400 font-bold">{item.terisi}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-teal-400 rounded-full" 
                        style={{ width: `${persentaseTerisi}%` }}
                      ></div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2 text-right">
                      {persentaseTerisi}% Kuota Terpenuhi
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Pertanyaan Umum
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Jawaban seputar teknis pendaftaran, dokumen, dan alur seleksi PPDB AdmiTra.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-800 text-sm sm:text-base hover:text-teal-700 transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180 text-teal-600' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-teal-700 via-teal-800 to-blue-800 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Siap Bergabung Menjadi Siswa Baru?
          </h2>
          <p className="text-sm sm:text-base text-teal-100 max-w-2xl mx-auto mb-8">
            Daftarkan diri Anda sekarang, unggah dokumen persyaratan, dan pantau pengumuman hasil seleksi secara transparan di AdmiTra.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-teal-800 font-extrabold rounded-xl shadow-lg hover:bg-teal-50 transition"
            >
              Daftar Akun Sekarang
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-3.5 bg-teal-900/60 text-white font-bold rounded-xl border border-teal-500/50 hover:bg-teal-900 transition"
            >
              Masuk Portal Peserta
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;

