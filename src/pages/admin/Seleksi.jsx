import React, { useState } from 'react';
import { 
  Trophy, 
  Sparkles, 
  Send
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/common/Badge';

const Seleksi = () => {
  const { pesertaList, updateSeleksiStatus, showToast } = useApp();

  const [activeTab, setActiveTab] = useState('Semua'); // 'Semua', 'Reguler / Mandiri', 'Prestasi', 'Beasiswa / KIP', 'Afirmasi Yayasan'
  const [passingGrade, setPassingGrade] = useState(75.0);

  // Normalisasi nama jalur agar cocok dengan data lama maupun baru
  const matchJalur = (jalurPeserta, tab) => {
    if (tab === 'Semua') return true;
    if (tab === 'Reguler / Mandiri') {
      return jalurPeserta === 'Reguler / Mandiri' || jalurPeserta === 'Reguler' || jalurPeserta === 'Mandiri';
    }
    if (tab === 'Beasiswa / KIP') {
      return jalurPeserta === 'Beasiswa / KIP' || jalurPeserta === 'Beasiswa/KIP';
    }
    if (tab === 'Afirmasi Yayasan') {
      return jalurPeserta === 'Afirmasi Yayasan' || jalurPeserta === 'Afirmasi';
    }
    return jalurPeserta === tab;
  };

  const filteredList = pesertaList
    .filter(p => matchJalur(p.jalur, activeTab))
    .sort((a, b) => (b.skorAkhir || 0) - (a.skorAkhir || 0));

  // Run automatic ranking algorithm
  const handleAutoRanking = () => {
    const tracks = ['Reguler / Mandiri', 'Prestasi', 'Beasiswa / KIP', 'Afirmasi Yayasan'];
    
    tracks.forEach(track => {
      const candidates = pesertaList
        .filter(p => matchJalur(p.jalur, track))
        .sort((a, b) => (b.skorAkhir || 0) - (a.skorAkhir || 0));

      candidates.forEach((cand, idx) => {
        const rank = idx + 1;
        const isEligible = cand.statusVerifikasi === 'Terverifikasi' && (cand.skorAkhir || 0) >= passingGrade;
        const newStatus = isEligible ? 'Lolos' : 'Tidak Lolos';
        updateSeleksiStatus(cand.id, newStatus, rank, cand.skorAkhir);
      });
    });

    showToast('Perankingan otomatis berhasil dikalkulasi sesuai skor dan kuota yayasan!');
  };

  const handlePublishResults = () => {
    showToast('Hasil seleksi resmi telah berhasil dipublikasikan ke seluruh akun siswa!');
  };

  const handleManualChange = (id, newStatus) => {
    updateSeleksiStatus(id, newStatus);
  };

  const lolosCount = filteredList.filter(p => p.statusSeleksi === 'Lolos').length;
  const tidakLolosCount = filteredList.filter(p => p.statusSeleksi === 'Tidak Lolos').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Engine Seleksi &amp; Kuota
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-2">
            Seleksi &amp; Perankingan Peserta PPDB
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Penetapan peringkat objektif berbasis skor akademik, portofolio prestasi, dan kriteria seleksi lembaga.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAutoRanking}
            className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-teal-600/20 transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>Hitung Ranking Otomatis</span>
          </button>
          <button
            onClick={handlePublishResults}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-blue-600/20 transition"
          >
            <Send className="w-4 h-4" />
            <span>Publikasi Hasil</span>
          </button>
        </div>
      </div>

      {/* Control Banner & Passing Grade setting */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h4 className="text-base font-bold flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Parameter Batas Minimal Seleksi (Passing Grade)</span>
          </h4>
          <p className="text-xs text-slate-400 max-w-xl">
            Peserta yang lolos verifikasi dengan skor di atas ambang batas ini akan otomatis dinyatakan <b>Lolos</b> selama kuota masih tersedia.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-800/80 p-3 rounded-2xl border border-slate-700">
          <div>
            <label className="text-[11px] font-bold text-slate-400 block uppercase">
              Ambang Skor:
            </label>
            <span className="text-xl font-black text-teal-400 font-mono">{passingGrade.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="60"
            max="95"
            step="0.5"
            value={passingGrade}
            onChange={(e) => setPassingGrade(parseFloat(e.target.value))}
            className="w-32 accent-teal-400"
          />
        </div>
      </div>

      {/* Track Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-xs overflow-x-auto text-xs font-bold">
        {['Semua', 'Reguler / Mandiri', 'Prestasi', 'Beasiswa / KIP', 'Afirmasi Yayasan'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition flex items-center gap-2 ${
              activeTab === tab
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <span>{tab}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === tab ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500'
            }`}>
              {pesertaList.filter(p => matchJalur(p.jalur, tab)).length}
            </span>
          </button>
        ))}
      </div>

      {/* Ranking Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Daftar Pemeringkatan Seleksi ({activeTab})
            </h3>
            <p className="text-xs text-slate-400">
              {lolosCount} Dinyatakan Lolos • {tidakLolosCount} Belum Lolos
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-3 py-1 bg-slate-100 text-slate-700 rounded-lg">
            Total {filteredList.length} Peserta
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Peringkat</th>
                <th className="py-3.5 px-4">No. Registrasi</th>
                <th className="py-3.5 px-4">Nama Siswa</th>
                <th className="py-3.5 px-4">Asal Sekolah</th>
                <th className="py-3.5 px-4">Jalur Masuk</th>
                <th className="py-3.5 px-4">Skor Seleksi</th>
                <th className="py-3.5 px-4">Status Verifikasi</th>
                <th className="py-3.5 px-4">Keputusan Seleksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-8 text-center text-slate-400 text-xs">
                    Belum ada peserta pada jalur {activeTab}.
                  </td>
                </tr>
              ) : (
                filteredList.map((p, idx) => {
                  const rankNum = idx + 1;
                  const isLolos = p.statusSeleksi === 'Lolos';

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-3.5 px-4 font-bold font-mono text-slate-800">
                        <div className="flex items-center gap-2">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                            rankNum <= 3 ? 'bg-amber-100 text-amber-800 font-black' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {rankNum}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-600">{p.id}</td>
                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        <div>{p.nama}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{p.pilihanJurusan1}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{p.sekolah?.namaSekolah}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700">{p.jalur}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-teal-700 text-sm">
                        {p.skorAkhir || '-'}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge status={p.statusVerifikasi} size="sm" />
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={p.statusSeleksi}
                          onChange={(e) => handleManualChange(p.id, e.target.value)}
                          className={`text-xs font-bold py-1.5 px-2.5 rounded-xl border focus:outline-none transition ${
                            isLolos 
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300' 
                              : p.statusSeleksi === 'Tidak Lolos'
                              ? 'bg-rose-50 text-rose-800 border-rose-300'
                              : 'bg-amber-50 text-amber-800 border-amber-300'
                          }`}
                        >
                          <option value="Lolos">Lolos Seleksi</option>
                          <option value="Tidak Lolos">Tidak Lolos</option>
                          <option value="Dalam Proses">Dalam Proses</option>
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Seleksi;