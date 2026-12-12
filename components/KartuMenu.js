import Link from "next/link";

export default function KartuMenu({ judul, keterangan, tujuan }) {
  return (
    <Link href={tujuan} className="kartu">
      <h2>{judul}</h2>
      <p>{keterangan}</p>
    </Link>
  );
}