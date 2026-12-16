// TEMPLATE — file ini tidak ditampilkan di website (diawali "_").
// Salin file ini, ganti namanya sesuai produk (mis. nama-produk.js), lalu isi datanya.
// Gambar disimpan di public/projects/<nama-folder>/

export default {
  id: 8, // urutan tampil (kecil = lebih dulu)
  slug: "polar", // dipakai di URL: /project/nama-produk (huruf kecil, tanpa spasi)
  title: "Polar",
  category: "IoT", // mis. Web, IoT, Mobile, UI/UX — otomatis jadi tombol filter
  year: "2026",
  role: "IoT Engineer",
  duration: "-",
  status: "Selesai",
  thumbnail: "/projects/polar/katalog01.png", // gambar di kartu portofolio
  hero: "/projects/polar/katalog01.png", // gambar besar di halaman detail
  // Galeri detail project (boleh kosong: gallery: [])
  gallery: [
    {
      src: "/projects/polar/katalog01.png",
      caption: "Tampilan maps",
    },
    {
      src: "/projects/polar/katalog02.png",
      caption: "Tampilan detail",
    },
    {
      src: "/projects/polar/katalog03.png",
      caption: "Dynamic polar notification",
    },
    {
      src: "/projects/polar/katalog04.png",
      caption: "Cyclocomp",
    },
    {
      src: "/projects/polar/katalog05.png",
      caption: "Dimensi polar",
    },
    {
      src: "/projects/polar/katalog06.png",
      caption: "Posisi tombol",
    },
    {
      src: "/projects/polar/katalog08.png",
      caption: "Versi",
    },
  ],
  description:
    "Alat navigasi google maps untuk kendaraan dengan sistem plug and play",
  longDescription: "Polar merupakan pengembangan dari rasi watch yang dirancang agar mudah digunakan bagi seseorang yang awam pada bidang custom kendaraan. Sistemnya yang plug and play membuatnya mudah dipasang pada kendaraan tanpa perlu melakukan modifikasi yang rumit. Polar juga dilengkapi dengan fitur mirroring navigasi google maps. Selain itu, polar juga memiliki fitur cyclocomp yang dapat menampilkan kecepatan, jarak tempuh, dan waktu perjalanan. Polar juga memiliki fitur pengingat ganti oli dan custom booting, nama, dan pengaturan.",
  tech: ["ESP-32", "BLE", "Little FS", "Flutter"],
  features: [
    "Navigasi google maps",
    "Custom pengaturan",
    "Spedometer digital",
    "Support bahasa indonesia dan inggris",
    "3 layout tampilan yang dapat dicustom",
    "Nama jam dapat dicustom",
    "Kontrol melalui tombol sentuh dan aplikasi",
    "Fitur catatan perbaikan motor",
    "Animasi jam dapat dicustom",
    "Pengingat jadwal kegiatan tertentu",
    "Sync terhadap spotify",
    "Cyclocomp untuk menampilkan kecepatan, jarak tempuh, dan waktu perjalanan",
    "Mini galeri pada widget",
    "Suhu dan cuaca saat ini",
    "Tahan terhadap hujan"
  ],
  highlights: [
    "Mencapai lebih dari 600k tayangan pada tiktok",
    "Tampilan maps dapat berjalan dengan baik walaupun layar hp mati",
    "Memiliki holder yang support dengan mounting gopro"
  ],
  github: "", // kosongkan atau "#" jika tidak ada
  demo: "", // kosongkan atau "#" jika tidak ada
};