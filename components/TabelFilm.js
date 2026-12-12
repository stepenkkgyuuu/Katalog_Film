"use client";

import { useState } from "react";
import Link from "next/link";
import TombolHapus from "@/components/TombolHapus";
import { hapusFilm } from "@/app/film/actions";

export default function TabelFilm({ daftarFilm }) {
  const [kata, setKata] = useState("");

  const hasil = daftarFilm.filter((film) =>
    film.title.toLowerCase().includes(kata.toLowerCase())
  );

  return (
    <div>
      <input
        className="cari"
        placeholder="Cari judul film..."
        value={kata}
        onChange={(e) => setKata(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <th>Judul</th>
            <th>Sutradara</th>
            <th>Tahun</th>
            <th className="angka">Rating</th>
            <th>Genre</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {hasil.map((film) => (
            <tr key={film.id}>
              <td>
                <Link href={`/film/${film.id}`}>{film.title}</Link>
              </td>
              <td>{film.director ?? "-"}</td>
              <td>{film.year}</td>
              <td className="angka">{film.imdb_rating ?? "-"}</td>
              <td>{film.nama_genre}</td>
              <td>
                <div className="aksi">
                  <Link href={`/film/${film.id}/ubah`} className="tombol tombol-abu">
                    Ubah
                  </Link>
                  <TombolHapus id={film.id} nama={film.title} aksiHapus={hapusFilm} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {hasil.length === 0 && <p>Film tidak ditemukan.</p>}
    </div>
  );
}