export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard Admin</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-lg font-semibold">Total Berita</h2>
          <p className="text-3xl font-bold mt-2">12</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-lg font-semibold">Total Kegiatan</h2>
          <p className="text-3xl font-bold mt-2">8</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-lg font-semibold">Pendaftar PPDB</h2>
          <p className="text-3xl font-bold mt-2">34</p>
        </div>

      </div>
    </div>
  );
}
