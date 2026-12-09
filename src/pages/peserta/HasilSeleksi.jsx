import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Download, 
  Printer, 
  Calendar, 
  FileCheck2,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import Badge from '../../components/common/Badge';

const HasilSeleksi = () => {
  const { activePeserta, pesertaList, showToast } = useApp();
  const [svmData, setSvmData] = React.useState(null);

  // Normalisasi field agar kompatibel dengan schema Supabase (snake_case) maupun state lokal
  const statusSeleksi = activePeserta?.status_seleksi || activePeserta?.statusSeleksi || 'Dalam Proses';
  const statusVerifikasi = activePeserta?.status_verifikasi || activePeserta?.statusVerifikasi || 'Menunggu';
  const skorAkhir = activePeserta?.skor_akhir ?? activePeserta?.skorAkhir ?? null;
  const pilihanJurusan = activePeserta?.pilihan_jurusan_1 || activePeserta?.pilihanJurusan1 || 'Reguler / Umum';
  const asalSekolah = activePeserta?.asal_sekolah || activePeserta?.sekolah?.namaSekolah || '-';

  React.useEffect(() => {
    if (activePeserta) {
      api.science.predictKelulusan({
        skorSeleksi: skorAkhir,
        statusVerifikasi,
        jalur: activePeserta.jalur,
        pesertaId: activePeserta.id
      }).then(res => {
        if (res?.success) setSvmData(res.result);
      }).catch(err => console.warn(err));
    }
  }, [activePeserta, skorAkhir, statusVerifikasi]);

  const isLolos = statusSeleksi === 'Lolos';
  const isGagal = statusSeleksi === 'Tidak Lolos';
  const isProses = !isLolos && !isGagal;

  // Filter ranking peserta di jalur yang sama
  const competitors = pesertaList
    .filter(p => p.jalur === activePeserta?.jalur)
    .sort((a, b) => ((b.skor_akhir ?? b.skorAkhir ?? 0) - (a.skor_akhir ?? a.skorAkhir ?? 0)));

  const handlePrintPDF = () => {
    showToast('Menyiapkan dokumen Kartu Bukti Pendaftaran (pilih "Save as PDF" untuk mengunduh PDF)...');
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* Style khusus agar saat Print/PDF hanya mencetak Kartu Bukti resmi */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #kartu-bukti-cetak, #kartu-bukti-cetak * {
            visibility: visible;
          }
          #kartu-bukti-cetak {
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            border: 2px solid #0f172a !important;
            box-shadow: none !important;
            padding: 24px !important;
            background: #ffffff !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Top Banner Result */}
      {isLolos && (
        <div className="no-print rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-700 to-blue-700 text-white p-6 sm:p-8 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-emerald-100">
                <Award className="w-3.5 h-3.5" />
                Pengumuman Resmi PPDB TP 2026/2027
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                SELAMAT! ANDA DINYATAKAN LOLOS SELEKSI
              </h2>
              <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
                Calon Siswa: <span className="font-bold text-white">{activePeserta?.nama}</span> dinyatakan DITERIMA pada pilihan peminatan <span className="font-bold text-white">{pilihanJurusan}</span> melalui <span className="font-bold text-white">Jalur {activePeserta?.jalur}</span>.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={handlePrintPDF}
                className="px-5 py-2.5 rounded-xl bg-white text-emerald-800 font-bold text-xs sm:text-sm shadow-md hover:bg-emerald-50 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Unduh PDF / Cetak Kartu</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isGagal && (
        <div className="no-print rounded-3xl bg-gradient-to-r from-rose-600 via-rose-700 to-red-800 text-white p-6 sm:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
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
            <button
              onClick={handlePrintPDF}
              className="px-5 py-2.5 rounded-xl bg-white text-rose-800 font-bold text-xs sm:text-sm shadow-md hover:bg-rose-50 transition flex items-center justify-center gap-2 shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Bukti Pendaftaran</span>
            </button>
          </div>
        </div>
      )}

      {isProses && (
        <div className="no-print rounded-3xl bg-gradient-to-r from-blue-600 via-teal-700 to-slate-800 text-white p-6 sm:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-blue-100">
                <Clock className="w-3.5 h-3.5" />
                Kartu Bukti Pendaftaran & Status Seleksi
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                KARTU BUKTI PENDAFTARAN PESERTA
              </h2>
              <p className="text-blue-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
                Simpan atau cetak kartu bukti pendaftaran resmi di bawah ini sebagai arsip administrasi dan syarat verifikasi daftar ulang.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                onClick={handlePrintPDF}
                className="px-5 py-3 rounded-xl bg-white text-teal-800 font-bold text-xs sm:text-sm shadow-md hover:bg-teal-50 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Simpan PDF</span>
              </button>
              <button
                onClick={handlePrintPDF}
                className="px-4 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Kartu</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official Registration & Decision Certificate Card */}
      <div
        id="kartu-bukti-cetak"
        className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm"
      >
        <div className="border-b-2 border-slate-800 pb-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.svg" 
              alt="Logo AdmiTra" 
              className="w-12 h-12 object-contain drop-shadow-sm" 
            />
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight uppercase">
                Kartu Bukti Pendaftaran &amp; Hasil Seleksi PPDB
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Sistem Penerimaan Peserta Didik Baru Terpadu — AdmiTra
              </p>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs text-slate-700 font-mono font-bold">
              No. Reg: ADM-PPDB-{String(activePeserta?.id || '001').padStart(4, '0')}
            </p>
            <p className="text-xs text-slate-500">
              Dicetak: {new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 text-xs sm:text-sm">
          <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="font-bold uppercase text-xs tracking-wider text-teal-700 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4" />
              Identitas Peserta Didik
            </h4>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Nomor Registrasi:</span>
              <span className="font-bold font-mono text-slate-800">
                ADM-{String(activePeserta?.id || '001').padStart(4, '0')}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Nama Lengkap:</span>
              <span className="font-bold text-slate-800">{activePeserta?.nama || '-'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">NISN:</span>
              <span className="font-mono text-slate-800">{activePeserta?.nisn || '-'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Email Terdaftar:</span>
              <span className="text-slate-800">{activePeserta?.email || '-'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Asal Sekolah:</span>
              <span className="font-semibold text-slate-800">{asalSekolah}</span>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="font-bold uppercase text-xs tracking-wider text-teal-700 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Status Administrasi &amp; Seleksi
            </h4>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Jalur Pendaftaran:</span>
              <span className="font-bold text-teal-800">{activePeserta?.jalur || 'Reguler'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Status Verifikasi Berkas:</span>
              <Badge status={statusVerifikasi} size="sm" />
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Peringkat / Ranking:</span>
              <span className="font-bold font-mono text-slate-800">
                {activePeserta?.ranking ? `Peringkat #${activePeserta.ranking}` : 'Menunggu Pemeringkatan'}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Skor Akhir Seleksi:</span>
              <span className="font-bold font-mono text-slate-800">{skorAkhir ?? '-'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Status Seleksi:</span>
              <Badge status={statusSeleksi} size="sm" />
            </div>
            {svmData && (
              <div className="no-print mt-2 p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900 flex items-center justify-between">
                <span>Model AI Prediksi: <b>{svmData.category}</b></span>
                <span className="font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                  {svmData.probabilitasLolos}% Peluang
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Validasi & Tanda Tangan Panitia pada Kartu Cetak */}
        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 text-xs text-slate-600">
          <div className="max-w-md space-y-1">
            <p className="font-bold text-slate-800">Catatan Penting:</p>
            <p className="leading-relaxed text-slate-500">
              Kartu bukti ini dicetak secara otomatis melalui sistem AdmiTra dan sah sebagai bukti keikutsertaan PPDB. Tunjukkan kartu ini beserta berkas asli saat verifikasi luring / daftar ulang.
            </p>
          </div>
          <div className="text-center sm:text-right min-w-[180px]">
            <p className="text-slate-500 mb-12">Mengetahui, Panitia PPDB</p>
            <p className="font-bold text-slate-800 underline">Ketua Panitia Penerimaan</p>
            <p className="text-[11px] text-slate-400 font-mono">Terverifikasi Digital • AdmiTra</p>
          </div>
        </div>

        {/* Instructions for Daftar Ulang */}
        {isLolos && (
          <div className="mt-6 p-6 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-700" />
              <h4 className="font-bold text-sm sm:text-base">Ketentuan &amp; Jadwal Daftar Ulang Siswa Baru</h4>
            </div>
            <p className="text-xs sm:text-sm text-teal-800 leading-relaxed">
              Bagi peserta yang dinyatakan <b>LOLOS</b>, wajib melakukan daftar ulang secara langsung di sekolah penyelenggara dengan membawa berkas berikut:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-teal-800 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Cetak Kartu Bukti Pendaftaran &amp; Lolos PPDB (dokumen ini)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Ijazah / SKL asli &amp; fotokopi legalisir</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Kartu Keluarga (KK) &amp; Akta Kelahiran asli</span>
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
      <div className="no-print bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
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
                const pSekolah = p.asal_sekolah || p.sekolah?.namaSekolah || '-';
                const pSkor = p.skor_akhir ?? p.skorAkhir ?? '-';
                const pStatus = p.status_seleksi || p.statusSeleksi || 'Dalam Proses';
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
                    <td className="py-3.5 px-4 font-mono text-slate-600">
                      ADM-{String(p.id).padStart(4, '0')}
                    </td>
                    <td className="py-3.5 px-4">{p.nama}</td>
                    <td className="py-3.5 px-4 text-slate-600">{pSekolah}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-teal-700">{pSkor}</td>
                    <td className="py-3.5 px-4">
                      <Badge status={pStatus} size="sm" />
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