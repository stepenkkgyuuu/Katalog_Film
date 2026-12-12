import Link from "next/link";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Film Catalog",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <nav className="menu">
          <Link href="/" className="logo">Film Catalog</Link>
          <Link href="/film">Film</Link>
          <Link href="/genre">Genre</Link>
          <Link href="/tentang">Tentang</Link>
        </nav>
        <main className="isi">{children}</main>
      </body>
    </html>
  );
}