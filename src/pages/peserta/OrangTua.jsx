import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Save, Users, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import RegistrationStepper from '../../components/common/RegistrationStepper';

const OrangTua = () => {
  const { activePeserta, updatePesertaProfile } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    namaAyah: '',
    pekerjaanAyah: 'Karyawan Swasta',
    penghasilanAyah: 'Rp 5.000.000 - Rp 10.000.000',
    noHpAyah: '',
    namaIbu: '',
    pekerjaanIbu: 'Ibu Rumah Tangga',
    penghasilanIbu: 'Tidak Ada',
    noHpIbu: '',
    namaWali: '-',
    hubunganWali: '-',
    alamatWali: '-'
  });

  useEffect(() => {
    if (activePeserta?.orangTua) {
      setFormData({
        namaAyah: activePeserta.orangTua.namaAyah || '',
        pekerjaanAyah: activePeserta.orangTua.pekerjaanAyah || 'Karyawan Swasta',
        penghasilanAyah: activePeserta.orangTua.penghasilanAyah || 'Rp 5.000.000 - Rp 10.000.000',
        noHpAyah: activePeserta.orangTua.noHpAyah || '',
        namaIbu: activePeserta.orangTua.namaIbu || '',
        pekerjaanIbu: activePeserta.orangTua.pekerjaanIbu || 'Ibu Rumah Tangga',
        penghasilanIbu: activePeserta.orangTua.penghasilanIbu || 'Tidak Ada',
        noHpIbu: activePeserta.orangTua.noHpIbu || '',
        namaWali: activePeserta.orangTua.namaWali || '-',
        hubunganWali: activePeserta.orangTua.hubunganWali || '-',
        alamatWali: activePeserta.orangTua.alamatWali || '-'
      });
    }
  }, [activePeserta]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    updatePesertaProfile({ orangTua: formData });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePesertaProfile({ orangTua: formData });
    navigate('/peserta/sekolah');
  };

  return (
    <div className="space-y-6">
      <RegistrationStepper currentStep={2} />

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-8">
        
        {/* Section: Data Ayah Kandung */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">1. Data Ayah Kandung</h3>
              <p className="text-xs text-slate-400">Identitas ayah calon peserta didik baru.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Nama Lengkap Ayah <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="namaAyah"
                required
                value={formData.namaAyah}
                onChange={handleChange}
                placeholder="Nama lengkap sesuai KK"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Pekerjaan Ayah <span className="text-rose-500">*</span>
              </label>
              <select
                name="pekerjaanAyah"
                value={formData.pekerjaanAyah}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="PNS / TNI / POLRI">PNS / TNI / POLRI</option>
                <option value="Karyawan BUMN">Karyawan BUMN</option>
                <option value="Karyawan Swasta">Karyawan Swasta</option>
                <option value="Wiraswasta / Pedagang">Wiraswasta / Pedagang</option>
                <option value="Buruh / Petani / Nelayan">Buruh / Petani / Nelayan</option>
                <option value="Pensiunan">Pensiunan</option>
                <option value="Tidak Bekerja / Meninggal Dunia">Tidak Bekerja / Meninggal Dunia</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Penghasilan Bulanan <span className="text-rose-500">*</span>
              </label>
              <select
                name="penghasilanAyah"
                value={formData.penghasilanAyah}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="< Rp 1.500.000">&lt; Rp 1.500.000</option>
                <option value="Rp 1.500.000 - Rp 3.000.000">Rp 1.500.000 - Rp 3.000.000</option>
                <option value="Rp 3.000.000 - Rp 5.000.000">Rp 3.000.000 - Rp 5.000.000</option>
                <option value="Rp 5.000.000 - Rp 10.000.000">Rp 5.000.000 - Rp 10.000.000</option>
                <option value="> Rp 10.000.000">&gt; Rp 10.000.000</option>
                <option value="Tidak Berpenghasilan">Tidak Berpenghasilan</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                No. Telepon / WhatsApp Ayah <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                name="noHpAyah"
                required
                value={formData.noHpAyah}
                onChange={handleChange}
                placeholder="0812xxxxxxxx"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Section: Data Ibu Kandung */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">2. Data Ibu Kandung</h3>
              <p className="text-xs text-slate-400">Identitas ibu calon peserta didik baru.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Nama Lengkap Ibu <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="namaIbu"
                required
                value={formData.namaIbu}
                onChange={handleChange}
                placeholder="Nama lengkap sesuai KK"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Pekerjaan Ibu <span className="text-rose-500">*</span>
              </label>
              <select
                name="pekerjaanIbu"
                value={formData.pekerjaanIbu}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="Ibu Rumah Tangga">Ibu Rumah Tangga</option>
                <option value="PNS / TNI / POLRI">PNS / TNI / POLRI</option>
                <option value="Karyawan BUMN">Karyawan BUMN</option>
                <option value="Karyawan Swasta">Karyawan Swasta</option>
                <option value="Wiraswasta / Pedagang">Wiraswasta / Pedagang</option>
                <option value="Buruh / Petani / Nelayan">Buruh / Petani / Nelayan</option>
                <option value="Pensiunan">Pensiunan</option>
                <option value="Meninggal Dunia">Meninggal Dunia</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Penghasilan Bulanan <span className="text-rose-500">*</span>
              </label>
              <select
                name="penghasilanIbu"
                value={formData.penghasilanIbu}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                <option value="Tidak Ada">Tidak Ada</option>
                <option value="< Rp 1.500.000">&lt; Rp 1.500.000</option>
                <option value="Rp 1.500.000 - Rp 3.000.000">Rp 1.500.000 - Rp 3.000.000</option>
                <option value="Rp 3.000.000 - Rp 5.000.000">Rp 3.000.000 - Rp 5.000.000</option>
                <option value="Rp 5.000.000 - Rp 10.000.000">Rp 5.000.000 - Rp 10.000.000</option>
                <option value="> Rp 10.000.000">&gt; Rp 10.000.000</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                No. Telepon / WhatsApp Ibu
              </label>
              <input
                type="tel"
                name="noHpIbu"
                value={formData.noHpIbu}
                onChange={handleChange}
                placeholder="0812xxxxxxxx"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Section: Data Wali (Opsional) */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">3. Data Wali (Opsional)</h3>
              <p className="text-xs text-slate-400">Diisi jika calon peserta tinggal bersama wali / bukan orang tua kandung.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Nama Lengkap Wali
              </label>
              <input
                type="text"
                name="namaWali"
                value={formData.namaWali}
                onChange={handleChange}
                placeholder="Kosongkan jika tidak ada"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Hubungan dengan Calon Siswa
              </label>
              <input
                type="text"
                name="hubunganWali"
                value={formData.hubunganWali}
                onChange={handleChange}
                placeholder="Contoh: Paman, Kakek"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Alamat / Kontak Wali
              </label>
              <input
                type="text"
                name="alamatWali"
                value={formData.alamatWali}
                onChange={handleChange}
                placeholder="Nomor telepon atau alamat tinggal"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Footer Navigation Buttons */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate('/peserta/biodata')}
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
            <span>Simpan & Lanjut ke Data Sekolah</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </form>
    </div>
  );
};

export default OrangTua;

