import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileUp, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Trash2, 
  Upload, 
  ArrowRight, 
  ArrowLeft, 
  FileCheck, 
  HelpCircle,
  File,
  ExternalLink,
  Loader2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SERVER_STATIC_URL } from '../../services/api';
import RegistrationStepper from '../../components/common/RegistrationStepper';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

const UploadBerkas = () => {
  const { activePeserta, uploadBerkasFile, updatePesertaProfile, showToast } = useApp();
  const navigate = useNavigate();

  const [previewModal, setPreviewModal] = useState({ isOpen: false, title: '', file: null });
  const [uploadingKey, setUploadingKey] = useState(null);
  const [activeUploadDoc, setActiveUploadDoc] = useState(null);

  const fileInputRef = useRef(null);

  const documentSpecs = [
    {
      key: 'kartuKeluarga',
      title: 'Kartu Keluarga (KK)',
      desc: 'Scan Kartu Keluarga asli (diterbitkan minimal 1 tahun sebelum tanggal pendaftaran).',
      formats: 'PDF, JPG, PNG (Maks. 5MB)',
      required: true,
    },
    {
      key: 'aktaKelahiran',
      title: 'Akta Kelahiran',
      desc: 'Scan Akta Kelahiran resmi dari Dinas Kependudukan & Catatan Sipil.',
      formats: 'PDF, JPG, PNG (Maks. 5MB)',
      required: true,
    },
    {
      key: 'ijazahSkl',
      title: 'Surat Keterangan Lulus (SKL) / Ijazah',
      desc: 'Scan SKL atau Ijazah SMP dengan nilai dan stempel basah kepala sekolah.',
      formats: 'PDF, JPG, PNG (Maks. 5MB)',
      required: true,
    },
    {
      key: 'pasFoto',
      title: 'Pas Foto Formal (3x4)',
      desc: 'Foto berwarna terbaru mengenakan seragam SMP dengan latar belakang merah atau biru.',
      formats: 'JPG, PNG (Maks. 5MB)',
      required: true,
    },
    {
      key: 'sertifikatPrestasi',
      title: 'Sertifikat / Piagam Prestasi',
      desc: 'Piagam kejuaraan resmi dari Kemendikbud, KONI, atau instansi terakreditasi.',
      formats: 'PDF, JPG, PNG (Maks. 5MB)',
      required: activePeserta?.jalur === 'Prestasi',
    },
  ];

  const handleTriggerFilePicker = (docKey, docTitle) => {
    setActiveUploadDoc({ key: docKey, title: docTitle });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file || !activeUploadDoc) return;

    setUploadingKey(activeUploadDoc.key);
    try {
      await uploadBerkasFile(activePeserta.id, activeUploadDoc.key, file);
    } catch (err) {
      // toast shown in context
    } finally {
      setUploadingKey(null);
    }
  };

  // Helper fallback simulation if user wants instant sample
  const handleSimulateQuickUpload = async (key, title) => {
    setUploadingKey(key);
    try {
      // Create a dummy text/pdf blob
      const dummyBlob = new Blob([`Berkas resmi PPDB untuk ${title} peserta ${activePeserta?.nama}`], { type: 'application/pdf' });
      const dummyFile = new window.File([dummyBlob], `${key}_${activePeserta?.nama?.replace(/\s+/g, '')}.pdf`, { type: 'application/pdf' });
      await uploadBerkasFile(activePeserta.id, key, dummyFile);
    } catch (err) {
      // Fallback local update
      const newBerkas = {
        ...(activePeserta?.berkas || {}),
        [key]: {
          nama: `${title.replace(/\s+/g, '_')}.pdf`,
          status: 'Menunggu',
          tanggal: new Date().toISOString().split('T')[0],
          url: '/uploads/sample_doc.txt',
          catatan: null,
        }
      };
      updatePesertaProfile({ berkas: newBerkas, statusVerifikasi: 'Menunggu' });
    } finally {
      setUploadingKey(null);
    }
  };

  const handleOpenPreview = (title, doc) => {
    setPreviewModal({
      isOpen: true,
      title,
      file: doc,
    });
  };

  const handleFinalSubmit = () => {
    showToast('Seluruh dokumen telah tersimpan di server. Mengalihkan ke Status Verifikasi...');
    navigate('/peserta/status');
  };

  return (
    <div className="space-y-6">
      <RegistrationStepper currentStep={4} />

      {/* Hidden File Input for Multer Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.jpg,.jpeg,.png"
        className="hidden"
      />

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="pb-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Unggah Berkas Persyaratan Digital</h3>
            <p className="text-xs text-slate-500">
              Format dokumen harus terbaca jelas, tidak terpotong, dan tersimpan aman di server Multer.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 self-start sm:self-auto">
            Jalur Terpilih: {activePeserta?.jalur}
          </span>
        </div>

        {/* Notice Info Box */}
        <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200 text-xs text-teal-900 flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <b>Backend File Upload (Multer):</b> Anda dapat memilih berkas fisik dari komputer Anda (PDF/JPG/PNG max 5MB). File akan langsung dikirim dan disimpan di folder <code>server/uploads/</code> backend.
          </p>
        </div>

        {/* Documents List */}
        <div className="space-y-4">
          {documentSpecs.map((spec) => {
            const currentDoc = activePeserta?.berkas?.[spec.key];
            const isUploaded = !!currentDoc;
            const isRejected = currentDoc?.status === 'Ditolak';
            const isUploading = uploadingKey === spec.key;

            return (
              <div 
                key={spec.key} 
                className={`p-5 rounded-2xl border transition-all ${
                  isRejected 
                    ? 'bg-rose-50/40 border-rose-300 ring-1 ring-rose-300'
                    : isUploaded
                    ? 'bg-white border-slate-200 hover:border-teal-300'
                    : 'bg-slate-50/50 border-dashed border-slate-300 hover:border-teal-400'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-800">{spec.title}</h4>
                      {spec.required && (
                        <span className="text-[10px] font-bold uppercase bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded border border-rose-200">
                          Wajib
                        </span>
                      )}
                      {currentDoc && (
                        <Badge status={currentDoc.status} size="sm" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{spec.desc}</p>
                    <p className="text-[11px] text-slate-400 font-mono">Format: {spec.formats}</p>
                    
                    {/* Rejection Note */}
                    {isRejected && (
                      <div className="mt-2.5 p-3 rounded-xl bg-rose-100/70 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">Catatan Verifikator:</p>
                          <p>{currentDoc?.catatan || 'Dokumen belum memenuhi kriteria keabsahan.'}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions & File State */}
                  <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                    {isUploading ? (
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
                        <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
                        <span>Mengunggah ke Server...</span>
                      </div>
                    ) : isUploaded ? (
                      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                        <div className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-700 truncate max-w-[200px]" title={currentDoc.nama}>
                          {currentDoc.nama}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleOpenPreview(spec.title, currentDoc)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Pratinjau</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTriggerFilePicker(spec.key, spec.title)}
                          className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800 text-xs font-semibold flex items-center gap-1.5 transition"
                        >
                          <FileUp className="w-3.5 h-3.5 text-teal-600" />
                          <span>Ganti File</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTriggerFilePicker(spec.key, spec.title)}
                          className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Pilih & Unggah File</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSimulateQuickUpload(spec.key, spec.title)}
                          className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold"
                          title="Unggah contoh berkas otomatis"
                        >
                          Sample
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/peserta/sekolah')}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Data Sekolah</span>
          </button>

          <button
            type="button"
            onClick={handleFinalSubmit}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 transition"
          >
            <span>Finalisasi & Cek Status Verifikasi</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Document Preview Modal */}
      <Modal
        isOpen={previewModal.isOpen}
        onClose={() => setPreviewModal({ isOpen: false, title: '', file: null })}
        title={`Pratinjau Dokumen: ${previewModal.title}`}
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold">
                <File className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">{previewModal.file?.nama}</p>
                <p className="text-[11px] text-slate-500">Diunggah: {previewModal.file?.tanggal || '2025-01-10'}</p>
              </div>
            </div>
            <Badge status={previewModal.file?.status || 'Menunggu'} />
          </div>

          {/* Visual simulation / real URL link of doc preview */}
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 bg-slate-50 text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
              <FileCheck className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-bold text-slate-800">Dokumen Berhasil Disimpan di Server Backend</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              File tersimpan di direktori server multer: <code className="bg-slate-200 px-1 py-0.5 rounded text-[11px]">{previewModal.file?.url || '/uploads/'}</code>
            </p>
            {previewModal.file?.url && (
              <a
                href={`${SERVER_STATIC_URL}${previewModal.file.url}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition"
              >
                <span>Buka Dokumen Asli di Tab Baru</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setPreviewModal({ isOpen: false, title: '', file: null })}
              className="px-5 py-2 rounded-xl bg-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-300 transition"
            >
              Tutup Pratinjau
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default UploadBerkas;
