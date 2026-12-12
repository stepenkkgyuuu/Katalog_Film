import Link from "next/link";
import db from "@/lib/db";
import KartuMenu from "@/components/KartuMenu";
import PosterBeranda from "@/components/PosterBeranda";

export default async function Beranda() {
  const [daftarFilm] = await db.query(`
    SELECT film.id, film.title, film.year, film.imdb_rating,
           film.poster, film.images, genre.nama_genre
    FROM film
    JOIN genre ON genre.id = film.genre_id
    ORDER BY film.id ASC
  `);

  return (
    <div>
      <h1>Selamat Datang di Film Catalog</h1>
      <p>Aplikasi sederhana untuk mencatat daftar film dan genrenya.</p>

      <div className="daftar-kartu">
        <KartuMenu
          judul="Film"
          keterangan="Lihat, tambah, ubah, dan hapus data film."
          tujuan="/film"
        />
        <KartuMenu
          judul="Genre"
          keterangan="Kelola daftar genre film."
          tujuan="/genre"
        />
        <KartuMenu
          judul="Tentang"
          keterangan="Kenali informasi aplikasi ini."
          tujuan="/tentang"
        />
      </div>

      <div className="atas-tabel" style={{ marginTop: "32px" }}>
        <h2>Koleksi Poster Film</h2>
        <Link href="/film">Lihat semua →</Link>
      </div>

      {daftarFilm.length === 0 ? (
        <p>Belum ada data film.</p>
      ) : (
        <div className="baris-poster">
          {daftarFilm.map((film) => (
            <PosterBeranda key={film.id} film={film} />
          ))}
        </div>
      )}
    </div>
  );
}