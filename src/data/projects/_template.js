// TEMPLATE — file ini tidak ditampilkan di website (diawali "_").
// Salin file ini, ganti namanya sesuai produk (mis. nama-produk.js), lalu isi datanya.
// Gambar disimpan di public/projects/<nama-folder>/

export default {
  id: 99, // urutan tampil (kecil = lebih dulu) — WAJIB beda dengan project lain
  slug: "nama-produk", // dipakai di URL: /project/nama-produk (huruf kecil, tanpa spasi)
  title: "Nama Produk",
  category: "Web", // mis. Web, IoT, Mobile, UI/UX — otomatis jadi tombol filter
  year: "2026",
  role: "Fullstack Developer",
  duration: "-",
  status: "Selesai",
  thumbnail: "/projects/nama-folder/thumbnail.png", // gambar di kartu portofolio
  hero: "/projects/nama-folder/thumbnail.png", // gambar besar di halaman detail
  // Galeri detail project (boleh kosong: gallery: [])
  gallery: [
    {
      src: "/projects/nama-folder/gambar1.png",
      caption: "Keterangan gambar",
    },
  ],
  description: "Deskripsi singkat (tampil di kartu)",
  longDescription: "Deskripsi lengkap (tampil di halaman detail)",
  tech: ["React", "Tailwind CSS"],
  features: ["Fitur 1", "Fitur 2"],
  highlights: ["Pencapaian / hasil 1", "Pencapaian / hasil 2"],
  github: "", // kosongkan atau "#" jika tidak ada
  demo: "", // kosongkan atau "#" jika tidak ada
};
