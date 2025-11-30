export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent mb-4">
              UPTD TK Pembina
            </h3>
            <p className="text-gray-300 leading-relaxed max-w-md">
              Menciptakan generasi unggul, ceria, dan berprestasi melalui pendidikan 
              usia dini yang berkualitas di Kecamatan Tanjung Emas.
            </p>
            <div className="flex space-x-4 mt-6">
              {[
                { name: 'Facebook', icon: '📘', href: '#' },
                { name: 'Instagram', icon: '📷', href: '#' },
                { name: 'YouTube', icon: '📺', href: '#' },
                { name: 'WhatsApp', icon: '💬', href: '#' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-all duration-300 hover:scale-110"
                  title={social.name}
                >
                  <span className="text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Menu Cepat</h4>
            <ul className="space-y-3">
              {[
                { name: 'Beranda', href: '/' },
                { name: 'Tentang Sekolah', href: '/tentang/sejarah' },
                { name: 'Berita', href: '/berita' },
                { name: 'Kegiatan', href: '/kegiatan' },
                { name: 'PPDB', href: '/ppdb' }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Kontak</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start space-x-3">
                <span className="text-teal-400 mt-0.5">📍</span>
                <span>Jl. Pendidikan No. 123, Tanjung Emas</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-teal-400">📞</span>
                <span>(021) 4567-8900</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-teal-400">✉️</span>
                <span>info@tkpembina.sch.id</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-teal-400">🕒</span>
                <span>Senin - Jumat: 07:00 - 16:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} UPTD TK Pembina Kecamatan Tanjung Emas. All rights reserved.
            </div>

            {/* Additional Links */}
            <div className="flex space-x-6 text-sm">
              <a href="/privacy" className="text-gray-400 hover:text-teal-400 transition-colors">
                Kebijakan Privasi
              </a>
              <a href="/terms" className="text-gray-400 hover:text-teal-400 transition-colors">
                Syarat & Ketentuan
              </a>
              <a href="/sitemap" className="text-gray-400 hover:text-teal-400 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-xs">
            Dibangun dengan ❤️ untuk masa depan pendidikan anak Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}