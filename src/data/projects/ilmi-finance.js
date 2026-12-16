// TEMPLATE — file ini tidak ditampilkan di website (diawali "_").
// Salin file ini, ganti namanya sesuai produk (mis. nama-produk.js), lalu isi datanya.
// Gambar disimpan di public/projects/<nama-folder>/

export default {
  id: 6, // urutan tampil (kecil = lebih dulu)
  slug: "ilmi-finance", // dipakai di URL: /project/nama-produk (huruf kecil, tanpa spasi)
  title: "Ilmi Finance",
  category: "Web", // mis. Web, IoT, Mobile, UI/UX — otomatis jadi tombol filter
  year: "2026",
  role: "Fullstack Developer",
  duration: "1 minggu",
  status: "Selesai",
  thumbnail: "/projects/ilmi-finance/thumbnail_optimize.png", // gambar di kartu portofolio
  hero: "/projects/ilmi-finance/ringkasan.png", // gambar besar di halaman detail
  // Galeri detail project (boleh kosong: gallery: [])
  gallery: [
    {
      src: "/projects/ilmi-finance/ringkasan.png",
      caption: "Ringkasan harga dan margin",
    },
    {
      src: "/projects/ilmi-finance/produk.png",
      caption: "Daftar produk, komposisi dan harga",
    },
    {
      src: "/projects/ilmi-finance/stock.png",
      caption: "Stock produk dan riwayat",
    },
    {
      src: "/projects/ilmi-finance/bahan_baku.png",
      caption: "Bahan baku",
    },
    {
      src: "/projects/ilmi-finance/kategori.png",
      caption:
        "Kategori untuk pengelompokan barang dan mengatur biaya per kategori",
    },
    {
      src: "/projects/ilmi-finance/platform.png",
      caption:
        "Platform untuk mengelompokan harga berdasarkan platform penjualan (mis. Shopee, Tokopedia, dll)",
    },
  ],
  description: "Web untuk kalkulasi harga jual dan margin pada bisnis online",
  longDescription:
    "Perhitungan harga jual dan margin pada bisnis online sering kali membingungkan, terutama jika terdapat banyak barang dan varian. Dengan web ini perhitungan hpp, harga jual dan margin dapat dilakukan dengan mudah. Web ini dapat membedakan biaya administrasi pada tiap - tiap kategori barang dengan mudah. Selain itu, web ini juga dapat memberikan komposisi bertingkat pada varian barang yang berbeda.",
  tech: ["React", "Tailwind CSS", "Turso", "Vercel"],
  features: [
    "Ringkasan harga dan margin",
    "Komposisi bertingkat pada varian",
    "Stock barang",
    "Pegelompokan bahan baku, kategori barang dan platform penjualan",
    "Biaya platform berdasarkan persentase atau nominal tetap per kategori",
    "Export data ke Excel",
  ],
  highlights: [
    "Lebih cepat dibanding melakukan template manual dengan excel atau sheets",
    "Realtime dan dapat diakses dari mana saja",
    "Mudah digunakan dan dipahami",
  ],
  github: "", // kosongkan atau "#" jika tidak ada
  demo: "", // kosongkan atau "#" jika tidak ada
};
