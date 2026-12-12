"use client";

import { useState } from "react";
import Link from "next/link";

function ambilGambarCadangan(images) {
  if (!images) return "";
  try {
    const daftar = typeof images === "string" ? JSON.parse(images) : images;
    return Array.isArray(daftar) && daftar.length > 0 ? daftar[0] : "";
  } catch {
    return "";
  }
}

export default function PosterBeranda({ film }) {
  const gambarCadangan = ambilGambarCadangan(film.images);
  const [src, setSrc] = useState(film.poster || gambarCadangan);
  const [gagalTotal, setGagalTotal] = useState(false);

  function tanganiErrorGambar() {
    if (gambarCadangan && src !== gambarCadangan) {
      setSrc(gambarCadangan);
    } else {
      setGagalTotal(true);
    }
  }

  return (
    <Link href={`/film/${film.id}`} className="kartu-poster">
      {src && !gagalTotal ? (
        <img src={src} alt={film.title} onError={tanganiErrorGambar} />
      ) : (
        <div className="poster-kosong">Tanpa Poster</div>
      )}
      <div className="judul-poster">{film.title}</div>
      <div className="meta-poster">
        {film.year} • {film.nama_genre}
      </div>
    </Link>
  );
}