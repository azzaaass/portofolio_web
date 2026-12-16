// TEMPLATE — file ini tidak ditampilkan di website (diawali "_").
// Salin file ini, ganti namanya sesuai produk (mis. nama-produk.js), lalu isi datanya.
// Gambar disimpan di public/projects/<nama-folder>/

export default {
  id: 99, // urutan tampil (kecil = lebih dulu) — WAJIB beda dengan project lain
  slug: "relayfy", // dipakai di URL: /project/nama-produk (huruf kecil, tanpa spasi)
  title: "RelayFy",
  category: "IoT", // mis. Web, IoT, Mobile, UI/UX — otomatis jadi tombol filter
  year: "2026",
  role: "IoT Engineer",
  duration: "-",
  status: "Selesai",
  thumbnail: "/projects/relayfy/katalog (1).png", // gambar di kartu portofolio
  hero: "/projects/relayfy/katalog (1).png", // gambar besar di halaman detail
  // Galeri detail project (boleh kosong: gallery: [])
  gallery: [
    {
      src: "/projects/relayfy/katalog (1).png",
      caption: "RelayFy",
    },
    {
      src: "/projects/relayfy/katalog (2).png",
      caption: "Dimensi",
    },
    {
      src: "/projects/relayfy/katalog (3).png",
      caption: "Aplikasi (lama)",
    },
    {
      src: "/projects/relayfy/katalog (4).png",
      caption: "4 Channel Relay",
    },
    {
      src: "/projects/relayfy/katalog (5).png",
      caption: "8 Channel Relay",
    },
  ],
  description:
    "Saklar otomatis untuk membantu live tiktok menjadi lebih interaktif",
  longDescription:
    "Live interaktif adalah cara yang cukup ampuh untuk menarik gift dari audience live tiktok. RelayFy hadir sebagai modul yang dapat diatur dengan mudah sesuai dengan kebutuhan host live. Melalui aplikasi RelayFy host live dapat mengatur saklar trigger, durasi, urutan, kombinasi hingga modul apa saja yang ingin dinyalakan.",
  tech: ["Arduino Uno R3", "PyQt5", "Serial Communication", "Relay"],
  features: [
    "Mengatur relay (durasi, urutan, kombinasi, trigger berdasarkan apa)",
    "Mengatur printer (ukuran cetak, trigger berdasarkan apa)",
    "Mengatur servo (kecepatan putar)",
    "Mengatur music player (file musik, jenis music, antrean music)",
    "Text To Speech Komentar",
    "Dashboard live",
    "Panel komentar, gift dan event",
  ],
  highlights: [
    "Tidak terjadi lag bahkan ketika digunakan melihat live dengan 50k penonton",
    "Otomatis menyambung ulang relay yang terputus",
    "Otomatis menyambung ulang live ketika sinyal terputus",
  ],
  github: "", // kosongkan atau "#" jika tidak ada
  demo: "", // kosongkan atau "#" jika tidak ada
};
