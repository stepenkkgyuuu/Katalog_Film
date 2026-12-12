"use client";

import { useActionState } from "react";

export default function TombolHapus({ id, nama, aksiHapus }) {
  const [state, formAction, sedangProses] = useActionState(aksiHapus, {});

  function konfirmasi(e) {
    if (!confirm(`Yakin ingin menghapus "${nama}"?`)) {
      e.preventDefault();
    }
  }

  return (
    <div>
      <form action={formAction} onSubmit={konfirmasi}>
        <input type="hidden" name="id" value={id} />
        <button type="submit" className="tombol tombol-merah" disabled={sedangProses}>
          {sedangProses ? "Menghapus..." : "Hapus"}
        </button>
      </form>
      {state.galat && <p className="galat">{state.galat}</p>}
    </div>
  );
}