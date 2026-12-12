"use client";

import { useActionState } from "react";
import Link from "next/link";
import { simpanGenre } from "@/app/genre/actions";

export default function FormGenre({ genre }) {
  const [state, formAction, sedangProses] = useActionState(simpanGenre, {});

  return (
    <form action={formAction} className="form">
      <input type="hidden" name="id" defaultValue={genre?.id ?? ""} />

      <label htmlFor="nama_genre">Nama Genre</label>
      <input
        id="nama_genre"
        name="nama_genre"
        defaultValue={state.nama_genre ?? genre?.nama_genre ?? ""}
      />

      {state.galat && <p className="galat">{state.galat}</p>}

      <div className="tombol-form">
        <button type="submit" className="tombol" disabled={sedangProses}>
          {sedangProses ? "Menyimpan..." : "Simpan"}
        </button>
        <Link href="/genre" className="tombol tombol-abu">
          Batal
        </Link>
      </div>
    </form>
  );
}