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
  MapPin
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/common/Badge';
import StatCard from '../../components/common/StatCard';

const DashboardPeserta = () => {
  const { activePeserta, jadwalPPDB } = useApp();

  const berkasItems = Object.entries(activePeserta?.berkas || {});
  const totalBerkas = berkasItems.length;
  const verifiedBerkas = berkasItems.filter(([_, b]) => b?.status === 'Terverifikasi').length;
  const rejectedBerkas = berkasItems.filter(([_, b]) => b?.status === 'Ditolak').length;

  const isComplete = totalBerkas > 0;

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-800 to-blue-800 text-white p-6 sm:p-8 shadow-lg">
        {/* Decorative circle glow */}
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
              Nomor Peserta: <span className="font-mono font-bold text-white bg-white/15 px-2 py-0.5 rounded">{activePeserta?.id}</span> • 
              NISN: <span className="font-mono font-semibold text-white">{activePeserta?.nisn}</span> • 
              Pilihan: <span className="font-semibold text-white">{activePeserta?.jalur}</span>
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

      {/* Dynamic Status Alert Notification */}
      {activePeserta?.statusVerifikasi === 'Perbaikan' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3.5 shadow-xs">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-amber-900">Perhatian: Ada Berkas Yang Memerlukan Perbaikan!</h4>
            <p className="text-xs sm:text-sm text-amber-800 mt-1">
              Catatan Panitia: <span className="font-semibold italic">"{activePeserta?.catatanAdmin}"</span>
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

      {activePeserta?.statusVerifikasi === 'Terverifikasi' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3.5 shadow-xs">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-emerald-900">Berkas Terverifikasi Penuh</h4>
            <p className="text-xs sm:text-sm text-emerald-800 mt-1">
              Seluruh dokumen pendaftaran Anda telah dinyatakan lengkap dan valid oleh panitia PPDB. Status seleksi Anda kini masuk dalam perankingan penerimaan.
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
              Berkas Anda sedang dalam antrean verifikasi oleh tim panitia. Harap cek secara berkala sebelum batas akhir pendaftaran.
            </p>
          </div>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Jalur Pendaftaran"
          value={activePeserta?.jalur || 'Zonasi'}
          subtext={`Pilihan: ${activePeserta?.pilihanJurusan1?.split(' ')[0] || 'MIPA'}`}
          icon={MapPin}
          color="teal"
        />
        <StatCard
          title="Kelengkapan Berkas"
          value={`${verifiedBerkas}/${totalBerkas} Valid`}
          subtext={rejectedBerkas > 0 ? `${rejectedBerkas} berkas perlu revisi` : 'Seluruh berkas terunggah'}
          icon={FileCheck}
          color={rejectedBerkas > 0 ? 'amber' : 'emerald'}
        />
        <StatCard
          title="Status Dokumen"
          value={activePeserta?.statusVerifikasi || 'Menunggu'}
          subtext="Oleh Panitia Verifikator"
          icon={CheckCircle2}
          color="blue"
        />
        <StatCard
          title="Hasil Seleksi"
          value={activePeserta?.statusSeleksi || 'Dalam Proses'}
          subtext={`Peringkat #${activePeserta?.ranking || '-'} (Skor: ${activePeserta?.skorAkhir || '-'})`}
          icon={Award}
          color={activePeserta?.statusSeleksi === 'Lolos' ? 'emerald' : 'purple'}
        />
      </div>

      {/* Main Grid: Form Steps & PPDB Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: 4 Form Steps Quick Access */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800">Tahapan Formulir Pendaftaran</h3>
              <p className="text-xs text-slate-500">Klik salah satu tahap untuk melihat atau memperbarui data Anda.</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
              4 Langkah
            </span>
          </div>

          <div className="space-y-3.5">
            {[
              {
                step: 1,
                title: 'Biodata Peserta Didik',
                desc: `${activePeserta?.nama} • NIK: ${activePeserta?.nik}`,
                path: '/peserta/biodata',
                icon: User,
                status: 'Selesai',
              },
              {
                step: 2,
                title: 'Data Orang Tua / Wali',
                desc: `Ayah: ${activePeserta?.orangTua?.namaAyah} • Ibu: ${activePeserta?.orangTua?.namaIbu}`,
                path: '/peserta/orang-tua',
                icon: Users,
                status: 'Selesai',
              },
              {
                step: 3,
                title: 'Data Asal Sekolah & Nilai',
                desc: `${activePeserta?.sekolah?.namaSekolah} • Rata-rata: ${activePeserta?.sekolah?.nilaiRataRata}`,
                path: '/peserta/sekolah',
                icon: GraduationCap,
                status: 'Selesai',
              },
              {
                step: 4,
                title: 'Unggah Berkas Persyaratan',
                desc: `${verifiedBerkas} dokumen terverifikasi dari ${totalBerkas} dokumen`,
                path: '/peserta/berkas',
                icon: FileUp,
                status: activePeserta?.statusVerifikasi === 'Perbaikan' ? 'Revisi' : 'Selesai',
              },
            ].map((item) => {
              const Icon = item.icon;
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
                        <span className="text-xs font-bold text-teal-700 uppercase">Langkah {item.step}</span>
                        <h4 className="text-sm font-bold text-slate-800 truncate">{item.title}</h4>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{item.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
                      item.status === 'Revisi' 
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      {item.status}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-1 transition" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Quick link to Status & Seleksi */}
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

        {/* Right: Timeline & Info Box */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600" />
                <span>Jadwal Tahapan Seleksi</span>
              </h3>
            </div>

            <div className="space-y-4">
              {jadwalPPDB.map((j, idx) => (
                <div key={idx} className="relative pl-6 pb-2 border-l-2 border-slate-200 last:border-l-0">
                  <div className={`absolute -left-[7px] top-0 w-3 h-3 rounded-full ${
                    j.status === 'Selesai' 
                      ? 'bg-emerald-500' 
                      : j.status === 'Berlangsung' 
                      ? 'bg-teal-500 ring-4 ring-teal-100' 
                      : 'bg-slate-300'
                  }`} />
                  <p className="text-[11px] font-bold text-teal-700 font-mono">{j.tanggal}</p>
                  <p className="text-xs font-bold text-slate-800 mt-0.5">{j.kegiatan}</p>
                  <p className="text-[10px] text-slate-400 uppercase mt-0.5 font-semibold">Status: {j.status}</p>
                </div>
              ))}
            </div>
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
              onClick={() => alert(`Mengunduh Tanda Bukti Pendaftaran Digital: ${activePeserta?.id}_${activePeserta?.nama}.pdf`)}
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

