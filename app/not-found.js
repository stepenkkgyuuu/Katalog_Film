import Link from "next/link";

export default function TidakDitemukan() {
  return (
    <div>
      <h1>Data Tidak Ditemukan</h1>
      <p>Halaman atau data yang kamu cari tidak tersedia.</p>
      <Link href="/" className="tombol">Kembali ke Beranda</Link>
    </div>
  );
}