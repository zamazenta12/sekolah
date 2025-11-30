export default function GuruPage() {
  const guru = [
    { 
      nama: "Ibu Siti Aminah, S.Pd", 
      jabatan: "Guru Kelas A",
      pengalaman: "8 Tahun",
      spesialisasi: "Pengembangan Motorik Halus",
      foto: "👩‍🏫",
      quote: "Setiap anak adalah bintang dengan cahayanya masing-masing"
    },
    { 
      nama: "Ibu Rina Lestari, S.Pd", 
      jabatan: "Guru Kelas B",
      pengalaman: "6 Tahun", 
      spesialisasi: "Pembelajaran Bahasa",
      foto: "👩‍💼",
      quote: "Belajar sambil bermain, bermain sambil belajar"
    },
    { 
      nama: "Ibu Nia Rahmania, A.Md", 
      jabatan: "Guru Pendamping",
      pengalaman: "4 Tahun",
      spesialisasi: "Pendampingan Individu",
      foto: "👩‍🎨",
      quote: "Mendidik dengan hati untuk masa depan yang cerah"
    },
    { 
      nama: "Ibu Maya Sari, S.Psi", 
      jabatan: "Guru BK",
      pengalaman: "5 Tahun",
      spesialisasi: "Perkembangan Sosial Emosional",
      foto: "👩‍⚕️",
      quote: "Memahami setiap keunikan, mengembangkan setiap potensi"
    },
    { 
      nama: "Ibu Dian Pratwi, S.Pd", 
      jabatan: "Guru Agama",
      pengalaman: "7 Tahun",
      spesialisasi: "Pendidikan Karakter",
      foto: "🧕",
      quote: "Membangun akhlak mulia sejak usia dini"
    },
    { 
      nama: "Ibu Fitri Handayani, S.Pd", 
      jabatan: "Guru Seni & Kreativitas",
      pengalaman: "5 Tahun",
      spesialisasi: "Pengembangan Kreativitas",
      foto: "🎨",
      quote: "Kreativitas adalah bahasa universal anak-anak"
    }
  ];

  const stats = [
    { number: "6+", label: "Guru Berpengalaman" },
    { number: "30+", label: "Tahun Pengalaman Total" },
    { number: "100%", label: "Berkualifikasi S1/D4" },
    { number: "5+", label: "Bidang Spesialisasi" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Tim <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Pengajar</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Bertemu dengan tenaga pendidik profesional yang berdedikasi tinggi 
          dalam membentuk generasi muda yang cerdas dan berkarakter.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center">
            <div className="text-2xl font-bold text-teal-600 mb-2">{stat.number}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Guru Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {guru.map((g, index) => (
          <div 
            key={index}
            className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          >
            {/* Photo & Header */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-6 text-center">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {g.foto}
              </div>
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-teal-600 transition-colors">
                {g.nama}
              </h3>
              <p className="text-teal-600 font-medium">{g.jabatan}</p>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Quote */}
              <blockquote className="text-gray-600 text-sm italic mb-4 text-center border-l-0">
                "{g.quote}"
              </blockquote>

              {/* Details */}
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-700">
                  <svg className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Pengalaman: <strong>{g.pengalaman}</strong></span>
                </div>
                
                <div className="flex items-center text-sm text-gray-700">
                  <svg className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Spesialisasi: <strong>{g.spesialisasi}</strong></span>
                </div>
              </div>

              {/* Contact Button */}
              <button className="w-full mt-4 bg-teal-50 text-teal-700 py-2 rounded-lg font-medium text-sm hover:bg-teal-100 transition-colors duration-200 flex items-center justify-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Hubungi Guru
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Philosophy Section */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Filosofi Pengajaran Kami</h2>
          <p className="text-lg leading-relaxed opacity-95 mb-6">
            "Kami percaya bahwa setiap anak adalah individu yang unik dengan potensi tak terbatas. 
            Tugas kami adalah menciptakan lingkungan yang mendukung dimana setiap anak dapat 
            berkembang sesuai dengan bakat dan minat mereka."
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-white/20 px-4 py-2 rounded-full">Pendekatan Individu</div>
            <div className="bg-white/20 px-4 py-2 rounded-full">Pembelajaran Menyenangkan</div>
            <div className="bg-white/20 px-4 py-2 rounded-full">Pengembangan Karakter</div>
          </div>
        </div>
      </div>
    </div>
  );
}