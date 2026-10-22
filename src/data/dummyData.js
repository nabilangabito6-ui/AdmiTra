export const initialPesertaList = [
  {
    id: "P001",
    nama: "Ahmad Rizki Pratama",
    nisn: "0071234561",
    nik: "3201011205080001",
    email: "ahmad.rizki@gmail.com",
    noHp: "081234567891",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Jakarta",
    tanggalLahir: "2008-05-12",
    agama: "Islam",
    alamat: "Jl. Merdeka No. 45, RT 03/RW 02",
    kelurahan: "Gambir",
    kecamatan: "Gambir",
    kota: "Jakarta Pusat",
    provinsi: "DKI Jakarta",
    kodePos: "10110",
    jarakRumahKm: 1.2,
    
    // Data Orang Tua
    orangTua: {
      namaAyah: "Bambang Pratama",
      pekerjaanAyah: "PNS / Guru",
      penghasilanAyah: "Rp 5.000.000 - Rp 10.000.000",
      noHpAyah: "081198765431",
      namaIbu: "Siti Rahmawati",
      pekerjaanIbu: "Ibu Rumah Tangga",
      penghasilanIbu: "Tidak Ada",
      noHpIbu: "081198765432",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },
    
    // Data Sekolah
    sekolah: {
      namaSekolah: "SMP Negeri 1 Jakarta",
      npsn: "20101234",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. Budi Utomo No. 7, Jakarta Pusat",
      tahunLulus: "2024",
      noIjazah: "DN-01/D-SMP/24/00129",
      nilaiRataRata: 88.5,
      nilaiUjian: 89.0,
      prestasi: "Juara 2 Olimpiade Sains Tingkat Kota"
    },
    
    // Berkas
    berkas: {
      kartuKeluarga: { nama: "KK_AhmadRizki.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-10" },
      aktaKelahiran: { nama: "Akta_AhmadRizki.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-10" },
      ijazahSkl: { nama: "SKL_AhmadRizki.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-10" },
      pasFoto: { nama: "Foto_AhmadRizki.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-10" },
      sertifikatPrestasi: { nama: "Sertifikat_OSN.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-10" }
    },
    
    // Status Pendaftaran
    jalur: "Zonasi",
    pilihanJurusan1: "MIPA (Matematika & IPA)",
    pilihanJurusan2: "IPS (Ilmu Pengetahuan Sosial)",
    statusVerifikasi: "Terverifikasi", // Terverifikasi, Menunggu, Ditolak, Perbaikan
    statusSeleksi: "Lolos", // Lolos, Tidak Lolos, Dalam Proses
    skorAkhir: 88.75,
    ranking: 3,
    catatanAdmin: "Berkas lengkap dan sesuai kriteria zonasi dekat sekolah.",
    tanggalDaftar: "2025-01-10"
  },
  {
    id: "P002",
    nama: "Siti Nurhaliza Putri",
    nisn: "0071234562",
    nik: "3204014508080002",
    email: "siti.nurhaliza@gmail.com",
    noHp: "081234567892",
    jenisKelamin: "Perempuan",
    tempatLahir: "Bandung",
    tanggalLahir: "2008-08-15",
    agama: "Islam",
    alamat: "Jl. Dago Asri No. 12, RT 01/RW 04",
    kelurahan: "Dago",
    kecamatan: "Coblong",
    kota: "Bandung",
    provinsi: "Jawa Barat",
    kodePos: "40135",
    jarakRumahKm: 4.8,

    orangTua: {
      namaAyah: "Dedi Supriyadi",
      pekerjaanAyah: "Karyawan Swasta",
      penghasilanAyah: "Rp 7.000.000 - Rp 12.000.000",
      noHpAyah: "081298765401",
      namaIbu: "Nurhasanah",
      pekerjaanIbu: "Wiraswasta",
      penghasilanIbu: "Rp 3.000.000 - Rp 5.000.000",
      noHpIbu: "081298765402",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Negeri 5 Bandung",
      npsn: "20205678",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. Belitung No. 8, Bandung",
      tahunLulus: "2024",
      noIjazah: "DN-02/D-SMP/24/00341",
      nilaiRataRata: 94.2,
      nilaiUjian: 95.0,
      prestasi: "Juara 1 Lomba Cipta Puisi Nasional"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_SitiNurhaliza.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-11" },
      aktaKelahiran: { nama: "Akta_SitiNurhaliza.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-11" },
      ijazahSkl: { nama: "SKL_SitiNurhaliza.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-11" },
      pasFoto: { nama: "Foto_Siti.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-11" },
      sertifikatPrestasi: { nama: "Piagam_Puisi_Nasional.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-11" }
    },

    jalur: "Prestasi",
    pilihanJurusan1: "Bahasa & Budaya",
    pilihanJurusan2: "IPS (Ilmu Pengetahuan Sosial)",
    statusVerifikasi: "Terverifikasi",
    statusSeleksi: "Lolos",
    skorAkhir: 94.6,
    ranking: 1,
    catatanAdmin: "Prestasi tingkat nasional valid, nilai akademik sangat tinggi.",
    tanggalDaftar: "2025-01-11"
  },
  {
    id: "P003",
    nama: "Budi Santoso Wijaya",
    nisn: "0071234563",
    nik: "3578012010080003",
    email: "budi.santoso@yahoo.com",
    noHp: "081234567893",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Surabaya",
    tanggalLahir: "2008-10-20",
    agama: "Kristen",
    alamat: "Jl. Kertajaya Indah No. 88, RT 02/RW 05",
    kelurahan: "Kertajaya",
    kecamatan: "Gubeng",
    kota: "Surabaya",
    provinsi: "Jawa Timur",
    kodePos: "60282",
    jarakRumahKm: 7.5,

    orangTua: {
      namaAyah: "Hendra Wijaya",
      pekerjaanAyah: "Buruh Harian Lepas",
      penghasilanAyah: "< Rp 2.000.000",
      noHpAyah: "081377889911",
      namaIbu: "Maria Kristina",
      pekerjaanIbu: "Pedagang Kecil",
      penghasilanIbu: "< Rp 1.500.000",
      noHpIbu: "081377889922",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Negeri 3 Surabaya",
      npsn: "20509988",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. Praban No. 3, Surabaya",
      tahunLulus: "2024",
      noIjazah: "DN-05/D-SMP/24/00789",
      nilaiRataRata: 78.4,
      nilaiUjian: 76.5,
      prestasi: "Penerima KIP (Kartu Indonesia Pintar)"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_BudiSantoso.pdf", status: "Ditolak", url: "#", tanggal: "2025-01-12", catatan: "Scan KK buram dan terpotong di bagian tanda tangan lurah" },
      aktaKelahiran: { nama: "Akta_BudiSantoso.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-12" },
      ijazahSkl: { nama: "SKL_BudiSantoso.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-12" },
      pasFoto: { nama: "Foto_Budi.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-12" },
      sertifikatPrestasi: { nama: "Kartu_KIP.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-12" }
    },

    jalur: "Afirmasi",
    pilihanJurusan1: "IPS (Ilmu Pengetahuan Sosial)",
    pilihanJurusan2: "MIPA (Matematika & IPA)",
    statusVerifikasi: "Perbaikan",
    statusSeleksi: "Dalam Proses",
    skorAkhir: 77.45,
    ranking: 8,
    catatanAdmin: "Harap upload ulang scan KK yang jelas dan tidak buram.",
    tanggalDaftar: "2025-01-12"
  },
  {
    id: "P004",
    nama: "Dewi Lestari Kusuma",
    nisn: "0071234564",
    nik: "3471016402080004",
    email: "dewi.lestari@gmail.com",
    noHp: "081234567894",
    jenisKelamin: "Perempuan",
    tempatLahir: "Yogyakarta",
    tanggalLahir: "2008-02-24",
    agama: "Islam",
    alamat: "Jl. Malioboro No. 20, RT 05/RW 01",
    kelurahan: "Sosromenduran",
    kecamatan: "Gedongtengen",
    kota: "Yogyakarta",
    provinsi: "D.I. Yogyakarta",
    kodePos: "55271",
    jarakRumahKm: 0.8,

    orangTua: {
      namaAyah: "Agus Kusuma",
      pekerjaanAyah: "Wiraswasta",
      penghasilanAyah: "Rp 6.000.000 - Rp 9.000.000",
      noHpAyah: "085612345601",
      namaIbu: "Ratna Sari",
      pekerjaanIbu: "PNS",
      penghasilanIbu: "Rp 4.000.000 - Rp 6.000.000",
      noHpIbu: "085612345602",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Negeri 2 Yogyakarta",
      npsn: "20403321",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. Senopati No. 1, Yogyakarta",
      tahunLulus: "2024",
      noIjazah: "DN-04/D-SMP/24/00112",
      nilaiRataRata: 89.1,
      nilaiUjian: 90.5,
      prestasi: "Juara 3 Debat Bahasa Inggris DIY"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_DewiLestari.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-13" },
      aktaKelahiran: { nama: "Akta_DewiLestari.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-13" },
      ijazahSkl: { nama: "SKL_DewiLestari.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-13" },
      pasFoto: { nama: "Foto_Dewi.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-13" },
      sertifikatPrestasi: { nama: "Sertifikat_Debat.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-13" }
    },

    jalur: "Zonasi",
    pilihanJurusan1: "MIPA (Matematika & IPA)",
    pilihanJurusan2: "Bahasa & Budaya",
    statusVerifikasi: "Terverifikasi",
    statusSeleksi: "Lolos",
    skorAkhir: 91.8,
    ranking: 2,
    catatanAdmin: "Jarak sangat dekat (800m) dan dokumen valid.",
    tanggalDaftar: "2025-01-13"
  },
  {
    id: "P005",
    nama: "Eko Prasetyo Utomo",
    nisn: "0071234565",
    nik: "3374011804080005",
    email: "eko.prasetyo@gmail.com",
    noHp: "081234567895",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Semarang",
    tanggalLahir: "2008-04-18",
    agama: "Islam",
    alamat: "Jl. Pandanaran No. 102, RT 04/RW 03",
    kelurahan: "Mugassari",
    kecamatan: "Semarang Selatan",
    kota: "Semarang",
    provinsi: "Jawa Tengah",
    kodePos: "50249",
    jarakRumahKm: 3.4,

    orangTua: {
      namaAyah: "Joko Utomo",
      pekerjaanAyah: "TNI / POLRI",
      penghasilanAyah: "Rp 6.000.000 - Rp 10.000.000",
      noHpAyah: "087788990011",
      namaIbu: "Endang Susilowati",
      pekerjaanIbu: "Ibu Rumah Tangga",
      penghasilanIbu: "Tidak Ada",
      noHpIbu: "087788990022",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Negeri 4 Semarang",
      npsn: "20304411",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. Pemuda No. 153, Semarang",
      tahunLulus: "2024",
      noIjazah: "DN-03/D-SMP/24/00234",
      nilaiRataRata: 87.8,
      nilaiUjian: 88.0,
      prestasi: "Juara 1 Basket Tingkat Kota"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_EkoPrasetyo.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-14" },
      aktaKelahiran: { nama: "Akta_EkoPrasetyo.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-14" },
      ijazahSkl: { nama: "SKL_EkoPrasetyo.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-14" },
      pasFoto: { nama: "Foto_Eko.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-14" },
      sertifikatPrestasi: { nama: "Sertifikat_Basket.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-14" }
    },

    jalur: "Prestasi",
    pilihanJurusan1: "IPS (Ilmu Pengetahuan Sosial)",
    pilihanJurusan2: "MIPA (Matematika & IPA)",
    statusVerifikasi: "Terverifikasi",
    statusSeleksi: "Lolos",
    skorAkhir: 88.9,
    ranking: 5,
    catatanAdmin: "Portofolio atlet basket terkonfirmasi KONI kota.",
    tanggalDaftar: "2025-01-14"
  },
  {
    id: "P006",
    nama: "Fania Aulia Zahra",
    nisn: "0071234566",
    nik: "3175015109080006",
    email: "fania.aulia@gmail.com",
    noHp: "081234567896",
    jenisKelamin: "Perempuan",
    tempatLahir: "Jakarta",
    tanggalLahir: "2008-09-11",
    agama: "Islam",
    alamat: "Jl. Basuki Rahmat No. 7, RT 02/RW 07",
    kelurahan: "Cipinang Besar Selatan",
    kecamatan: "Jatinegara",
    kota: "Jakarta Timur",
    provinsi: "DKI Jakarta",
    kodePos: "13410",
    jarakRumahKm: 2.1,

    orangTua: {
      namaAyah: "Farhan Zahran",
      pekerjaanAyah: "Karyawan BUMN",
      penghasilanAyah: "> Rp 15.000.000",
      noHpAyah: "081344556677",
      namaIbu: "Aulia Safitri",
      pekerjaanIbu: "Dokter Gigi",
      penghasilanIbu: "> Rp 15.000.000",
      noHpIbu: "081344556688",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Al-Azhar 1 Jakarta",
      npsn: "20108899",
      statusSekolah: "Swasta",
      alamatSekolah: "Jl. Sisingamangaraja, Jakarta Selatan",
      tahunLulus: "2024",
      noIjazah: "DN-01/D-SMP/24/00551",
      nilaiRataRata: 91.5,
      nilaiUjian: 93.0,
      prestasi: "Juara Harapan 1 Story Telling Provinsi"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_Fania.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-15" },
      aktaKelahiran: { nama: "Akta_Fania.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-15" },
      ijazahSkl: { nama: "SKL_Fania.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-15" },
      pasFoto: { nama: "Foto_Fania.jpg", status: "Menunggu", url: "#", tanggal: "2025-01-15" },
      sertifikatPrestasi: { nama: "Sertifikat_Storytelling.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-15" }
    },

    jalur: "Zonasi",
    pilihanJurusan1: "MIPA (Matematika & IPA)",
    pilihanJurusan2: "Bahasa & Budaya",
    statusVerifikasi: "Menunggu",
    statusSeleksi: "Dalam Proses",
    skorAkhir: 86.2,
    ranking: 7,
    catatanAdmin: "Menunggu antrean verifikasi tim administrasi.",
    tanggalDaftar: "2025-01-15"
  },
  {
    id: "P007",
    nama: "Gibran Arya Ramadhan",
    nisn: "0071234567",
    nik: "3372010711080007",
    email: "gibran.arya@gmail.com",
    noHp: "081234567897",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Surakarta",
    tanggalLahir: "2008-11-07",
    agama: "Islam",
    alamat: "Jl. Slamet Riyadi No. 250, RT 01/RW 02",
    kelurahan: "Sriwedari",
    kecamatan: "Laweyan",
    kota: "Surakarta",
    provinsi: "Jawa Tengah",
    kodePos: "57141",
    jarakRumahKm: 5.2,

    orangTua: {
      namaAyah: "Arya Ramadhan",
      pekerjaanAyah: "PNS / Kementerian Luar Negeri",
      penghasilanAyah: "Rp 10.000.000 - Rp 15.000.000",
      noHpAyah: "081122334455",
      namaIbu: "Dewi Sekar",
      pekerjaanIbu: "Notaris",
      penghasilanIbu: "Rp 8.000.000 - Rp 12.000.000",
      noHpIbu: "081122334466",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Negeri 1 Surakarta",
      npsn: "20302211",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. Monginsidi No. 40, Surakarta",
      tahunLulus: "2024",
      noIjazah: "DN-03/D-SMP/24/00812",
      nilaiRataRata: 85.0,
      nilaiUjian: 84.5,
      prestasi: "Surat Penugasan Orang Tua dari Instansi"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_Gibran.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-16" },
      aktaKelahiran: { nama: "Akta_Gibran.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-16" },
      ijazahSkl: { nama: "SKL_Gibran.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-16" },
      pasFoto: { nama: "Foto_Gibran.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-16" },
      sertifikatPrestasi: { nama: "Surat_Pindah_Tugas.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-16" }
    },

    jalur: "Perpindahan Tugas",
    pilihanJurusan1: "IPS (Ilmu Pengetahuan Sosial)",
    pilihanJurusan2: "MIPA (Matematika & IPA)",
    statusVerifikasi: "Terverifikasi",
    statusSeleksi: "Lolos",
    skorAkhir: 87.0,
    ranking: 6,
    catatanAdmin: "Surat keputusan mutasi tugas orang tua telah tervalidasi instansi.",
    tanggalDaftar: "2025-01-16"
  },
  {
    id: "P008",
    nama: "Hana Khairunnisa",
    nisn: "0071234568",
    nik: "3171014303080008",
    email: "hana.khairunnisa@gmail.com",
    noHp: "081234567898",
    jenisKelamin: "Perempuan",
    tempatLahir: "Jakarta",
    tanggalLahir: "2008-03-03",
    agama: "Islam",
    alamat: "Jl. Tebet Barat Dalam No. 14, RT 06/RW 03",
    kelurahan: "Tebet Barat",
    kecamatan: "Tebet",
    kota: "Jakarta Selatan",
    provinsi: "DKI Jakarta",
    kodePos: "12810",
    jarakRumahKm: 6.9,

    orangTua: {
      namaAyah: "Mansyur Subagja",
      pekerjaanAyah: "Karyawan Swasta",
      penghasilanAyah: "Rp 4.000.000 - Rp 7.000.000",
      noHpAyah: "081987654321",
      namaIbu: "Rina Marlina",
      pekerjaanIbu: "Ibu Rumah Tangga",
      penghasilanIbu: "Tidak Ada",
      noHpIbu: "081987654322",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Negeri 115 Jakarta",
      npsn: "20102233",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. KH. Abdullah Syafei, Tebet",
      tahunLulus: "2024",
      noIjazah: "DN-01/D-SMP/24/00998",
      nilaiRataRata: 72.3,
      nilaiUjian: 71.0,
      prestasi: "-"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_Hana.pdf", status: "Ditolak", url: "#", tanggal: "2025-01-17", catatan: "Masa domisili KK kurang dari 1 tahun batas minimal regulasi zonasi" },
      aktaKelahiran: { nama: "Akta_Hana.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-17" },
      ijazahSkl: { nama: "SKL_Hana.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-17" },
      pasFoto: { nama: "Foto_Hana.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-17" },
      sertifikatPrestasi: null
    },

    jalur: "Zonasi",
    pilihanJurusan1: "IPS (Ilmu Pengetahuan Sosial)",
    pilihanJurusan2: "Bahasa & Budaya",
    statusVerifikasi: "Ditolak",
    statusSeleksi: "Tidak Lolos",
    skorAkhir: 68.2,
    ranking: 10,
    catatanAdmin: "Berkas tidak memenuhi kriteria masa tinggal zonasi minimal 12 bulan.",
    tanggalDaftar: "2025-01-17"
  },
  {
    id: "P009",
    nama: "Indra Lesmana Bagus",
    nisn: "0071234569",
    nik: "3515011912080009",
    email: "indra.lesmana@gmail.com",
    noHp: "081234567899",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Sidoarjo",
    tanggalLahir: "2008-12-19",
    agama: "Hindu",
    alamat: "Jl. Pahlawan No. 34, RT 02/RW 01",
    kelurahan: "Sidokumpul",
    kecamatan: "Sidoarjo",
    kota: "Sidoarjo",
    provinsi: "Jawa Timur",
    kodePos: "61212",
    jarakRumahKm: 3.1,

    orangTua: {
      namaAyah: "Wayan Bagus",
      pekerjaanAyah: "Pensiunan",
      penghasilanAyah: "Rp 3.000.000 - Rp 5.000.000",
      noHpAyah: "081555667788",
      namaIbu: "Ni Made Ayu",
      pekerjaanIbu: "PNS",
      penghasilanIbu: "Rp 4.000.000 - Rp 7.000.000",
      noHpIbu: "081555667799",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Negeri 1 Sidoarjo",
      npsn: "20504455",
      statusSekolah: "Negeri",
      alamatSekolah: "Jl. Ponti, Sidoarjo",
      tahunLulus: "2024",
      noIjazah: "DN-05/D-SMP/24/00642",
      nilaiRataRata: 89.8,
      nilaiUjian: 91.0,
      prestasi: "Juara 2 Robotik Nasional"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_Indra.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-18" },
      aktaKelahiran: { nama: "Akta_Indra.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-18" },
      ijazahSkl: { nama: "SKL_Indra.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-18" },
      pasFoto: { nama: "Foto_Indra.jpg", status: "Terverifikasi", url: "#", tanggal: "2025-01-18" },
      sertifikatPrestasi: { nama: "Sertifikat_Robotik.pdf", status: "Terverifikasi", url: "#", tanggal: "2025-01-18" }
    },

    jalur: "Prestasi",
    pilihanJurusan1: "MIPA (Matematika & IPA)",
    pilihanJurusan2: "IPS (Ilmu Pengetahuan Sosial)",
    statusVerifikasi: "Terverifikasi",
    statusSeleksi: "Lolos",
    skorAkhir: 90.4,
    ranking: 4,
    catatanAdmin: "Sertifikat kejuaraan robotik terakreditasi Puspresnas.",
    tanggalDaftar: "2025-01-18"
  },
  {
    id: "P010",
    nama: "Jessica Aurelia Tan",
    nisn: "0071234570",
    nik: "3173016806080010",
    email: "jessica.aurelia@gmail.com",
    noHp: "081234567800",
    jenisKelamin: "Perempuan",
    tempatLahir: "Jakarta",
    tanggalLahir: "2008-06-28",
    agama: "Buddha",
    alamat: "Jl. Tanjung Duren Barat No. 55, RT 04/RW 05",
    kelurahan: "Tanjung Duren Utara",
    kecamatan: "Grogol Petamburan",
    kota: "Jakarta Barat",
    provinsi: "DKI Jakarta",
    kodePos: "11470",
    jarakRumahKm: 1.9,

    orangTua: {
      namaAyah: "David Tan",
      pekerjaanAyah: "Wiraswasta",
      penghasilanAyah: "> Rp 15.000.000",
      noHpAyah: "081808080811",
      namaIbu: "Lily Suryani",
      pekerjaanIbu: "Wiraswasta",
      penghasilanIbu: "Rp 7.000.000 - Rp 12.000.000",
      noHpIbu: "081808080822",
      namaWali: "-",
      hubunganWali: "-",
      alamatWali: "-"
    },

    sekolah: {
      namaSekolah: "SMP Kristen Ipeka Puri",
      npsn: "20107766",
      statusSekolah: "Swasta",
      alamatSekolah: "Puri Indah Blok K, Kembangan",
      tahunLulus: "2024",
      noIjazah: "DN-01/D-SMP/24/00422",
      nilaiRataRata: 84.7,
      nilaiUjian: 85.0,
      prestasi: "Peserta FLS2N Solo Vokal"
    },

    berkas: {
      kartuKeluarga: { nama: "KK_Jessica.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-19" },
      aktaKelahiran: { nama: "Akta_Jessica.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-19" },
      ijazahSkl: { nama: "SKL_Jessica.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-19" },
      pasFoto: { nama: "Foto_Jessica.jpg", status: "Menunggu", url: "#", tanggal: "2025-01-19" },
      sertifikatPrestasi: { nama: "Piagam_Vokal.pdf", status: "Menunggu", url: "#", tanggal: "2025-01-19" }
    },

    jalur: "Zonasi",
    pilihanJurusan1: "MIPA (Matematika & IPA)",
    pilihanJurusan2: "Bahasa & Budaya",
    statusVerifikasi: "Menunggu",
    statusSeleksi: "Dalam Proses",
    skorAkhir: 81.5,
    ranking: 9,
    catatanAdmin: "Menunggu pemeriksaan dokumen kartu keluarga.",
    tanggalDaftar: "2025-01-19"
  }
];

export const kuotaPenerimaan = {
  totalKuota: 360,
  jalur: [
    { nama: "Zonasi", kuota: 180, persen: 50, terisi: 142, warna: "teal" },
    { nama: "Prestasi", kuota: 108, persen: 30, terisi: 85, warna: "blue" },
    { nama: "Afirmasi", kuota: 54, persen: 15, terisi: 40, warna: "amber" },
    { nama: "Perpindahan Tugas", kuota: 18, persen: 5, terisi: 12, warna: "indigo" }
  ]
};

export const jadwalPPDB = [
  { tanggal: "01 - 15 Jan 2025", kegiatan: "Sosialisasi & Pembuatan Akun", status: "Selesai" },
  { tanggal: "16 - 25 Jan 2025", kegiatan: "Pendaftaran Online & Upload Berkas", status: "Berlangsung" },
  { tanggal: "17 - 27 Jan 2025", kegiatan: "Verifikasi Berkas Administratif", status: "Berlangsung" },
  { tanggal: "30 Jan 2025", kegiatan: "Pengumuman Hasil Seleksi", status: "Mendatang" },
  { tanggal: "01 - 05 Feb 2025", kegiatan: "Daftar Ulang Peserta Lolos", status: "Mendatang" }
];

