import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  FileCheck2, 
  User, 
  Phone, 
  Mail, 
  Building2, 
  MapPin, 
  Award,
  ChevronDown,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

const DataPeserta = () => {
  const { pesertaList, showToast } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterJalur, setFilterJalur] = useState('Semua');
  const [filterVerifikasi, setFilterVerifikasi] = useState('Semua');
  const [filterSeleksi, setFilterSeleksi] = useState('Semua');
  const [sortBy, setSortBy] = useState('id-asc');

  // Selected participant for detail modal
  const [selectedPeserta, setSelectedPeserta] = useState(null);

  const filteredPeserta = useMemo(() => {
    return pesertaList.filter((p) => {
      const matchSearch = 
        p.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.nisn.includes(searchTerm) ||
        p.sekolah?.namaSekolah.toLowerCase().includes(searchTerm.toLowerCase());

      const matchJalur = filterJalur === 'Semua' || p.jalur === filterJalur;
      const matchVerifikasi = filterVerifikasi === 'Semua' || p.statusVerifikasi === filterVerifikasi;
      const matchSeleksi = filterSeleksi === 'Semua' || p.statusSeleksi === filterSeleksi;

      return matchSearch && matchJalur && matchVerifikasi && matchSeleksi;
    }).sort((a, b) => {
      if (sortBy === 'nilai-desc') return (b.skorAkhir || 0) - (a.skorAkhir || 0);
      if (sortBy === 'nilai-asc') return (a.skorAkhir || 0) - (b.skorAkhir || 0);
      if (sortBy === 'nama-asc') return a.nama.localeCompare(b.nama);
      if (sortBy === 'id-desc') return b.id.localeCompare(a.id);
      return a.id.localeCompare(b.id);
    });
  }, [pesertaList, searchTerm, filterJalur, filterVerifikasi, filterSeleksi, sortBy]);

  const handleExport = () => {
    showToast(`Mengekspor ${filteredPeserta.length} data peserta ke CSV`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800">
            Database Peserta PPDB 2025
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Menampilkan data 10 calon peserta didik dengan fitur filter dan pratinjau profil lengkap.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center justify-center gap-2 transition self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-slate-500" />
          <span>Ekspor Tabel (.CSV)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          
          {/* Search box */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama, NISN, atau sekolah..."
              className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Jalur */}
          <div>
            <select
              value={filterJalur}
              onChange={(e) => setFilterJalur(e.target.value)}
              className="w-full py-2.5 px-3 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700 font-medium"
            >
              <option value="Semua">Semua Jalur</option>
              <option value="Zonasi">Jalur Reguler (Tes Akademik & Wawancara)</option>
              <option value="Prestasi">Jalur Prestasi (Nilai Rapor & Piagam)</option>
              <option value="Beasiswa/KIP">Jalur Beasiswa / KIP & Afirmasi</option>
              <option value="Afirmasi">Jalur Khusus (Tahfidz / Program Unggulan Yayasan)</option>
            </select>
          </div>

          {/* Filter Status Verifikasi */}
          <div>
            <select
              value={filterVerifikasi}
              onChange={(e) => setFilterVerifikasi(e.target.value)}
              className="w-full py-2.5 px-3 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700 font-medium"
            >
              <option value="Semua">Semua Status Berkas</option>
              <option value="Terverifikasi">Terverifikasi</option>
              <option value="Menunggu">Menunggu</option>
              <option value="Perbaikan">Perbaikan</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full py-2.5 px-3 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700 font-medium"
            >
              <option value="id-asc">Urut No. Reg (A-Z)</option>
              <option value="id-desc">Urut No. Reg (Z-A)</option>
              <option value="nilai-desc">Skor Tertinggi</option>
              <option value="nilai-asc">Skor Terendah</option>
              <option value="nama-asc">Nama Siswa (A-Z)</option>
            </select>
          </div>

        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Menampilkan <b>{filteredPeserta.length}</b> dari {pesertaList.length} peserta</span>
          {(searchTerm || filterJalur !== 'Semua' || filterVerifikasi !== 'Semua') && (
            <button
              onClick={() => { setSearchTerm(''); setFilterJalur('Semua'); setFilterVerifikasi('Semua'); }}
              className="text-teal-600 hover:text-teal-700 font-bold"
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Participants Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">ID / NISN</th>
                <th className="py-3.5 px-4">Nama Lengkap</th>
                <th className="py-3.5 px-4">Asal Sekolah</th>
                <th className="py-3.5 px-4">Jalur & Jurusan</th>
                <th className="py-3.5 px-4">Skor Akhir</th>
                <th className="py-3.5 px-4">Verifikasi</th>
                <th className="py-3.5 px-4">Seleksi</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPeserta.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    Tidak ditemukan data peserta yang cocok dengan kriteria filter.
                  </td>
                </tr>
              ) : (
                filteredPeserta.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-700">
                      <div>{p.id}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{p.nisn}</div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      <div>{p.nama}</div>
                      <div className="text-[11px] text-slate-400 font-normal">{p.noHp}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      <div>{p.sekolah?.namaSekolah}</div>
                      <div className="text-[10px] text-slate-400 font-mono">NPSN: {p.sekolah?.npsn}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-700">{p.jalur}</div>
                      <div className="text-[10px] text-slate-400 truncate max-w-[140px]">{p.pilihanJurusan1}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-teal-700">
                      {p.skorAkhir || '-'}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge status={p.statusVerifikasi} size="sm" />
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge status={p.statusSeleksi} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setSelectedPeserta(p)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition"
                          title="Lihat detail lengkap formulir"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Detail</span>
                        </button>
                        <Link
                          to={`/admin/verifikasi`}
                          className="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-semibold flex items-center gap-1 transition"
                          title="Tinjau berkas verifikasi"
                        >
                          <FileCheck2 className="w-3.5 h-3.5" />
                          <span>Verifikasi</span>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal for Selected Participant */}
      <Modal
        isOpen={!!selectedPeserta}
        onClose={() => setSelectedPeserta(null)}
        title={`Rincian Profil Peserta: ${selectedPeserta?.nama} (${selectedPeserta?.id})`}
        maxWidth="max-w-3xl"
      >
        {selectedPeserta && (
          <div className="space-y-6 text-xs sm:text-sm">
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <p className="text-xs text-slate-400 font-mono">No. Registrasi: {selectedPeserta.id}</p>
                <h4 className="text-base font-bold text-slate-800">{selectedPeserta.nama}</h4>
                <p className="text-xs text-slate-500">NISN: {selectedPeserta.nisn} • NIK: {selectedPeserta.nik}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge status={selectedPeserta.statusVerifikasi} />
                <Badge status={selectedPeserta.statusSeleksi} />
              </div>
            </div>

            {/* Step 1: Biodata */}
            <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
              <h5 className="font-bold text-slate-800 uppercase text-xs tracking-wider text-teal-700">
                1. Biodata Siswa & Domisili
              </h5>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div><span className="text-slate-400">Jenis Kelamin:</span> <p className="font-semibold text-slate-700">{selectedPeserta.jenisKelamin}</p></div>
                <div><span className="text-slate-400">Tempat, Tgl Lahir:</span> <p className="font-semibold text-slate-700">{selectedPeserta.tempatLahir}, {selectedPeserta.tanggalLahir}</p></div>
                <div><span className="text-slate-400">Agama:</span> <p className="font-semibold text-slate-700">{selectedPeserta.agama}</p></div>
                <div><span className="text-slate-400">No. WhatsApp:</span> <p className="font-semibold text-slate-700">{selectedPeserta.noHp}</p></div>
                <div><span className="text-slate-400">Email:</span> <p className="font-semibold text-slate-700">{selectedPeserta.email}</p></div>
                <div><span className="text-slate-400">Jarak Zonasi:</span> <p className="font-semibold text-teal-700">{selectedPeserta.jarakRumahKm} KM</p></div>
                <div className="col-span-2 sm:col-span-3"><span className="text-slate-400">Alamat Lengkap:</span> <p className="font-semibold text-slate-700">{selectedPeserta.alamat}, {selectedPeserta.kelurahan}, {selectedPeserta.kecamatan}, {selectedPeserta.kota}</p></div>
              </div>
            </div>

            {/* Step 2: Orang Tua */}
            <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
              <h5 className="font-bold text-slate-800 uppercase text-xs tracking-wider text-teal-700">
                2. Data Orang Tua / Wali
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="font-bold text-slate-800 mb-1">Ayah Kandung</p>
                  <p className="text-slate-600">Nama: <span className="font-semibold">{selectedPeserta.orangTua?.namaAyah}</span></p>
                  <p className="text-slate-600">Pekerjaan: {selectedPeserta.orangTua?.pekerjaanAyah}</p>
                  <p className="text-slate-600">Penghasilan: {selectedPeserta.orangTua?.penghasilanAyah}</p>
                  <p className="text-slate-600">Kontak: {selectedPeserta.orangTua?.noHpAyah}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="font-bold text-slate-800 mb-1">Ibu Kandung</p>
                  <p className="text-slate-600">Nama: <span className="font-semibold">{selectedPeserta.orangTua?.namaIbu}</span></p>
                  <p className="text-slate-600">Pekerjaan: {selectedPeserta.orangTua?.pekerjaanIbu}</p>
                  <p className="text-slate-600">Penghasilan: {selectedPeserta.orangTua?.penghasilanIbu}</p>
                  <p className="text-slate-600">Kontak: {selectedPeserta.orangTua?.noHpIbu}</p>
                </div>
              </div>
            </div>

            {/* Step 3: Asal Sekolah & Nilai */}
            <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
              <h5 className="font-bold text-slate-800 uppercase text-xs tracking-wider text-teal-700">
                3. Riwayat Sekolah Asal & Prestasi
              </h5>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div><span className="text-slate-400">Sekolah:</span> <p className="font-semibold text-slate-700">{selectedPeserta.sekolah?.namaSekolah}</p></div>
                <div><span className="text-slate-400">NPSN:</span> <p className="font-semibold text-slate-700">{selectedPeserta.sekolah?.npsn}</p></div>
                <div><span className="text-slate-400">Nilai Rata Rapor:</span> <p className="font-bold text-teal-700">{selectedPeserta.sekolah?.nilaiRataRata}</p></div>
                <div><span className="text-slate-400">Nilai Ujian:</span> <p className="font-bold text-blue-700">{selectedPeserta.sekolah?.nilaiUjian}</p></div>
                <div className="col-span-2 sm:col-span-4"><span className="text-slate-400">Prestasi yang Dilampirkan:</span> <p className="font-semibold text-slate-700">{selectedPeserta.sekolah?.prestasi || '-'}</p></div>
              </div>
            </div>

            {/* Step 4: Berkas Status */}
            <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
              <h5 className="font-bold text-slate-800 uppercase text-xs tracking-wider text-teal-700">
                4. Status Berkas Digital Terunggah
              </h5>
              <div className="space-y-2">
                {Object.entries(selectedPeserta.berkas || {}).map(([key, b]) => (
                  <div key={key} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 text-xs">
                    <span className="font-semibold text-slate-700">{b.nama}</span>
                    <Badge status={b.status} size="sm" />
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedPeserta(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DataPeserta;

