// TEMPLATE — file ini tidak ditampilkan di website (diawali "_").
// Salin file ini, ganti namanya sesuai produk (mis. nama-produk.js), lalu isi datanya.
// Gambar disimpan di public/projects/<nama-folder>/

export default {
  id: 9, // urutan tampil (kecil = lebih dulu)
  slug: "setara-pos", // dipakai di URL: /project/nama-produk (huruf kecil, tanpa spasi)
  title: "Setara POS",
  category: "Web app", // mis. Web, IoT, Mobile, UI/UX — otomatis jadi tombol filter
  year: "2026",
  role: "Fullstack Developer",
  duration: "-",
  status: "Selesai - terus dikembangkan",
  thumbnail: "/projects/setara-pos/thumbnail.png", // gambar di kartu portofolio
  hero: "/projects/setara-pos/thumbnail.png", // gambar besar di halaman detail
  // Galeri detail project (boleh kosong: gallery: [])
  gallery: [
    {
      src: "/projects/setara-pos/dashboard.png",
      caption: "Dashboard",
    },
    {
      src: "/projects/setara-pos/laporan_penjualan.png",
      caption: "Laporan penjualan",
    },
    {
      src: "/projects/setara-pos/produk.png",
      caption: "Produk",
    },
    {
      src: "/projects/setara-pos/detail_produk.png",
      caption: "Detail produk",
    },
    {
      src: "/projects/setara-pos/hutang.png",
      caption: "Hutang",
    },
    {
      src: "/projects/setara-pos/staff.png",
      caption: "Akun staff",
    },
    {
      src: "/projects/setara-pos/cust.png",
      caption: "Akun customer",
    },
    {
      src: "/projects/setara-pos/kasir.png",
      caption: "Kasir",
    },
    {
      src: "/projects/setara-pos/detail_kasir.png",
      caption: "Detail item transaksi kasir",
    },
  ],
  description:
    "POS yang berfokus pada kemudahan dan kecepatan operasional toko retail dan grosir",
  longDescription: "Setara POS adalah aplikasi point of sale (POS) berbasis web yang dirancang untuk mempercepat dan mempermudah operasional toko retail dan grosir. Aplikasi ini mencoba memecahkan permasalahan pada aplikasi lain yang tidak memiliki sistem multi harga dan multi varian. Setara POS dapat berjalan di banyak device sekaligus, sehingga cocok untuk toko retail dan grosir yang memiliki banyak kasir. Aplikasi ini juga memiliki fitur pencatatan hutang pelanggan yang mana dapat dioperasikan langsung saat bertransaksi, sehingga memudahkan pengelolaan hutang.",
  tech: [
    "React",
    "Laravel",
    "MySQL",  
    "Tailwind CSS",
    "Dexie (IndexedDB)",
    "QZ Tray",
  ],
  features: [
    "Multi profile harga",
    "Multi unit dan konversi unit",
    "Multi barcode untuk varian dan unit",
    "Berjalan di banyak device",
    "Pencatatan pelanggan dan hutang",
    "Dashboard laporan penjualan",
    "Multi kasir dan auto sync data",
    "Support printer thermal dan label",
    "Pembelian barang, retur dan penyesuaian harga beli berdasarkan average cost",
    "Shortcut keyboard untuk mempercepat operasional",
    "Ketahanan terhadap gangguan jaringan server (untuk client cashier)",
    "User staff dan role untuk membatasi akses staff",
  ],
  highlights: [
    "Input item transaksi tanpa adanya delay",
    "Auto sync tanpa hanya saat terjadi perubahan pada data (tidak membebani server)",
    "Searching produk cepat dan toleran terhadap urutan kata yang salah",
  ],
  github: "", // kosongkan atau "#" jika tidak ada
  demo: "", // kosongkan atau "#" jika tidak ada
};
