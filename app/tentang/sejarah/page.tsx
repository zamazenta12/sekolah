export default function SejarahPage() {
  const milestones = [
    {
      year: "1985",
      title: "Pendirian Sekolah",
      description: "UPTD TK Pembina Kecamatan Tanjung Emas didirikan dengan visi memberikan pendidikan usia dini yang berkualitas untuk masyarakat.",
      icon: "🏛️"
    },
    {
      year: "1990",
      title: "Pengakuan Resmi",
      description: "Mendapatkan pengakuan resmi dari Dinas Pendidikan sebagai lembaga pendidikan anak usia dini terakreditasi.",
      icon: "📜"
    },
    {
      year: "2005",
      title: "Ekspansi Fasilitas",
      description: "Melakukan perluasan area bermain dan penambahan ruang kelas untuk menampung lebih banyak siswa.",
      icon: "🏗️"
    },
    {
      year: "2015",
      title: "Modernisasi Pembelajaran",
      description: "Mengintegrasikan metode pembelajaran modern dan teknologi edukatif dalam kurikulum sehari-hari.",
      icon: "💡"
    },
    {
      year: "2020",
      title: "Akreditasi A",
      description: "Meraih akreditasi A dari Badan Akreditasi Nasional untuk kualitas pendidikan dan manajemen sekolah.",
      icon: "⭐"
    },
    {
      year: "2024",
      title: "Terus Berkembang",
      description: "Terus berinovasi dalam memberikan pendidikan terbaik dengan tetap mempertahankan nilai-nilai dasar pendidikan anak.",
      icon: "🚀"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Jejak Perjalanan <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Kami</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Mengenal lebih dalam perjalanan UPTD TK Pembina Kecamatan Tanjung Emas 
          dalam memberikan pendidikan terbaik untuk generasi muda sejak tahun 1985.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Story Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="w-2 h-8 bg-teal-500 rounded-full mr-3"></span>
              Cerita Kami
            </h2>
            
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                UPTD TK Pembina Kecamatan Tanjung Emas berdiri sebagai lembaga pendidikan anak usia dini
                yang bertujuan memberikan layanan pembelajaran berkualitas untuk membentuk karakter anak
                sejak usia dini.
              </p>
              
              <p>
                Sejak awal berdirinya, sekolah ini telah menjadi pusat kegiatan belajar
                yang memprioritaskan keceriaan, kreativitas, dan perkembangan potensi anak. 
                Kami percaya bahwa setiap anak memiliki keunikan dan potensi yang perlu 
                dikembangkan dalam lingkungan yang mendukung.
              </p>

              <p>
                Dengan dukungan tenaga pendidik yang profesional serta fasilitas yang memadai,
                UPTD TK Pembina terus berkembang dan berkomitmen menciptakan lingkungan belajar 
                yang aman, nyaman, dan menyenangkan bagi seluruh siswa.
              </p>

              <div className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded-r-lg">
                <p className="text-teal-800 font-medium italic">
                  "Mendidik dengan hati, membangun karakter dengan cinta, 
                  menyiapkan generasi unggul untuk masa depan Indonesia."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-teal-600 to-emerald-600 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4">Dalam Angka</h3>
            <div className="space-y-4">
              {[
                { label: "Tahun Pengalaman", value: "39+", icon: "📅" },
                { label: "Siswa Terdidik", value: "2,000+", icon: "👨‍🎓" },
                { label: "Guru Berpengalaman", value: "50+", icon: "👩‍🏫" },
                { label: "Prestasi Nasional", value: "25+", icon: "🏆" }
              ].map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-lg mr-3">{stat.icon}</span>
                    <span className="text-sm opacity-90">{stat.label}</span>
                  </div>
                  <span className="font-bold text-lg">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Visi Awal</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Menjadi lembaga pendidikan anak usia dini yang unggul dalam membentuk 
              karakter dan mengembangkan potensi anak secara holistik melalui 
              pendekatan yang menyenangkan dan berpusat pada anak.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          Garis Waktu <span className="text-teal-600">Perkembangan</span>
        </h2>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-teal-500 to-emerald-500 h-full rounded-full"></div>
          
          {/* Timeline Items */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div 
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl flex items-center justify-center text-xl mr-4">
                        {milestone.icon}
                      </div>
                      <div>
                        <div className="text-teal-600 font-bold text-lg">{milestone.year}</div>
                        <h3 className="font-bold text-gray-800 text-lg">{milestone.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-teal-500 border-4 border-white rounded-full shadow-lg z-10"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legacy Section */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-8 border border-teal-100 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Warisan yang Terus Berkembang
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Hingga hari ini, UPTD TK Pembina Kecamatan Tanjung Emas tetap berkomitmen 
          pada nilai-nilai dasar pendiriannya sambil terus beradaptasi dengan 
          perkembangan zaman untuk memberikan yang terbaik bagi setiap anak.
        </p>
      </div>
    </div>
  );
}