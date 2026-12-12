import { notFound } from "next/navigation";
import db from "@/lib/db";
import FormGenre from "@/components/FormGenre";

export default async function HalamanUbahGenre({ params }) {
  const { id } = await params;

  const [hasil] = await db.query("SELECT * FROM genre WHERE id = ?", [id]);
  const genre = hasil[0];
  if (!genre) notFound();

  return (
    <div>
      <h1>Ubah Genre</h1>
      <FormGenre genre={genre} />
    </div>
  );
}