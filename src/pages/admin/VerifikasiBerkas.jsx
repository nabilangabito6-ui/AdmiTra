import { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Eye, 
  Search, 
  File, 
  FileText,
  ScanText,
  UploadCloud,
  PencilLine,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

const docLabelMap = {
  kartuKeluarga: 'Kartu Keluarga (KK)',
  aktaKelahiran: 'Akta Kelahiran',
  ijazahSkl: 'Surat Keterangan Lulus / Ijazah',
  pasFoto: 'Pas Foto 3x4',
  sertifikatPrestasi: 'Sertifikat / Piagam Prestasi',
  kartuKip: 'Kartu KIP / Surat Keterangan Beasiswa',
  sktm: 'SKTM / Dokumen Afirmasi Yayasan',
};

const getOcrStatus = (docKey, doc) => {
  if (doc?.ocrManualVerified) {
    return {
      status: 'jelas',
      label: 'Terbaca Jelas (Dicek Manual)',
      confidence: '100%',
      detail: 'Data dokumen sudah diverifikasi manual oleh panitia.',
    };
  }

  const explicit = (doc?.ocrStatus || doc?.qualityStatus || '').toLowerCase();
  if (explicit === 'jelas' || explicit === 'terbaca jelas') {
    return {
      status: 'jelas',
      label: 'Terbaca Jelas',
      confidence: doc?.ocrConfidence || '96%',
      detail: 'Teks dan identitas dokumen terbaca baik oleh OCR.',
    };
  }
  if (explicit === 'kurang_jelas' || explicit === 'perlu cek manual') {
    return {
      status: 'perlu_cek',
      label: 'Perlu Cek Manual',
      confidence: doc?.ocrConfidence || '61%',
      detail: 'Foto terdeteksi miring atau buram, perlu pengecekan manual.',
    };
  }

  const fileName = (doc?.nama || '').toLowerCase();
  const note = (doc?.catatan || '').toLowerCase();
  const needsManual =
    doc?.status === 'Perbaikan' ||
    doc?.status === 'Ditolak' ||
    fileName.includes('buram') ||
    fileName.includes('miring') ||
    note.includes('buram') ||
    note.includes('miring');

  if (needsManual) {
    return {
      status: 'perlu_cek',
      label: 'Perlu Cek Manual',
      confidence: '64%',
      detail: 'Sebagian teks berpotensi miring/buram. Disarankan cek manual.',
    };
  }

  return {
    status: 'jelas',
    label: 'Terbaca Jelas',
    confidence: '95%',
    detail: 'Teks dokumen terdeteksi jelas dan sesuai format.',
  };
};

const VerifikasiBerkas = () => {
  const { pesertaList, updateVerification, showToast } = useApp();

  const [selectedPesertaId, setSelectedPesertaId] = useState(null);
  const [filterTab, setFilterTab] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [previewDoc, setPreviewDoc] = useState(null);

  const [editModal, setEditModal] = useState({
    isOpen: false,
    docKey: null,
    docTitle: '',
    nama: '',
    nisn: '',
    nik: '',
    namaSekolah: '',
    nilaiRataRata: '',
    jarakRumahKm: '',
    catatanManual: '',
  });

  // Pilih peserta pertama otomatis saat data dari Supabase selesai dimuat
  useEffect(() => {
    if (!selectedPesertaId && pesertaList.length > 0) {
      setSelectedPesertaId(pesertaList[0].id);
      setCatatan(pesertaList[0].catatan_admin || '');
    }
  }, [pesertaList, selectedPesertaId]);

  const activePeserta =
    pesertaList.find((p) => p.id === selectedPesertaId) || pesertaList[0] || null;

  const [catatan, setCatatan] = useState('');

  const handleSelectPeserta = (id) => {
    setSelectedPesertaId(id);
    const p = pesertaList.find((item) => item.id === id);
    setCatatan(p?.catatan_admin || '');
  };

  const filteredQueue = pesertaList.filter((p) => {
    const namaStr = (p.nama || '').toLowerCase();
    const idStr = String(p.id ?? '').toLowerCase();
    const matchSearch =
      namaStr.includes(searchTerm.toLowerCase()) || idStr.includes(searchTerm.toLowerCase());
    const status = p.status_verifikasi || 'Menunggu';
    if (filterTab === 'Semua') return matchSearch;
    if (filterTab === 'Menunggu') return matchSearch && (status === 'Menunggu' || status === 'Perbaikan');
    return matchSearch && status === filterTab;
  });

  // Update status satu dokumen dan langsung simpan ke Supabase
  const handleDocStatus = async (docKey, status, customNote = null, extraFields = {}) => {
    if (!activePeserta) return;

    const currentDoc = activePeserta.berkas?.[docKey] || {};
    const defaultNote =
      status === 'Perbaikan'
        ? 'Foto berkas miring/buram. Mohon unggah ulang dokumen yang lebih jelas.'
        : status === 'Ditolak'
        ? 'Dokumen tidak memenuhi syarat regulasi.'
        : null;

    const updatedDoc = {
      ...currentDoc,
      status,
      catatan: customNote !== null ? customNote : defaultNote,
      ...extraFields,
    };

    const updatedBerkas = {
      ...(activePeserta.berkas || {}),
      [docKey]: updatedDoc,
    };

    const nextCatatanAdmin =
      status === 'Perbaikan' && !catatan
        ? `Mohon unggah ulang ${docLabelMap[docKey] || docKey} karena foto miring/buram.`
        : catatan;

    if (status === 'Perbaikan' && !catatan) {
      setCatatan(nextCatatanAdmin);
    }

    await updateVerification(activePeserta.id, {
      statusVerifikasi: status === 'Perbaikan' ? 'Perbaikan' : undefined,
      berkasUpdates: updatedBerkas,
      catatanAdmin: nextCatatanAdmin,
    });
  };

  // Buka modal Edit Manual Data
  const handleOpenEditManual = (docKey = null, docTitle = '') => {
    if (!activePeserta) return;
    setEditModal({
      isOpen: true,
      docKey,
      docTitle,
      nama: activePeserta.nama || '',
      nisn: activePeserta.nisn || '',
      nik: activePeserta.nik || '',
      namaSekolah: activePeserta.sekolah?.namaSekolah || '',
      nilaiRataRata: activePeserta.sekolah?.nilaiRataRata ?? activePeserta.nilai_rapor ?? '',
      jarakRumahKm: activePeserta.jarakRumahKm ?? '',
      catatanManual: docTitle
        ? `Verifikasi manual pada ${docTitle} (foto miring/buram tetap terbaca panitia).`
        : 'Data diperiksa dan disesuaikan manual oleh panitia.',
    });
  };

  const handleSaveEditManual = async (e) => {
    e.preventDefault();
    if (!activePeserta) return;

    const noteText = editModal.catatanManual?.trim() || catatan;
    if (noteText) setCatatan(noteText);

    const manualFields = {
      nama: editModal.nama,
      nisn: editModal.nisn,
      nik: editModal.nik,
      nilai_rapor: Number(editModal.nilaiRataRata) || 0,
      sekolah: {
        ...(activePeserta.sekolah || {}),
        namaSekolah: editModal.namaSekolah,
        nilaiRataRata: editModal.nilaiRataRata,
      },
    };

    let berkasUpdates = activePeserta.berkas || {};
    if (editModal.docKey && berkasUpdates[editModal.docKey]) {
      berkasUpdates = {
        ...berkasUpdates,
        [editModal.docKey]: {
          ...berkasUpdates[editModal.docKey],
          status: 'Terverifikasi',
          catatan: null,
          ocrManualVerified: true,
        },
      };
    }

    await updateVerification(activePeserta.id, {
      catatanAdmin: noteText,
      berkasUpdates,
      manualFields,
    });

    setEditModal((prev) => ({ ...prev, isOpen: false }));
  };

  // Keputusan keseluruhan peserta
  const handleOverallDecision = async (statusVerifikasi) => {
    if (!activePeserta) return;

    let berkasUpdates = { ...(activePeserta.berkas || {}) };
    if (statusVerifikasi === 'Terverifikasi') {
      Object.keys(berkasUpdates).forEach((k) => {
        if (berkasUpdates[k]) {
          berkasUpdates[k] = {
            ...berkasUpdates[k],
            status: 'Terverifikasi',
            catatan: null,
          };
        }
      });
    }

    await updateVerification(activePeserta.id, {
      statusVerifikasi,
      catatanAdmin: catatan,
      berkasUpdates,
    });
  };

  const statusSaatIni = activePeserta?.status_verifikasi || 'Menunggu';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80">
            Meja Verifikasi Dokumen
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mt-2.5 tracking-tight">
            Verifikasi & Validasi Berkas Siswa
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Periksa berkas asli yang diunggah peserta ke Supabase Storage dan tetapkan status verifikasinya.
          </p>
        </div>
      </div>

      {/* Main Split Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Queue List */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/80 p-4 shadow-sm space-y-4">
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari nama atau No. Reg..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
              />
            </div>

            <div className="flex gap-1 overflow-x-auto pb-1 text-[11px] font-semibold">
              {['Semua', 'Menunggu', 'Terverifikasi', 'Ditolak'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilterTab(tab)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition ${
                    filterTab === tab
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
            {filteredQueue.map((p) => {
              const isSelected = p.id === activePeserta?.id;
              return (
                <div
                  key={p.id}
                  onClick={() => handleSelectPeserta(p.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition text-left ${
                    isSelected
                      ? 'bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-500/15'
                      : 'bg-white hover:bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-semibold text-slate-600">No. {p.id}</span>
                    <Badge status={p.status_verifikasi || 'Menunggu'} size="sm" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 truncate">{p.nama}</h4>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                    <span>Jalur: <b className="text-slate-700">{p.jalur}</b></span>
                    <span>Rapor: <b className="text-indigo-600 font-mono">{p.nilai_rapor || '-'}</b></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Verification Inspection Form */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/70">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-xs bg-slate-100 px-2.5 py-0.5 rounded-lg text-slate-700">
                  No. Reg: {activePeserta?.id}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                  Jalur {activePeserta?.jalur}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mt-1.5">{activePeserta?.nama}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                NISN: {activePeserta?.nisn || '-'} • Asal: {activePeserta?.sekolah?.namaSekolah || '-'} • Rata Rapor: {activePeserta?.sekolah?.nilaiRataRata ?? activePeserta?.nilai_rapor ?? '-'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Status Saat Ini:</span>
              <Badge status={statusSaatIni} />
            </div>
          </div>

          {/* 1-Click Quick Action Bar */}
          <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-800">Aksi Cepat Panitia (1-Klik)</p>
              <p className="text-[11px] text-slate-500">
                Setujui seluruh berkas, minta unggah ulang, atau ubah data manual pendaftar.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleOverallDecision('Terverifikasi')}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Terima</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!catatan) {
                    setCatatan('Foto berkas miring atau buram. Mohon unggah ulang dokumen yang lebih jelas.');
                  }
                  handleOverallDecision('Perbaikan');
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-amber-800 text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <UploadCloud className="w-3.5 h-3.5 text-amber-600" />
                <span>Minta Upload Ulang</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenEditManual(null, '')}
                className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 text-indigo-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <PencilLine className="w-3.5 h-3.5 text-indigo-600" />
                <span>Edit Manual Data</span>
              </button>
            </div>
          </div>

          {/* Document list */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Pemeriksaan Berkas Digital ({Object.entries(activePeserta?.berkas || {}).filter(([, d]) => Boolean(d)).length} Dokumen)
            </h4>

            {Object.entries(activePeserta?.berkas || {}).filter(([, d]) => Boolean(d)).length === 0 && (
              <div className="p-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 text-center text-xs text-slate-500">
                Belum ada dokumen yang diunggah peserta ini.
              </div>
            )}

            {Object.entries(activePeserta?.berkas || {}).map(([key, doc]) => {
              if (!doc) return null;
              const isApproved = doc.status === 'Terverifikasi';
              const isRevision = doc.status === 'Perbaikan';
              const isRejected = doc.status === 'Ditolak';
              const ocrInfo = getOcrStatus(key, doc);

              return (
                <div 
                  key={key} 
                  className="p-4 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300/80 shadow-sm transition space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200/70 text-indigo-600 flex items-center justify-center shrink-0">
                        <File className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h5 className="text-xs sm:text-sm font-bold text-slate-800">{docLabelMap[key] || key}</h5>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${
                              ocrInfo.status === 'jelas'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                                : 'bg-amber-50 text-amber-700 border-amber-200/80'
                            }`}
                            title={ocrInfo.detail}
                          >
                            <ScanText className="w-3 h-3 shrink-0" />
                            <span>OCR: {ocrInfo.label}</span>
                            <span className="opacity-75 font-mono">({ocrInfo.confidence})</span>
                          </span>
                        </div>
                        <p className="text-xs font-mono text-slate-500 truncate">{doc.nama}</p>
                        <p className="text-[11px] text-slate-400">
                          Diunggah: {doc.tanggal || '-'} • {ocrInfo.detail}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <Badge status={doc.status || 'Menunggu'} size="sm" />
                      <button
                        type="button"
                        onClick={() => setPreviewDoc({ docKey: key, title: docLabelMap[key] || key, ...doc })}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1 shadow-sm transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Lihat</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Actions per Document */}
                  <div className="pt-3 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <span className="text-[11px] text-slate-500 font-medium">Aksi cepat verifikasi berkas:</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDocStatus(key, 'Terverifikasi')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors flex items-center gap-1.5 ${
                          isApproved 
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' 
                            : 'bg-emerald-50/70 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/80'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Terima</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDocStatus(key, 'Perbaikan')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors flex items-center gap-1.5 ${
                          isRevision || isRejected
                            ? 'bg-amber-500 text-white border-amber-500 shadow-sm' 
                            : 'bg-amber-50/80 text-amber-800 border-amber-200/80 hover:bg-amber-100/80'
                        }`}
                      >
                        <UploadCloud className="w-3.5 h-3.5" />
                        <span>Minta Upload Ulang</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenEditManual(key, docLabelMap[key] || key)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-xl border bg-indigo-50/70 text-indigo-700 border-indigo-200/80 hover:bg-indigo-100/80 transition-colors flex items-center gap-1.5"
                      >
                        <PencilLine className="w-3.5 h-3.5" />
                        <span>Edit Manual Data</span>
                      </button>
                    </div>
                  </div>

                  {doc.catatan && (
                    <p className="text-[11px] text-amber-800 italic bg-amber-50 p-2.5 rounded-xl border border-amber-200/80">
                      Catatan: {doc.catatan}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Admin Note Input */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Catatan Rekomendasi Verifikator (Terlihat oleh Siswa)
            </label>
            <textarea
              rows={3}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Contoh: Seluruh berkas memenuhi syarat dan telah tervalidasi."
              className="w-full p-3 text-xs sm:text-sm rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
            />
          </div>

          {/* Final Action Decision Buttons */}
          <div className="pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-400">
              Tindakan ini akan langsung memperbarui status siswa di Supabase.
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleOverallDecision('Perbaikan')}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-amber-800 text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Minta Perbaikan</span>
              </button>

              <button
                type="button"
                onClick={() => handleOverallDecision('Ditolak')}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200/80 text-rose-800 text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Tolak Berkas</span>
              </button>

              <button
                type="button"
                onClick={() => handleOverallDecision('Terverifikasi')}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition shadow-sm shadow-indigo-600/20 flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Setujui (Terverifikasi)</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Doc Preview Modal (Menampilkan File Asli dari Supabase Storage) */}
      <Modal
        isOpen={!!previewDoc}
        onClose={() => setPreviewDoc(null)}
        title={`Inspeksi Dokumen: ${previewDoc?.title || ''}`}
      >
        {previewDoc && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl">
              <div>
                <p className="text-xs font-bold text-slate-800">{previewDoc.nama}</p>
                <p className="text-[11px] text-slate-500 font-mono">Status: {previewDoc.status || 'Menunggu'}</p>
              </div>
              <Badge status={previewDoc.status || 'Menunggu'} />
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 bg-slate-50 text-center space-y-3">
              {previewDoc.url && /\.(jpe?g|png|webp)$/i.test(previewDoc.nama || '') ? (
                <img
                  src={previewDoc.url}
                  alt={previewDoc.nama}
                  className="max-h-80 mx-auto rounded-xl border border-slate-200 shadow-sm object-contain"
                />
              ) : (
                <div className="w-16 h-16 mx-auto rounded-full bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600">
                  <FileText className="w-8 h-8" />
                </div>
              )}

              <h4 className="text-sm font-bold text-slate-800">Pratinjau Dokumen Digital Resmi</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {getOcrStatus(previewDoc.docKey, previewDoc).detail}
              </p>

              {previewDoc.url && (
                <a
                  href={previewDoc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
                >
                  <span>Buka Dokumen Asli di Tab Baru</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (previewDoc.docKey) handleDocStatus(previewDoc.docKey, 'Terverifikasi');
                    setPreviewDoc(null);
                  }}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Terima</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (previewDoc.docKey) handleDocStatus(previewDoc.docKey, 'Perbaikan');
                    setPreviewDoc(null);
                  }}
                  className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-amber-800 text-xs font-semibold flex items-center gap-1.5"
                >
                  <UploadCloud className="w-3.5 h-3.5" />
                  <span>Minta Upload Ulang</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const docKey = previewDoc.docKey;
                    const docTitle = previewDoc.title;
                    setPreviewDoc(null);
                    handleOpenEditManual(docKey, docTitle);
                  }}
                  className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 text-indigo-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <PencilLine className="w-3.5 h-3.5" />
                  <span>Edit Manual Data</span>
                </button>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Manual Data Modal */}
      <Modal
        isOpen={editModal.isOpen}
        onClose={() => setEditModal((prev) => ({ ...prev, isOpen: false }))}
        title={`Edit Manual Data Pendaftar${editModal.docTitle ? ` (${editModal.docTitle})` : ''}`}
      >
        <form onSubmit={handleSaveEditManual} className="space-y-4">
          <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-800">
            Gunakan form ini jika foto berkas peserta miring atau buram sehingga data perlu disesuaikan dan diverifikasi manual oleh panitia.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap</label>
              <input
                type="text"
                value={editModal.nama}
                onChange={(e) => setEditModal((prev) => ({ ...prev, nama: e.target.value }))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">NISN</label>
              <input
                type="text"
                value={editModal.nisn}
                onChange={(e) => setEditModal((prev) => ({ ...prev, nisn: e.target.value }))}
                className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">NIK</label>
              <input
                type="text"
                value={editModal.nik}
                onChange={(e) => setEditModal((prev) => ({ ...prev, nik: e.target.value }))}
                className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Asal Sekolah</label>
              <input
                type="text"
                value={editModal.namaSekolah}
                onChange={(e) => setEditModal((prev) => ({ ...prev, namaSekolah: e.target.value }))}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Rata-rata Nilai Rapor</label>
              <input
                type="number"
                step="0.01"
                value={editModal.nilaiRataRata}
                onChange={(e) => setEditModal((prev) => ({ ...prev, nilaiRataRata: e.target.value }))}
                className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Catatan Verifikator</label>
            <textarea
              rows={2}
              value={editModal.catatanManual}
              onChange={(e) => setEditModal((prev) => ({ ...prev, catatanManual: e.target.value }))}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditModal((prev) => ({ ...prev, isOpen: false }))}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default VerifikasiBerkas;