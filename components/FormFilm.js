"use client";

import { useActionState } from "react";
import Link from "next/link";
import { simpanFilm } from "@/app/film/actions";

export default function FormFilm({ daftarGenre, film }) {
  const [state, formAction, sedangProses] = useActionState(simpanFilm, {});
  const awal = state.nilai ?? film ?? {};
  const galat = state.galat ?? {};

  return (
    <form action={formAction} className="form">
      <input type="hidden" name="id" defaultValue={film?.id ?? ""} />

      <label htmlFor="title">Judul Film</label>
      <input id="title" name="title" defaultValue={awal.title ?? ""} />
      {galat.title && <p className="galat">{galat.title}</p>}

      <label htmlFor="director">Sutradara</label>
      <input id="director" name="director" defaultValue={awal.director ?? ""} />
      {galat.director && <p className="galat">{galat.director}</p>}

      <label htmlFor="year">Tahun Rilis</label>
      <input id="year" name="year" type="number" defaultValue={awal.year ?? ""} />
      {galat.year && <p className="galat">{galat.year}</p>}

      <label htmlFor="imdb_rating">Rating IMDb (0 - 10)</label>
      <input
        id="imdb_rating"
        name="imdb_rating"
        type="number"
        step="0.1"
        defaultValue={awal.imdb_rating ?? ""}
      />
      {galat.imdb_rating && <p className="galat">{galat.imdb_rating}</p>}

      <label htmlFor="runtime">Durasi (contoh: 120 min)</label>
      <input id="runtime" name="runtime" defaultValue={awal.runtime ?? ""} />

      <label htmlFor="type">Tipe Tayangan</label>
      <select
        id="type"
        name="type"
        key={`type-${awal.type ?? "movie"}`}
        defaultValue={awal.type ?? "movie"}
      >
        <option value="movie">movie</option>
        <option value="series">series</option>
      </select>

      <label htmlFor="genre_id">Genre</label>
      <select
        id="genre_id"
        name="genre_id"
        key={`genre-${awal.genre_id ?? ""}`}
        defaultValue={awal.genre_id ?? ""}
      >
        <option value="">-- Pilih genre --</option>
        {daftarGenre.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.nama_genre}
          </option>
        ))}
      </select>
      {galat.genre_id && <p className="galat">{galat.genre_id}</p>}

      <label htmlFor="poster">Path / URL Poster (contoh: /poster.jpg)</label>
      <input id="poster" name="poster" defaultValue={awal.poster ?? ""} />

      <label htmlFor="plot">Sinopsis</label>
      <textarea id="plot" name="plot" defaultValue={awal.plot ?? ""} />

      <div className="tombol-form">
        <button type="submit" className="tombol" disabled={sedangProses}>
          {sedangProses ? "Menyimpan..." : "Simpan"}
        </button>
        <Link href="/film" className="tombol tombol-abu">
          Batal
        </Link>
      </div>
    </form>
  );
}