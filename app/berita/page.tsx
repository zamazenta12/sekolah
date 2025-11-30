import Link from "next/link";

export default function BeritaPage() {
  const berita = [
    {
      slug: "kegiatan-peringatan-hari-kemerdekaan",
      judul: "Kegiatan Peringatan Hari Kemerdekaan RI ke-79",
      tanggal: "12 Agustus 2024",
      ringkasan: "UPTD TK Pembina mengadakan berbagai lomba seru untuk memeriahkan HUT RI ke-79. Siswa-siswi tampak antusias mengikuti lomba balap karung, makan kerupuk, dan menghias kelas.",
      kategori: "Kegiatan",
      gambar: "🎉",
      durasiBaca: "2 min read"
    },
    {
      slug: "pembelajaran-berbasis-proyek",
      judul: "Pembelajaran Berbasis Proyek di Kelas A",
      tanggal: "05 Juli 2024",
      ringkasan: "Siswa kelas A melakukan kegiatan proyek membuat miniatur rumah dari kardus bekas. Kegiatan ini melatih kreativitas, kerjasama tim, dan pemecahan masalah sejak dini.",
      kategori: "Pendidikan",
      gambar: "🏠",
      durasiBaca: "3 min read"
    },
    {
      slug: "kunjungan-orang-tua",
      judul: "Kunjungan Orang Tua dalam Kegiatan Parenting",
      tanggal: "29 Juni 2024",
      ringkasan: "Sekolah mengadakan kegiatan parenting untuk meningkatkan peran orang tua dalam pendidikan anak. Acara dihadiri oleh 50+ orang tua dengan tema 'Pola Asuh di Era Digital'.",
      kategori: "Parenting",
      gambar: "👨‍👩‍👧‍👦",
      durasiBaca: "4 min read"
    },
    {
      slug: "penghijauan-sekolah",
      judul: "Program Penghijauan dan Edukasi Lingkungan",
      tanggal: "15 Juni 2024",
      ringkasan: "Siswa diajak menanam pohon dan belajar pentingnya menjaga lingkungan. Program ini bertujuan menumbuhkan kecintaan terhadap alam sejak usia dini.",
      kategori: "Lingkungan",
      gambar: "🌱",
      durasiBaca: "2 min read"
    },
    {
      slug: "pentas-seni-tahunan",
      judul: "Pentas Seni Tahun Ajaran 2023/2024",
      tanggal: "25 Mei 2024",
      ringkasan: "Pentas seni menampilkan berbagai bakat siswa dalam bidang tari, menyanyi, dan drama. Acara dihadiri oleh orang tua dan masyarakat sekitar.",
      kategori: "Seni & Budaya",
      gambar: "🎭",
      durasiBaca: "3 min read"
    },
    {
      slug: "workshop-guru",
      judul: "Workshop Peningkatan Kompetensi Guru",
      tanggal: "10 Mei 2024",
      ringkasan: "Guru-guru mengikuti workshop tentang metode pembelajaran kreatif dan penanganan anak berkebutuhan khusus untuk meningkatkan kualitas pengajaran.",
      kategori: "Pengembangan",
      gambar: "👩‍🏫",
      durasiBaca: "5 min read"
    }
  ];

  const kategori = ["Semua", "Kegiatan", "Pendidikan", "Parenting", "Lingkungan", "Seni & Budaya", "Pengembangan"];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Berita & <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Informasi</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Ikuti perkembangan terbaru kegiatan, program, dan informasi penting 
          dari UPTD TK Pembina Kecamatan Tanjung Emas.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {kategori.map((kat, index) => (
          <button
            key={index}
            className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
              index === 0 
                ? "bg-teal-600 text-white shadow-lg" 
                : "bg-white text-gray-600 shadow-md hover:shadow-lg hover:text-teal-600 border border-gray-100"
            }`}
          >
            {kat}
          </button>
        ))}
      </div>

      {/* Featured News */}
      <div className="mb-12">
        <div className="bg-gradient-to-br from-teal-600 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex items-start space-x-6">
            <div className="text-6xl flex-shrink-0">
              {berita[0].gambar}
            </div>
            <div>
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-3">
                {berita[0].kategori}
              </div>
              <h2 className="text-2xl font-bold mb-3">{berita[0].judul}</h2>
              <p className="text-teal-100 leading-relaxed mb-4">
                {berita[0].ringkasan}
              </p>
              <div className="flex items-center space-x-4 text-sm text-teal-100">
                <span>{berita[0].tanggal}</span>
                <span>•</span>
                <span>{berita[0].durasiBaca}</span>
              </div>
              <Link
                href={`/berita/${berita[0].slug}`}
                className="inline-flex items-center mt-4 bg-white text-teal-700 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 group"
              >
                Baca Lengkap
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {berita.slice(1).map((item, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          >
            {/* News Header */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-6 text-center">
              <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {item.gambar}
              </div>
              <div className="inline-block bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-medium mb-2">
                {item.kategori}
              </div>
            </div>

            {/* News Content */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                {item.judul}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {item.ringkasan}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>{item.tanggal}</span>
                <span>{item.durasiBaca}</span>
              </div>

              <Link
                href={`/berita/${item.slug}`}
                className="inline-flex items-center text-teal-600 font-semibold text-sm hover:text-teal-700 transition-colors group/link"
              >
                Baca Selengkapnya
                <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}