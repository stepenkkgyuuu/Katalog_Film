import { notFound } from "next/navigation";
import db from "@/lib/db";
import FormFilm from "@/components/FormFilm";

export default async function HalamanUbahFilm({ params }) {
  const { id } = await params;

  const [hasil] = await db.query("SELECT * FROM film WHERE id = ?", [id]);
  const film = hasil[0];
  if (!film) notFound();

  const [daftarGenre] = await db.query("SELECT id, nama_genre FROM genre ORDER BY nama_genre");

  return (
    <div>
      <h1>Ubah Film</h1>
      <FormFilm daftarGenre={daftarGenre} film={film} />
    </div>
  );
}