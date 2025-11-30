"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-white text-gray-800 border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link 
          href="/" 
          className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent"
        >
          <img src="favicon.ico" alt="logo sekolah" className="h-12"/>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 items-center font-medium text-[15px]">
          <li>
            <Link 
              href="/" 
              className="hover:text-teal-600 transition-colors duration-200 py-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-500 after:transition-all after:duration-200 hover:after:w-full"
            >
              Home
            </Link>
          </li>

          {/* Dropdown Tentang */}
          <li className="relative">
            <div ref={dropdownRef}>
              <button
                onClick={() => setOpenDropdown(!openDropdown)}
                className="hover:text-teal-600 transition-colors duration-200 flex items-center gap-1 py-2"
              >
                Tentang 
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${openDropdown ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openDropdown && (
                <div className="absolute left-0 mt-2 bg-white rounded-xl shadow-lg w-56 border border-gray-100 py-2 animate-in fade-in-0 zoom-in-95">
                  <Link
                    href="/tentang/sejarah"
                    className="block px-4 py-3 hover:bg-teal-50 transition-colors duration-150 text-sm text-gray-700 hover:text-teal-600"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Sejarah
                  </Link>
                  <Link
                    href="/tentang/visi-misi"
                    className="block px-4 py-3 hover:bg-teal-50 transition-colors duration-150 text-sm text-gray-700 hover:text-teal-600"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Visi & Misi
                  </Link>
                  <Link
                    href="/tentang/fasilitas"
                    className="block px-4 py-3 hover:bg-teal-50 transition-colors duration-150 text-sm text-gray-700 hover:text-teal-600"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Fasilitas
                  </Link>
                  <div className="border-t border-gray-100 my-1"></div>
                  <Link
                    href="/tentang/guru"
                    className="block px-4 py-3 hover:bg-teal-50 transition-colors duration-150 text-sm text-gray-700 hover:text-teal-600"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Data Guru
                  </Link>
                  <Link
                    href="/tentang/murid"
                    className="block px-4 py-3 hover:bg-teal-50 transition-colors duration-150 text-sm text-gray-700 hover:text-teal-600"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Data Murid
                  </Link>
                </div>
              )}
            </div>
          </li>

          {['Berita', 'Kegiatan', 'PPDB'].map((item) => (
            <li key={item}>
              <Link 
                href={`/${item.toLowerCase()}`} 
                className="hover:text-teal-600 transition-colors duration-200 py-2 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-500 after:transition-all after:duration-200 hover:after:w-full"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className="w-6 h-6 flex flex-col justify-center space-y-1">
            <span className={`block h-0.5 w-6 bg-current transition-all duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block h-0.5 w-6 bg-current transition-all duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block h-0.5 w-6 bg-current transition-all duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-200">
          <div className="px-4 py-3 space-y-1">
            <Link
              href="/"
              className="block py-3 px-4 rounded-lg hover:bg-teal-50 transition-colors duration-150 text-gray-700 hover:text-teal-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            
            <div className="py-3 px-4">
              <button
                onClick={() => setOpenDropdown(!openDropdown)}
                className="flex items-center justify-between w-full font-medium text-gray-900 mb-2"
              >
                Tentang
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${openDropdown ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown && (
                <div className="space-y-1 ml-2">
                  {[
                    { name: 'Sejarah', path: 'sejarah' },
                    { name: 'Visi & Misi', path: 'visi-misi' },
                    { name: 'Fasilitas', path: 'fasilitas' },
                    { name: 'Data Guru', path: 'guru' },
                    { name: 'Data Murid', path: 'murid' }
                  ].map((item) => (
                    <Link
                      key={item.path}
                      href={`/tentang/${item.path}`}
                      className="block py-2 px-3 rounded-lg hover:bg-teal-50 transition-colors duration-150 text-sm text-gray-600 hover:text-teal-600"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setOpenDropdown(false);
                      }}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {['Berita', 'Kegiatan', 'PPDB'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="block py-3 px-4 rounded-lg hover:bg-teal-50 transition-colors duration-150 text-gray-700 hover:text-teal-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}