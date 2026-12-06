
import { Suspense } from "react";
import {
  PRODUCTS,
  formatRupiah,
  getReviewsWithDelay
} from "@/lib/data";

export const dynamic = "force-dynamic";

// Komponen ulasan yang membutuhkan waktu lebih lama
async function SlowReviewsSection() {
  const { fetchedAt, reviews } = await getReviewsWithDelay(1800);

  return (
    <div style={{ marginTop: "1rem" }}>
      <p
        style={{
          fontSize: "0.85rem",
          color: "#64748b",
          marginBottom: "0.75rem"
        }}
      >
        Bagian ulasan selesai di-stream dari server pada:{" "}
        <code>{fetchedAt}</code>
      </p>

      <div className="grid">
        {reviews.map((rev) => (
          <article key={rev.id} className="card">
            <strong>
              {rev.user} — {"★".repeat(rev.rating)}
            </strong>

            <p style={{ fontSize: "0.92rem", color: "#475569" }}>
              {rev.comment}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function StreamingPage() {
  const featured = PRODUCTS[0];

  return (
    <div>
      <section className="hero">
        <span className="badge badge-stream">
          SSR + Streaming (React Suspense)
        </span>

        <h1>{featured.name}</h1>

        <p style={{ marginTop: "0.5rem", color: "#475569" }}>
          {featured.location}
        </p>

        <p style={{ marginTop: "0.5rem", color: "#475569" }}>
          {featured.summary}
        </p>

        <div className="price" style={{ marginTop: "0.75rem" }}>
          {formatRupiah(featured.price)}
        </div>

        <div className="meta-box">
          Informasi destinasi wisata di atas dikirim{" "}
          <strong>lebih dahulu</strong> oleh server agar
          konten utama dapat segera ditampilkan.
          Sementara itu, ulasan pengunjung di bawah
          membutuhkan waktu lebih lama (simulasi 1,8 detik)
          dan di-stream secara bertahap menggunakan
          React Suspense tanpa harus menunggu seluruh
          halaman selesai diproses.
        </div>
      </section>

      <section style={{ marginTop: "1.5rem" }}>
        <h2>Ulasan Pengunjung</h2>

        <Suspense
          fallback={
            <div className="skeleton">
              Sedang memuat ulasan pengunjung...
              (Simulasi streaming 1,8 detik)
            </div>
          }
        >
          <SlowReviewsSection />
        </Suspense>
      </section>
    </div>
  );
}
