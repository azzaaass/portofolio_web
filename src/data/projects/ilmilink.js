// TEMPLATE — file ini tidak ditampilkan di website (diawali "_").
// Salin file ini, ganti namanya sesuai produk (mis. nama-produk.js), lalu isi datanya.
// Gambar disimpan di public/projects/<nama-folder>/

export default {
  id: 99, // urutan tampil (kecil = lebih dulu) — WAJIB beda dengan project lain
  slug: "Ilmi link", // dipakai di URL: /project/nama-produk (huruf kecil, tanpa spasi)
  title: "Ilmi Link",
  category: "Web", // mis. Web, IoT, Mobile, UI/UX — otomatis jadi tombol filter
  year: "2026",
  role: "Fullstack Developer",
  duration: "-",
  status: "Selesai",
  thumbnail: "/projects/ilmilink/logo.png", // gambar di kartu portofolio
  hero: "/projects/ilmilink/ilmilink (1).png", // gambar besar di halaman detail
  // Galeri detail project (boleh kosong: gallery: [])
  gallery: [
    {
      src: "/projects/ilmilink/ilmilink (1).png",
      caption: "Halaman link",
    },
    {
      src: "/projects/ilmilink/ilmilink (6).png",
      caption: "Halaman sorting link",
    },
    {
      src: "/projects/ilmilink/ilmilink (5).png",
      caption: "Dashboard admin",
    },
    {
      src: "/projects/ilmilink/ilmilink (2).png",
      caption: "Edit konten",
    },
    {
      src: "/projects/ilmilink/ilmilink (3).png",
      caption: "Galeri gambar",
    },
    {
      src: "/projects/ilmilink/ilmilink (4).png",
      caption: "Statistik",
    },
  ],
  description:
    "Web informasi satu portal untuk memudahkan dalam manajemen informasi usaha online",
  longDescription:
    "Ilmi link dibuat sebagai akses satu pintu untuk informasi terkait produk online. Melalui web ini pengelolaan informasi menjadi mudah dilakukan.",
  tech: ["React", "Tailwind CSS", "Turso", "Vercel Blob"],
  features: [
    "Input text, gambar, link dan judul",
    "barcode genereate per link",
    "Statistik kunjungan",
  ],
  highlights: [
    "Informasi lebih mudah diakses",
    "Lebih mudah mengatur konten informasi",
  ],
  github: "", // kosongkan atau "#" jika tidak ada
  demo: "", // kosongkan atau "#" jika tidak ada
};
