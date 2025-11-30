"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface FormData {
  // Identitas Peserta Didik
  namaLengkap: string;
  namaPanggilan: string;
  jenisKelamin: string;
  nik: string;
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  kewarganegaraan: string;
  alamat: string;
  dusun: string;
  kelurahan: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  jenisTinggal: string;
  transportasi: string;
  statusAnak: string;
  anakKe: string;

  // Data Ayah
  namaAyah: string;
  nikAyah: string;
  tempatLahirAyah: string;
  tanggalLahirAyah: string;
  agamaAyah: string;
  kewarganegaraanAyah: string;
  pendidikanAyah: string;
  pekerjaanAyah: string;
  penghasilanAyah: string;
  alamatRumahAyah: string;
  alamatKantorAyah: string;
  noHpAyah: string;

  // Data Ibu
  namaIbu: string;
  nikIbu: string;
  tempatLahirIbu: string;
  tanggalLahirIbu: string;
  agamaIbu: string;
  kewarganegaraanIbu: string;
  pendidikanIbu: string;
  pekerjaanIbu: string;
  penghasilanIbu: string;
  alamatRumahIbu: string;
  alamatKantorIbu: string;
  noHpIbu: string;

  // Data Wali
  namaWali: string;
  tempatLahirWali: string;
  tanggalLahirWali: string;
  pendidikanWali: string;
  pekerjaanWali: string;
  penghasilanWali: string;

  // Data Periodik
  tinggiBadan: string;
  beratBadan: string;
  lingkarKepala: string;
  imunisasi: string;
  ciriKhusus: string;
  jarakSekolah: string;
  waktuTempuh: string;
  jumlahSaudara: string;
  hobby: string;
  citaCita: string;

  // Pendaftaran
  statusMasuk: string;
  pernahPAUD: string;
  namaPAUD: string;
}

interface FileInfo {
  name: string;
  size: number;
  type: string;
}

interface StoredData {
  form: FormData;
  lampiran: {
    kk: FileInfo | null;
    ktpAyah: FileInfo | null;
    ktpIbu: FileInfo | null;
    akteLahir: FileInfo | null;
    foto: FileInfo | null;
  };
}

export default function KonfirmasiDataPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData | null>(null);
  const [lampiran, setLampiran] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Get data from sessionStorage
    const storedData = sessionStorage.getItem('ppdbFormData');
    
    if (!storedData) {
      alert('Tidak ada data pendaftaran. Silakan isi formulir terlebih dahulu.');
      router.push('/ppdb/daftar');
      return;
    }

    const parsedData: StoredData = JSON.parse(storedData);
    setFormData(parsedData.form);
    setLampiran(parsedData.lampiran);
  }, [router]);

  const handleEdit = () => {
    router.push('/ppdb/daftar');
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear stored data
      sessionStorage.removeItem('ppdbFormData');
      
      alert('Pendaftaran berhasil dikirim! Kami akan menghubungi Anda dalam 1x24 jam.');
      router.push('/ppdb/sukses');
    } catch (error) {
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getLabel = (value: string, options: Array<{value: string, label: string}>) => {
    return options.find(opt => opt.value === value)?.label || value;
  };

  const pendidikanOptions = [
    { value: "1", label: "Tidak Sekolah" },
    { value: "2", label: "Putus SD" },
    { value: "3", label: "SD Sederajat" },
    { value: "4", label: "SMP Sederajat" },
    { value: "5", label: "SMA Sederajat" },
    { value: "6", label: "D1" },
    { value: "7", label: "D2" },
    { value: "8", label: "D3" },
    { value: "9", label: "D4/S1" },
    { value: "10", label: "S2" },
    { value: "11", label: "S3" }
  ];

  const pekerjaanOptions = [
    { value: "01", label: "Tidak bekerja" },
    { value: "02", label: "Nelayan" },
    { value: "03", label: "Petani" },
    { value: "04", label: "Peternak" },
    { value: "05", label: "PNS/TNI/POLRI" },
    { value: "06", label: "Karyawan Swasta" },
    { value: "07", label: "Pedagang Kecil" },
    { value: "08", label: "Pedagang Besar" },
    { value: "09", label: "Wiraswasta" },
    { value: "10", label: "Wirausaha" },
    { value: "11", label: "Buruh" },
    { value: "12", label: "Pensiunan" }
  ];

  const penghasilanOptions = [
    { value: "01", label: "< Rp. 500.000" },
    { value: "02", label: "Rp. 500.000 - Rp.999.999" },
    { value: "03", label: "Rp. 1.000.000 - Rp.1.999.999" },
    { value: "04", label: "Rp. 2.000.000 - Rp.4.999.999" },
    { value: "05", label: "Rp. 5.000.000 - Rp.20.000.000" },
    { value: "06", label: "> Rp.20.000.000" },
    { value: "07", label: "Tidak Berpenghasilan" }
  ];

  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p>Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-teal-600 transition-colors">Beranda</Link>
        <span>›</span>
        <Link href="/ppdb" className="hover:text-teal-600 transition-colors">PPDB</Link>
        <span>›</span>
        <Link href="/ppdb/daftar" className="hover:text-teal-600 transition-colors">Formulir</Link>
        <span>›</span>
        <span className="text-gray-400">Konfirmasi</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          KONFIRMASI DATA PENDAFTARAN
        </h1>
        <p className="text-lg text-gray-600">
          Silakan periksa kembali data yang telah Anda isi
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-4 rounded-full"></div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6 max-w-2xl mx-auto">
          <p className="text-yellow-800 text-sm">
            <strong>Perhatian:</strong> Pastikan semua data sudah benar sebelum mengirim formulir. 
            Data yang sudah dikirim tidak dapat diubah.
          </p>
        </div>
      </div>

      {/* Data Summary */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Ringkasan Data Pendaftaran</h2>
          <p className="text-teal-100">Data calon siswa: {formData.namaLengkap}</p>
        </div>

        {/* Data Sections */}
        <div className="p-8 space-y-8">
          {/* 1. Identitas Peserta Didik */}
          <section>
            <h3 className="text-xl font-bold text-teal-700 mb-4 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3">1</span>
              Identitas Peserta Didik
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold text-gray-600">Nama Lengkap:</span>
                <p className="text-gray-800">{formData.namaLengkap}</p>
              </div>
              <div>
                <span className="font-semibold text-gray-600">Nama Panggilan:</span>
                <p className="text-gray-800">{formData.namaPanggilan}</p>
              </div>
              <div>
                <span className="font-semibold text-gray-600">Jenis Kelamin:</span>
                <p className="text-gray-800">{formData.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</p>
              </div>
              <div>
                <span className="font-semibold text-gray-600">NIK:</span>
                <p className="text-gray-800">{formData.nik}</p>
              </div>
              <div>
                <span className="font-semibold text-gray-600">Tempat, Tanggal Lahir:</span>
                <p className="text-gray-800">{formData.tempatLahir}, {formData.tanggalLahir}</p>
              </div>
              <div>
                <span className="font-semibold text-gray-600">Agama:</span>
                <p className="text-gray-800">{formData.agama}</p>
              </div>
            </div>
          </section>

          {/* 2. Identitas Orang Tua */}
          <section>
            <h3 className="text-xl font-bold text-teal-700 mb-4 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3">2</span>
              Identitas Orang Tua
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Ayah</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-600">Nama:</span>
                    <p className="text-gray-800">{formData.namaAyah}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">Pendidikan:</span>
                    <p className="text-gray-800">{getLabel(formData.pendidikanAyah, pendidikanOptions)}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">Pekerjaan:</span>
                    <p className="text-gray-800">{getLabel(formData.pekerjaanAyah, pekerjaanOptions)}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">No. HP:</span>
                    <p className="text-gray-800">{formData.noHpAyah}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Ibu</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-600">Nama:</span>
                    <p className="text-gray-800">{formData.namaIbu}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">Pendidikan:</span>
                    <p className="text-gray-800">{getLabel(formData.pendidikanIbu, pendidikanOptions)}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">Pekerjaan:</span>
                    <p className="text-gray-800">{getLabel(formData.pekerjaanIbu, pekerjaanOptions)}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600">No. HP:</span>
                    <p className="text-gray-800">{formData.noHpIbu}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Lampiran Dokumen */}
          <section>
            <h3 className="text-xl font-bold text-teal-700 mb-4 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3">3</span>
              Lampiran Dokumen
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(lampiran).map(([key, file]: [string, any]) => (
                file && (
                  <div key={key} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-teal-600">
                        {file.type.includes('image') ? '🖼️' : '📄'}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-800">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  </div>
                )
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Mengirim...
            </div>
          ) : (
            '📨 Kirim Formulir Pendaftaran'
          )}
        </button>
        
        <button
          onClick={handleEdit}
          disabled={isSubmitting}
          className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 text-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ✏️ Edit Data
        </button>
        
        <Link
          href="/ppdb/daftar"
          className="flex-1 bg-white border border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 text-center flex items-center justify-center"
        >
          ← Kembali
        </Link>
      </div>

      {/* Info */}
      <div className="text-center mt-6">
        <p className="text-sm text-gray-500">
          Dengan mengklik "Kirim Formulir Pendaftaran", Anda menyetujui bahwa data yang diisi adalah benar.
        </p>
      </div>
    </div>
  );
}