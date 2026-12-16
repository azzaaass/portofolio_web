export default {
  id: 1,
  slug: "student-staff-web",
  title: "Student Staff Web (SSC)",
  category: "Web",
  year: "2024",
  role: "Fullstack Developer",
  duration: "-",
  status: "Selesai (Perlu pengembangan)",
  thumbnail: "/projects/ssc/thumbnail.png",
  hero: "/projects/ssc/thumbnail.png",
  // Sub images / gallery detail project (bisa 1 - n gambar)
  gallery: [
    {
      src: "/projects/ssc/landing_page.png",
      caption: "Landing page & dashboard utama",
    },
    {
      src: "/projects/ssc/pengajuan.png",
      caption: "Pengajuan peminjaman barang & surat",
    },
    {
      src: "/projects/ssc/hasil_pengajuan.png",
      caption: "Daftar pengajuan yang masih on-going",
    },
    {
      src: "/projects/ssc/pengajuan_revisi.png",
      caption: "Admin dapat menolak surat dan meminta revisi",
    },
    {
      src: "/projects/ssc/persetujuan_revisi.png",
      caption: "Admin melakukan pengecekan permohonan revisi dan menyetujui",
    },
    {
      src: "/projects/ssc/pengajuan_selesai.png",
      caption:
        "Pengajuan telah di setujui semua pihak terkait dan siap dicetak",
    },
  ],
  description: "Sistem pemantauan peminjaman barang dan pembuatan surat",
  longDescription:
    "Student Service Center (SSC) adalah aplikasi web yang dikembangkan untuk mendigitalisasi proses peminjaman barang dan pengajuan surat di lingkungan kampus. Sistem ini menggantikan proses manual yang sebelumnya mengharuskan mahasiswa mendatangi beberapa penanggung jawab. Dengan layanan berbasis online, proses administrasi menjadi lebih efisien, cepat, dan mudah dipantau oleh mahasiswa maupun pihak terkait.",
  tech: ["Laravel", "Tailwind CSS", "jQuery", "MySQL"],
  features: ["Autentikasi", "Dashboard", "Tracking Proses"],
  highlights: [
    "Mengurangi waktu dan tenaga dalam proses peminjaman barang dan pembuatan surat",
    "Sistem tracking untuk memantau proses pembuatan surat",
    "Konsistensi data karena semua template sudah diatur sistem",
  ],
  github: "dfddfa",
  demo: "#",
};
