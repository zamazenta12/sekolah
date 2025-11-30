export default function MuridPage() {
  const murid = [
    { 
      nama: "Ananda Putri", 
      kelas: "A",
      usia: "5 Tahun",
      prestasi: "Juara 1 Lomba Mewarnai",
      foto: "👧",
      minat: "Menggambar & Menyanyi"
    },
    { 
      nama: "Bintang Pratama", 
      kelas: "A",
      usia: "5 Tahun",
      prestasi: "Peserta Teraktif",
      foto: "👦",
      minat: "Bermain Balok & Olahraga"
    },
    { 
      nama: "Citra Ramadhani", 
      kelas: "B",
      usia: "6 Tahun", 
      prestasi: "Juara 2 Baca Puisi",
      foto: "🧒",
      minat: "Membaca & Berhitung"
    },
    { 
      nama: "Daffa Saputra", 
      kelas: "B",
      usia: "6 Tahun",
      prestasi: "Penari Terbaik",
      foto: "👶",
      minat: "Menari & Bermain Musik"
    },
    { 
      nama: "Elsa Fitriani", 
      kelas: "A",
      usia: "5 Tahun",
      prestasi: "Siswa Teladan Bulanan",
      foto: "👩",
      minat: "Bercerita & Sosialisasi"
    },
    { 
      nama: "Fajar Nugroho", 
      kelas: "B",
      usia: "6 Tahun",
      prestasi: "Juara 3 Lomba Mewarnai",
      foto: "👨",
      minat: "Mewarnai & Puzzle"
    }
  ];

  const stats = [
    { number: "50+", label: "Siswa Aktif", icon: "👨‍🎓" },
    { number: "2", label: "Kelas Paralel", icon: "🏫" },
    { number: "4:1", label: "Rasio Guru:Siswa", icon: "📊" },
    { number: "95%", label: "Kehadiran", icon: "📅" }
  ];

  const kelasA = murid.filter(m => m.kelas === "A");
  const kelasB = murid.filter(m => m.kelas === "B");

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Keluarga Besar <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Siswa</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Mengenal para bintang kecil kami yang penuh dengan kreativitas, 
          keceriaan, dan potensi tak terbatas di UPTD TK Pembina.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center group hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-teal-600 mb-1">{stat.number}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Kelas Filter */}
      <div className="flex justify-center mb-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-2 inline-flex">
          <button className="px-6 py-2 rounded-xl bg-teal-600 text-white font-medium transition-all duration-300">
            Semua Kelas
          </button>
          <button className="px-6 py-2 rounded-xl text-gray-600 hover:text-teal-600 font-medium transition-all duration-300">
            Kelas A
          </button>
          <button className="px-6 py-2 rounded-xl text-gray-600 hover:text-teal-600 font-medium transition-all duration-300">
            Kelas B
          </button>
        </div>
      </div>

      {/* Kelas A Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <span className="w-3 h-8 bg-teal-500 rounded-full mr-3"></span>
            Kelas A
            <span className="ml-3 text-sm bg-teal-100 text-teal-700 px-3 py-1 rounded-full">
              {kelasA.length} Siswa
            </span>
          </h2>
          <div className="text-sm text-gray-500">Usia 4-5 Tahun</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kelasA.map((m, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Photo & Header */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 text-center">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {m.foto}
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {m.nama}
                </h3>
                <p className="text-blue-600 font-medium">Kelas {m.kelas}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Usia: <strong>{m.usia}</strong></span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Prestasi: <strong>{m.prestasi}</strong></span>
                  </div>

                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Minat: <strong>{m.minat}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kelas B Section */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <span className="w-3 h-8 bg-green-500 rounded-full mr-3"></span>
            Kelas B
            <span className="ml-3 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
              {kelasB.length} Siswa
            </span>
          </h2>
          <div className="text-sm text-gray-500">Usia 5-6 Tahun</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kelasB.map((m, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Photo & Header */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 text-center">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {m.foto}
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors">
                  {m.nama}
                </h3>
                <p className="text-green-600 font-medium">Kelas {m.kelas}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Usia: <strong>{m.usia}</strong></span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Prestasi: <strong>{m.prestasi}</strong></span>
                  </div>

                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Minat: <strong>{m.minat}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Development Progress Section */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-8 border border-teal-100 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Perkembangan Siswa
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Kami memantau perkembangan setiap siswa dalam aspek kognitif, sosial-emosional, 
            bahasa, fisik, dan seni untuk memastikan tumbuh kembang yang optimal.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            {[
              { label: "Kognitif", value: "92%", color: "bg-blue-500" },
              { label: "Sosial", value: "88%", color: "bg-green-500" },
              { label: "Bahasa", value: "85%", color: "bg-yellow-500" },
              { label: "Fisik", value: "90%", color: "bg-red-500" },
              { label: "Seni", value: "95%", color: "bg-purple-500" }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-lg font-bold text-gray-800 mb-1">{item.value}</div>
                <div className="text-sm text-gray-600">{item.label}</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className={`${item.color} h-2 rounded-full`} style={{ width: item.value }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}