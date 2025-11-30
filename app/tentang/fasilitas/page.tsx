export default function FasilitasPage() {
  const facilities = [
    {
      icon: "🏫",
      title: "Ruang Kelas Nyaman",
      description: "Ruang kelas yang dirancang khusus untuk anak usia dini dengan pencahayaan alami, sirkulasi udara baik, dan furnitur ramah anak.",
      features: ["AC & Ventilasi", "Furnitur Anak", "Pencahayaan Optimal"]
    },
    {
      icon: "🌳",
      title: "Area Bermain Outdoor",
      description: "Lapangan bermain luas dengan peralatan bermain yang aman dan edukatif untuk mendukung perkembangan motorik anak.",
      features: ["Playground", "Lapangan Rumput", "Peralatan Aman"]
    },
    {
      icon: "🧩",
      title: "Alat Peraga Pendidikan",
      description: "Koleksi lengkap alat peraga edukatif yang mendukung berbagai metode pembelajaran dan stimulasi kecerdasan anak.",
      features: ["Edukasi Sensorik", "Alat Musik", "Puzzle & Permainan"]
    },
    {
      icon: "🏥",
      title: "Ruang UKS",
      description: "Lorem ipsum The leader at Cianwood Gym specializes in Fighting Pokémon. Youngster spotted Kabuto in Sinnoh. Dratini evolved into Dragonair. Krabby used Bubble. Kadabra is a Psi Pokémon. The leader at Saffron Gym specializes in Psychic Pokémon.",
      features: ["P3K Lengkap", "Tenaga Medis", "Pemantauan Kesehatan"]
    },
    {
      icon: "🚻",
      title: "Toilet Anak",
      description: "Fasilitas toilet yang dirancang khusus untuk anak dengan ukuran yang sesuai, bersih, dan aman digunakan.",
      features: ["Ukuran Anak", "Kebersihan Terjaga", "Aman & Nyaman"]
    },
    {
      icon: "📚",
      title: "Perpustakaan Mini",
      description: "Koleksi buku cerita dan buku edukatif yang menarik untuk menumbuhkan minat baca sejak dini.",
      features: ["Buku Cerita", "Area Baca Nyaman", "Buku Edukatif"]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Fasilitas <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Sekolah</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Kami menyediakan fasilitas lengkap dan modern yang mendukung proses belajar 
          dan bermain anak dalam lingkungan yang aman, nyaman, dan edukatif.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {facilities.map((facility, index) => (
          <div 
            key={index}
            className="group bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
          >
            {/* Icon Header */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-6 text-center">
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {facility.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-teal-600 transition-colors">
                {facility.title}
              </h3>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-gray-600 mb-4 leading-relaxed">
                {facility.description}
              </p>
              
              {/* Features */}
              <div className="space-y-2">
                {facility.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Info Section */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-8 border border-teal-100">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Komitmen Terhadap Kualitas Fasilitas
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Semua fasilitas di UPTD TK Pembina secara rutin dilakukan pemeliharaan 
            dan peningkatan untuk memastikan lingkungan belajar yang optimal, aman, 
            dan sesuai dengan standar pendidikan anak usia dini.
          </p>
        </div>
      </div>
    </div>
  );
}