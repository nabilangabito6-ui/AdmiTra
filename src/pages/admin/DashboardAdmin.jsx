import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  FileCheck2, 
  Clock, 
  Trophy, 
  Download, 
  Eye
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';

const DashboardAdmin = () => {
  const { pesertaList, kuotaPenerimaan, showToast } = useApp();

  const totalPeserta = pesertaList.length;

  // Helper: baca field yang mungkin camelCase (lokal) atau snake_case (Supabase)
  const sv = (p) => p.statusVerifikasi ?? p.status_verifikasi ?? '';
  const ss = (p) => p.statusSeleksi    ?? p.status_seleksi    ?? '';

  const terverifikasiCount = pesertaList.filter(p => sv(p) === 'Terverifikasi').length;
  const menungguCount      = pesertaList.filter(p => sv(p) === 'Menunggu' || sv(p) === 'Perbaikan').length;
  const lolosCount         = pesertaList.filter(p => ss(p) === 'Lolos').length;

  const verifikasiPct = totalPeserta > 0 ? Math.round((terverifikasiCount / totalPeserta) * 100) : 0;

  const handleExportData = () => {
    showToast('Mengekspor Rekapitulasi Data PPDB ke format Excel / CSV...');
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Action Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Pusat Kendali Panitia PPDB
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-2">
            Dashboard Utama Administrator
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Kelola pendaftaran, validasi berkas fisik &amp; digital, serta penetapan hasil seleksi siswa.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportData}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center gap-2 transition"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Ekspor Rekap Data</span>
          </button>
          <Link
            to="/admin/verifikasi"
            className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 flex items-center gap-2 transition"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Mulai Verifikasi ({menungguCount})</span>
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Pendaftar"
          value={totalPeserta}
          subtext="Peserta terdata di sistem"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Berkas Terverifikasi"
          value={terverifikasiCount}
          subtext={`${verifikasiPct}% dari total pendaftar`}
          icon={FileCheck2}
          color="teal"
        />
        <StatCard
          title="Antrean Verifikasi"
          value={menungguCount}
          subtext="Membutuhkan tinjauan admin"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="Peserta Lolos Seleksi"
          value={lolosCount}
          subtext={`Dari kuota total ${kuotaPenerimaan?.totalKuota ?? 360} siswa`}
          icon={Trophy}
          color="emerald"
        />
      </div>

      {/* Distribution by Track and Recent Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Jalur Distribution */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-800">Distribusi Jalur Pendaftaran</h3>
              <p className="text-xs text-slate-400">Komposisi peserta per jalur masuk</p>
            </div>
            <Link to="/admin/analisis" className="text-xs font-bold text-teal-600 hover:text-teal-700">
              Analisis Lengkap →
            </Link>
          </div>

          <div className="space-y-4">
            {[
              { nama: 'Reguler / Mandiri', count: pesertaList.filter(p => p.jalur === 'Reguler' || p.jalur === 'Reguler / Mandiri' || p.jalur === 'Mandiri').length, color: 'bg-teal-500'   },
              { nama: 'Prestasi',          count: pesertaList.filter(p => p.jalur === 'Prestasi').length,          color: 'bg-blue-500'   },
              { nama: 'Beasiswa / KIP',    count: pesertaList.filter(p => p.jalur === 'Beasiswa/KIP' || p.jalur === 'Beasiswa / KIP').length, color: 'bg-amber-500'  },
              { nama: 'Afirmasi Yayasan',  count: pesertaList.filter(p => p.jalur === 'Afirmasi' || p.jalur === 'Afirmasi Yayasan').length,   color: 'bg-purple-500' },
            ].map((j, idx) => {
              const pct = totalPeserta > 0 ? Math.round((j.count / totalPeserta) * 100) : 0;
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">{j.nama}</span>
                    <span className="text-slate-500 font-mono">{j.count} Siswa ({pct}%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${j.color} rounded-full`} style={{ width: `${pct}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Shortcuts */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Pintasan Kerja Panitia</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <Link
                to="/admin/peserta"
                className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition text-center"
              >
                Data {pesertaList.length} Peserta
              </Link>
              <Link
                to="/admin/seleksi"
                className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition text-center"
              >
                Hitung Perankingan
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Recent Registrations Table */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Pendaftar Terbaru</h3>
              <p className="text-xs text-slate-400">Daftar pendaftar dan progres status dokumen</p>
            </div>
            <Link
              to="/admin/peserta"
              className="text-xs font-bold text-teal-600 hover:text-teal-700"
            >
              Lihat Semua ({totalPeserta}) →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-y border-slate-100">
                <tr>
                  <th className="py-2.5 px-3">No. Reg</th>
                  <th className="py-2.5 px-3">Nama Siswa</th>
                  <th className="py-2.5 px-3">Jalur</th>
                  <th className="py-2.5 px-3">Verifikasi</th>
                  <th className="py-2.5 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pesertaList.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-slate-400 text-xs">
                      Belum ada data pendaftar yang masuk.
                    </td>
                  </tr>
                ) : (
                  pesertaList.slice(0, 6).map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/60 transition">
                      <td className="py-3 px-3 font-mono font-bold text-slate-700">{p.id}</td>
                      <td className="py-3 px-3 font-semibold text-slate-800">
                        <div>{p.nama}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{p.sekolah?.namaSekolah}</div>
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-700">{p.jalur}</span>
                      </td>
                      <td className="py-3 px-3">
                        <Badge status={sv(p)} size="sm" />
                      </td>
                      <td className="py-3 px-3 text-right">
                        <Link
                          to="/admin/verifikasi"
                          className="p-1.5 rounded-lg text-teal-600 hover:bg-teal-50 inline-block"
                          title="Verifikasi dokumen"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardAdmin;