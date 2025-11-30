import Link from "next/link";
import { notFound } from "next/navigation";

interface KegiatanDetailProps {
  params: {
    slug: string;
  };
}

const dataKegiatan = [
  {
    slug: "lomba-hut-ri",
    judul: "Lomba HUT RI ke-79",
    tanggal: "17 Agustus 2024",
    kategori: "Nasional",
    durasi: "3 Jam",
    peserta: "50+ Siswa",
    lokasi: "Lapangan Sekolah",
    gambar: "🎉",
    isi: `
      Dalam rangka memperingati HUT Republik Indonesia ke-79, UPTD TK Pembina mengadakan
      berbagai perlombaan seru dan mendidik. Kegiatan ini bertujuan untuk menanamkan nilai-nilai
      nasionalisme dan semangat kebersamaan sejak dini.

      Jenis-jenis lomba yang diselenggarakan:
      • Lomba balap karung - Melatih ketangkasan dan koordinasi motorik
      • Lomba makan kerupuk - Mengembangkan kesabaran dan strategi
      • Lomba mewarnai bendera - Memperkuat kecintaan pada simbol negara
      • Lomba tarik tambang - Membangun kerja sama tim
      • Lomba estafet kelereng - Melatih keseimbangan dan konsentrasi

      Semua siswa dari kelas A dan B terlibat aktif dengan penuh semangat. Suasana keceriaan
      terpancar dari raut wajah setiap anak yang berusaha memberikan yang terbaik.

      Puncak acara diisi dengan pengumuman pemenang dan pembagian hadiah yang diserahkan
      langsung oleh Kepala Sekolah. Tidak ada yang kalah dalam kegiatan ini, karena setiap
      peserta mendapatkan apresiasi atas partisipasinya.

      "Kegiatan seperti ini sangat penting untuk membangun karakter anak sekaligus
      memperkuat rasa cinta tanah air," ujar Ibu Siti Aminah, Guru Kelas A.
    `,
    galeri: ["🏃‍♂️", "🍪", "🎨", "🏆", "👏", "📸"],
    dokumentasi: "25+ Foto & Video"
  },
  {
    slug: "kegiatan-senam-pagi",
    judul: "Senam Pagi Bersama",
    tanggal: "02 Juni 2024",
    kategori: "Kesehatan",
    durasi: "30 Menit",
    peserta: "Semua Siswa",
    lokasi: "Halaman Sekolah",
    gambar: "🤸‍♂️",
    isi: `
      Senam pagi merupakan salah satu kegiatan rutin yang dilaksanakan setiap hari Jumat
      di UPTD TK Pembina. Program ini bertujuan untuk menanamkan kebiasaan hidup sehat
      dan aktif sejak usia dini.

      Manfaat yang diperoleh dari senam pagi rutin:
      • Meningkatkan kebugaran fisik dan stamina
      • Melatih koordinasi gerak dan ritme
      • Mengembangkan disiplin dan konsistensi
      • Memperbaiki sirkulasi darah dan oksigenasi
      • Meningkatkan konsentrasi belajar

      Gerakan senam disesuaikan dengan kemampuan anak usia dini, dipandu oleh guru
      dengan iringan musik yang ceria dan energik. Setiap gerakan dirancang untuk
      mengembangkan motorik kasar dan koordinasi mata-tangan-kaki.

      "Anak-anak sangat antusias mengikuti senam pagi. Mereka tidak hanya sehat secara
      fisik, tetapi juga lebih siap menerima pelajaran setelah berolahraga," jelas
      Ibu Rina Lestari, Guru Kelas B.

      Kegiatan ini juga menjadi momen yang ditunggu-tunggu karena diakhiri dengan
      permainan ringan dan tepuk tangan ceria.
    `,
    galeri: ["💪", "🎵", "👟", "🌅", "😊", "🕺"],
    dokumentasi: "15+ Foto"
  },
  {
    slug: "kunjungan-puskesmas",
    judul: "Kunjungan Puskesmas",
    tanggal: "21 Mei 2024",
    kategori: "Kesehatan",
    durasi: "2 Jam",
    peserta: "45 Siswa",
    lokasi: "Aula Sekolah",
    gambar: "🏥",
    isi: `
      Petugas Puskesmas Kecamatan Tanjung Emas melakukan kunjungan rutin ke sekolah
      untuk melakukan pemeriksaan kesehatan menyeluruh pada semua siswa. Kegiatan ini
      merupakan program kolaborasi antara sekolah dan puskesmas setempat.

      Pemeriksaan yang dilakukan meliputi:
      • Pengukuran tinggi dan berat badan
      • Pemeriksaan kesehatan gigi dan mulut
      • Pengecekan kebersihan kuku dan tangan
      • Screening kesehatan mata dasar
      • Pemeriksaan telinga dan kebersihan
      • Imunisasi lanjutan (bagi yang memerlukan)

      Tim medis dari puskesmas yang terdiri dari dokter, perawat, dan bidan memberikan
      pelayanan dengan pendekatan yang ramah anak. Setiap siswa diperiksa secara
      individual dengan pendampingan guru.

      Hasil pemeriksaan dicatat dalam buku kesehatan masing-masing siswa dan dilaporkan
      kepada orang tua untuk tindak lanjut jika diperlukan.

      "Kerjasama dengan puskesmas sangat penting untuk memantau tumbuh kembang anak
      secara berkala. Deteksi dini masalah kesehatan dapat membantu intervensi yang
      tepat waktu," ungkap Bapak dr. Andi dari Puskesmas Tanjung Emas.

      Kegiatan ini diadakan secara rutin setiap semester untuk memastikan kesehatan
      optimal seluruh siswa TK Pembina.
    `,
    galeri: ["📏", "🦷", "👀", "💉", "📋", "👨‍⚕️"],
    dokumentasi: "30+ Foto & Data"
  }
];

export default function DetailKegiatanPage({ params }: KegiatanDetailProps) {
  const kegiatan = dataKegiatan.find((k) => k.slug === params.slug);

  if (!kegiatan) {
    notFound();
  }

  const kegiatanLain = dataKegiatan.filter(k => k.slug !== params.slug).slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-teal-600 transition-colors">Beranda</Link>
        <span>›</span>
        <Link href="/kegiatan" className="hover:text-teal-600 transition-colors">Kegiatan</Link>
        <span>›</span>
        <span className="text-gray-400 truncate">{kegiatan.judul}</span>
      </nav>

      {/* Activity Header */}
      <article className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-12">
        {/* Featured Image */}
        <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-12 text-center">
          <div className="text-8xl mb-6 transform hover:scale-105 transition-transform duration-300">
            {kegiatan.gambar}
          </div>
        </div>

        {/* Activity Content */}
        <div className="p-8">
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full font-medium text-sm">
              {kegiatan.kategori}
            </span>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <span className="mr-2">📅</span>
                {kegiatan.tanggal}
              </span>
              <span>•</span>
              <span className="flex items-center">
                <span className="mr-2">⏱️</span>
                {kegiatan.durasi}
              </span>
              <span>•</span>
              <span className="flex items-center">
                <span className="mr-2">👥</span>
                {kegiatan.peserta}
              </span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6 leading-tight">
            {kegiatan.judul}
          </h1>

          {/* Location */}
          <div className="flex items-center text-gray-600 mb-8">
            <span className="mr-2">📍</span>
            <span className="font-medium">{kegiatan.lokasi}</span>
          </div>

          {/* Activity Body */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed whitespace-pre-line text-lg space-y-6">
              {kegiatan.isi.split('\n').map((paragraph, index) => (
                <p key={index} className={paragraph.trim() === '' ? 'mb-6' : ''}>
                  {paragraph.trim()}
                </p>
              ))}
            </div>
          </div>

          {/* Gallery Section */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Dokumentasi Kegiatan</h3>
                <p className="text-gray-600 text-sm">{kegiatan.dokumentasi}</p>
              </div>
              <button className="text-teal-600 font-medium text-sm hover:text-teal-700 transition-colors">
                Lihat Semua →
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {kegiatan.galeri.map((emoji, index) => (
                <div 
                  key={index}
                  className="aspect-square bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl flex items-center justify-center text-3xl hover:scale-105 transition-transform duration-300 cursor-pointer shadow-sm"
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 font-medium">Bagikan kegiatan ini:</span>
              <div className="flex space-x-3">
                {[
                  { icon: '📱', label: 'WhatsApp' },
                  { icon: '💬', label: 'Telegram' },
                  { icon: '📸', label: 'Instagram' },
                  { icon: '🔗', label: 'Copy Link' }
                ].map((item, index) => (
                  <button 
                    key={index}
                    className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-teal-100 hover:text-teal-600 transition-all duration-300"
                    title={item.label}
                  >
                    <span className="text-lg">{item.icon}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Activities */}
      {kegiatanLain.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Kegiatan Lainnya</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kegiatanLain.map((kegiatanItem) => (
              <Link
                key={kegiatanItem.slug}
                href={`/kegiatan/${kegiatanItem.slug}`}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-3xl flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300">
                    {kegiatanItem.gambar}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 group-hover:text-teal-600 transition-colors mb-2 line-clamp-2">
                      {kegiatanItem.judul}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                      <span>{kegiatanItem.tanggal}</span>
                      <span>•</span>
                      <span>{kegiatanItem.durasi}</span>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {kegiatanItem.isi.split('\n')[0].substring(0, 80)}...
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back to Activities */}
      <div className="text-center">
        <Link
          href="/kegiatan"
          className="inline-flex items-center bg-white text-teal-600 px-6 py-3 rounded-full font-semibold shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
        >
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Galeri Kegiatan
        </Link>
      </div>
    </div>
  );
}