export default function AdminKegiatanPage() {
  const dummy = [
    { id: 1, nama: "Lomba 17 Agustus", tanggal: "17 Agustus 2025" },
    { id: 2, nama: "Pentas Seni Akhir Tahun", tanggal: "20 Desember 2025" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Kelola Kegiatan</h1>
        <a
          href="/admin/kegiatan/tambah"
          className="bg-teal-600 text-white px-3 py-2 rounded"
        >
          + Tambah Kegiatan
        </a>
      </div>

      <div className="bg-white shadow rounded-xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">Nama Kegiatan</th>
              <th className="p-3">Tanggal</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {dummy.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="p-3">{item.nama}</td>
                <td className="p-3">{item.tanggal}</td>
                <td className="p-3">
                  <a
                    href={`/admin/kegiatan/${item.id}`}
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
