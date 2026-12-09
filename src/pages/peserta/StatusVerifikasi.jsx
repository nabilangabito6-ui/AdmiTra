import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  FileText, 
  ArrowRight, 
  ShieldCheck, 
  FileUp,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/common/Badge';

const maskNik = (nik) => {
  if (!nik) return '-';
  const clean = String(nik).trim();
  if (clean.length <= 4) return '*'.repeat(clean.length);
  if (clean.length <= 8) {
    return `${clean.slice(0, 2)}${'*'.repeat(clean.length - 4)}${clean.slice(-2)}`;
  }
  return `${clean.slice(0, 4)}${'*'.repeat(clean.length - 8)}${clean.slice(-4)}`;
};

const StatusVerifikasi = () => {
  const { activePeserta } = useApp();

  const berkasItems = Object.entries(activePeserta?.berkas || {});
  const status = activePeserta?.status_verifikasi || 'Menunggu';
  const catatanAdmin = activePeserta?.catatan_admin || '';

  const isVerified = status === 'Terverifikasi';
  const isRevision = status === 'Perbaikan';
  const isRejected = status === 'Ditolak';
  const isPending = status === 'Menunggu';

  return (
    <div className="space-y-6">
      {/* Page Title & Status Banner */}
      <div className={`rounded-3xl p-6 sm:p-8 border shadow-sm ${
        isVerified 
          ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-500'
          : isRevision
          ? 'bg-gradient-to-r from-amber-600 to-orange-700 text-white border-amber-500'
          : isRejected
          ? 'bg-gradient-to-r from-rose-600 to-red-700 text-white border-rose-500'
          : 'bg-gradient-to-r from-blue-600 to-teal-700 text-white border-blue-500'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              Status Verifikasi Administrasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {isVerified && 'Selamat! Berkas Anda Dinyatakan Terverifikasi'}
              {isRevision && 'Perhatian: Berkas Membutuhkan Perbaikan'}
              {isRejected && 'Mohon Maaf: Berkas Pendaftaran Ditolak'}
              {isPending && 'Berkas Sedang Dalam Proses Verifikasi Panitia'}
            </h2>
            <p className="text-white/90 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Peserta: <span className="font-bold">{activePeserta?.nama || '-'}</span> (No. Reg: {activePeserta?.id || '-'}) • NIK: <span className="font-bold font-mono" title="NIK disensor sebagian demi keamanan data pribadi">{maskNik(activePeserta?.nik)}</span> • Jalur: <span className="font-bold">{activePeserta?.jalur || '-'}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isRevision && (
              <Link
                to="/peserta/berkas"
                className="px-5 py-2.5 rounded-xl bg-white text-amber-900 font-bold text-xs sm:text-sm shadow-md hover:bg-amber-50 transition flex items-center gap-2"
              >
                <FileUp className="w-4 h-4" />
                <span>Upload Ulang Berkas</span>
              </Link>
            )}
            <Link
              to="/peserta/hasil"
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm transition flex items-center gap-2"
            >
              <span>Pantau Hasil Seleksi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Reviewer Note Callout */}
      {catatanAdmin && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-start gap-4">
          <div className="p-3 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">Catatan Resmi Tim Verifikator PPDB</h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 italic">
              "{catatanAdmin}"
            </p>
          </div>
        </div>
      )}

      {/* Verification Process Timeline */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
        <h3 className="text-base font-bold text-slate-800 mb-6">Tahapan Verifikasi Berkas</h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {[
            {
              title: '1. Unggah Dokumen',
              desc: 'Siswa mengunggah berkas persyaratan digital.',
              status: berkasItems.length > 0 ? 'Selesai' : 'Berlangsung',
              icon: FileUp,
            },
            {
              title: '2. Pemeriksaan Fisik',
              desc: 'Panitia memeriksa kelengkapan & kejelasan scan.',
              status: isPending ? 'Berlangsung' : 'Selesai',
              icon: FileText,
            },
            {
              title: '3. Validasi Keabsahan',
              desc: 'Verifikasi jarak zonasi / keaslian piagam prestasi.',
              status: isPending ? 'Mendatang' : 'Selesai',
              icon: ShieldCheck,
            },
            {
              title: '4. Keputusan Akhir',
              desc: isVerified ? 'Dinyatakan Lolos Verifikasi' : isRevision ? 'Perbaikan Berkas' : isRejected ? 'Ditolak' : 'Menunggu Penetapan',
              status: isVerified ? 'Terverifikasi' : isRevision ? 'Perbaikan' : isRejected ? 'Ditolak' : 'Mendatang',
              icon: CheckCircle2,
            },
          ].map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <Badge status={step.status} size="sm" />
                </div>
                <h4 className="text-xs font-bold text-slate-800 mb-1">{step.title}</h4>
                <p className="text-[11px] text-slate-500">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Dokumen Status Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-800">Detail Status per Dokumen</h3>
            <p className="text-xs text-slate-400">Hasil verifikasi rincian dokumen persyaratan yang diunggah.</p>
          </div>
          <Link
            to="/peserta/berkas"
            className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            <span>Kelola Dokumen</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[11px] border-y border-slate-100">
              <tr>
                <th className="py-3 px-4">Nama Dokumen</th>
                <th className="py-3 px-4">Nama File</th>
                <th className="py-3 px-4">Tanggal Unggah</th>
                <th className="py-3 px-4">Status Berkas</th>
                <th className="py-3 px-4">Catatan Verifikator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {berkasItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 px-4 text-center text-xs text-slate-500">
                    Belum ada dokumen yang diunggah. Silakan unggah berkas di menu <b>Upload Berkas</b>.
                  </td>
                </tr>
              ) : (
                berkasItems.map(([key, item]) => {
                  const labelMap = {
                    kartuKeluarga: 'Kartu Keluarga (KK)',
                    aktaKelahiran: 'Akta Kelahiran',
                    ijazahSkl: 'SKL / Ijazah SMP',
                    pasFoto: 'Pas Foto 3x4',
                    sertifikatPrestasi: 'Sertifikat Prestasi',
                    kartuKip: 'Kartu KIP / Beasiswa',
                    sktm: 'SKTM',
                  };

                  return (
                    <tr key={key} className="hover:bg-slate-50/60 transition">
                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        {labelMap[key] || key}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                        {item?.nama || '-'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 text-xs">
                        {item?.tanggal || '-'}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge status={item?.status || 'Menunggu'} size="sm" />
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {item?.catatan ? (
                          <span className="text-rose-600 font-medium">{item.catatan}</span>
                        ) : (
                          <span className="text-slate-400">Tidak ada catatan</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Next Step Information Box */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-teal-900">Langkah Berikutnya: Pengumuman Seleksi</h4>
          <p className="text-xs text-teal-700 mt-0.5">
            Pengumuman hasil akhir seleksi PPDB akan diumumkan secara serentak pada tanggal 30 Januari 2025.
          </p>
        </div>
        <Link
          to="/peserta/hasil"
          className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition whitespace-nowrap"
        >
          Lihat Halaman Hasil Seleksi
        </Link>
      </div>
    </div>
  );
};

export default StatusVerifikasi;