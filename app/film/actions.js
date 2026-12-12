"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "@/lib/db";

export async function simpanFilm(stateSebelumnya, formData) {
  const nilai = {
    id: String(formData.get("id") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    director: String(formData.get("director") ?? "").trim(),
    year: String(formData.get("year") ?? "").trim(),
    imdb_rating: String(formData.get("imdb_rating") ?? "").trim(),
    runtime: String(formData.get("runtime") ?? "").trim(),
    type: String(formData.get("type") ?? "movie").trim() || "movie",
    genre_id: String(formData.get("genre_id") ?? "").trim(),
    poster: String(formData.get("poster") ?? "").trim(),
    plot: String(formData.get("plot") ?? "").trim(),
  };

  const galat = {};

  if (nilai.title === "") galat.title = "Judul film wajib diisi.";
  else if (nilai.title.length > 150) galat.title = "Judul maksimal 150 karakter.";

  if (nilai.director === "") galat.director = "Sutradara wajib diisi.";
  else if (nilai.director.length > 100) galat.director = "Sutradara maksimal 100 karakter.";

  const tahun = Number(nilai.year);
  const tahunIni = new Date().getFullYear();
  if (nilai.year === "" || !Number.isInteger(tahun) || tahun < 1900 || tahun > tahunIni) {
    galat.year = `Tahun harus bilangan bulat antara 1900 dan ${tahunIni}.`;
  }

  const rating = nilai.imdb_rating === "" ? null : Number(nilai.imdb_rating);
  if (rating !== null && (Number.isNaN(rating) || rating < 0 || rating > 10)) {
    galat.imdb_rating = "Rating harus angka antara 0 sampai 10.";
  }

  if (nilai.genre_id === "") galat.genre_id = "Genre wajib dipilih.";

  if (Object.keys(galat).length > 0) {
    return { galat, nilai };
  }

  const data = [
    nilai.title,
    nilai.director,
    String(tahun),
    rating,
    nilai.runtime || null,
    nilai.type,
    nilai.poster || null,
    nilai.plot || null,
    nilai.genre_id,
  ];

  try {
    if (nilai.id) {
      await db.query(
        "UPDATE film SET title = ?, director = ?, year = ?, imdb_rating = ?, runtime = ?, type = ?, poster = ?, plot = ?, genre_id = ? WHERE id = ?",
        [...data, nilai.id]
      );
    } else {
      await db.query(
        "INSERT INTO film (title, director, year, imdb_rating, runtime, type, poster, plot, genre_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        data
      );
    }
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return { galat: { genre_id: "Genre tidak ditemukan. Muat ulang halaman." }, nilai };
    }
    throw error;
  }

  revalidatePath("/film");
  revalidatePath("/genre");
  redirect("/film");
}

export async function hapusFilm(stateSebelumnya, formData) {
  const id = String(formData.get("id") ?? "").trim();
  await db.query("DELETE FROM film WHERE id = ?", [id]);
  revalidatePath("/film");
  revalidatePath("/genre");
  return { galat: "" };
}