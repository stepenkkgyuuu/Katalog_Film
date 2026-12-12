"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "@/lib/db";

export async function simpanGenre(stateSebelumnya, formData) {
  const id = String(formData.get("id") ?? "").trim();
  const nama_genre = String(formData.get("nama_genre") ?? "").trim();

  if (nama_genre === "") {
    return { galat: "Nama genre wajib diisi.", nama_genre };
  }
  if (nama_genre.length < 3) {
    return { galat: "Nama genre minimal 3 karakter.", nama_genre };
  }
  if (nama_genre.length > 50) {
    return { galat: "Nama genre maksimal 50 karakter.", nama_genre };
  }

  try {
    if (id) {
      await db.query("UPDATE genre SET nama_genre = ? WHERE id = ?", [nama_genre, id]);
    } else {
      await db.query("INSERT INTO genre (nama_genre) VALUES (?)", [nama_genre]);
    }
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return { galat: `Genre "${nama_genre}" sudah ada.`, nama_genre };
    }
    throw error;
  }

  revalidatePath("/genre");
  redirect("/genre");
}

export async function hapusGenre(stateSebelumnya, formData) {
  const id = String(formData.get("id") ?? "").trim();

  try {
    await db.query("DELETE FROM genre WHERE id = ?", [id]);
  } catch (error) {
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return { galat: "Masih dipakai film, tidak bisa dihapus." };
    }
    throw error;
  }

  revalidatePath("/genre");
  return { galat: "" };
}