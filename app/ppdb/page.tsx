import Link from "next/link";

export default function PPDBPage() {
  const informasiPPDB = [
    {
      icon: "📅",
      title: "Periode Pendaftaran",
      description: "1 Januari - 30 Juni 2025"
    },
    {
      icon: "👶",
      title: "Usia Minimum",
      description: "4 - 6 Tahun"
    },
    {
      icon: "📝",
      title: "Dokumen yang Diperlukan",
      description: "Akta Kelahiran, Kartu Keluarga, Foto 3x4"
    },
    {
      icon: "💰",
      title: "Biaya Pendaftaran",
      description: "Gratis"
    }
  ];

  const alurPendaftaran = [
    { step: 1, title: "Isi Formulir", description: "Lengkapi data diri calon siswa" },
    { step: 2, title: "Verifikasi Dokumen", description: "Admin akan memverifikasi kelengkapan" },
    { step: 3, title: "Wawancara Orang Tua", description: "Sesi konsultasi dengan pihak sekolah" },
    { step: 4, title: "Pengumuman Hasil", description: "Hasil seleksi diumumkan via WhatsApp" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Penerimaan Peserta Didik Baru <span className="text-teal-600">2025/2026</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Bergabunglah dengan keluarga besar UPTD TK Pembina Kecamatan Tanjung Emas. 
          Mari wujudkan masa depan cerah putra-putri Anda bersama kami.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Informasi Penting */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Informasi <span className="text-teal-600">Pendaftaran</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {informasiPPDB.map((info, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {info.icon}
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{info.title}</h3>
              <p className="text-gray-600 text-sm">{info.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Alur Pendaftaran */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Alur <span className="text-teal-600">Pendaftaran</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {alurPendaftaran.map((step, index) => (
            <div 
              key={index}
              className="relative bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4 mx-auto">
                {step.step}
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
              {index < alurPendaftaran.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-teal-300 transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Fasilitas Unggulan */}
      <section className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-8 border border-teal-100 mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Mengapa Memilih <span className="text-teal-600">TK Pembina?</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { icon: "👩‍🏫", title: "Guru Berpengalaman", description: "Tenaga pendidik profesional dan bersertifikat" },
            { icon: "🏫", title: "Fasilitas Lengkap", description: "Ruang kelas nyaman dan area bermain edukatif" },
            { icon: "🎯", title: "Metode Belajar Modern", description: "Pembelajaran aktif dan menyenangkan" }
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center mb-12">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Siap Bergabung Dengan Kami?
          </h2>
          <p className="text-gray-600 mb-6">
            Daftarkan putra/putri Anda sekarang dan dapatkan pendidikan terbaik 
            untuk masa depan yang cerah.
          </p>
          <Link
            href="/ppdb/daftar"
            className="inline-block bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg"
          >
            📝 Daftar Sekarang
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            Anda akan diarahkan ke halaman formulir pendaftaran
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="text-center">
        <div className="bg-teal-600 text-white rounded-2xl p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Butuh Bantuan?</h2>
          <p className="text-teal-100 mb-4">
            Hubungi kami untuk informasi lebih lanjut
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 text-sm">
            <div className="flex items-center justify-center">
              <span className="mr-2">📞</span>
              <span>(021) 4567-8900</span>
            </div>
            <div className="flex items-center justify-center">
              <span className="mr-2">💬</span>
              <span>0812-3456-7890 (WhatsApp)</span>
            </div>
            <div className="flex items-center justify-center">
              <span className="mr-2">🕒</span>
              <span>Senin - Jumat, 08:00 - 16:00</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}