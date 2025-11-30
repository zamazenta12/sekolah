export default function VisiMisiPage() {
  const misiItems = [
    {
      icon: "🎯",
      title: "Pembelajaran Menyenangkan",
      description: "Menyelenggarakan pembelajaran yang menyenangkan dan berbasis karakter untuk menumbuhkan kecintaan belajar sejak dini."
    },
    {
      icon: "💫",
      title: "Pengembangan Kreativitas",
      description: "Mengembangkan kreativitas dan kemandirian anak melalui berbagai kegiatan belajar yang inovatif dan stimulatif."
    },
    {
      icon: "🏡",
      title: "Lingkungan Ideal",
      description: "Menciptakan lingkungan sekolah yang aman, nyaman, dan mendukung perkembangan optimal setiap anak."
    },
    {
      icon: "🤝",
      title: "Kemitraan Strategis",
      description: "Menjalin kerja sama yang harmonis antara sekolah, orang tua, dan masyarakat untuk pendidikan yang holistik."
    }
  ];

  const values = [
    { icon: "😊", name: "Ceria", description: "Menumbuhkan keceriaan dalam setiap aktivitas belajar" },
    { icon: "🌟", name: "Mandiri", description: "Mendorong kemandirian dan percaya diri" },
    { icon: "🎨", name: "Kreatif", description: "Mengembangkan kreativitas dan imajinasi" },
    { icon: "❤️", name: "Berakhlak Mulia", description: "Menanamkan nilai-nilai karakter yang baik" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Visi & <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Misi</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Pedoman dan arah perjalanan kami dalam mendidik generasi muda 
          menuju masa depan yang cerah dan penuh prestasi.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Visi Section */}
      <div className="mb-16">
        <div className="bg-gradient-to-br from-teal-600 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl">
              🎯
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Visi Kami</h2>
              <blockquote className="text-2xl font-light leading-relaxed italic">
                "Mewujudkan peserta didik yang ceria, mandiri, kreatif, dan berakhlak mulia."
              </blockquote>
              <p className="text-teal-100 mt-4 text-sm">
                Visi ini menjadi kompas dalam setiap langkah dan keputusan kami 
                dalam mendidik anak-anak Indonesia.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Misi Section */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Misi Kami</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Langkah-langkah konkret yang kami ambil untuk mewujudkan visi 
            dalam praktik pendidikan sehari-hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {misiItems.map((misi, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                  {misi.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-teal-600 transition-colors">
                    {misi.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {misi.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nilai-Nilai Utama */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Nilai-Nilai <span className="text-teal-600">Utama</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
                Empat pilar karakter yang menjadi fondasi dalam pembentukan 
                kepribadian setiap peserta didik.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {values.map((value, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-4 text-center hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{value.name}</h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Commitment Section */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-8 border border-teal-100">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Komitmen Kami
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Dengan visi dan misi yang jelas, kami berkomitmen untuk terus 
            memberikan pendidikan terbaik yang tidak hanya fokus pada aspek 
            akademis, tetapi juga pembentukan karakter dan pengembangan 
            potensi unik setiap anak.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <div className="bg-white px-4 py-2 rounded-full text-sm font-medium text-teal-700 shadow-sm">
              ✓ Pendidikan Holistik
            </div>
            <div className="bg-white px-4 py-2 rounded-full text-sm font-medium text-teal-700 shadow-sm">
              ✓ Pengembangan Karakter
            </div>
            <div className="bg-white px-4 py-2 rounded-full text-sm font-medium text-teal-700 shadow-sm">
              ✓ Lingkungan Berkualitas
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-12">
        <p className="text-gray-600 mb-6">
          Mari bergabung dalam perjalanan kami menciptakan generasi unggul
        </p>
        <button className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
          Kenali Lebih Dekat
        </button>
      </div>
    </div>
  );
}