
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "WisataNusa — Platform Informasi dan Pemesanan Wisata",
  description:
    "WisataNusa merupakan platform informasi dan pemesanan wisata untuk menjelajahi berbagai destinasi. Dikembangkan untuk praktikum analisis strategi rendering modern CSR, SSR, SSG, ISR, dan Streaming."
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="navbar">
          <Link href="/" className="navbar-brand">
            WisataNusa | Rendering Lab
          </Link>

          <nav className="nav-links">
            <Link href="/baseline-csr" className="nav-link">
              Baseline CSR
            </Link>

            <Link href="/ssg" className="nav-link">
              SSG
            </Link>

            <Link href="/isr" className="nav-link">
              ISR (30s)
            </Link>

            <Link href="/ssr" className="nav-link">
              SSR
            </Link>

            <Link href="/streaming" className="nav-link">
              Streaming
            </Link>
          </nav>
        </header>

        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
