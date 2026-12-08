import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Save, CheckCircle2, User, MapPin, Sparkles, BrainCircuit, Compass, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import RegistrationStepper from '../../components/common/RegistrationStepper';

const Biodata = () => {
  const { activePeserta, updatePesertaProfile } = useApp();
  const navigate = useNavigate();

  const [aiRec, setAiRec] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  const [formData, setFormData] = useState({
    nama: '',
    nisn: '',
    nik: '',
    email: '',
    noHp: '',
    jenisKelamin: 'Laki-laki',
    tempatLahir: '',
    tanggalLahir: '',
    agama: 'Islam',
    alamat: '',
    kelurahan: '',
    kecamatan: '',
    kota: '',
    provinsi: '',
    kodePos: '',
    jarakRumahKm: 1.2,
    jalur: 'Zonasi',
    pilihanJurusan1: 'MIPA (Matematika & IPA)',
    pilihanJurusan2: 'IPS (Ilmu Pengetahuan Sosial)',
  });

  useEffect(() => {
    if (activePeserta) {
      setFormData({
        nama: activePeserta.nama || '',
        nisn: activePeserta.nisn || '',
        nik: activePeserta.nik || '',
        email: activePeserta.email || '',
        noHp: activePeserta.noHp || '',
        jenisKelamin: activePeserta.jenisKelamin || 'Laki-laki',
        tempatLahir: activePeserta.tempatLahir || '',
        tanggalLahir: activePeserta.tanggalLahir || '',
        agama: activePeserta.agama || 'Islam',
        alamat: activePeserta.alamat || '',
        kelurahan: activePeserta.kelurahan || '',
        kecamatan: activePeserta.kecamatan || '',
        kota: activePeserta.kota || '',
        provinsi: activePeserta.provinsi || '',
        kodePos: activePeserta.kodePos || '',
        jarakRumahKm: activePeserta.jarakRumahKm || 1.2,
        jalur: activePeserta.jalur || 'Zonasi',
        pilihanJurusan1: activePeserta.pilihanJurusan1 || 'MIPA (Matematika & IPA)',
        pilihanJurusan2: activePeserta.pilihanJurusan2 || 'IPS (Ilmu Pengetahuan Sosial)',
      });
    }
  }, [activePeserta]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  /**
   * Pemetaan formData → kolom Supabase yang tersedia.
   * Kolom tabel: id, nisn, nama, jalur, status_verifikasi, nilai_rapor,
   *              created_at, nik, email, no_hp, catatan_admin,
   *              status_seleksi, ranking, skor_akhir
   *
   * Field UI lain (jenisKelamin, tempatLahir, alamat, dst.) belum ada
   * kolomnya di Supabase, sehingga tidak dikirim agar tidak menyebabkan error.
   */
  const toSupabasePayload = (fd) => ({
    nisn:  fd.nisn  || '',
    nik:   fd.nik   || '',
    nama:  fd.nama  || '',
    email: fd.email || '',
    no_hp: fd.noHp  || '',
    jalur: fd.jalur || 'Zonasi',
  });

  const handleSaveDraft = (e) => {
    e.preventDefault();
    updatePesertaProfile(toSupabasePayload(formData));
  };

  const handleRunNaiveBayes = async () => {
    setAiLoading(true);
    try {
      const res = await api.science.recommendJalur({
        nilaiRapor: activePeserta?.sekolah?.nilaiRataRata || 85.0,
        jarakRumahKm: formData.jarakRumahKm || 1.5,
        punyaPrestasi: Boolean(activePeserta?.sekolah?.prestasi && activePeserta?.sekolah?.prestasi !== '-'),
        punyaKip: activePeserta?.jalur === 'Afirmasi' || Boolean(activePeserta?.sekolah?.prestasi?.includes('KIP')),
        pindahTugas: activePeserta?.jalur === 'Perpindahan Tugas'
      });
      if (res.success) {
        setAiRec(res.result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const applyRecommendedJalur = (jalurName) => {
    setFormData(prev => ({ ...prev, jalur: jalurName }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePesertaProfile(formData);
    navigate('/peserta/orang-tua');
  };

  return (
    <div className="space-y-6">
      <RegistrationStepper currentStep={1} />

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-8">
        
        {/* Section 1: Identitas Pribadi */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">1. Identitas Pribadi Calon Siswa</h3>
              <p className="text-xs text-slate-400">Pastikan data sesuai dengan Akta Kelahiran dan Kartu Keluarga.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                NISN <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nisn"
                required
                value={formData.nisn}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                NIK Calon Siswa <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nik"
                required
                value={formData.nik}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-mono"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Nama Lengkap <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nama"
                required
                value={formData.nama}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Jenis Kelamin <span className="text-rose-500">*</span>
              </label>
              <select
                name="jenisKelamin"
                value={formData.jenisKelamin}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Tempat Lahir <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="tempatLahir"
                required
                value={formData.tempatLahir}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Tanggal Lahir <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                name="tanggalLahir"
                required
                value={formData.tanggalLahir}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Agama <span className="text-rose-500">*</span>
              </label>
              <select
                name="agama"
                value={formData.agama}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="Islam">Islam</option>
                <option value="Kristen">Kristen</option>
                <option value="Katolik">Katolik</option>
                <option value="Hindu">Hindu</option>
                <option value="Buddha">Buddha</option>
                <option value="Konghucu">Konghucu</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Aktif <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                No. HP / WhatsApp <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                name="noHp"
                required
                value={formData.noHp}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Alamat & Domisili */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">2. Alamat Domisili Sesuai Kartu Keluarga</h3>
              <p className="text-xs text-slate-400">Digunakan untuk verifikasi pemenuhan kriteria Zonasi.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Alamat Lengkap (Jalan, Nomor, RT/RW) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="alamat"
                required
                value={formData.alamat}
                onChange={handleChange}
                placeholder="Contoh: Jl. Merdeka No. 45, RT 03/RW 02"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Kelurahan / Desa <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="kelurahan"
                value={formData.kelurahan}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Kecamatan <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="kecamatan"
                value={formData.kecamatan}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Kabupaten / Kota <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="kota"
                value={formData.kota}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Provinsi <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="provinsi"
                value={formData.provinsi}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Kode Pos
              </label>
              <input
                type="text"
                name="kodePos"
                value={formData.kodePos}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Estimasi Jarak ke Sekolah (KM) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                step="0.1"
                name="jarakRumahKm"
                value={formData.jarakRumahKm}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Jalur & Pilihan Jurusan */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">3. Jalur & Pilihan Peminatan Jurusan</h3>
              <p className="text-xs text-slate-400">Pilih jalur pendaftaran utama serta peminatan program studi.</p>
            </div>
          </div>

          {/* AI Naive Bayes Track Advisor */}
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-teal-600 text-white">
                  <BrainCircuit className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800">
                    Sistem Rekomendasi Jalur Cerdas (AI Naive Bayes)
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Analisis probabilistik multi-variabel (nilai, prestasi, jarak {formData.jarakRumahKm} km) untuk menentukan peluang terbaik.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRunNaiveBayes}
                disabled={aiLoading}
                className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiLoading ? 'Mengkalkulasi...' : 'Analisis Jalur Terbaik'}</span>
              </button>
            </div>

            {aiRec && (
              <div className="pt-3 border-t border-teal-200/60 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-600">Rekomendasi Utama:</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-600 text-white font-bold text-xs">
                      Jalur {aiRec.recommendedJalur}
                    </span>
                    <span className="text-xs font-mono font-bold text-teal-700">
                      ({aiRec.confidence}% Confidence)
                    </span>
                  </div>

                  {formData.jalur !== aiRec.recommendedJalur && (
                    <button
                      type="button"
                      onClick={() => applyRecommendedJalur(aiRec.recommendedJalur)}
                      className="px-2.5 py-1 rounded-lg bg-white border border-teal-300 hover:bg-teal-50 text-teal-800 text-[11px] font-bold transition flex items-center gap-1"
                    >
                      <Check className="w-3 h-3 text-teal-600" />
                      <span>Terapkan Jalur {aiRec.recommendedJalur}</span>
                    </button>
                  )}
                </div>

                {/* Probability Distribution */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {Object.entries(aiRec.probabilities).map(([track, prob]) => (
                    <div key={track} className={`p-2 rounded-xl border ${track === aiRec.recommendedJalur ? 'bg-white border-teal-400 font-bold' : 'bg-white/60 border-slate-200 text-slate-600'}`}>
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="truncate">{track}</span>
                        <span className="font-mono text-teal-700">{prob}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reasoning bullet points */}
                <div className="text-[11px] text-slate-600 bg-white/70 p-2.5 rounded-xl border border-slate-200/60">
                  <p className="font-semibold text-slate-700 mb-1">Rasional Model Naive Bayes:</p>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-600">
                    {aiRec.reasons.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Jalur Pendaftaran <span className="text-rose-500">*</span>
              </label>
              <select
                name="jalur"
                value={formData.jalur}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-semibold"
              >
                <option value="Zonasi">Jalur Reguler (Tes Akademik & Wawancara)</option>
                <option value="Prestasi">Jalur Prestasi (Nilai Rapor & Piagam)</option>
                <option value="Afirmasi">Jalur Beasiswa / KIP & Afirmasi</option>
                <option value="Perpindahan Tugas">Jalur Khusus (Tahfidz / Program Unggulan Yayasan)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Pilihan Peminatan 1 <span className="text-rose-500">*</span>
              </label>
              <select
                name="pilihanJurusan1"
                value={formData.pilihanJurusan1}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="MIPA (Matematika & IPA)">MIPA (Matematika & IPA)</option>
                <option value="IPS (Ilmu Pengetahuan Sosial)">IPS (Ilmu Pengetahuan Sosial)</option>
                <option value="Bahasa & Budaya">Bahasa & Budaya</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Pilihan Peminatan 2 (Cadangan)
              </label>
              <select
                name="pilihanJurusan2"
                value={formData.pilihanJurusan2}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="IPS (Ilmu Pengetahuan Sosial)">IPS (Ilmu Pengetahuan Sosial)</option>
                <option value="MIPA (Matematika & IPA)">MIPA (Matematika & IPA)</option>
                <option value="Bahasa & Budaya">Bahasa & Budaya</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
          >
            <Save className="w-4 h-4 text-slate-500" />
            <span>Simpan Sebagai Draf</span>
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 transition"
          >
            <span>Simpan & Lanjut ke Data Orang Tua</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </form>
    </div>
  );
};

export default Biodata;

