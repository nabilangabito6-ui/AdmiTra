import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck, User, Mail, Phone, Lock, ArrowRight,
  FileCheck, CheckCircle2, Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Logo from '../components/common/Logo';

// Jalur yang difokuskan sistem PPDB
// Jalur yang difokuskan sistem PPDB Swasta, Madrasah & Yayasan
const JALUR_OPTIONS = [
  {
    value: 'Reguler / Mandiri',
    label: 'Jalur Reguler / Mandiri (Tes Akademik & Wawancara)',
    info: 'Seleksi umum melalui tes potensi akademik dan wawancara calon siswa serta orang tua.',
  },
  {
    value: 'Prestasi',
    label: 'Jalur Prestasi (Nilai Rapor & Piagam)',
    info: 'Wajib upload Sertifikat/Piagam prestasi akademik atau non-akademik terakreditasi.',
  },
  {
    value: 'Beasiswa / KIP',
    label: 'Jalur Beasiswa / KIP',
    info: 'Wajib upload Kartu KIP aktif, Surat Keterangan Penerima Beasiswa, atau SKTM.',
  },
  {
    value: 'Afirmasi Yayasan',
    label: 'Jalur Afirmasi / Khusus (Tahfidz & Program Yayasan)',
    info: 'Khusus pendaftar program Tahfidz Al-Qur’an atau program unggulan afirmasi yayasan.',
  },
];

const Register = () => {
  const [formData, setFormData] = useState({
    nisn:            '',
    nik:             '',
    nama:            '',
    email:           '',
    noHp:            '',
    jalur:           'Prestasi',
    password:        '',
    confirmPassword: '',
    agree:           false,
  });

  const [errors, setErrors] = useState({});
  const { registerWithJWT, showToast } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const selectedJalurInfo = JALUR_OPTIONS.find((j) => j.value === formData.jalur);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nisn || formData.nisn.length !== 10)
      newErrors.nisn = 'NISN harus tepat 10 digit angka.';

    if (!formData.nik || formData.nik.length !== 16)
      newErrors.nik = 'NIK harus tepat 16 digit angka.';

    if (!formData.nama.trim())
      newErrors.nama = 'Nama lengkap wajib diisi.';

    if (!formData.email.includes('@'))
      newErrors.email = 'Format email tidak valid.';

    if (!formData.noHp || formData.noHp.length < 10)
      newErrors.noHp = 'Nomor WhatsApp minimal 10 digit.';

    if (formData.password.length < 8)
      newErrors.password = 'Kata sandi minimal 8 karakter.';

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Kata sandi dan konfirmasi tidak cocok.';

    if (!formData.agree)
      newErrors.agree = 'Harap centang pernyataan persetujuan.';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Periksa kembali isian formulir.', 'error');
      return;
    }

    setLoading(true);
    try {
      await registerWithJWT({
        nama:     formData.nama,
        nisn:     formData.nisn,
        nik:      formData.nik,
        email:    formData.email,
        noHp:     formData.noHp,
        jalur:    formData.jalur,
        password: formData.password,
      });
      navigate('/peserta/biodata');
    } catch (err) {
      // Toast sudah ditampilkan di AppContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center justify-center group mb-2">
          <Logo size="xl" showTagline={false} />
        </Link>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
          Registrasi Akun Calon Peserta
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Isi data identitas diri dasar untuk memulai tahapan pendaftaran
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl px-4 sm:px-0">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl border border-slate-200/80 rounded-3xl">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>

            {/* NISN & NIK */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  NISN (10 Digit) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="nisn"
                  required
                  inputMode="numeric"
                  maxLength="10"
                  value={formData.nisn}
                  onChange={handleChange}
                  placeholder="Contoh: 0071234567"
                  className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 ${errors.nisn ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                />
                {errors.nisn && <p className="text-xs text-rose-600 mt-1">{errors.nisn}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  NIK KTP/KK (16 Digit) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="nik"
                  required
                  inputMode="numeric"
                  maxLength="16"
                  value={formData.nik}
                  onChange={handleChange}
                  placeholder="Contoh: 320101..."
                  className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 ${errors.nik ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                />
                {errors.nik && <p className="text-xs text-rose-600 mt-1">{errors.nik}</p>}
              </div>
            </div>

            {/* Nama */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Nama Lengkap Calon Siswa <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  name="nama"
                  required
                  value={formData.nama}
                  onChange={handleChange}
                  placeholder="Nama sesuai dengan Ijazah / Akta"
                  className={`w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 ${errors.nama ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                />
              </div>
              {errors.nama && <p className="text-xs text-rose-600 mt-1">{errors.nama}</p>}
            </div>

            {/* Email & No. HP */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Email Aktif <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className={`w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 ${errors.email ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                  />
                </div>
                {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  No. WhatsApp Aktif <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    name="noHp"
                    required
                    value={formData.noHp}
                    onChange={handleChange}
                    placeholder="0812xxxxxxxx"
                    className={`w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 ${errors.noHp ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                  />
                </div>
                {errors.noHp && <p className="text-xs text-rose-600 mt-1">{errors.noHp}</p>}
              </div>
            </div>

            {/* Pilihan Jalur */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Pilihan Jalur Masuk <span className="text-rose-500">*</span>
              </label>
              <select
                name="jalur"
                value={formData.jalur}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
              >
                {JALUR_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              {/* Info dinamis per jalur */}
              {selectedJalurInfo && (
                <div className="mt-2 flex items-start gap-2 p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900">
                  <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{selectedJalurInfo.info}</span>
                </div>
              )}
            </div>

            {/* Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Kata Sandi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimal 8 karakter"
                  className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 ${errors.password ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                />
                {errors.password && <p className="text-xs text-rose-600 mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Ulangi Kata Sandi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Ulangi kata sandi"
                  className={`w-full px-3.5 py-2.5 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 ${errors.confirmPassword ? 'border-rose-400 bg-rose-50' : 'border-slate-300'}`}
                />
                {errors.confirmPassword && <p className="text-xs text-rose-600 mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* Persetujuan */}
            <div className="pt-2">
              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  className="mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span>
                  Saya menyatakan bahwa data yang diisikan adalah benar dan bersedia mematuhi
                  seluruh ketentuan PPDB yang berlaku.
                </span>
              </label>
              {errors.agree && <p className="text-xs text-rose-600 mt-1 pl-6">{errors.agree}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 shadow-md shadow-teal-600/20 hover:shadow-lg transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span>Memproses...</span>
              ) : (
                <>
                  <span>Daftar & Lanjutkan Isi Formulir</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-500">
            Sudah memiliki akun pendaftaran?{' '}
            <Link to="/login" className="font-bold text-teal-600 hover:text-teal-700 underline">
              Masuk di Sini
            </Link>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-xs font-semibold text-slate-500 hover:text-teal-700">
            ← Kembali ke Halaman Utama
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
