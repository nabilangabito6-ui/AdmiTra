import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Download, 
  Printer, 
  Calendar, 
  Building2, 
  FileCheck2, 
  AlertCircle,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import Badge from '../../components/common/Badge';

const HasilSeleksi = () => {
  const { activePeserta, pesertaList, showToast } = useApp();
  const [svmData, setSvmData] = React.useState(null);

  React.useEffect(() => {
    if (activePeserta) {
      api.science.predictKelulusan({
        skorSeleksi: activePeserta.skorAkhir,
        statusVerifikasi: activePeserta.statusVerifikasi,
        jalur: activePeserta.jalur,
        pesertaId: activePeserta.id
      }).then(res => {
        if (res.success) setSvmData(res.result);
      }).catch(err => console.warn(err));
    }
  }, [activePeserta]);

  const isLolos = activePeserta?.statusSeleksi === 'Lolos';
  const isGagal = activePeserta?.statusSeleksi === 'Tidak Lolos';
  const isProses = activePeserta?.statusSeleksi === 'Dalam Proses';

  // Filter ranking competitors in the same path
  const competitors = pesertaList
    .filter(p => p.jalur === activePeserta?.jalur)
    .sort((a, b) => (b.skorAkhir || 0) - (a.skorAkhir || 0));

  const handleDownloadSurat = () => {
    showToast(`Mengunduh Surat Keputusan Penerimaan: SK_${activePeserta?.id}_${activePeserta?.nama?.replace(/\s+/g, '_')}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Result */}
      {isLolos && (
        <div className="rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-700 to-blue-700 text-white p-6 sm:p-8 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-emerald-100">
                <Award className="w-3.5 h-3.5" />
                Pengumuman Resmi PPDB TP 2025/2026
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                SELAMAT! ANDA DINYATAKAN LOLOS SELEKSI
              </h2>
              <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
                Calon Siswa: <span className="font-bold text-white">{activePeserta?.nama}</span> dinyatakan DITERIMA pada pilihan peminatan <span className="font-bold text-white">{activePeserta?.pilihanJurusan1}</span> melalui <span className="font-bold text-white">Jalur {activePeserta?.jalur}</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={handleDownloadSurat}
                className="px-5 py-2.5 rounded-xl bg-white text-emerald-800 font-bold text-xs sm:text-sm shadow-md hover:bg-emerald-50 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Surat Keputusan (PDF)</span>
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isGagal && (
        <div className="rounded-3xl bg-gradient-to-r from-rose-600 via-rose-700 to-red-800 text-white p-6 sm:p-8 shadow-lg">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-rose-100">
              <XCircle className="w-3.5 h-3.5" />
              Pengumuman Kelulusan
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              MOHON MAAF, ANDA BELUM LOLOS SELEKSI
            </h2>
            <p className="text-rose-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Berdasarkan hasil pemeringkatan seleksi akhir kuota penerimaan jalur {activePeserta?.jalur}, nilai atau berkas Anda belum memenuhi batas passing grade kuota penerimaan.
            </p>
          </div>
        </div>
      )}

      {isProses && (
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-teal-700 to-slate-800 text-white p-6 sm:p-8 shadow-lg">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-blue-100">
              <Clock className="w-3.5 h-3.5" />
              Hasil Seleksi Dalam Proses
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              PROSES PERANKINGAN SELEKSI SEDANG BERJALAN
            </h2>
            <p className="text-blue-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Panitia PPDB sedang melakukan sinkronisasi skor dan kuota seluruh calon siswa. Hasil resmi akan diumumkan sesuai jadwal pada 30 Januari 2025.
            </p>
          </div>
        </div>
      )}

      {/* Official Decision Certificate Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm print:shadow-none print:border-none">
        <div className="border-b-2 border-slate-800 pb-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.svg" 
              alt="Logo AdmiTra" 
              className="w-12 h-12 object-contain drop-shadow-sm" 
            />
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                SURAT KETERANGAN HASIL SELEKSI PPDB
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Penerimaan Peserta Didik Baru Tahun Ajaran 2025/2026
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400 font-mono">No. Dokumen: ADM/SK-PPDB/2025/081</p>
            <p className="text-xs text-slate-500">Tanggal Terbit: 30 Januari 2025</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-xs sm:text-sm">
          <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-800 uppercase text-xs tracking-wider text-teal-700">
              Identitas Peserta Didik
            </h4>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Nomor Registrasi:</span>
              <span className="font-bold font-mono text-slate-800">{activePeserta?.id}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Nama Lengkap:</span>
              <span className="font-bold text-slate-800">{activePeserta?.nama}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">NISN:</span>
              <span className="font-mono text-slate-800">{activePeserta?.nisn}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Asal Sekolah:</span>
              <span className="font-semibold text-slate-800">{activePeserta?.sekolah?.namaSekolah}</span>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-800 uppercase text-xs tracking-wider text-teal-700">
              Keputusan Seleksi
            </h4>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Jalur Pendaftaran:</span>
              <span className="font-bold text-teal-800">{activePeserta?.jalur}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Peringkat / Ranking:</span>
              <span className="font-bold font-mono text-slate-800">Peringkat #{activePeserta?.ranking || '-'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Skor Akhir Seleksi:</span>
              <span className="font-bold font-mono text-slate-800">{activePeserta?.skorAkhir || '-'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Status Akhir:</span>
              <Badge status={activePeserta?.statusSeleksi} size="sm" />
            </div>
            {svmData && (
              <div className="mt-2 p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900 flex items-center justify-between">
                <span>Model AI SVM: <b>{svmData.category}</b></span>
                <span className="font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                  {svmData.probabilitasLolos}% Peluang Lolos
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Instructions for Daftar Ulang */}
        {isLolos && (
          <div className="p-6 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-700" />
              <h4 className="font-bold text-sm sm:text-base">Ketentuan & Jadwal Daftar Ulang Siswa Baru</h4>
            </div>
            <p className="text-xs sm:text-sm text-teal-800 leading-relaxed">
              Bagi peserta yang dinyatakan <b>LOLOS</b>, wajib melakukan daftar ulang secara langsung di sekolah penyelenggara pada tanggal <b>01 s.d. 05 Februari 2025</b> pukul 08:00 - 14:00 WIB dengan membawa berkas:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-teal-800 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Cetak Tanda Bukti Lolos PPDB (surat ini)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Ijazah / SKL SMP asli & fotokopi legalisir</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Kartu Keluarga (KK) & Akta Kelahiran asli</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Pas foto 3x4 berwarna (3 lembar)</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Transparency Table Ranking */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Transparansi Perankingan Jalur {activePeserta?.jalur}
            </h3>
            <p className="text-xs text-slate-400">
              Daftar peserta berdasarkan kalkulasi skor seleksi resmi.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            {competitors.length} Peserta di Jalur Ini
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[11px] border-y border-slate-100">
              <tr>
                <th className="py-3 px-4">Peringkat</th>
                <th className="py-3 px-4">No. Registrasi</th>
                <th className="py-3 px-4">Nama Peserta</th>
                <th className="py-3 px-4">Asal Sekolah</th>
                <th className="py-3 px-4">Skor Seleksi</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {competitors.map((p, idx) => {
                const isCurrent = p.id === activePeserta?.id;
                return (
                  <tr 
                    key={p.id} 
                    className={`transition ${
                      isCurrent 
                        ? 'bg-teal-50/80 font-bold text-teal-900 border-l-4 border-l-teal-600' 
                        : 'hover:bg-slate-50/60'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono">
                      #{idx + 1} {isCurrent && '(Anda)'}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-600">{p.id}</td>
                    <td className="py-3.5 px-4">{p.nama}</td>
                    <td className="py-3.5 px-4 text-slate-600">{p.sekolah?.namaSekolah}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-teal-700">{p.skorAkhir || '-'}</td>
                    <td className="py-3.5 px-4">
                      <Badge status={p.statusSeleksi} size="sm" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HasilSeleksi;

