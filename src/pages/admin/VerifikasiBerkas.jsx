import React, { useState } from 'react';
import { 
  FileCheck2, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Eye, 
  Search, 
  User, 
  Save, 
  Clock, 
  ShieldCheck, 
  File, 
  FileText
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

const VerifikasiBerkas = () => {
  const { pesertaList, updateVerification, showToast } = useApp();

  const [selectedPesertaId, setSelectedPesertaId] = useState(pesertaList[0]?.id || 'P001');
  const [filterTab, setFilterTab] = useState('Semua'); // 'Semua', 'Menunggu', 'Perbaikan', 'Terverifikasi', 'Ditolak'
  const [searchTerm, setSearchTerm] = useState('');
  
  // Document modal preview
  const [previewDoc, setPreviewDoc] = useState(null);

  // Active participant
  const activePeserta = pesertaList.find(p => p.id === selectedPesertaId) || pesertaList[0];

  // Local state for admin note for active participant
  const [catatan, setCatatan] = useState(activePeserta?.catatanAdmin || '');

  // Keep catatan in sync when switching participant
  const handleSelectPeserta = (id) => {
    setSelectedPesertaId(id);
    const p = pesertaList.find(item => item.id === id);
    setCatatan(p?.catatanAdmin || '');
  };

  const filteredQueue = pesertaList.filter(p => {
    const matchSearch = p.nama.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterTab === 'Semua') return matchSearch;
    if (filterTab === 'Menunggu') return matchSearch && (p.statusVerifikasi === 'Menunggu' || p.statusVerifikasi === 'Perbaikan');
    return matchSearch && p.statusVerifikasi === filterTab;
  });

  // Handle single document status toggle
  const handleDocStatus = (docKey, status) => {
    const updatedBerkas = {
      ...activePeserta.berkas,
      [docKey]: {
        ...(activePeserta.berkas?.[docKey] || {}),
        status,
        catatan: status === 'Ditolak' ? 'Dokumen buram atau tidak memenuhi syarat regulasi.' : null,
      }
    };

    updateVerification(activePeserta.id, {
      berkasUpdates: updatedBerkas,
      catatanAdmin: catatan,
    });
  };

  // Handle overall decision
  const handleOverallDecision = (statusVerifikasi) => {
    // If approved, ensure all docs are marked Terverifikasi
    let berkasUpdates = { ...activePeserta.berkas };
    if (statusVerifikasi === 'Terverifikasi') {
      Object.keys(berkasUpdates).forEach(k => {
        if (berkasUpdates[k]) berkasUpdates[k].status = 'Terverifikasi';
      });
    }

    updateVerification(activePeserta.id, {
      statusVerifikasi,
      catatanAdmin: catatan,
      berkasUpdates
    });
  };

  const docLabelMap = {
    kartuKeluarga: 'Kartu Keluarga (KK)',
    aktaKelahiran: 'Akta Kelahiran',
    ijazahSkl: 'Surat Keterangan Lulus / Ijazah',
    pasFoto: 'Pas Foto 3x4',
    sertifikatPrestasi: 'Sertifikat / Piagam Prestasi',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Meja Verifikasi Dokumen
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 mt-2">
            Verifikasi & Validasi Berkas Siswa
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Periksa keabsahan fisik digital dokumen persyaratan dan tentukan kelayakan pendaftaran.
          </p>
        </div>
      </div>

      {/* Main Split Workbench: Queue List on Left, Active Review on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Queue List */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm space-y-4">
          <div className="space-y-2">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari antrean..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            {/* Filter pills */}
            <div className="flex gap-1 overflow-x-auto pb-1 text-[11px] font-bold">
              {['Semua', 'Menunggu', 'Terverifikasi', 'Ditolak'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilterTab(tab)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition ${
                    filterTab === tab
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* List items */}
          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
            {filteredQueue.map((p) => {
              const isSelected = p.id === activePeserta?.id;
              return (
                <div
                  key={p.id}
                  onClick={() => handleSelectPeserta(p.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition text-left ${
                    isSelected
                      ? 'bg-teal-50/90 border-teal-500 ring-2 ring-teal-500/20'
                      : 'bg-white hover:bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-bold text-slate-600">{p.id}</span>
                    <Badge status={p.statusVerifikasi} size="sm" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 truncate">{p.nama}</h4>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                    <span>Jalur: <b className="text-slate-700">{p.jalur}</b></span>
                    <span>Skor: <b className="text-teal-700 font-mono">{p.skorAkhir || '-'}</b></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Verification Inspection Form */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          
          {/* Header of inspected applicant */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                  {activePeserta?.id}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                  Jalur {activePeserta?.jalur}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">{activePeserta?.nama}</h3>
              <p className="text-xs text-slate-500">
                Asal: {activePeserta?.sekolah?.namaSekolah} • Jarak: {activePeserta?.jarakRumahKm} KM • Rata Rapor: {activePeserta?.sekolah?.nilaiRataRata}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Status Saat Ini:</span>
              <Badge status={activePeserta?.statusVerifikasi} />
            </div>
          </div>

          {/* Document list to review */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Pemeriksaan Berkas Fisik & Digital ({Object.keys(activePeserta?.berkas || {}).length} Dokumen)
            </h4>

            {Object.entries(activePeserta?.berkas || {}).map(([key, doc]) => {
              if (!doc) return null;
              const isApproved = doc.status === 'Terverifikasi';
              const isRejected = doc.status === 'Ditolak';

              return (
                <div 
                  key={key} 
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-slate-50 transition space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-teal-700 flex items-center justify-center shrink-0">
                        <File className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h5 className="text-xs sm:text-sm font-bold text-slate-800">{docLabelMap[key] || key}</h5>
                        <p className="text-xs font-mono text-slate-500 truncate">{doc.nama}</p>
                        <p className="text-[11px] text-slate-400">Diunggah: {doc.tanggal || '2025-01-10'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <Badge status={doc.status} size="sm" />
                      <button
                        onClick={() => setPreviewDoc({ title: docLabelMap[key] || key, ...doc })}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1 shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Lihat</span>
                      </button>
                    </div>
                  </div>

                  {/* Individual Approve / Reject buttons */}
                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500">Tentukan validitas dokumen:</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDocStatus(key, 'Terverifikasi')}
                        className={`px-3 py-1 text-xs font-bold rounded-lg border transition ${
                          isApproved 
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' 
                            : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50'
                        }`}
                      >
                        ✓ Sah / Valid
                      </button>
                      <button
                        onClick={() => handleDocStatus(key, 'Ditolak')}
                        className={`px-3 py-1 text-xs font-bold rounded-lg border transition ${
                          isRejected 
                            ? 'bg-rose-600 text-white border-rose-600 shadow-xs' 
                            : 'bg-white text-rose-700 border-rose-300 hover:bg-rose-50'
                        }`}
                      >
                        ✕ Tolak / Revisi
                      </button>
                    </div>
                  </div>

                  {/* Rejection note */}
                  {doc.catatan && (
                    <p className="text-[11px] text-rose-600 italic bg-rose-50 p-2 rounded-lg border border-rose-200">
                      Catatan: {doc.catatan}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Admin Note Input */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Catatan Rekomendasi Verifikator (Terlihat oleh Siswa)
            </label>
            <textarea
              rows={3}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Contoh: Seluruh berkas memenuhi syarat. Jarak zonasi tervalidasi 1.2 KM dari sekolah."
              className="w-full p-3 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
            />
          </div>

          {/* Final Action Decision Buttons */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-400">
              Tindakan ini akan langsung memperbarui status siswa di portal.
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleOverallDecision('Perbaikan')}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Minta Perbaikan</span>
              </button>

              <button
                type="button"
                onClick={() => handleOverallDecision('Ditolak')}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Tolak Berkas</span>
              </button>

              <button
                type="button"
                onClick={() => handleOverallDecision('Terverifikasi')}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition shadow-md shadow-teal-600/20 flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Setujui (Terverifikasi)</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Doc Preview Modal */}
      <Modal
        isOpen={!!previewDoc}
        onClose={() => setPreviewDoc(null)}
        title={`Inspeksi Dokumen: ${previewDoc?.title || ''}`}
      >
        {previewDoc && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3.5 bg-slate-100 rounded-xl">
              <div>
                <p className="text-xs font-bold text-slate-800">{previewDoc.nama}</p>
                <p className="text-[11px] text-slate-500 font-mono">Status: {previewDoc.status}</p>
              </div>
              <Badge status={previewDoc.status} />
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-10 bg-slate-50 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                <FileText className="w-8 h-8" />
              </div>
              <h4 className="text-sm font-bold text-slate-800">Pratinjau Dokumen Digital Resmi</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Dokumen {previewDoc.title} telah diverifikasi dari sumber resmi dan memenuhi standar resolusi baca.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold"
              >
                Tutup Inspeksi
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default VerifikasiBerkas;

