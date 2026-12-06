
import Link from "next/link";

export default function HomePage() {
  const routes = [
    {
      path: "/baseline-csr",
      badge: "CSR (Baseline Bermasalah)",
      badgeClass: "badge-csr",
      title: "Katalog Wisata Tanpa Optimasi",
      desc: "Data destinasi wisata diambil melalui useEffect dengan delay. Banner promosi muncul terlambat sehingga memicu CLS, sedangkan kalkulasi berat saat interaksi dapat meningkatkan INP. Gunakan halaman ini untuk Baseline Profiling."
    },
    {
      path: "/ssg",
      badge: "SSG (Static Site Generation)",
      badgeClass: "badge-ssg",
      title: "Informasi dan Panduan Wisata",
      desc: "Halaman informasi wisata dirender saat build time. Cocok untuk konten statis seperti panduan perjalanan, informasi fasilitas, dan kebijakan wisata yang jarang berubah."
    },
    {
      path: "/isr",
      badge: "ISR (Revalidate 30 detik)",
      badgeClass: "badge-isr",
      title: "Katalog Destinasi Wisata",
      desc: "Informasi destinasi wisata disajikan dari cache dan diperbarui secara bertahap setiap 30 detik. Bandingkan timestamp sebelum dan sesudah masa revalidasi."
    },
    {
      path: "/ssr",
      badge: "SSR (Server-Side Rendering)",
      badgeClass: "badge-ssr",
      title: "Ketersediaan Tiket Wisata",
      desc: "Informasi ketersediaan tiket dan kuota wisata dirender ulang oleh server pada setiap request. Data lebih mutakhir, tetapi membutuhkan waktu respons server."
    },
    {
      path: "/streaming",
      badge: "SSR + Streaming (Suspense)",
      badgeClass: "badge-stream",
      title: "Detail Destinasi dan Ulasan Wisata",
      desc: "Informasi utama destinasi dikirim lebih dahulu ke browser, sedangkan bagian ulasan pengunjung dimuat secara bertahap menggunakan React Suspense."
    }
  ];

  return (
    <div>
      <section className="hero">
        <h1>WisataNusa – Platform Informasi dan Pemesanan Wisata</h1>

        <p style={{ marginTop: "0.75rem", color: "#475569" }}>
          Selamat datang di <strong>WisataNusa</strong>, platform informasi
          dan pemesanan wisata yang membantu pengunjung menemukan destinasi,
          memperoleh informasi perjalanan, serta melihat ketersediaan tiket.
          Aplikasi ini juga digunakan untuk menganalisis perbedaan strategi
          <strong> CSR, SSG, ISR, SSR, dan Streaming</strong> menggunakan
          Chrome DevTools.
        </p>

        <div className="meta-box">
          <strong>Penting:</strong> Untuk memperoleh hasil pengukuran
          Core Web Vitals (LCP, INP, CLS) yang akurat, jalankan aplikasi
          dalam mode produksi menggunakan{" "}
          <code>npm run build &amp;&amp; npm start</code>,
          kemudian buka melalui jendela <strong>Incognito</strong>.
        </div>
      </section>

      <section className="grid">
        {routes.map((r) => (
          <Link key={r.path} href={r.path} className="card">
            <span className={`badge ${r.badgeClass}`}>
              {r.badge}
            </span>

            <h3>{r.title}</h3>

            <p style={{ fontSize: "0.92rem", color: "#475569" }}>
              {r.desc}
            </p>

            <span
              style={{
                marginTop: "auto",
                color: "#2563eb",
                fontWeight: 600,
                fontSize: "0.9rem"
              }}
            >
              Buka rute {r.path} &rarr;
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
