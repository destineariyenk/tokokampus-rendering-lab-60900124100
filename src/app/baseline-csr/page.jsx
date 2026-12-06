
"use client";

import { useEffect, useState } from "react";
import { formatRupiah } from "@/lib/data";

// Simulasi pekerjaan berat untuk menguji INP
function simulateHeavyClientWork() {
  const start = performance.now();
  let total = 0;

  while (performance.now() - start < 280) {
    total += Math.sqrt(Math.random() * 10000);
  }

  return Math.round(total);
}

export default function BaselineCsrPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLateBanner, setShowLateBanner] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [lastWorkMs, setLastWorkMs] = useState(null);

  useEffect(() => {
    // 1. Fetch data di client-side (menunda LCP)
    fetch("/api/products?delay=1500")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.items || []);
        setLoading(false);
      });

    // 2. Banner promosi muncul terlambat (memicu CLS)
    const timer = setTimeout(() => {
      setShowLateBanner(true);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = () => {
    const t0 = performance.now();

    simulateHeavyClientWork();

    const duration = Math.round(performance.now() - t0);

    setLastWorkMs(duration);
    setCartCount((prev) => prev + 1);
  };

  return (
    <div>
      {/* Banner sengaja muncul terlambat untuk simulasi CLS */}
      {showLateBanner && (
        <div
          style={{
            background: "#087e8b",
            color: "#ffffff",
            padding: "1.5rem",
            borderRadius: "10px",
            marginBottom: "1.25rem",
            fontWeight: 600
          }}
        >
          JELAJAHI KEINDAHAN SULAWESI SELATAN!
          Temukan destinasi wisata menarik bersama WisataNusa.
          Banner ini muncul terlambat setelah 1,8 detik
          dan mendorong konten di bawahnya (CLS).
        </div>
      )}

      <section className="hero">
        <span className="badge badge-csr">
          Baseline CSR (Unoptimized)
        </span>

        <h1>Katalog Destinasi Wisata — Client-Side Rendering</h1>

        <p style={{ marginTop: "0.5rem", color: "#475569" }}>
          Informasi destinasi wisata diambil melalui browser
          menggunakan useEffect. Browser harus mengunduh JavaScript,
          menjalankan hydration, lalu melakukan fetch() ke API
          sebelum daftar destinasi ditampilkan.
        </p>

        <div className="meta-box">
          <strong>Keranjang Pemesanan:</strong> {cartCount} tiket

          {lastWorkMs !== null && (
            <span>
              {" | "}Blocking main-thread terakhir saat klik:
              <strong> {lastWorkMs} ms</strong>
            </span>
          )}
        </div>
      </section>

      {loading ? (
        <div className="skeleton">
          Memuat destinasi wisata di sisi klien
          (Client-Side Fetch 1,5 detik)...
        </div>
      ) : (
        <section className="grid">
          {products.map((item) => (
            <article key={item.id} className="card">
              <small style={{ color: "#64748b" }}>
                {item.category}
              </small>

              <h3>{item.name}</h3>

              <p style={{ fontSize: "0.9rem", color: "#475569" }}>
                {item.location}
              </p>

              <p style={{ fontSize: "0.9rem", color: "#475569" }}>
                {item.summary}
              </p>

              <p style={{ fontSize: "0.85rem", color: "#087e8b" }}>
                Rating: {item.rating}/5
              </p>

              <div className="price">
                {formatRupiah(item.price)}
              </div>

              <p style={{ fontSize: "0.85rem", color: "#64748b" }}>
                Kuota tersedia: {item.liveStock}
              </p>

              <button
                className="btn"
                onClick={handleAddToCart}
                style={{ marginTop: "auto" }}
              >
                + Pesan Tiket (Simulasi INP Berat)
              </button>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
