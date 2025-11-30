import Link from "next/link";

export default function HomePage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-500 text-white py-24 rounded-2xl shadow-xl overflow-hidden mb-16">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative max-w-4xl mx-auto text-center px-4">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Selamat Datang di <br />
            <span className="bg-gradient-to-r from-white to-teal-100 bg-clip-text text-transparent">
              UPTD TK Pembina
            </span>
          </h1>
          <p className="text-xl opacity-95 leading-relaxed max-w-2xl mx-auto">
            Menciptakan generasi unggul, ceria, dan berprestasi melalui pendidikan 
            usia dini yang berkualitas di Kecamatan Tanjung Emas.
          </p>
        </div>
      </section>

      {/* Sekilas Profil */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Sekilas Tentang Sekolah
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <p className="text-gray-700 leading-relaxed text-lg text-center max-w-3xl mx-auto">
            UPTD TK Pembina Kecamatan Tanjung Emas merupakan lembaga pendidikan anak usia dini
            yang berkomitmen menghadirkan lingkungan belajar yang aman, nyaman, dan menyenangkan.
            Dengan tenaga pendidik yang profesional dan fasilitas yang memadai, kami berupaya
            membentuk karakter anak menjadi lebih mandiri dan kreatif.
          </p>
        </div>
      </section>

      {/* Menu Cepat */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Akses Cepat
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Tentang",
              description: "Sejarah, visi misi, fasilitas, guru, dan murid.",
              href: "/tentang/sejarah",
              icon: "🏫",
              color: "from-blue-500 to-cyan-500"
            },
            {
              title: "Berita",
              description: "Informasi terbaru dari sekolah.",
              href: "/berita",
              icon: "📰",
              color: "from-emerald-500 to-teal-500"
            },
            {
              title: "Kegiatan",
              description: "Dokumentasi aktivitas siswa.",
              href: "/kegiatan",
              icon: "🎨",
              color: "from-purple-500 to-pink-500"
            },
            {
              title: "PPDB",
              description: "Pendaftaran peserta didik baru.",
              href: "/ppdb",
              icon: "📝",
              color: "from-orange-500 to-red-500"
            }
          ].map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="group bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-teal-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
              <div className="mt-4 flex items-center text-teal-600 font-medium text-sm">
                Selengkapnya
                <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Call To Action PPDB */}
      <section className="relative bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-16 rounded-2xl shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/10 rounded-full"></div>
        
        <div className="relative text-center max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">
            PPDB Tahun Ajaran Baru
          </h2>
          <p className="text-lg opacity-95 mb-8 leading-relaxed">
            Daftarkan putra-putri Anda dan mulai perjalanan pendidikan terbaik 
            mereka bersama kami. Masa depan cerah dimulai dari sini.
          </p>
          <Link
            href="/ppdb"
            className="inline-flex items-center bg-white text-teal-700 px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
          >
            Daftar Sekarang
            <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mt-20 grid grid-cols-2 lg:grid-cols-3 gap-6 text-center">
        {[
          { number: "50+", label: "Siswa Aktif" },
          { number: "15+", label: "Guru Berpengalaman" },
          { number: "10+", label: "Kegiatan Tahunan" }
        ].map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="text-2xl font-bold text-teal-600 mb-2">{stat.number}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </section>
    </div>
  );
}