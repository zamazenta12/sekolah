"use client";
import { useState } from "react";

export default function TambahBeritaPage() {
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Berita berhasil ditambahkan (dummy)");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tambah Berita</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow rounded-xl p-6">

        <div>
          <label className="block font-semibold mb-1">Judul Berita</label>
          <input
            className="w-full border p-2 rounded"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Isi Berita</label>
          <textarea
            className="w-full border p-2 rounded h-40"
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
          ></textarea>
        </div>

        <button className="bg-teal-600 text-white px-4 py-2 rounded">
          Simpan
        </button>

      </form>
    </div>
  );
}
