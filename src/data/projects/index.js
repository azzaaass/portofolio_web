// Semua file .js di folder ini otomatis dianggap sebagai project.
// Untuk menambah project: salin _template.js, ganti namanya (mis. nama-produk.js), lalu isi datanya.
// File yang diawali "_" diabaikan. Urutan tampil mengikuti nilai `id` (kecil ke besar).

const modules = import.meta.glob(["./*.js", "!./index.js", "!./_*.js"], {
  eager: true,
  import: "default",
});

export const projects = Object.values(modules).sort(
  (a, b) => a.id - b.id || a.title.localeCompare(b.title)
);

// Cek kesalahan isian data (hanya muncul di console saat `npm run dev`)
if (import.meta.env.DEV) {
  const findDuplicates = (field) => {
    const seen = {};
    for (const [file, p] of Object.entries(modules)) {
      (seen[p[field]] ??= []).push(file);
    }
    return Object.entries(seen).filter(([, files]) => files.length > 1);
  };

  for (const field of ["id", "slug"]) {
    for (const [value, files] of findDuplicates(field)) {
      console.warn(
        `[projects] ${field} "${value}" dipakai lebih dari satu project: ${files.join(", ")}`
      );
    }
  }

  for (const [file, p] of Object.entries(modules)) {
    if (/\s/.test(p.slug)) {
      console.warn(`[projects] slug "${p.slug}" di ${file} mengandung spasi, ganti dengan "-"`);
    }
  }
}
