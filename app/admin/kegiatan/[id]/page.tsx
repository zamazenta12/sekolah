export default function DetailKegiatan({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">Detail Kegiatan #{params.id}</h1>

      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-xl font-semibold">Nama Kegiatan Contoh</h2>
        <p className="text-gray-600 text-sm mt-1">Tanggal: 17 Agustus 2025</p>

        <p className="mt-4 text-gray-800 leading-relaxed">
          Ini adalah deskripsi lengkap kegiatan (dummy).
        </p>

        <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded">
          Hapus Kegiatan
        </button>
      </div>
    </div>
  );
}
