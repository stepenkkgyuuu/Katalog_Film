import Link from "next/link";
import db from "@/lib/db";
import TombolHapus from "@/components/TombolHapus";
import { hapusGenre } from "./actions";

export default async function HalamanGenre() {
  const [daftarGenre] = await db.query(`
    SELECT genre.id, genre.nama_genre, COUNT(film.id) AS jumlah_film
    FROM genre
    LEFT JOIN film ON film.genre_id = genre.id
    GROUP BY genre.id, genre.nama_genre
    ORDER BY genre.nama_genre
  `);

  return (
    <div>
      <div className="atas-tabel">
        <h1>Daftar Genre</h1>
        <Link href="/genre/tambah" className="tombol">
          + Tambah Genre
        </Link>
      </div>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Genre</th>
            <th className="angka">Jumlah Film</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftarGenre.map((genre, urutan) => (
            <tr key={genre.id}>
              <td>{urutan + 1}</td>
              <td>
                <Link href={`/genre/${genre.id}`}>{genre.nama_genre}</Link>
              </td>
              <td className="angka">{genre.jumlah_film}</td>
              <td>
                <div className="aksi">
                  <Link href={`/genre/${genre.id}/ubah`} className="tombol tombol-abu">
                    Ubah
                  </Link>
                  <TombolHapus id={genre.id} nama={genre.nama_genre} aksiHapus={hapusGenre} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Total: {daftarGenre.length} genre</p>
    </div>
  );
}