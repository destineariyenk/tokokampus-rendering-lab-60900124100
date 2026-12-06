
export const dynamic = "force-static";

export default function SsgPage() {
  const buildTime = new Date().toISOString();

  return (
    <div>
      <section className="hero">
        <span className="badge badge-ssg">
          SSG — Static Site Generation
        </span>

        <h1>Informasi dan Panduan Wisata WisataNusa</h1>

        <p style={{ marginTop: "0.5rem", color: "#475569" }}>
          Halaman ini berisi informasi dan panduan perjalanan wisata
          yang dibuat menjadi HTML statis saat proses npm run build.
          Server tidak perlu menjalankan query database atau merender
          ulang halaman setiap kali pengunjung membukanya.
        </p>

        <div className="meta-box">
          <strong>Waktu Build (Static Timestamp):</strong>{" "}
          <code>{buildTime}</code>
          <br />
          <em>
            Coba refresh halaman berkali-kali pada mode produksi.
            Timestamp tidak akan berubah karena halaman disajikan
            sebagai konten statis hasil proses build.
          </em>
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h3>1. Persiapan Sebelum Berwisata</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Pastikan telah menentukan destinasi wisata, jadwal
            perjalanan, transportasi, serta perlengkapan yang
            diperlukan sebelum melakukan perjalanan.
          </p>
        </article>

        <article className="card">
          <h3>2. Informasi dan Fasilitas Wisata</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Kenali fasilitas yang tersedia di setiap destinasi,
            seperti area parkir, toilet, tempat istirahat,
            pusat informasi, dan fasilitas pendukung lainnya.
          </p>
        </article>

        <article className="card">
          <h3>3. Panduan Pemesanan Tiket</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Pilih destinasi wisata, tentukan tanggal kunjungan,
            masukkan jumlah tiket, dan periksa kembali informasi
            pemesanan sebelum melakukan konfirmasi.
          </p>
        </article>

        <article className="card">
          <h3>4. Keselamatan dan Kebersihan</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Patuhi peraturan pengelola wisata, jaga kebersihan
            lingkungan, dan utamakan keselamatan selama
            melakukan perjalanan.
          </p>
        </article>

        <article className="card">
          <h3>5. Eksplorasi Wisata Alam</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Jelajahi keindahan alam Sulawesi Selatan, mulai dari
            pantai, pegunungan, air terjun, hingga kawasan
            karst yang memiliki daya tarik tersendiri.
          </p>
        </article>

        <article className="card">
          <h3>6. Informasi Kebijakan Kunjungan</h3>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Perhatikan ketentuan kunjungan, jam operasional,
            harga tiket, serta kebijakan pembatalan yang
            ditetapkan oleh masing-masing pengelola wisata.
          </p>
        </article>
      </section>
    </div>
  );
}
