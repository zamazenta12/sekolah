"use client";

import { useState } from "react";

export default function TambahKegiatanPage() {
  const [nama, setNama] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Kegiatan berhasil ditambahkan (dummy)");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tambah Kegiatan</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow rounded-xl p-6">

        <div>
          <label className="block font-semibold mb-1">Nama Kegiatan</label>
          <input
            className="w-full border p-2 rounded"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Tanggal</label>
          <input
            type="date"
            className="w-full border p-2 rounded"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Deskripsi Kegiatan</label>
          <textarea
            className="w-full border p-2 rounded h-40"
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
          ></textarea>
        </div>

        <button className="bg-teal-600 text-white px-4 py-2 rounded">
          Simpan
        </button>
      </form>
    </div>
  );
}
