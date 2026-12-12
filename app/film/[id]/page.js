import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";

export default async function HalamanDetailFilm({ params }) {
  const { id } = await params;

  const [hasil] = await db.query(
    `SELECT film.*, genre.nama_genre
     FROM film
     JOIN genre ON genre.id = film.genre_id
     WHERE film.id = ?`,
    [id]
  );

  const film = hasil[0];
  if (!film) notFound();

  return (
    <div>
      <h1>{film.title}</h1>
      {film.poster && (
        <img src={film.poster} alt={film.title} className="poster-detail" />
      )}
      <table>
        <tbody>
          <tr><th>Sutradara</th><td>{film.director ?? "-"}</td></tr>
          <tr><th>Tahun Rilis</th><td>{film.year}</td></tr>
          <tr><th>Durasi</th><td>{film.runtime ?? "-"}</td></tr>
          <tr><th>Rating IMDb</th><td>{film.imdb_rating ?? "-"}</td></tr>
          <tr><th>Tipe</th><td>{film.type}</td></tr>
          <tr><th>Genre</th><td>{film.nama_genre}</td></tr>
          <tr><th>Sinopsis</th><td>{film.plot ?? "-"}</td></tr>
        </tbody>
      </table>
      <p className="aksi">
        <Link href={`/film/${film.id}/ubah`} className="tombol">
          Ubah
        </Link>
        <Link href="/film">← Kembali ke daftar film</Link>
      </p>
    </div>
  );
}