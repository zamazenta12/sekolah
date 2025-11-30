export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-100">
      
      {/* Sidebar */}
      <div className="w-64 bg-teal-700 text-white p-5 space-y-4">
        <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

        <nav className="space-y-3">
          <a href="/admin" className="block hover:underline">Dashboard</a>
          <a href="/admin/berita" className="block hover:underline">Kelola Berita</a>
          <a href="/admin/kegiatan" className="block hover:underline">Kelola Kegiatan</a>
          <a href="/admin/ppdb" className="block hover:underline">PPDB</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
