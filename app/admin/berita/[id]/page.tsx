export default function DetailBerita({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">Detail Berita #{params.id}</h1>

      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-xl font-semibold">Judul Berita Contoh</h2>
        <p className="text-gray-600 text-sm mt-1">10 November 2025</p>

        <p className="mt-4 text-gray-800 leading-relaxed">
          Ini adalah isi lengkap berita (masih dummy).
        </p>

        <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded">
          Hapus Berita
        </button>
      </div>
    </div>
  );
}
