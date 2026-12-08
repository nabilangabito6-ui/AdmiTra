// ============================================================
// FILE INI HANYA BERISI KONSTANTA KONFIGURASI STATIS PPDB.
// Semua data dummy/mock peserta telah dihapus — data peserta
// sepenuhnya diambil dari Supabase melalui AppContext.
// ============================================================

/** Kuota penerimaan per jalur (konfigurasi resmi). */
export const kuotaPenerimaan = {
  totalKuota: 360,
  jalur: [
    { nama: 'Jalur Reguler (Tes Akademik & Wawancara)',          kuota: 144, persen: 40, terisi: 0, warna: 'teal'   },
    { nama: 'Jalur Prestasi (Nilai Rapor & Piagam)',             kuota: 108, persen: 30, terisi: 0, warna: 'blue'   },
    { nama: 'Jalur Beasiswa / KIP & Afirmasi',                   kuota: 54,  persen: 15, terisi: 0, warna: 'amber'  },
    { nama: 'Jalur Khusus (Tahfidz / Program Unggulan Yayasan)', kuota: 54,  persen: 15, terisi: 0, warna: 'purple' },
  ],
};

/** Jadwal tahapan PPDB — dipakai oleh DashboardPeserta & AppContext. */
export const jadwalPPDB = [
  { tanggal: '01 – 15 Jan 2025', kegiatan: 'Sosialisasi & Pembuatan Akun',          status: 'Selesai'     },
  { tanggal: '16 – 25 Jan 2025', kegiatan: 'Pendaftaran Online & Upload Berkas',     status: 'Berlangsung' },
  { tanggal: '17 – 27 Jan 2025', kegiatan: 'Verifikasi Berkas Administratif',        status: 'Berlangsung' },
  { tanggal: '30 Jan 2025',      kegiatan: 'Pengumuman Hasil Seleksi',               status: 'Mendatang'   },
  { tanggal: '01 – 05 Feb 2025', kegiatan: 'Daftar Ulang Peserta Lolos',             status: 'Mendatang'   },
];
