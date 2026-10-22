import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Save, GraduationCap, Award, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RegistrationStepper from '../../components/common/RegistrationStepper';

const DataSekolah = () => {
  const { activePeserta, updatePesertaProfile } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    namaSekolah: '',
    npsn: '',
    statusSekolah: 'Negeri',
    alamatSekolah: '',
    tahunLulus: '2024',
    noIjazah: '',
    nilaiRataRata: 85.0,
    nilaiUjian: 85.0,
    prestasi: ''
  });

  useEffect(() => {
    if (activePeserta?.sekolah) {
      setFormData({
        namaSekolah: activePeserta.sekolah.namaSekolah || '',
        npsn: activePeserta.sekolah.npsn || '',
        statusSekolah: activePeserta.sekolah.statusSekolah || 'Negeri',
        alamatSekolah: activePeserta.sekolah.alamatSekolah || '',
        tahunLulus: activePeserta.sekolah.tahunLulus || '2024',
        noIjazah: activePeserta.sekolah.noIjazah || '',
        nilaiRataRata: activePeserta.sekolah.nilaiRataRata || 85.0,
        nilaiUjian: activePeserta.sekolah.nilaiUjian || 85.0,
        prestasi: activePeserta.sekolah.prestasi || ''
      });
    }
  }, [activePeserta]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    updatePesertaProfile({ sekolah: formData });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePesertaProfile({ sekolah: formData });
    navigate('/peserta/berkas');
  };

  return (
    <div className="space-y-6">
      <RegistrationStepper currentStep={3} />

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-8">
        
        {/* Section: Asal Sekolah */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">1. Data Sekolah Asal (SMP / MTs / Sederajat)</h3>
              <p className="text-xs text-slate-400">Informasi sekolah tingkat sebelumnya tempat peserta didik lulus.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Nama Asal Sekolah <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="namaSekolah"
                required
                value={formData.namaSekolah}
                onChange={handleChange}
                placeholder="Contoh: SMP Negeri 1 Jakarta"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                NPSN Sekolah <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="npsn"
                required
                value={formData.npsn}
                onChange={handleChange}
                placeholder="8 Digit NPSN"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Status Sekolah <span className="text-rose-500">*</span>
              </label>
              <select
                name="statusSekolah"
                value={formData.statusSekolah}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="Negeri">Negeri</option>
                <option value="Swasta">Swasta</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Tahun Lulus <span className="text-rose-500">*</span>
              </label>
              <select
                name="tahunLulus"
                value={formData.tahunLulus}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-mono"
              >
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Nomor Ijazah / SKL <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="noIjazah"
                required
                value={formData.noIjazah}
                onChange={handleChange}
                placeholder="DN-01/D-SMP/24/xxxxx"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-mono"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Alamat Asal Sekolah
              </label>
              <input
                type="text"
                name="alamatSekolah"
                value={formData.alamatSekolah}
                onChange={handleChange}
                placeholder="Jl. Pendidikan No. ..., Kota ..."
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Section: Nilai Akademik & Prestasi */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">2. Nilai Rapor & Portofolio Prestasi</h3>
              <p className="text-xs text-slate-400">Nilai akan diverifikasi silang dengan Surat Keterangan Lulus (SKL) / Rapor asli.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Rata-Rata Nilai Rapor (Semester 1-5) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                name="nilaiRataRata"
                required
                value={formData.nilaiRataRata}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-mono font-bold"
              />
              <p className="text-[11px] text-slate-400 mt-1">Skala 0 - 100 (Contoh: 88.50)</p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Nilai Ujian Sekolah / Asesmen <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                name="nilaiUjian"
                required
                value={formData.nilaiUjian}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 font-mono font-bold"
              />
              <p className="text-[11px] text-slate-400 mt-1">Skala 0 - 100 (Contoh: 89.00)</p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Prestasi Tertinggi (Bila Ada)
              </label>
              <input
                type="text"
                name="prestasi"
                value={formData.prestasi}
                onChange={handleChange}
                placeholder="Contoh: Juara 1 OSN Matematika Kota"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
              <p className="text-[11px] text-slate-400 mt-1">Wajib sertakan sertifikat di tahap 4</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Buttons */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate('/peserta/orang-tua')}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
            >
              <Save className="w-4 h-4 text-slate-500" />
              <span>Simpan Draf</span>
            </button>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 transition"
          >
            <span>Simpan & Lanjut ke Upload Berkas</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </form>
    </div>
  );
};

export default DataSekolah;

