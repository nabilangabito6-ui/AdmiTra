import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileUp, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Upload, 
  ArrowRight, 
  ArrowLeft, 
  FileCheck, 
  HelpCircle,
  File,
  ExternalLink,
  Loader2,
  Lock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RegistrationStepper from '../../components/common/RegistrationStepper';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

const checkImageQuality = (file) => {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      const maxDim = 500;
      const scale = Math.min(1, maxDim / Math.max(width, height));
      const w = Math.max(1, Math.round(width * scale));
      const h = Math.max(1, Math.round(height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        const isLowRes = Math.min(width, height) < 400 || Math.max(width, height) < 600;
        resolve({
          status: isLowRes ? 'kurang_jelas' : 'jelas',
          label: isLowRes ? 'Buram / Kurang Jelas' : 'Terbaca Jelas',
          detail: isLowRes
            ? `Resolusi gambar rendah (${width}×${height} px). Disarankan unggah ulang foto yang lebih jelas.`
            : `Resolusi baik (${width}×${height} px).`,
        });
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const { data } = ctx.getImageData(0, 0, w, h);
      const totalPixels = w * h;
      const gray = new Float32Array(totalPixels);

      let sumGray = 0;
      for (let i = 0; i < totalPixels; i++) {
        const idx = i * 4;
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        gray[i] = lum;
        sumGray += lum;
      }

      const meanGray = sumGray / totalPixels;
      let sumSqGray = 0;
      for (let i = 0; i < totalPixels; i++) {
        const diff = gray[i] - meanGray;
        sumSqGray += diff * diff;
      }
      const contrastStd = Math.sqrt(sumSqGray / totalPixels);

      let lapSum = 0;
      let lapSqSum = 0;
      let edgeCount = 0;
      let innerCount = 0;

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          const lap =
            4 * gray[i] -
            gray[i - 1] -
            gray[i + 1] -
            gray[i - w] -
            gray[i + w];
          lapSum += lap;
          lapSqSum += lap * lap;
          if (Math.abs(lap) > 15) edgeCount++;
          innerCount++;
        }
      }

      const lapMean = innerCount > 0 ? lapSum / innerCount : 0;
      const laplacianVar = innerCount > 0 ? lapSqSum / innerCount - lapMean * lapMean : 0;
      const edgeDensity = innerCount > 0 ? edgeCount / innerCount : 0;

      const isLowRes = Math.min(width, height) < 400 || Math.max(width, height) < 600;
      const isBlurry = laplacianVar < 80 || edgeDensity < 0.03;
      const isLowContrast = contrastStd < 20;

      const reasons = [];
      if (isLowRes) reasons.push(`resolusi rendah (${width}×${height} px)`);
      if (isBlurry) reasons.push('gambar terdeteksi buram / kurang tajam');
      if (isLowContrast) reasons.push('kontras gambar terlalu rendah');

      if (reasons.length === 0) {
        resolve({
          status: 'jelas',
          label: 'Terbaca Jelas',
          detail: `Resolusi ${width}×${height} px, ketajaman & kontras teks baik.`,
        });
      } else {
        resolve({
          status: 'kurang_jelas',
          label: 'Buram / Kurang Jelas',
          detail: `Terdeteksi ${reasons.join(', ')}. Disarankan unggah ulang foto yang lebih jelas.`,
        });
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({
        status: 'kurang_jelas',
        label: 'Buram / Kurang Jelas',
        detail: 'File gambar tidak dapat dibaca atau rusak. Silakan unggah ulang.',
      });
    };

    img.src = objectUrl;
  });
};

const UploadBerkas = () => {
  const { activePeserta, uploadBerkasFile, showToast } = useApp();
  const navigate = useNavigate();

  const [previewModal, setPreviewModal] = useState({ isOpen: false, title: '', file: null });
  const [uploadingKey, setUploadingKey] = useState(null);
  const [checkingKey, setCheckingKey] = useState(null);
  const [qualityChecks, setQualityChecks] = useState({});
  const [activeUploadDoc, setActiveUploadDoc] = useState(null);

  const fileInputRef = useRef(null);

  const jalur = activePeserta?.jalur ?? '';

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
      desc: 'Piagam kejuaraan resmi dari Kemendikbud, KONI, atau instansi terakreditasi (akademik/non-akademik).',
      formats: 'PDF, JPG, PNG (Maks. 5MB)',
      required: jalur === 'Prestasi',
      hidden: jalur !== 'Prestasi' && jalur !== '',
    },
    {
      key: 'kartuKip',
      title: 'Kartu KIP / Surat Keterangan Beasiswa',
      desc: 'Kartu Indonesia Pintar (KIP) aktif atau Surat Keterangan Penerima Beasiswa dari instansi berwenang.',
      formats: 'PDF, JPG, PNG (Maks. 5MB)',
      required: jalur === 'Beasiswa / KIP' || jalur === 'Beasiswa/KIP',
      hidden: jalur !== 'Beasiswa / KIP' && jalur !== 'Beasiswa/KIP' && jalur !== '',
    },
    {
      key: 'sktm',
      title: 'SKTM / Dokumen Afirmasi Yayasan',
      desc: 'SKTM yang diterbitkan Kelurahan/Desa atau sertifikat program afirmasi yayasan.',
      formats: 'PDF, JPG, PNG (Maks. 5MB)',
      required: jalur === 'Afirmasi Yayasan' || jalur === 'Afirmasi',
      hidden: jalur !== 'Afirmasi Yayasan' && jalur !== 'Afirmasi' && jalur !== '',
    },
  ].filter((spec) => !spec.hidden);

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

    const docKey = activeUploadDoc.key;
    const isImage = file.type.startsWith('image/') || /\.(jpe?g|png)$/i.test(file.name);

    if (isImage) {
      setCheckingKey(docKey);
      const qualityResult = await checkImageQuality(file);
      setQualityChecks((prev) => ({
        ...prev,
        [docKey]: { ...qualityResult, fileName: file.name },
      }));
      setCheckingKey(null);

      if (qualityResult.status === 'kurang_jelas') {
        showToast(`Kualitas gambar ${activeUploadDoc.title} kurang jelas. Pertimbangkan unggah ulang.`, 'warning');
      }
    } else {
      setQualityChecks((prev) => ({
        ...prev,
        [docKey]: {
          status: 'non_image',
          label: 'Dokumen PDF',
          detail: 'File PDF dipilih. Pastikan hasil pindai dokumen terbaca jelas.',
          fileName: file.name,
        },
      }));
    }

    setUploadingKey(docKey);
    try {
      await uploadBerkasFile(activePeserta?.id, docKey, file);
    } catch (err) {
      // Toast sudah ditampilkan di AppContext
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
    showToast('Seluruh dokumen telah tersimpan di cloud. Mengalihkan ke Status Verifikasi...');
    navigate('/peserta/status');
  };

  return (
    <div className="space-y-6">
      <RegistrationStepper currentStep={4} />

      {/* Hidden File Input */}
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
              Format dokumen harus terbaca jelas, tidak terpotong, dan tersimpan aman di Supabase Cloud Storage.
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
            <b>Penyimpanan Cloud (Supabase Storage):</b> Pilih berkas fisik dari perangkat Anda (PDF, JPG, atau PNG maksimal 5MB). Sistem otomatis memeriksa ketajaman gambar sebelum mengunggahnya ke cloud.
          </p>
        </div>

        {/* Privacy & Encryption Info Box */}
        <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <b>Perlindungan Privasi Data:</b> Dokumen kependudukan seperti <b>Kartu Keluarga (KK)</b> dan <b>Akta Kelahiran</b> hanya dapat diakses oleh pemilik akun dan panitia verifikator resmi.
          </p>
        </div>

        {/* Documents List */}
        <div className="space-y-4">
          {documentSpecs.map((spec) => {
            const currentDoc = activePeserta?.berkas?.[spec.key];
            const isUploaded = !!currentDoc;
            const isRejected = currentDoc?.status === 'Ditolak';
            const isUploading = uploadingKey === spec.key;
            const isChecking = checkingKey === spec.key;
            const qualityResult = qualityChecks[spec.key];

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

                    {/* Image Quality Check Result */}
                    {isChecking && (
                      <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800 font-medium">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600 shrink-0" />
                        <span>Mengecek kejelasan dan resolusi gambar...</span>
                      </div>
                    )}

                    {!isChecking && qualityResult && (
                      <div
                        className={`mt-2 p-2.5 rounded-xl border text-xs flex items-start gap-2 ${
                          qualityResult.status === 'jelas'
                            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                            : qualityResult.status === 'kurang_jelas'
                            ? 'bg-amber-50 border-amber-200 text-amber-900'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {qualityResult.status === 'jelas' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : qualityResult.status === 'kurang_jelas' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        ) : (
                          <FileText className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-bold">
                            Status Cek Kualitas ({qualityResult.fileName}): {qualityResult.label}
                          </p>
                          <p className="text-[11px] opacity-90">{qualityResult.detail}</p>
                        </div>
                      </div>
                    )}
                    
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
                        <span>Mengunggah ke Cloud...</span>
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
                <p className="text-[11px] text-slate-500">Diunggah: {previewModal.file?.tanggal || '-'}</p>
              </div>
            </div>
            <Badge status={previewModal.file?.status || 'Menunggu'} />
          </div>

          {/* Preview gambar langsung atau tautan PDF dari Supabase Storage */}
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50 text-center space-y-3">
            {previewModal.file?.url && /\.(jpe?g|png|webp)$/i.test(previewModal.file.nama || '') ? (
              <img
                src={previewModal.file.url}
                alt={previewModal.file.nama}
                className="max-h-72 mx-auto rounded-xl border border-slate-200 shadow-sm object-contain"
              />
            ) : (
              <div className="w-16 h-16 mx-auto rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                <FileCheck className="w-8 h-8" />
              </div>
            )}

            <h4 className="text-sm font-bold text-slate-800">Dokumen Tersimpan di Cloud Storage</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Berkas siap diverifikasi oleh panitia PPDB.
            </p>
            {previewModal.file?.url && (
              <a
                href={previewModal.file.url}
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