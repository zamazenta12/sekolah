export default function AdminBeritaPage() {
  const dummy = [
    { id: 1, judul: "Kegiatan Upacara 17 Agustus", tanggal: "10 Nov 2025" },
    { id: 2, judul: "Peringatan Hari Guru Nasional", tanggal: "28 Nov 2025" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Kelola Berita</h1>
        <a
          href="/admin/berita/tambah"
          className="bg-teal-600 text-white px-3 py-2 rounded"
        >
          + Tambah Berita
        </a>
      </div>

      <div className="bg-white shadow rounded-xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">Judul</th>
              <th className="p-3">Tanggal</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {dummy.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="p-3">{item.judul}</td>
                <td className="p-3">{item.tanggal}</td>
                <td className="p-3">
                  <a
                    href={`/admin/berita/${item.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Detail
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
