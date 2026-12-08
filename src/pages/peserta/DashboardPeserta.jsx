import React from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Users,
  GraduationCap,
  FileUp,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  ArrowRight,
  Calendar,
  FileCheck,
  Download,
  Award,
  Sparkles,
  MapPin,
  Loader2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/common/Badge';
import StatCard from '../../components/common/StatCard';

// Jalur yang membutuhkan peringatan/info khusus pada dashboard
const JALUR_INFO = {
  Prestasi: {
    color: 'blue',
    message: 'Jalur Prestasi: Pastikan Sertifikat/Piagam kejuaraan telah diunggah dan terverifikasi.',
  },
  'Beasiswa/KIP': {
    color: 'amber',
    message: 'Jalur KIP: Pastikan Kartu KIP aktif atau Surat Keterangan Beasiswa telah diunggah.',
  },
  Afirmasi: {
    color: 'purple',
    message: 'Jalur Afirmasi: Pastikan SKTM dari Kelurahan/Desa telah diunggah.',
  },
};

const DashboardPeserta = () => {
  const { activePeserta, jadwalPPDB, isLoading } = useApp();

  // Hitung kelengkapan berkas
  const berkasItems   = Object.entries(activePeserta?.berkas || {}).filter(([, b]) => b !== null);
  const totalBerkas   = berkasItems.length;
  const verifiedBerkas = berkasItems.filter(([, b]) => b?.status === 'Terverifikasi').length;
  const rejectedBerkas = berkasItems.filter(([, b]) => b?.status === 'Ditolak').length;

  const jalurInfo = JALUR_INFO[activePeserta?.jalur];

  // ---- Loading state ----
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
        <p className="text-sm font-medium">Memuat data pendaftaran...</p>
      </div>
    );
  }

  // ---- Empty/unauthenticated state ----
  if (!activePeserta) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 text-center px-4">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
          <User className="w-8 h-8 text-slate-400" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-700">Data Peserta Belum Tersedia</h3>
          <p className="text-sm text-slate-500 mt-1">
            Silakan <Link to="/login" className="text-teal-600 font-semibold underline">masuk</Link> atau{' '}
            <Link to="/register" className="text-teal-600 font-semibold underline">daftar</Link> terlebih dahulu.
          </p>
        </div>
      </div>
    );
  }

  // ---- Determine step statuses ----
  const getStepStatus = (step) => {
    if (step === 4) {
      if (activePeserta?.statusVerifikasi === 'Perbaikan') return 'Revisi';
      if (activePeserta?.statusVerifikasi === 'Ditolak')   return 'Ditolak';
      if (totalBerkas === 0)                               return 'Belum';
      return 'Selesai';
    }
    // Steps 1–3: check if key data exists
    const checks = {
      1: activePeserta?.nama && activePeserta?.nik,
      2: activePeserta?.orangTua?.namaAyah || activePeserta?.nama_ayah,
      3: activePeserta?.sekolah?.namaSekolah || activePeserta?.nama_sekolah,
    };
    return checks[step] ? 'Selesai' : 'Belum';
  };

  const stepStatusStyle = (status) => {
    switch (status) {
      case 'Selesai':  return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Revisi':   return 'bg-amber-50   text-amber-700   border-amber-200';
      case 'Ditolak':  return 'bg-rose-50    text-rose-700    border-rose-200';
      default:         return 'bg-slate-100  text-slate-500   border-slate-200';
    }
  };

  const formSteps = [
    {
      step: 1,
      title: 'Biodata Peserta Didik',
      desc:  `${activePeserta?.nama || '—'} • NIK: ${activePeserta?.nik || '—'}`,
      path:  '/peserta/biodata',
      icon:  User,
    },
    {
      step: 2,
      title: 'Data Orang Tua / Wali',
      desc:  `Ayah: ${activePeserta?.orangTua?.namaAyah || activePeserta?.nama_ayah || '—'}`,
      path:  '/peserta/orang-tua',
      icon:  Users,
    },
    {
      step: 3,
      title: 'Data Asal Sekolah & Nilai',
      desc:  activePeserta?.sekolah?.namaSekolah || activePeserta?.nama_sekolah || 'Belum diisi',
      path:  '/peserta/sekolah',
      icon:  GraduationCap,
    },
    {
      step: 4,
      title: 'Unggah Berkas Persyaratan',
      desc:  totalBerkas > 0
        ? `${verifiedBerkas} dokumen terverifikasi dari ${totalBerkas} dokumen`
        : 'Belum ada berkas yang diunggah',
      path:  '/peserta/berkas',
      icon:  FileUp,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-800 to-blue-800 text-white p-6 sm:p-8 shadow-lg">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-teal-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              <span>PPDB Online Tahun Ajaran 2025/2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Selamat Datang, {activePeserta?.nama}!
            </h2>
            <p className="text-teal-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Nomor Peserta:{' '}
              <span className="font-mono font-bold text-white bg-white/15 px-2 py-0.5 rounded">
                {activePeserta?.id ?? '—'}
              </span>{' '}
              • NISN:{' '}
              <span className="font-mono font-semibold text-white">
                {activePeserta?.nisn ?? '—'}
              </span>{' '}
              • Jalur:{' '}
              <span className="font-semibold text-white">
                {activePeserta?.jalur ?? '—'}
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <Link
              to="/peserta/biodata"
              className="px-5 py-2.5 rounded-xl bg-white text-teal-800 hover:bg-teal-50 font-bold text-xs sm:text-sm shadow-md transition flex items-center gap-2"
            >
              <span>Periksa Formulir</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/peserta/hasil"
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-xs sm:text-sm transition flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>Cek Kelulusan</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ---- Dynamic Status Alert Notifications ---- */}
      {activePeserta?.statusVerifikasi === 'Perbaikan' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3.5 shadow-xs">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-amber-900">
              Perhatian: Ada Berkas Yang Memerlukan Perbaikan!
            </h4>
            <p className="text-xs sm:text-sm text-amber-800 mt-1">
              Catatan Panitia:{' '}
              <span className="font-semibold italic">
                "{activePeserta?.catatanAdmin || activePeserta?.catatan_admin || 'Periksa berkas yang ditolak.'}"
              </span>
            </p>
            <div className="mt-3">
              <Link
                to="/peserta/berkas"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition"
              >
                <span>Upload Ulang Berkas Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {activePeserta?.statusVerifikasi === 'Ditolak' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3.5 shadow-xs">
          <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-rose-900">Pendaftaran Ditolak</h4>
            <p className="text-xs sm:text-sm text-rose-800 mt-1">
              {activePeserta?.catatanAdmin || activePeserta?.catatan_admin ||
                'Berkas tidak memenuhi persyaratan. Hubungi panitia untuk informasi lebih lanjut.'}
            </p>
          </div>
        </div>
      )}

      {activePeserta?.statusVerifikasi === 'Terverifikasi' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3.5 shadow-xs">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-emerald-900">Berkas Terverifikasi Penuh</h4>
            <p className="text-xs sm:text-sm text-emerald-800 mt-1">
              Seluruh dokumen pendaftaran Anda telah dinyatakan lengkap dan valid oleh panitia PPDB.
              Status seleksi Anda kini masuk dalam perankingan penerimaan.
            </p>
          </div>
        </div>
      )}

      {activePeserta?.statusVerifikasi === 'Menunggu' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-3.5 shadow-xs">
          <Clock className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-blue-900">Menunggu Verifikasi Dokumen</h4>
            <p className="text-xs sm:text-sm text-blue-800 mt-1">
              Berkas Anda sedang dalam antrean verifikasi oleh tim panitia. Harap cek secara
              berkala sebelum batas akhir pendaftaran.
            </p>
          </div>
        </div>
      )}

      {/* Info khusus jalur (Prestasi / KIP / Afirmasi) */}
      {jalurInfo && activePeserta?.statusVerifikasi !== 'Terverifikasi' && (
        <div className={`p-4 rounded-2xl border flex items-start gap-3 text-xs font-medium
          ${jalurInfo.color === 'blue'   ? 'bg-blue-50   border-blue-200   text-blue-900'   : ''}
          ${jalurInfo.color === 'amber'  ? 'bg-amber-50  border-amber-200  text-amber-900'  : ''}
          ${jalurInfo.color === 'purple' ? 'bg-purple-50 border-purple-200 text-purple-900' : ''}
        `}>
          <FileCheck className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{jalurInfo.message}</span>
        </div>
      )}

      {/* ---- Metric Cards ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Jalur Pendaftaran"
          value={activePeserta?.jalur || '—'}
          subtext={`Pilihan: ${activePeserta?.pilihanJurusan1?.split(' ')[0] || activePeserta?.pilihan_jurusan_1?.split(' ')[0] || '—'}`}
          icon={MapPin}
          color="teal"
        />
        <StatCard
          title="Kelengkapan Berkas"
          value={totalBerkas > 0 ? `${verifiedBerkas}/${totalBerkas} Valid` : 'Belum Ada'}
          subtext={rejectedBerkas > 0 ? `${rejectedBerkas} berkas perlu revisi` : totalBerkas > 0 ? 'Seluruh berkas terunggah' : 'Silakan unggah berkas'}
          icon={FileCheck}
          color={rejectedBerkas > 0 ? 'amber' : totalBerkas > 0 ? 'emerald' : 'slate'}
        />
        <StatCard
          title="Status Dokumen"
          value={activePeserta?.statusVerifikasi || activePeserta?.status_verifikasi || 'Menunggu'}
          subtext="Oleh Panitia Verifikator"
          icon={CheckCircle2}
          color="blue"
        />
        <StatCard
          title="Hasil Seleksi"
          value={activePeserta?.statusSeleksi || activePeserta?.status_seleksi || 'Dalam Proses'}
          subtext={
            activePeserta?.ranking
              ? `Peringkat #${activePeserta.ranking} (Skor: ${activePeserta?.skorAkhir ?? activePeserta?.skor_akhir ?? '—'})`
              : 'Belum ada hasil seleksi'
          }
          icon={Award}
          color={(activePeserta?.statusSeleksi || activePeserta?.status_seleksi) === 'Lolos' ? 'emerald' : 'purple'}
        />
      </div>

      {/* ---- Main Grid: Form Steps & PPDB Timeline ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left: Form Steps Quick Access */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800">
                Tahapan Formulir Pendaftaran
              </h3>
              <p className="text-xs text-slate-500">
                Klik salah satu tahap untuk melihat atau memperbarui data Anda.
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
              4 Langkah
            </span>
          </div>

          <div className="space-y-3.5">
            {formSteps.map((item) => {
              const Icon   = item.icon;
              const status = getStepStatus(item.step);
              return (
                <Link
                  key={item.step}
                  to={item.path}
                  className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-teal-50/50 border border-slate-200/80 hover:border-teal-300 transition group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-teal-700 uppercase">
                          Langkah {item.step}
                        </span>
                        <h4 className="text-sm font-bold text-slate-800 truncate">{item.title}</h4>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{item.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${stepStatusStyle(status)}`}>
                      {status}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-1 transition" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Quick links */}
          <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/peserta/status"
              className="p-3.5 rounded-xl border border-teal-200 bg-teal-50/60 hover:bg-teal-100/60 transition flex items-center justify-between text-xs font-bold text-teal-900"
            >
              <span>Lihat Detail Timeline Status Verifikasi</span>
              <ArrowRight className="w-4 h-4 text-teal-700" />
            </Link>
            <Link
              to="/peserta/hasil"
              className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100/60 transition flex items-center justify-between text-xs font-bold text-blue-900"
            >
              <span>Cek Surat Kelulusan & Pengumuman</span>
              <ArrowRight className="w-4 h-4 text-blue-700" />
            </Link>
          </div>
        </div>

        {/* Right: Timeline & Download */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600" />
                <span>Jadwal Tahapan Seleksi</span>
              </h3>
            </div>

            {jadwalPPDB && jadwalPPDB.length > 0 ? (
              <div className="space-y-4">
                {jadwalPPDB.map((j, idx) => (
                  <div key={idx} className="relative pl-6 pb-2 border-l-2 border-slate-200 last:border-l-0">
                    <div
                      className={`absolute -left-[7px] top-0 w-3 h-3 rounded-full ${
                        j.status === 'Selesai'
                          ? 'bg-emerald-500'
                          : j.status === 'Berlangsung'
                          ? 'bg-teal-500 ring-4 ring-teal-100'
                          : 'bg-slate-300'
                      }`}
                    />
                    <p className="text-[11px] font-bold text-teal-700 font-mono">{j.tanggal}</p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">{j.kegiatan}</p>
                    <p className="text-[10px] text-slate-400 uppercase mt-0.5 font-semibold">
                      Status: {j.status}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-4">Jadwal belum tersedia.</p>
            )}
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-sm">
            <h4 className="text-sm font-bold mb-2 flex items-center gap-2 text-teal-400">
              <Download className="w-4 h-4" />
              <span>Unduh Bukti Pendaftaran</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Simpan bukti cetak formulir pendaftaran digital sebagai tanda bukti pendaftaran resmi Anda.
            </p>
            <button
              onClick={() =>
                alert(
                  `Mengunduh Tanda Bukti Pendaftaran: ${activePeserta?.id ?? '—'}_${activePeserta?.nama ?? '—'}.pdf`
                )
              }
              className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition"
            >
              Cetak Formulir (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPeserta;
