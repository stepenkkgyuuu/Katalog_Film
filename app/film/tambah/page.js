import db from "@/lib/db";
import FormFilm from "@/components/FormFilm";

export default async function HalamanTambahFilm() {
  const [daftarGenre] = await db.query("SELECT id, nama_genre FROM genre ORDER BY nama_genre");

  return (
    <div>
      <h1>Tambah Film</h1>
      <FormFilm daftarGenre={daftarGenre} />
    </div>
  );
}