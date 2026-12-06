
import { getProductsWithDelay, formatRupiah } from "@/lib/data";

// Halaman statis yang diperbarui otomatis setiap 30 detik
export const revalidate = 30;

export default async function IsrPage() {
  const { generatedAt, items } = await getProductsWithDelay(400);

  return (
    <div>
      <section className="hero">
        <span className="badge badge-isr">
          ISR — Incremental Static Regeneration (30s)
        </span>

        <h1>Katalog Destinasi Wisata Ter-cache (ISR)</h1>

        <p style={{ marginTop: "0.5rem", color: "#475569" }}>
          Informasi destinasi wisata disajikan dari cache
          sehingga halaman dapat dimuat dengan cepat seperti SSG.
          Next.js akan meregenerasi halaman di latar belakang
          setelah masa berlaku <strong>30 detik</strong> terlewati.
        </p>

        <div className="meta-box">
          <strong>Terakhir Diregenerasi:</strong>{" "}
          <code>{generatedAt}</code>
          <br />
          <em>
            Reload sebelum 30 detik: timestamp tetap sama
            (Cache HIT). Tunggu lebih dari 30 detik,
            kemudian reload dua kali untuk melihat
            pembaruan halaman di latar belakang.
          </em>
        </div>
      </section>

      <section className="grid">
        {items.map((item) => (
          <article key={item.id} className="card">
            <small style={{ color: "#64748b" }}>
              {item.category} | {item.location}
            </small>

            <h3>{item.name}</h3>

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
          </article>
        ))}
      </section>
    </div>
  );
}
