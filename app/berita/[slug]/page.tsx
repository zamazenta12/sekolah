import Link from "next/link";
import { notFound } from "next/navigation";

interface BeritaDetailProps {
  params: {
    slug: string;
  };
}

const dataBerita = [
  {
    slug: "kegiatan-peringatan-hari-kemerdekaan",
    judul: "Kegiatan Peringatan Hari Kemerdekaan RI ke-79",
    tanggal: "12 Agustus 2024",
    kategori: "Kegiatan Sekolah",
    durasiBaca: "3 min read",
    gambar: "🎉",
    isi: `
      Dalam rangka memperingati Hari Kemerdekaan Republik Indonesia yang ke-79,
      UPTD TK Pembina Kecamatan Tanjung Emas mengadakan berbagai perlombaan
      seru dan mendidik. Kegiatan ini bertujuan untuk menanamkan nilai-nilai
      nasionalisme dan kebersamaan sejak dini.

      Berbagai lomba tradisional diselenggarakan, antara lain:
      • Lomba makan kerupuk yang melatih kesabaran
      • Lomba balap karung yang mengasah ketangkasan
      • Lomba mewarnai bendera merah putih
      • Lomba menghias kelas dengan tema kemerdekaan

      Kegiatan ini diikuti dengan penuh antusias oleh seluruh siswa dari kelas A dan B.
      Orang tua juga turut berpartisipasi dengan menyiapkan konsumsi dan mendukung
      anak-anak mereka. Acara puncak ditutup dengan pembagian hadiah untuk para pemenang
      dan foto bersama dengan bendera merah putih.

      Melalui kegiatan ini, kami berharap dapat menumbuhkan rasa cinta tanah air
      dan semangat kebersamaan di kalangan siswa-siswi TK Pembina.
    `,
    galeri: ["📸", "🏆", "👧", "👦"]
  },
  {
    slug: "pembelajaran-berbasis-proyek",
    judul: "Pembelajaran Berbasis Proyek di Kelas A",
    tanggal: "05 Juli 2024",
    kategori: "Metode Pembelajaran",
    durasiBaca: "4 min read",
    gambar: "🏠",
    isi: `
      Siswa kelas A melakukan kegiatan project-based learning dengan membuat
      miniatur rumah dari kardus bekas. Kegiatan ini merupakan bagian dari
      tema pembelajaran "Rumah dan Keluarga" yang berlangsung selama dua minggu.

      Proses pembelajaran dimulai dengan pengenalan berbagai jenis rumah dan
      bagian-bagiannya. Siswa kemudian diajak berdiskusi tentang rumah impian
      mereka sebelum mulai membuat miniatur rumah dari bahan kardus bekas.

      Tahapan kegiatan:
      1. Perencanaan: Siswa menggambar sketsa rumah yang ingin dibuat
      2. Pengumpulan bahan: Kardus, lem, gunting safety, dan cat warna
      3. Konstruksi: Membuat struktur dasar rumah
      4. Dekorasi: Menghias rumah sesuai kreativitas masing-masing
      5. Presentasi: Mempresentasikan hasil karya kepada teman-teman

      Kegiatan ini berhasil mengembangkan kreativitas, motorik halus, kemampuan
      memecahkan masalah, dan kerja sama tim. Hasil karya siswa dipamerkan
      di lobi sekolah selama satu minggu untuk dapat dinikmati oleh orang tua
      dan pengunjung lainnya.
    `,
    galeri: ["✏️", "🎨", "🏡", "👏"]
  },
  {
    slug: "kunjungan-orang-tua",
    judul: "Kunjungan Orang Tua dalam Kegiatan Parenting",
    tanggal: "29 Juni 2024",
    kategori: "Parenting",
    durasiBaca: "5 min read",
    gambar: "👨‍👩‍👧‍👦",
    isi: `
      Sekolah mengadakan kegiatan parenting dengan tema "Pola Asuh di Era Digital"
      guna mempererat hubungan segitiga antara guru, orang tua, dan siswa.
      Acara ini dihadiri oleh 50+ orang tua/wali siswa dari berbagai kelas.

      Narasumber yang hadir dalam acara ini:
      • Psikolog anak ternama, Ibu Dr. Sari Indah, M.Psi
      • Praktisi pendidikan early childhood, Bapak Ahmad Fauzi, S.Pd
      • Perwakilan komite sekolah, Ibu Linda Suryani

      Materi yang dibahas meliputi:
      - Tantangan pengasuhan di era digital
      - Cara mendampingi anak dalam menggunakan gadget
      - Teknik komunikasi efektif dengan anak usia dini
      - Menciptakan lingkungan belajar yang kondusif di rumah

      Selain sesi seminar, acara juga diisi dengan:
      • Workshop praktik pola asuh
      • Sharing session antar orang tua
      • Kunjungan ke kelas masing-masing anak
      • Konsultasi individual dengan guru dan psikolog

      Kegiatan ini mendapat respon positif dari orang tua yang mengaku
      mendapatkan banyak insight baru dalam mendampingi anak-anak mereka.
    `,
    galeri: ["🎤", "💻", "📚", "🤝"]
  },
];

export default function DetailBeritaPage({ params }: BeritaDetailProps) {
  const berita = dataBerita.find((b) => b.slug === params.slug);

  if (!berita) {
    notFound();
  }

  const beritaLain = dataBerita.filter(b => b.slug !== params.slug).slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-teal-600 transition-colors">Beranda</Link>
        <span>›</span>
        <Link href="/berita" className="hover:text-teal-600 transition-colors">Berita</Link>
        <span>›</span>
        <span className="text-gray-400 truncate">{berita.judul}</span>
      </nav>

      {/* Article Header */}
      <article className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-12">
        {/* Featured Image */}
        <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-12 text-center">
          <div className="text-8xl mb-6 transform hover:scale-105 transition-transform duration-300">
            {berita.gambar}
          </div>
        </div>

        {/* Article Content */}
        <div className="p-8">
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-500">
            <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full font-medium">
              {berita.kategori}
            </span>
            <span>{berita.tanggal}</span>
            <span>•</span>
            <span>{berita.durasiBaca}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6 leading-tight">
            {berita.judul}
          </h1>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
              {berita.isi}
            </div>
          </div>

          {/* Gallery Section */}
          {berita.galeri && (
            <div className="mt-8 pt-8 border-t border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Dokumentasi Kegiatan</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {berita.galeri.map((emoji, index) => (
                  <div 
                    key={index}
                    className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-6 text-center text-3xl hover:scale-105 transition-transform duration-300 cursor-pointer"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Related News */}
      {beritaLain.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Berita Lainnya</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {beritaLain.map((beritaItem) => (
              <Link
                key={beritaItem.slug}
                href={`/berita/${beritaItem.slug}`}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-3xl flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300">
                    {beritaItem.gambar}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 group-hover:text-teal-600 transition-colors mb-2 line-clamp-2">
                      {beritaItem.judul}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{beritaItem.tanggal}</span>
                      <span>•</span>
                      <span>{beritaItem.durasiBaca}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back to News */}
      <div className="text-center">
        <Link
          href="/berita"
          className="inline-flex items-center bg-white text-teal-600 px-6 py-3 rounded-full font-semibold shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
        >
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Daftar Berita
        </Link>
      </div>
    </div>
  );
}