import Link from "next/link";

export default function SuksesPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">✅</span>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Pendaftaran Berhasil!
        </h1>
        
        <p className="text-lg text-gray-600 mb-6">
          Formulir pendaftaran Anda telah berhasil dikirim. 
          Kami akan menghubungi Anda via WhatsApp dalam 1x24 jam untuk konfirmasi dan informasi selanjutnya.
        </p>
        
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-teal-800 mb-2">Langkah Selanjutnya:</h3>
          <ul className="text-sm text-teal-700 space-y-1 text-left">
            <li>• Tim admin akan memverifikasi data dan dokumen</li>
            <li>• Anda akan dihubungi untuk jadwal wawancara (jika diperlukan)</li>
            <li>• Pengumuman hasil seleksi akan dikirim via WhatsApp</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/ppdb"
            className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
          >
            Kembali ke Halaman PPDB
          </Link>
          <Link
            href="/"
            className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}