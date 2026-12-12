import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";

export default async function HalamanDetailGenre({ params }) {
  const { id } = await params;

  const [hasilGenre] = await db.query("SELECT * FROM genre WHERE id = ?", [id]);
  const genre = hasilGenre[0];
  if (!genre) notFound();

  const [daftarFilm] = await db.query(
    "SELECT id, title, director, year, imdb_rating FROM film WHERE genre_id = ? ORDER BY title",
    [id]
  );

  return (
    <div>
      <h1>Genre: {genre.nama_genre}</h1>
      {daftarFilm.length === 0 ? (
        <p>Belum ada film pada genre ini.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Judul</th>
              <th>Sutradara</th>
              <th>Tahun</th>
              <th className="angka">Rating</th>
            </tr>
          </thead>
          <tbody>
            {daftarFilm.map((film) => (
              <tr key={film.id}>
                <td>
                  <Link href={`/film/${film.id}`}>{film.title}</Link>
                </td>
                <td>{film.director ?? "-"}</td>
                <td>{film.year}</td>
                <td className="angka">{film.imdb_rating ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p style={{ marginTop: "16px" }}>
        <Link href="/genre">← Kembali ke daftar genre</Link>
      </p>
    </div>
  );
}