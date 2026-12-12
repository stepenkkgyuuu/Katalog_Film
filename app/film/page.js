import Link from "next/link";
import db from "@/lib/db";
import TabelFilm from "@/components/TabelFilm";

export default async function HalamanFilm() {
  const [daftarFilm] = await db.query(`
    SELECT film.id, film.title, film.director, film.year, film.imdb_rating,
           genre.nama_genre
    FROM film
    JOIN genre ON genre.id = film.genre_id
    ORDER BY film.title
  `);

  return (
    <div>
      <div className="atas-tabel">
        <h1>Daftar Film</h1>
        <Link href="/film/tambah" className="tombol">
          + Tambah Film
        </Link>
      </div>
      <TabelFilm daftarFilm={daftarFilm} />
    </div>
  );
}