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
      title: 'Jalur Reguler (Tes Akademik & Wawancara)',
      persen: '40%',
      kuota: 144,
      icon: MapPin,
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
      desc: 'Diperuntukkan bagi calon peserta didik baru melalui seleksi tes potensi akademik dasar serta wawancara kesiapan belajar bersama orang tua/wali.',
      syarat: ['Mengikuti tes akademik & wawancara', 'Rapor 2 semester terakhir', 'Kartu Keluarga & Akta Kelahiran'],
    },
    {
      title: 'Jalur Prestasi (Nilai Rapor & Piagam)',
      persen: '30%',
      kuota: 108,
      icon: Trophy,
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      desc: 'Bagi peserta didik berprestasi akademik (nilai rapor & ujian) maupun non-akademik (olimpiade, seni, olahraga) tingkat kota hingga internasional.',
      syarat: ['Rata-rata nilai rapor min. 85.0', 'Sertifikat/piagam kejuaraan resmi', 'Portofolio prestasi terakreditasi'],
    },
    {
      title: 'Jalur Beasiswa / KIP & Afirmasi',
      persen: '15%',
      kuota: 54,
      icon: HeartHandshake,
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200/80',
      desc: 'Dikhususkan bagi calon peserta didik berpotensi dari keluarga ekonomi tidak mampu, penerima KIP/PKH, maupun beasiswa subsidi yayasan.',
      syarat: ['Kartu KIP / PKH / KKS valid', 'Surat Keterangan Tidak Mampu (SKTM)', 'Terdata dalam DTKS atau rekomendasi yayasan'],
    },
    {
      title: 'Jalur Khusus (Tahfidz / Program Unggulan Yayasan)',
      persen: '15%',
      kuota: 54,
      icon: Briefcase,
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200/80',
      desc: 'Untuk calon peserta didik yang mendaftar program unggulan madrasah atau yayasan mandiri seperti Tahfidz Al-Qur’an, kelas bilingual, atau asrama.',
      syarat: ['Sertifikat hafalan / surat rekomendasi pembina', 'Mengikuti uji kompetensi program unggulan', 'Komitmen mengikuti pembinaan yayasan'],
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
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/50 via-slate-50 to-slate-50">
        {/* Subtle ambient grid / glow */}
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-indigo-50/40 to-transparent pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>PPDB Sekolah Swasta, Madrasah & Yayasan Mandiri 2025/2026</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Penerimaan Siswa Baru yang{' '}
                <span className="text-indigo-600">
                  Mudah, Transparan,
                </span>{' '}
                dan Terpercaya.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                AdmiTra adalah platform pendaftaran daring khusus untuk sekolah swasta, madrasah, dan yayasan mandiri—memberikan kemudahan pengisian formulir, verifikasi berkas real-time, transparansi perankingan seleksi, hingga pengumuman kelulusan dalam satu portal terpadu.
              </p>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm shadow-indigo-600/20 transition-all"
                >
                  Mulai Pendaftaran
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 font-semibold text-sm hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
                >
                  Masuk ke Akun
                </Link>

                <button
                  onClick={() => { switchUser('admin'); navigate('/admin/dashboard'); }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-semibold text-sm shadow-sm transition-all"
                >
                  Demo Admin PPDB
                </button>
              </div>

              {/* Encryption Notice Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 text-emerald-700 text-xs font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Data pribadi dan dokumen pendaftar dilindungi enkripsi.</span>
              </div>

              {/* Badges / Guarantees */}
              <div className="pt-7 border-t border-slate-200/80 grid grid-cols-3 gap-6 text-center lg:text-left">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-800 tabular-nums">100%</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Online & Digital</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-indigo-600 tabular-nums">360</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Total Kuota Siswa</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-800 tabular-nums">&lt; 24 Jam</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Verifikasi Berkas</div>
                </div>
              </div>
            </div>

            {/* Right Card Mockup Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-lg shadow-slate-200/60 p-6 sm:p-7 relative">
                {/* Header card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/70">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                      AD
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Kartu Pendaftaran Siswa</p>
                      <p className="text-[11px] text-slate-400 font-mono">No: REG-2025-001</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full">
                    ● Terverifikasi
                  </span>
                </div>

                {/* Progress bar preview */}
                <div className="my-5">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-2">
                    <span>Kelengkapan Pendaftaran</span>
                    <span className="text-indigo-600 font-bold">100% Selesai</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-indigo-600 rounded-full"></div>
                  </div>
                </div>

                {/* Checklist items */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 text-xs">
                    <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>1. Biodata Pribadi Peserta</span>
                    </div>
                    <span className="text-emerald-700 font-semibold">Lengkap</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 text-xs">
                    <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>2. Identitas Orang Tua / Wali</span>
                    </div>
                    <span className="text-emerald-700 font-semibold">Lengkap</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 text-xs">
                    <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>3. Riwayat Asal Sekolah & Nilai</span>
                    </div>
                    <span className="text-emerald-700 font-semibold">Lengkap</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 text-xs">
                    <div className="flex items-center gap-2.5 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>4. Berkas Digital (KK, Akta, SKL)</span>
                    </div>
                    <span className="text-emerald-700 font-semibold">5 Berkas Valid</span>
                  </div>
                </div>

                {/* Status Box */}
                <div className="mt-5 p-4 rounded-xl bg-indigo-50/60 border border-indigo-200/70">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Pilihan Jalur</p>
                      <p className="text-sm font-bold text-slate-800">Jalur Reguler (Tes Akademik & Wawancara)</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 font-medium">Skor Seleksi</p>
                      <p className="text-sm font-bold text-indigo-600 font-mono tabular-nums">88.75</p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/peserta/dashboard"
                  className="mt-4 w-full py-2.5 text-center block text-xs font-semibold text-indigo-600 bg-white border border-slate-200/80 rounded-xl hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
                >
                  Lihat Contoh Dashboard Peserta →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Alur Pendaftaran Section */}
      <section id="alur" className="py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
              Panduan Praktis
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight mt-4">
              5 Langkah Mudah Mengikuti Seleksi PPDB
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Seluruh alur pendaftaran sekolah swasta, madrasah, dan yayasan mandiri dilaksanakan secara digital demi efisiensi dan transparansi proses seleksi.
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
                <div key={idx} className="relative bg-slate-50/70 rounded-xl p-6 border border-slate-200/80 shadow-sm hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all group">
                  <div className="text-2xl font-bold text-slate-300 group-hover:text-indigo-600 transition-colors mb-4 font-mono">
                    {step.num}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-indigo-600 shadow-sm mb-4">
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
      <section id="jalur" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
              Ketentuan Kuota
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight mt-4">
              Jalur Pendaftaran & Persyaratan
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Pilih satu jalur pendaftaran yang sesuai dengan kondisi domisili atau portofolio prestasi Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {jalurData.map((jalur, idx) => {
              const Icon = jalur.icon;
              return (
                <div key={idx} className="bg-white rounded-xl border border-slate-200/80 p-7 sm:p-8 shadow-sm hover:shadow-md hover:border-slate-300/80 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200/70 flex items-center justify-center text-indigo-600 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-800">{jalur.title}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Kuota Terbuka: <span className="font-semibold text-slate-700">{jalur.kuota} Siswa</span></p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${jalur.badgeColor}`}>
                      {jalur.persen}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 mb-6 leading-relaxed">{jalur.desc}</p>

                  <div className="border-t border-slate-200/70 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Persyaratan Dokumen:</p>
                    <ul className="space-y-2">
                      {jalur.syarat.map((item, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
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
      <section id="jadwal" className="py-24 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
                Timeline Resmi
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Jadwal Pelaksanaan PPDB 2025
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Harap perhatikan tanggal-tanggal penting berikut. Keterlambatan pengunggahan berkas atau daftar ulang di luar jadwal yang ditentukan dapat membatalkan kelulusan.
              </p>
              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-800 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">Seluruh tahapan menggunakan zona Waktu Indonesia Barat (WIB). Penutupan berkas otomatis sistem pada 25 Jan 2025 pukul 23:59 WIB.</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden divide-y divide-slate-200/70">
              {(jadwalPPDB || []).map((item, idx) => (
                  <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white hover:bg-slate-50/70 transition-colors">
                    <div>
                      <span className="text-xs font-semibold text-indigo-600 font-mono block mb-1">
                        {item.tanggal}
                      </span>
                      <h4 className="text-sm sm:text-base font-semibold text-slate-800">{item.kegiatan}</h4>
                    </div>
                    <div>
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${
                        item.status === 'Selesai'
                          ? 'bg-slate-50 text-slate-600 border-slate-200/80'
                          : item.status === 'Berlangsung'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200/80'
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
      <section id="kuota" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300 bg-indigo-950/80 px-3 py-1 rounded-full border border-indigo-800/80">
              Daya Tampung
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mt-4">
              Distribusi Kuota Penerimaan
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
              Total daya tampung 360 siswa baru terbagi dalam 10 rombongan belajar (rombel).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(kuotaPenerimaan?.jalur || []).map((item, idx) => {
              const persentaseTerisi = Math.round((item.terisi / item.kuota) * 100);
              return (
                <div key={idx} className="bg-slate-800/60 rounded-xl border border-slate-700/80 p-6 shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-white text-base">{item.nama}</h3>
                    <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {item.persen}%
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-bold text-white font-mono tabular-nums">{item.kuota}</span>
                    <span className="text-xs text-slate-400 font-medium">Kursi Tersedia</span>
                  </div>

                  {/* Progress bar kuota */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                      <span>Pendaftar Terverifikasi:</span>
                      <span className="text-indigo-300 font-semibold tabular-nums">{item.terisi}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700/80 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 rounded-full" 
                        style={{ width: `${persentaseTerisi}%` }}
                      ></div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2 text-right tabular-nums">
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
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
              Pertanyaan Umum
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-4">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
              Jawaban seputar teknis pendaftaran, dokumen, dan alur seleksi PPDB AdmiTra untuk sekolah swasta, madrasah, dan yayasan mandiri.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-800 text-sm sm:text-base hover:text-indigo-600 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180 text-indigo-600' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3.5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4">
            Siap Bergabung Menjadi Siswa Baru?
          </h2>
          <p className="text-sm sm:text-base text-indigo-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Daftarkan diri Anda di sekolah swasta, madrasah, atau yayasan mandiri pilihan Anda, unggah dokumen persyaratan, dan pantau pengumuman hasil seleksi secara transparan di AdmiTra.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/register"
              className="w-full sm:w-auto px-7 py-3.5 bg-white text-indigo-700 font-semibold text-sm rounded-xl shadow-sm hover:bg-indigo-50 transition-colors"
            >
              Daftar Akun Sekarang
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-7 py-3.5 bg-white/10 text-white font-semibold text-sm rounded-xl border border-white/25 hover:bg-white/20 transition-colors"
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

