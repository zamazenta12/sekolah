"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Define the form data type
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

interface FileData {
  kk: File | null;
  ktpAyah: File | null;
  ktpIbu: File | null;
  akteLahir: File | null;
  foto: File | null;
}

export default function PPDBDaftarPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    // Identitas Peserta Didik
    namaLengkap: "",
    namaPanggilan: "",
    jenisKelamin: "",
    nik: "",
    tempatLahir: "",
    tanggalLahir: "",
    agama: "",
    kewarganegaraan: "Indonesia",
    alamat: "",
    dusun: "",
    kelurahan: "",
    kecamatan: "Tanjung Emas",
    kabupaten: "Tanah Datar",
    provinsi: "Sumatera Barat",
    jenisTinggal: "",
    transportasi: "",
    statusAnak: "",
    anakKe: "",

    // Data Ayah
    namaAyah: "",
    nikAyah: "",
    tempatLahirAyah: "",
    tanggalLahirAyah: "",
    agamaAyah: "",
    kewarganegaraanAyah: "Indonesia",
    pendidikanAyah: "",
    pekerjaanAyah: "",
    penghasilanAyah: "",
    alamatRumahAyah: "",
    alamatKantorAyah: "",
    noHpAyah: "",

    // Data Ibu
    namaIbu: "",
    nikIbu: "",
    tempatLahirIbu: "",
    tanggalLahirIbu: "",
    agamaIbu: "",
    kewarganegaraanIbu: "Indonesia",
    pendidikanIbu: "",
    pekerjaanIbu: "",
    penghasilanIbu: "",
    alamatRumahIbu: "",
    alamatKantorIbu: "",
    noHpIbu: "",

    // Data Wali
    namaWali: "",
    tempatLahirWali: "",
    tanggalLahirWali: "",
    pendidikanWali: "",
    pekerjaanWali: "",
    penghasilanWali: "",

    // Data Periodik
    tinggiBadan: "",
    beratBadan: "",
    lingkarKepala: "",
    imunisasi: "",
    ciriKhusus: "",
    jarakSekolah: "",
    waktuTempuh: "",
    jumlahSaudara: "",
    hobby: "",
    citaCita: "",

    // Pendaftaran
    statusMasuk: "",
    pernahPAUD: "",
    namaPAUD: ""
  });

  const [lampiran, setLampiran] = useState<FileData>({
    kk: null,
    ktpAyah: null,
    ktpIbu: null,
    akteLahir: null,
    foto: null
  });

  const [uploadProgress, setUploadProgress] = useState({
    kk: 0,
    ktpAyah: 0,
    ktpIbu: 0,
    akteLahir: 0,
    foto: 0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileType: keyof FileData) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate upload progress
      simulateUploadProgress(fileType);
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File terlalu besar. Maksimal ukuran file adalah 5MB.");
        return;
      }

      // Check file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        alert("Hanya file JPG, PNG, dan PDF yang diizinkan.");
        return;
      }

      setLampiran(prev => ({ ...prev, [fileType]: file }));
    }
  };

  const simulateUploadProgress = (fileType: keyof FileData) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(prev => ({ ...prev, [fileType]: progress }));
      
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 100);
  };

  const removeFile = (fileType: keyof FileData) => {
    setLampiran(prev => ({ ...prev, [fileType]: null }));
    setUploadProgress(prev => ({ ...prev, [fileType]: 0 }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if required files are uploaded
    if (!lampiran.kk || !lampiran.akteLahir) {
      alert("Harap upload Kartu Keluarga dan Akte Kelahiran yang merupakan dokumen wajib.");
      return;
    }

    // Store data in sessionStorage for confirmation page
    const formData = {
      form,
      lampiran: Object.fromEntries(
        Object.entries(lampiran).map(([key, file]) => [
          key, 
          file ? { name: file.name, size: file.size, type: file.type } : null
        ])
      )
    };

    sessionStorage.setItem('ppdbFormData', JSON.stringify(formData));
    
    // Navigate to confirmation page
    router.push('/ppdb/konfirmasi');
  };

  const pendidikanOptions = [
    { value: "", label: "Pilih Pendidikan" },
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
    { value: "", label: "Pilih Pekerjaan" },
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
    { value: "", label: "Pilih Penghasilan" },
    { value: "01", label: "< Rp. 500.000" },
    { value: "02", label: "Rp. 500.000 - Rp.999.999" },
    { value: "03", label: "Rp. 1.000.000 - Rp.1.999.999" },
    { value: "04", label: "Rp. 2.000.000 - Rp.4.999.999" },
    { value: "05", label: "Rp. 5.000.000 - Rp.20.000.000" },
    { value: "06", label: "> Rp.20.000.000" },
    { value: "07", label: "Tidak Berpenghasilan" }
  ];

  const jenisTinggalOptions = [
    { value: "", label: "Pilih Jenis Tinggal" },
    { value: "1", label: "Bersama orang tua" },
    { value: "2", label: "Wali" },
    { value: "3", label: "Kost" },
    { value: "4", label: "Asrama" },
    { value: "5", label: "Panti asuhan" },
    { value: "9", label: "Lainnya" }
  ];

  const transportasiOptions = [
    { value: "", label: "Pilih Transportasi" },
    { value: "1", label: "Jalan Kaki" },
    { value: "2", label: "Kendaraan pribadi" },
    { value: "3", label: "Kendaraan umum/angkot" },
    { value: "4", label: "Jemputan Sekolah" },
    { value: "5", label: "Kereta Api" },
    { value: "6", label: "Ojek" },
    { value: "99", label: "Lainnya" }
  ];

  const statusAnakOptions = [
    { value: "", label: "Pilih Status" },
    { value: "1", label: "Anak Kandung" },
    { value: "2", label: "Anak Tiri" },
    { value: "3", label: "Anak Angkat" },
    { value: "9", label: "Lainnya" }
  ];

  const agamaOptions = [
    { value: "", label: "Pilih Agama" },
    { value: "Islam", label: "Islam" },
    { value: "Kristen", label: "Kristen" },
    { value: "Katolik", label: "Katolik" },
    { value: "Hindu", label: "Hindu" },
    { value: "Buddha", label: "Buddha" },
    { value: "Konghucu", label: "Konghucu" }
  ];

  const FileUpload = ({ 
    label, 
    fileType, 
    required = false,
    acceptedTypes = "image/*,.pdf"
  }: {
    label: string;
    fileType: keyof FileData;
    required?: boolean;
    acceptedTypes?: string;
  }) => (
    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-teal-400 transition-colors">
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {!lampiran[fileType] ? (
        <div className="text-center">
          <input
            type="file"
            onChange={(e) => handleFileChange(e, fileType)}
            accept={acceptedTypes}
            className="hidden"
            id={fileType}
            required={required}
          />
          <label
            htmlFor={fileType}
            className="cursor-pointer bg-teal-50 text-teal-700 px-4 py-2 rounded-lg font-medium hover:bg-teal-100 transition-colors inline-block"
          >
            📎 Pilih File
          </label>
          <p className="text-xs text-gray-500 mt-2">
            Format: JPG, PNG, PDF (Maks. 5MB)
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between bg-green-50 rounded-lg p-3">
          <div className="flex items-center space-x-3">
            <div className="text-green-600">
              {lampiran[fileType]?.type.includes('image') ? '🖼️' : '📄'}
            </div>
            <div>
              <p className="font-medium text-sm text-gray-800">
                {lampiran[fileType]?.name}
              </p>
              <p className="text-xs text-gray-500">
                {(lampiran[fileType]!.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          
          {uploadProgress[fileType] < 100 ? (
            <div className="flex items-center space-x-2">
              <div className="w-16 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-teal-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress[fileType]}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-600">{uploadProgress[fileType]}%</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => removeFile(fileType)}
              className="text-red-600 hover:text-red-800 text-sm font-medium"
            >
              Hapus
            </button>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-teal-600 transition-colors">Beranda</Link>
        <span>›</span>
        <Link href="/ppdb" className="hover:text-teal-600 transition-colors">PPDB</Link>
        <span>›</span>
        <span className="text-gray-400">Formulir Pendaftaran</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          FORMULIR SISTEM PENERIMAAN MURID BARU (SPMB)
        </h1>
        <p className="text-lg text-gray-600">
          TAHUN PELAJARAN 2025/2026
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-red-600 font-semibold mt-4">
          MOHON DATA DIISI DENGAN LENGKAP DAN BENAR
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <form onSubmit={handleSubmit} className="space-y-8 p-8">
          
          {/* 1. IDENTITAS PESERTA DIDIK */}
          <section className="border-b border-gray-200 pb-8">
            <h2 className="text-xl font-bold text-teal-700 mb-6 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">1</span>
              IDENTITAS PESERTA DIDIK
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  a. Nama Lengkap *
                </label>
                <input
                  type="text"
                  name="namaLengkap"
                  value={form.namaLengkap}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  b. Nama Panggilan *
                </label>
                <input
                  type="text"
                  name="namaPanggilan"
                  value={form.namaPanggilan}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  c. Jenis Kelamin *
                </label>
                <select
                  name="jenisKelamin"
                  value={form.jenisKelamin}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Pilih Jenis Kelamin</option>
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  d. NIK *
                </label>
                <input
                  type="text"
                  name="nik"
                  value={form.nik}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  e. Tempat Lahir *
                </label>
                <input
                  type="text"
                  name="tempatLahir"
                  value={form.tempatLahir}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  e. Tanggal Lahir *
                </label>
                <input
                  type="date"
                  name="tanggalLahir"
                  value={form.tanggalLahir}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  f. Agama *
                </label>
                <select
                  name="agama"
                  value={form.agama}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  {agamaOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  g. Kewarganegaraan *
                </label>
                <input
                  type="text"
                  name="kewarganegaraan"
                  value={form.kewarganegaraan}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Alamat */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                h. Alamat Tempat Tinggal *
              </label>
              <textarea
                name="alamat"
                value={form.alamat}
                onChange={handleChange}
                rows={3}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Dusun
                </label>
                <input
                  type="text"
                  name="dusun"
                  value={form.dusun}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Kelurahan/Desa
                </label>
                <input
                  type="text"
                  name="kelurahan"
                  value={form.kelurahan}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Kecamatan
                </label>
                <input
                  type="text"
                  name="kecamatan"
                  value={form.kecamatan}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Kabupaten
                </label>
                <input
                  type="text"
                  name="kabupaten"
                  value={form.kabupaten}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Provinsi
                </label>
                <input
                  type="text"
                  name="provinsi"
                  value={form.provinsi}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  i. Jenis Tinggal *
                </label>
                <select
                  name="jenisTinggal"
                  value={form.jenisTinggal}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  {jenisTinggalOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  j. Transportasi ke Sekolah *
                </label>
                <select
                  name="transportasi"
                  value={form.transportasi}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  {transportasiOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  k. Status Anak dalam Keluarga *
                </label>
                <select
                  name="statusAnak"
                  value={form.statusAnak}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  {statusAnakOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  l. Anak Keberapa *
                </label>
                <input
                  type="number"
                  name="anakKe"
                  value={form.anakKe}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                  min="1"
                />
              </div>
            </div>
          </section>

          {/* 2. IDENTITAS ORANG TUA/WALI */}
          <section className="border-b border-gray-200 pb-8">
            <h2 className="text-xl font-bold text-teal-700 mb-6 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">2</span>
              IDENTITAS ORANG TUA/WALI
            </h2>

            {/* Data Ayah */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">a. Data Ayah</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Ayah *
                  </label>
                  <input
                    type="text"
                    name="namaAyah"
                    value={form.namaAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    NIK Ayah *
                  </label>
                  <input
                    type="text"
                    name="nikAyah"
                    value={form.nikAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tempat Lahir Ayah *
                  </label>
                  <input
                    type="text"
                    name="tempatLahirAyah"
                    value={form.tempatLahirAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tanggal Lahir Ayah *
                  </label>
                  <input
                    type="date"
                    name="tanggalLahirAyah"
                    value={form.tanggalLahirAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Agama Ayah *
                  </label>
                  <select
                    name="agamaAyah"
                    value={form.agamaAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {agamaOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kewarganegaraan Ayah *
                  </label>
                  <input
                    type="text"
                    name="kewarganegaraanAyah"
                    value={form.kewarganegaraanAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pendidikan Ayah *
                  </label>
                  <select
                    name="pendidikanAyah"
                    value={form.pendidikanAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {pendidikanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pekerjaan Ayah *
                  </label>
                  <select
                    name="pekerjaanAyah"
                    value={form.pekerjaanAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {pekerjaanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Penghasilan Bulanan Ayah *
                  </label>
                  <select
                    name="penghasilanAyah"
                    value={form.penghasilanAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {penghasilanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alamat Rumah Ayah *
                  </label>
                  <textarea
                    name="alamatRumahAyah"
                    value={form.alamatRumahAyah}
                    onChange={handleChange}
                    rows={2}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alamat Kantor Ayah
                  </label>
                  <textarea
                    name="alamatKantorAyah"
                    value={form.alamatKantorAyah}
                    onChange={handleChange}
                    rows={2}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    No. HP/WA Ayah *
                  </label>
                  <input
                    type="tel"
                    name="noHpAyah"
                    value={form.noHpAyah}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Data Ibu */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">b. Data Ibu</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Ibu *
                  </label>
                  <input
                    type="text"
                    name="namaIbu"
                    value={form.namaIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    NIK Ibu *
                  </label>
                  <input
                    type="text"
                    name="nikIbu"
                    value={form.nikIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tempat Lahir Ibu *
                  </label>
                  <input
                    type="text"
                    name="tempatLahirIbu"
                    value={form.tempatLahirIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tanggal Lahir Ibu *
                  </label>
                  <input
                    type="date"
                    name="tanggalLahirIbu"
                    value={form.tanggalLahirIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Agama Ibu *
                  </label>
                  <select
                    name="agamaIbu"
                    value={form.agamaIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {agamaOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kewarganegaraan Ibu *
                  </label>
                  <input
                    type="text"
                    name="kewarganegaraanIbu"
                    value={form.kewarganegaraanIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pendidikan Ibu *
                  </label>
                  <select
                    name="pendidikanIbu"
                    value={form.pendidikanIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {pendidikanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pekerjaan Ibu *
                  </label>
                  <select
                    name="pekerjaanIbu"
                    value={form.pekerjaanIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {pekerjaanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Penghasilan Bulanan Ibu *
                  </label>
                  <select
                    name="penghasilanIbu"
                    value={form.penghasilanIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    {penghasilanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alamat Rumah Ibu *
                  </label>
                  <textarea
                    name="alamatRumahIbu"
                    value={form.alamatRumahIbu}
                    onChange={handleChange}
                    rows={2}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alamat Kantor Ibu
                  </label>
                  <textarea
                    name="alamatKantorIbu"
                    value={form.alamatKantorIbu}
                    onChange={handleChange}
                    rows={2}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    No. HP/WA Ibu *
                  </label>
                  <input
                    type="tel"
                    name="noHpIbu"
                    value={form.noHpIbu}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Data Wali */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">c. Data Wali (jika ada)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Wali
                  </label>
                  <input
                    type="text"
                    name="namaWali"
                    value={form.namaWali}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tempat Lahir Wali
                  </label>
                  <input
                    type="text"
                    name="tempatLahirWali"
                    value={form.tempatLahirWali}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tanggal Lahir Wali
                  </label>
                  <input
                    type="date"
                    name="tanggalLahirWali"
                    value={form.tanggalLahirWali}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pendidikan Wali
                  </label>
                  <select
                    name="pendidikanWali"
                    value={form.pendidikanWali}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    {pendidikanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pekerjaan Wali
                  </label>
                  <select
                    name="pekerjaanWali"
                    value={form.pekerjaanWali}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    {pekerjaanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Penghasilan Bulanan Wali
                  </label>
                  <select
                    name="penghasilanWali"
                    value={form.penghasilanWali}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    {penghasilanOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* 3. DATA PERIODIK */}
          <section className="border-b border-gray-200 pb-8">
            <h2 className="text-xl font-bold text-teal-700 mb-6 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">3</span>
              DATA PERIODIK
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  a. Tinggi Badan (cm) *
                </label>
                <input
                  type="number"
                  name="tinggiBadan"
                  value={form.tinggiBadan}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  b. Berat Badan (kg) *
                </label>
                <input
                  type="number"
                  name="beratBadan"
                  value={form.beratBadan}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  c. Lingkar Kepala (cm)
                </label>
                <input
                  type="number"
                  name="lingkarKepala"
                  value={form.lingkarKepala}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  d. Imunisasi Yang Diterima
                </label>
                <input
                  type="text"
                  name="imunisasi"
                  value={form.imunisasi}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Jenis imunisasi yang sudah diterima"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  e. Ciri-Ciri Khusus
                </label>
                <textarea
                  name="ciriKhusus"
                  value={form.ciriKhusus}
                  onChange={handleChange}
                  rows={2}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Ciri-ciri fisik atau kesehatan khusus"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  f. Jarak Tempat Tinggal ke Sekolah *
                </label>
                <select
                  name="jarakSekolah"
                  value={form.jarakSekolah}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Pilih Jarak</option>
                  <option value="1">Kurang dari 1 km</option>
                  <option value="2">Lebih dari 1 km</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  g. Waktu Tempuh ke Sekolah (menit) *
                </label>
                <input
                  type="number"
                  name="waktuTempuh"
                  value={form.waktuTempuh}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                  placeholder="Dalam menit"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  h. Jumlah Saudara Kandung *
                </label>
                <input
                  type="number"
                  name="jumlahSaudara"
                  value={form.jumlahSaudara}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                  min="0"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  i. Hobby
                </label>
                <input
                  type="text"
                  name="hobby"
                  value={form.hobby}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Kegiatan yang disukai anak"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  j. Cita-Cita
                </label>
                <input
                  type="text"
                  name="citaCita"
                  value={form.citaCita}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Cita-cita anak"
                />
              </div>
            </div>
          </section>

          {/* 4. PENDAFTARAN */}
          <section className="border-b border-gray-200 pb-8">
            <h2 className="text-xl font-bold text-teal-700 mb-6 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">4</span>
              PENDAFTARAN
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  a. Masuk Sekolah Ini Sebagai *
                </label>
                <select
                  name="statusMasuk"
                  value={form.statusMasuk}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Pilih Status</option>
                  <option value="1">Siswa Baru</option>
                  <option value="2">Pindahan</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  b. Pernah PAUD *
                </label>
                <select
                  name="pernahPAUD"
                  value={form.pernahPAUD}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Pilih Jawaban</option>
                  <option value="1">Ya</option>
                  <option value="2">Tidak</option>
                </select>
              </div>

              {form.pernahPAUD === "1" && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama PAUD Sebelumnya
                  </label>
                  <input
                    type="text"
                    name="namaPAUD"
                    value={form.namaPAUD}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Nama PAUD/TK sebelumnya"
                  />
                </div>
              )}
            </div>
          </section>

          {/* 5. LAMPIRAN DOKUMEN */}
          <section>
            <h2 className="text-xl font-bold text-teal-700 mb-6 flex items-center">
              <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">5</span>
              LAMPIRAN DOKUMEN
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FileUpload 
                label="Kartu Keluarga (KK)" 
                fileType="kk" 
                required={true}
              />
              
              <FileUpload 
                label="KTP Ayah" 
                fileType="ktpAyah" 
                required={true}
              />
              
              <FileUpload 
                label="KTP Ibu" 
                fileType="ktpIbu" 
                required={true}
              />
              
              <FileUpload 
                label="Akte Kelahiran Anak" 
                fileType="akteLahir" 
                required={true}
              />
              
              <FileUpload 
                label="Foto 3x4 Calon Siswa" 
                fileType="foto" 
                required={false}
                acceptedTypes="image/*"
              />
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <p><strong>Ketentuan:</strong></p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>File maksimal 5MB per dokumen</li>
                <li>Format yang diterima: JPG, PNG, PDF</li>
                <li>Pastikan dokumen terbaca dengan jelas</li>
                <li>Dokumen bertanda * wajib diupload</li>
              </ul>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg"
            >
              👁️ Lihat Konfirmasi Data
            </button>
            <Link
              href="/ppdb"
              className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 text-center flex items-center justify-center"
            >
              ← Kembali ke Informasi PPDB
            </Link>
          </div>

          <div className="text-center text-sm text-gray-500 mt-4">
            <p>Data akan ditampilkan di halaman konfirmasi sebelum dikirim</p>
          </div>
        </form>
      </div>
    </div>
  );
}