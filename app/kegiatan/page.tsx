import Link from "next/link";

export default function KegiatanPage() {
  const kegiatan = [
    {
      slug: "lomba-hut-ri",
      judul: "Lomba HUT RI ke-79",
      tanggal: "17 Agustus 2024",
      ringkasan: "Berbagai perlombaan seru diikuti oleh seluruh siswa TK Pembina dalam rangka memeriahkan hari kemerdekaan Indonesia.",
      kategori: "Nasional",
      gambar: "🎉",
      peserta: "50+ Siswa",
      durasi: "3 Jam",
      status: "Selesai"
    },
    {
      slug: "kegiatan-senam-pagi",
      judul: "Senam Pagi Bersama",
      tanggal: "02 Juni 2024",
      ringkasan: "Kegiatan senam rutin untuk menjaga kebugaran siswa sebelum memulai aktivitas belajar sehari-hari.",
      kategori: "Kesehatan",
      gambar: "🤸‍♂️",
      peserta: "Semua Siswa",
      durasi: "30 Menit",
      status: "Rutin"
    },
    {
      slug: "kunjungan-puskesmas",
      judul: "Kunjungan Puskesmas",
      tanggal: "21 Mei 2024",
      ringkasan: "Pemeriksaan kesehatan anak oleh petugas Puskesmas Kecamatan Tanjung Emas untuk memantau tumbuh kembang.",
      kategori: "Kesehatan",
      gambar: "🏥",
      peserta: "45 Siswa",
      durasi: "2 Jam",
      status: "Selesai"
    },
    {
      slug: "pasar-semu",
      judul: "Pasar Semu Edukatif",
      tanggal: "15 April 2024",
      ringkasan: "Simulasi pasar tradisional untuk melatih kemampuan berhitung dan sosialisasi siswa.",
      kategori: "Edukasi",
      gambar: "🛒",
      peserta: "40 Siswa",
      durasi: "2.5 Jam",
      status: "Selesai"
    },
    {
      slug: "workshop-mewarnai",
      judul: "Workshop Mewarnai Kreatif",
      tanggal: "28 Maret 2024",
      ringkasan: "Kegiatan mewarnai dengan berbagai teknik untuk mengembangkan kreativitas dan motorik halus.",
      kategori: "Seni & Kreativitas",
      gambar: "🎨",
      peserta: "35 Siswa",
      durasi: "1.5 Jam",
      status: "Selesai"
    },
    {
      slug: "outdoor-learning",
      judul: "Outdoor Learning di Taman",
      tanggal: "10 Maret 2024",
      ringkasan: "Pembelajaran di luar kelas untuk mengenal alam dan lingkungan sekitar sekolah.",
      kategori: "Alam & Lingkungan",
      gambar: "🌳",
      peserta: "42 Siswa",
      durasi: "2 Jam",
      status: "Selesai"
    }
  ];

  const kategori = ["Semua", "Nasional", "Kesehatan", "Edukasi", "Seni & Kreativitas", "Alam & Lingkungan"];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Galeri <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Kegiatan</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Dokumentasi berbagai aktivitas dan program yang dilaksanakan 
          untuk mendukung perkembangan optimal siswa-siswi TK Pembina.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {[
          { number: "20+", label: "Kegiatan/Tahun", icon: "📅" },
          { number: "100%", label: "Siswa Terlibat", icon: "👨‍🎓" },
          { number: "6", label: "Jenis Kegiatan", icon: "🎯" },
          { number: "50+", label: "Foto Dokumentasi", icon: "📸" }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center group hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-teal-600 mb-1">{stat.number}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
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

      {/* Featured Activity */}
      <div className="mb-12">
        <div className="bg-gradient-to-br from-teal-600 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
            <div className="text-8xl flex-shrink-0 transform hover:scale-105 transition-transform duration-300">
              {kegiatan[0].gambar}
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-4">
                <span>{kegiatan[0].kategori}</span>
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span>{kegiatan[0].status}</span>
              </div>
              <h2 className="text-2xl font-bold mb-3">{kegiatan[0].judul}</h2>
              <p className="text-teal-100 leading-relaxed mb-4">
                {kegiatan[0].ringkasan}
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-teal-100 mb-6">
                <div className="flex items-center">
                  <span className="mr-2">👥</span>
                  <span>{kegiatan[0].peserta}</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">⏱️</span>
                  <span>{kegiatan[0].durasi}</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">📅</span>
                  <span>{kegiatan[0].tanggal}</span>
                </div>
              </div>
              <Link
                href={`/kegiatan/${kegiatan[0].slug}`}
                className="inline-flex items-center bg-white text-teal-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 group"
              >
                Lihat Dokumentasi Lengkap
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {kegiatan.slice(1).map((item, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          >
            {/* Activity Header */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-6 text-center">
              <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {item.gambar}
              </div>
              <div className="inline-flex items-center space-x-2 bg-white/80 px-3 py-1 rounded-full text-xs font-medium">
                <span className="text-teal-700">{item.kategori}</span>
                <span className={`w-2 h-2 rounded-full ${
                  item.status === 'Rutin' ? 'bg-green-500' : 'bg-blue-500'
                }`}></span>
                <span className="text-gray-600">{item.status}</span>
              </div>
            </div>

            {/* Activity Content */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                {item.judul}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                {item.ringkasan}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center">
                  <span className="mr-1">👥</span>
                  {item.peserta}
                </span>
                <span className="flex items-center">
                  <span className="mr-1">⏱️</span>
                  {item.durasi}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{item.tanggal}</span>
                <Link
                  href={`/kegiatan/${item.slug}`}
                  className="inline-flex items-center text-teal-600 font-semibold text-sm hover:text-teal-700 transition-colors group/link"
                >
                  Lihat Detail
                  <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}