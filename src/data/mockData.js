export const mockUsers = [
  {
    nik: "3201011234560001",
    wa: "081234567890",
    nama: "Budi Santoso",
    password: "password123",
    role: "warga",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwkqmopCr3LtKBLru49jzN9Ws89bTzlGJvTYpB0Nmc4xIQ0B0hihQM1k01PhA00zRZCxxIY7utza3fiAHiSMEBc5ivLNcxd1ZvK8jkd4PWzqeJr_0UGvI-N79RkHVBbxFFcuJIGn3OYZNbmstBiDeoitRMWZw3mp2xG8nXi_qN6jcEabKWySgD8k2BuPangFODLOzSWZ8npV2ITWRyMwgN0-PFwy0pS1zG95wwopqkc6xPKIWkqT1gkA"
  },
  {
    nik: "3201011234560002",
    wa: "085678901234",
    nama: "Siti Aminah",
    password: "password123",
    role: "warga",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=60"
  },
  {
    nik: "admin",
    wa: "089999999999",
    nama: "Pak Kades Mulyadi",
    password: "admin123",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=60"
  }
];

export const mockLaporan = [
  {
    id: "LP-001",
    judul: "Lampu Jalan Mati Gelap Gulita",
    kategori: "listrik",
    kategoriLabel: "Penerangan / Listrik",
    deskripsi: "Lampu jalan di pertigaan gang mawar sudah 3 hari mati, sangat gelap di malam hari dan rawan kecelakaan.",
    foto: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&auto=format&fit=crop&q=60",
    lat: -7.6322,
    lng: 110.9234,
    status: "diproses",
    tanggal: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 hari lalu
    pelaporName: "Budi Santoso",
    pelaporNik: "3201011234560001",
    tanggapanAdmin: "Terima kasih atas laporannya Pak Budi. Tim teknisi kelistrikan desa akan meluncur ke lokasi sore ini untuk mengganti bohlam lampu yang mati.",
    fotoPerbaikan: null,
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "LP-002",
    judul: "Saluran Air Mampet Meluap",
    kategori: "air",
    kategoriLabel: "Saluran Air / Drainase",
    deskripsi: "Selokan depan Balai RT 03 mampet dipenuhi sampah dedaunan dan lumpur tebal. Jika hujan, air meluap ke jalan utama.",
    foto: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=600&auto=format&fit=crop&q=60",
    lat: -7.6335,
    lng: 110.9248,
    status: "selesai",
    tanggal: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 hari lalu
    pelaporName: "Siti Aminah",
    pelaporNik: "3201011234560002",
    tanggapanAdmin: "Kerja bakti pembersihan selokan telah selesai dilaksanakan bersama warga RT 03. Aliran air sudah kembali lancar.",
    fotoPerbaikan: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&auto=format&fit=crop&q=60",
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "LP-003",
    judul: "Jalan Utama Berlubang Parah",
    kategori: "jalan",
    kategoriLabel: "Infrastruktur Jalan",
    deskripsi: "Ada lubang diameter sekitar 1 meter dan cukup dalam di dekat gapura masuk desa. Sangat membahayakan pengendara motor.",
    foto: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=600&auto=format&fit=crop&q=60",
    lat: -7.6310,
    lng: 110.9220,
    status: "menunggu",
    tanggal: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 jam lalu
    pelaporName: "Budi Santoso",
    pelaporNik: "3201011234560001",
    tanggapanAdmin: "",
    fotoPerbaikan: null,
    updatedAt: null
  }
];

export const kategoriOptions = [
  { value: "jalan", label: "Infrastruktur Jalan" },
  { value: "air", label: "Saluran Air / Drainase" },
  { value: "sampah", label: "Pengelolaan Sampah" },
  { value: "listrik", label: "Penerangan / Listrik" },
  { value: "lainnya", label: "Lainnya" }
];
