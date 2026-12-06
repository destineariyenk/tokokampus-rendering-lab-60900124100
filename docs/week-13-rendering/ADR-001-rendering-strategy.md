# ADR-001: Pemilihan Strategi Rendering Modern
- **Tanggal:** 2026-12-06
- **Penyusun:** Destine Ariyen Kosasih / 60900124100
- **Proyek / Repositori:** WisataNusa – Platform Informasi dan Pemesanan Wisata

## 1. Context (Konteks & Permasalahan)
Aplikasi WisataNusa merupakan platform informasi dan pemesanan wisata yang menyediakan informasi destinasi, panduan perjalanan, harga tiket, ketersediaan kuota, serta ulasan pengunjung. Aplikasi ini dikembangkan untuk memberikan kemudahan kepada pengguna dalam memperoleh informasi wisata dan melakukan simulasi pemesanan tiket.

Dalam pengembangannya, aplikasi membutuhkan strategi rendering yang tepat agar informasi dapat ditampilkan dengan cepat, responsif terhadap interaksi pengguna, serta mendukung optimasi mesin pencari (SEO). Oleh karena itu, dilakukan pengujian awal menggunakan Chrome DevTools dan Lighthouse untuk membandingkan performa beberapa pendekatan rendering, yaitu Client-Side Rendering (CSR), Static Site Generation (SSG), Incremental Static Regeneration (ISR), Server-Side Rendering (SSR), dan Streaming.

### A. Ringkasan Kebutuhan Aplikasi
- **Jenis Aplikasi:** Platform informasi dan pemesanan wisata.
- **Kebutuhan SEO:** Tinggi untuk halaman publik, terutama katalog destinasi dan panduan wisata agar informasi dapat ditemukan dan diindeks oleh mesin pencari. Sementara itu, komponen pemesanan lebih mengutamakan interaktivitas pengguna.
- **Karakteristik Data:** Informasi panduan wisata relatif statis dan jarang berubah. Data destinasi dan kuota tiket dapat mengalami perubahan sehingga membutuhkan pembaruan berkala atau pengambilan data terbaru. Sementara itu, ulasan pengunjung dapat ditampilkan secara bertahap setelah informasi utama tersedia.

### B. Temuan Baseline Profiling (Kondisi Awal)
Pengujian awal dilakukan menggunakan tiga fitur utama Chrome DevTools, yaitu Lighthouse untuk memperoleh skor performa, Performance Profiling untuk menganalisis proses rendering dan responsivitas interaksi, serta Network Timing untuk mengukur waktu respons server (TTFB).

Berdasarkan hasil pengujian, diperoleh data sebagai berikut.

**Tabel Hasil Baseline Browser Profiling**

| Halaman / Rute | Strategi Awal | LCP (detik) | INP (ms) | CLS | Hambatan Utama (Bottleneck) |
|---|---|---:|---:|---:|---|
| /baseline-csr | CSR | 1,34 s | 442 ms | 0,32 | Pengambilan data menggunakan useEffect dan fetch() menunda tampilan konten utama. Pemrosesan interaksi pada main thread juga perlu dioptimalkan. |
| /ssg | SSG | 1,31 s | – | 0,97 | Terjadi pergeseran tata letak selama pemuatan halaman meskipun konten dihasilkan sebagai HTML statis saat build. |
| /isr | ISR | 1,35 s | – | 0,84 | Terjadi pergeseran tata letak selama pemuatan halaman. Pembaruan konten bergantung pada mekanisme revalidation setiap 30 detik. |
| /ssr | SSR | – | – | 0 | TTFB mencapai 979,92 ms, tertinggi di antara rute yang diuji. Pengambilan data dan pemrosesan pada server perlu diperhatikan. |
| /streaming | SSR + Streaming | – | – | 0 | Komponen ulasan membutuhkan waktu pemrosesan tambahan sekitar 1,8 detik sebelum ditampilkan melalui React Suspense. |

**Keterangan:**

1. LCP (Largest Contentful Paint), INP (Interaction to Next Paint), dan CLS (Cumulative Layout Shift) diperoleh dari hasil Performance Profiling.
2. Tanda (–) menunjukkan metrik belum tersedia pada dokumentasi hasil pengukuran, bukan berarti nilainya 0.
3. Nilai INP sebesar 442 ms pada Baseline CSR berasal dari pengukuran interaksi sebelumnya.
4. Nilai CLS pada CSR, SSG, dan ISR masing-masing sebesar 0,32, 0,97, dan 0,84. Sementara itu, CLS pada SSR dan Streaming tercatat sebesar 0.
5. TTFB diperoleh melalui Network Timing, dengan hasil sebagai berikut:
   - /baseline-csr: 576,27 ms.
   - /ssg: 587,00 ms.
   - /isr: 865,50 ms.
   - /ssr: 979,92 ms.
   - /streaming: 585,12 ms.
6. Skor Lighthouse Performance masing-masing adalah CSR 61, SSG 72, ISR 93, SSR 95, dan Streaming 96.

**Identifikasi Temuan dan Bottleneck:**

1. **Client-Side Rendering (CSR) – /baseline-csr**

   Pada pendekatan CSR, informasi destinasi diambil menggunakan useEffect dan fetch() setelah JavaScript dijalankan di browser. Akibatnya, browser harus menjalankan JavaScript dan melakukan permintaan data terlebih dahulu sebelum konten utama dapat ditampilkan.

   Hasil pengujian menunjukkan LCP sebesar 1,34 detik, INP sebesar 442 ms, dan CLS sebesar 0,32. Durasi pemrosesan interaksi mencapai 357 ms sehingga responsivitas masih perlu dioptimalkan. Selain itu, banner promosi teramati muncul sekitar 1,8 detik setelah halaman dimuat dan berpotensi berkontribusi terhadap pergeseran tata letak.

2. **Static Site Generation (SSG) – /ssg**

   Pada pendekatan SSG, halaman panduan wisata dibuat menjadi HTML statis ketika proses build. Server tidak perlu menjalankan pengambilan data atau melakukan rendering ulang setiap kali pengunjung membuka halaman.

   Hasil pengujian menunjukkan LCP sebesar 1,31 detik dan CLS sebesar 0,97. Meskipun konten utama dapat ditampilkan dalam waktu relatif cepat, nilai CLS menunjukkan adanya pergeseran tata letak yang cukup besar selama pemuatan halaman. Hal ini menunjukkan bahwa penggunaan HTML statis belum otomatis menjamin stabilitas tata letak.

3. **Incremental Static Regeneration (ISR) – /isr**

   Pada pendekatan ISR, halaman katalog destinasi disajikan menggunakan hasil generasi statis yang disimpan dalam cache dan dapat diperbarui melalui proses regenerasi.

   Hasil pengujian menunjukkan LCP sebesar 1,35 detik dan CLS sebesar 0,84. Implementasi ISR menggunakan konfigurasi revalidate selama 30 detik. Meskipun konten dapat diperbarui secara berkala, hasil pengukuran menunjukkan adanya pergeseran tata letak yang masih perlu diperbaiki.

4. **Server-Side Rendering (SSR) – /ssr**

   Pada pendekatan SSR, informasi ketersediaan tiket diproses melalui server setiap kali terdapat permintaan halaman. Strategi ini memungkinkan informasi kuota diambil dari sumber data pada setiap permintaan.

   Hasil pengujian menunjukkan skor Lighthouse sebesar 95, TTFB sebesar 979,92 ms, dan CLS sebesar 0. TTFB merupakan yang tertinggi di antara rute yang diuji sehingga proses pengambilan data dan pemrosesan server perlu diperhatikan. Sementara itu, LCP dan INP belum tersedia pada dokumentasi pengukuran.

5. **SSR + Streaming – /streaming**

   Pada pendekatan Streaming, informasi utama destinasi dikirim lebih dahulu oleh server, sedangkan bagian ulasan pengunjung membutuhkan waktu pemrosesan tambahan dan dikirim secara bertahap menggunakan React Suspense.

   Hasil pengujian menunjukkan skor Lighthouse sebesar 96, TTFB sebesar 585,12 ms, dan CLS sebesar 0. Komponen ulasan membutuhkan waktu tambahan sekitar 1,8 detik sebelum ditampilkan. Sementara itu, LCP dan INP belum tersedia pada dokumentasi pengukuran.

Berdasarkan hasil baseline tersebut, setiap strategi rendering memiliki karakteristik dan kebutuhan penggunaan yang berbeda. CSR menunjukkan permasalahan pada responsivitas interaksi dan stabilitas layout. SSG dan ISR memiliki LCP yang relatif cepat, tetapi masih menunjukkan pergeseran tata letak. Sementara itu, SSR dan Streaming memperoleh CLS sebesar 0, meskipun masih diperlukan pengukuran LCP dan INP. Temuan ini menjadi dasar dalam menentukan pendekatan hybrid rendering pada aplikasi WisataNusa.

Referensi dokumentasi pengujian: `./baseline-profiling/`

## 2. Decision (Keputusan Arsitektur)
Berdasarkan kebutuhan aplikasi dan hasil baseline profiling, diputuskan untuk menerapkan pendekatan hybrid rendering. Pendekatan ini menggabungkan beberapa strategi rendering agar setiap halaman dapat menggunakan metode yang sesuai dengan karakteristik konten, kebutuhan pembaruan data, serta tingkat interaktivitas pengguna.

**Tabel Keputusan Strategi Rendering**

| Halaman / Rute | Strategi Terpilih | Teknik Pendukung |
|---|---|---|
| /ssg (Panduan Wisata) | SSG | HTML statis hasil build dan optimasi aset statis |
| /isr (Katalog Destinasi) | ISR | Data caching dan revalidation setiap 30 detik |
| /ssr (Ketersediaan Tiket) | SSR | Server-side data fetching |
| /streaming (Destinasi dan Ulasan) | SSR + Streaming | React Suspense dan HTML Streaming |
| Komponen Pemesanan Tiket | CSR | Client-side hydration dan event handling |

**Penjelasan Keputusan:**
1. **SSG untuk halaman Panduan Wisata:** Konten panduan wisata relatif statis sehingga dapat dibuat menjadi HTML pada saat proses build dan disajikan tanpa rendering ulang pada setiap permintaan.

2. **ISR untuk Katalog Destinasi:** Informasi destinasi dan kuota dapat berubah sehingga digunakan ISR dengan interval revalidation 30 detik agar halaman dapat diperbarui secara berkala.

3. **SSR untuk Ketersediaan Tiket:** Informasi kuota membutuhkan pengambilan data melalui server pada setiap permintaan agar informasi yang disajikan lebih aktual.

4. **SSR + Streaming untuk Destinasi dan Ulasan:** Informasi utama destinasi dikirim terlebih dahulu, kemudian ulasan pengunjung ditampilkan secara bertahap menggunakan React Suspense.

5. **CSR untuk Komponen Pemesanan Tiket:** Interaksi seperti klik tombol pemesanan dan pengelolaan event dilakukan melalui browser sehingga sesuai menggunakan pendekatan client-side.

## 3. Justification (Justifikasi Metrik & Arsitektur)
Pemilihan strategi rendering didasarkan pada hasil baseline profiling, karakteristik masing-masing strategi dalam matriks-perbandingan.md, kebutuhan bisnis aplikasi, serta target Core Web Vitals.

Target Core Web Vitals yang digunakan sebagai acuan evaluasi adalah:

- **LCP:** Maksimal 2,5 detik.
- **INP:** Maksimal 200 ms.
- **CLS:** Maksimal 0,1.

Target tersebut digunakan sebagai standar evaluasi, bukan sebagai klaim bahwa seluruh halaman telah memenuhi ketiga metrik.

### 1. Halaman Panduan Wisata menggunakan SSG
- **Alasan Performa:** SSG menghasilkan HTML statis pada saat proses build sehingga browser dapat menerima konten tanpa menunggu proses rendering dinamis pada setiap permintaan. Hasil baseline menunjukkan LCP sebesar 1,31 detik, yang berada dalam target Core Web Vitals. Namun, CLS sebesar 0,97 menunjukkan adanya pergeseran tata letak yang perlu diperbaiki.
- **Alasan Bisnis/SEO:** Informasi panduan wisata relatif jarang berubah dan merupakan konten publik yang perlu ditemukan melalui mesin pencari. Oleh karena itu, penyajian HTML statis sesuai untuk mendukung aksesibilitas dan kebutuhan SEO.

### 2. Katalog Destinasi menggunakan ISR
- **Alasan Performa:** ISR memungkinkan halaman menggunakan hasil generasi statis yang disimpan dalam cache sehingga tidak selalu memerlukan rendering ulang. Hasil baseline menunjukkan LCP sebesar 1,35 detik, yang berada dalam target Core Web Vitals. Namun, CLS sebesar 0,84 menunjukkan adanya pergeseran tata letak yang perlu dioptimalkan.
- **Alasan Bisnis/SEO:** Katalog destinasi merupakan informasi publik yang perlu diindeks mesin pencari, tetapi data destinasi dan kuota juga dapat berubah. ISR dengan revalidation 30 detik memberikan keseimbangan antara penyajian konten melalui cache dan pembaruan informasi secara berkala.

### 3. Ketersediaan Tiket menggunakan SSR
- **Alasan Performa:** SSR memungkinkan server mengambil dan memproses data sebelum mengirimkan halaman kepada browser. Hasil baseline memperoleh skor Lighthouse sebesar 95 dengan TTFB 979,92 ms dan CLS 0. TTFB yang relatif tinggi menunjukkan bahwa proses pemrosesan pada server masih perlu diperhatikan. Sementara itu, metrik LCP dan INP belum tersedia sehingga performa berdasarkan kedua metrik tersebut masih perlu dievaluasi.
- **Alasan Bisnis/SEO:** Informasi ketersediaan tiket dapat berubah sehingga membutuhkan pengambilan data pada setiap permintaan halaman. Strategi ini sesuai untuk menyajikan informasi kuota yang lebih aktual dibandingkan hanya mengandalkan hasil statis.

### 4. Halaman Destinasi dan Ulasan menggunakan SSR + Streaming
- **Alasan Performa:** Streaming memungkinkan server mengirimkan informasi utama terlebih dahulu tanpa harus menunggu seluruh komponen selesai diproses. React Suspense digunakan untuk menampilkan ulasan pengunjung secara bertahap. Hasil baseline memperoleh skor Lighthouse 96 dengan TTFB 585,12 ms dan CLS 0. Sementara itu, LCP dan INP belum tersedia sehingga masih memerlukan pengukuran lanjutan.
- **Alasan Bisnis/SEO:** Informasi destinasi merupakan konten utama yang perlu segera ditampilkan kepada pengunjung. Sementara itu, ulasan dapat dimuat kemudian sehingga tidak menghambat penyajian informasi utama.

### 5. Komponen Pemesanan Tiket menggunakan CSR
- **Alasan Performa:** CSR mendukung pemrosesan interaksi pengguna melalui browser, seperti klik tombol pemesanan dan pengelolaan event. Namun, hasil baseline menunjukkan INP sebesar 442 ms dan CLS sebesar 0,32. Nilai INP tersebut melebihi target maksimal 200 ms, sedangkan CLS juga melebihi target maksimal 0,1. Oleh karena itu, optimasi JavaScript, pengurangan pekerjaan pada main thread, dan perbaikan stabilitas layout diperlukan.
- **Alasan Bisnis/SEO:** Proses pemesanan tiket membutuhkan interaksi langsung dari pengguna. Oleh karena itu, CSR digunakan pada bagian yang bersifat interaktif, bukan sebagai strategi utama untuk seluruh konten publik.

Secara keseluruhan, pendekatan hybrid rendering dipilih karena tidak semua halaman memiliki kebutuhan yang sama. Strategi rendering harus disesuaikan dengan kebutuhan penyajian konten, pembaruan data, SEO, dan interaktivitas pengguna.

## 4. Consequences (Konsekuensi & Mitigasi)
Penerapan hybrid rendering memberikan sejumlah keuntungan dalam pengembangan aplikasi WisataNusa. Namun, penggunaan beberapa strategi rendering secara bersamaan juga menimbulkan risiko teknis yang perlu diperhatikan.

### A. Dampak Positif
1. **Peningkatan efisiensi penyajian halaman:** Halaman dengan konten relatif statis dapat disajikan melalui SSG sehingga tidak memerlukan rendering ulang pada setiap permintaan.

2. **Pembaruan informasi lebih terkontrol:** ISR memungkinkan halaman katalog menggunakan cache sekaligus melakukan regenerasi secara berkala melalui konfigurasi revalidate 30 detik.

3. **Informasi lebih aktual:** SSR memungkinkan pengambilan data melalui server pada setiap permintaan sehingga sesuai untuk informasi ketersediaan tiket.

4. **Penyajian konten secara bertahap:** Streaming memungkinkan informasi utama ditampilkan lebih dahulu, sedangkan ulasan pengunjung diproses dan ditampilkan kemudian.

5. **Interaktivitas pengguna lebih fleksibel:** CSR mendukung pengelolaan interaksi pemesanan tiket melalui browser tanpa harus merender ulang seluruh halaman.

6. **Dukungan SEO:** Penggunaan SSG, ISR, dan SSR pada halaman publik memungkinkan konten utama disajikan dalam bentuk HTML yang dapat diakses oleh mesin pencari.

### B. Dampak Negatif (Trade-off) dan Rencana Mitigasi
**1. Risiko: Data pada halaman ISR berpotensi belum diperbarui ketika proses regenerasi belum selesai.**

- **Mitigasi:** Mengatur interval revalidation sesuai kebutuhan data. Untuk perubahan data yang bersifat penting, pembaruan cache dapat dilakukan melalui mekanisme on-demand revalidation apabila diperlukan.

**2. Risiko: SSR membutuhkan pemrosesan server pada setiap permintaan sehingga dapat meningkatkan beban server dan waktu respons ketika permintaan meningkat.**

- **Mitigasi:** Mengoptimalkan proses pengambilan data, mengurangi pemrosesan yang tidak diperlukan, serta menerapkan caching pada data yang memungkinkan.

**3. Risiko: Streaming memiliki kompleksitas implementasi lebih tinggi karena komponen harus dikelola berdasarkan proses pemuatan yang berbeda.**

- **Mitigasi:** Menggunakan React Suspense secara terstruktur dan menyediakan tampilan fallback selama komponen ulasan sedang diproses.

**4. Risiko: CSR membutuhkan eksekusi JavaScript dan hydration di browser sehingga dapat memengaruhi responsivitas interaksi pengguna.**

- **Mitigasi:** Mengoptimalkan ukuran JavaScript, menerapkan code splitting, mengurangi pekerjaan yang tidak diperlukan pada main thread, serta melakukan pengujian ulang menggunakan Performance Profiling.

**5. Risiko: Penggunaan beberapa strategi rendering meningkatkan kompleksitas pemeliharaan aplikasi dan pengujian performa.**

- **Mitigasi:** Mendokumentasikan pemetaan strategi rendering setiap halaman, menjaga konfigurasi setiap rute, serta melakukan pengujian secara berkala menggunakan Lighthouse dan Chrome DevTools.

**6. Risiko: Pergeseran tata letak pada halaman CSR, SSG, dan ISR dapat mengganggu pengalaman pengguna karena nilai CLS masih melebihi target 0,1.**

- **Mitigasi:** Menyediakan ruang khusus untuk banner dan elemen dinamis, menetapkan ukuran elemen sebelum konten dimuat, serta melakukan pemeriksaan Layout Shift Culprits dan pengujian ulang CLS menggunakan Performance Profiling.

## 5. Referensi & Lampiran
1. **Matriks Perbandingan Strategi Rendering:** `./matriks-perbandingan.md`
2. **Laporan Baseline Browser Profiling:** `./baseline-profiling/laporan-profiling.md`

3. **Dokumentasi Lighthouse:**
   - `lighthouse-csr.png`
   - `lighthouse-ssg.png`
   - `lighthouse-isr.png`
   - `lighthouse-ssr.png`
   - `lighthouse-streaming.png`

4. **Dokumentasi Network Response:**
   - `network-response-csr.png`
   - `network-response-ssg.png`
   - `network-response-isr.png`
   - `network-response-ssr.png`
   - `network-response-streaming.png`

5. **Dokumentasi Network Timing:**
   - `network-timing-csr.png`
   - `network-timing-ssg.png`
   - `network-timing-isr.png`
   - `network-timing-ssr.png`
   - `network-timing-streaming.png`

6. **Dokumentasi Performance Profiling:**
   - `performance-inp-breakdown-csr.png`
   - `performance-profiling-csr.png`
   - `performance-profiling-ssg.png`
   - `performance-profiling-isr.png`
   - `performance-profiling-streaming.png`

7. **Implementasi Aplikasi WisataNusa:** `../../src/app/`, meliputi:
   - `baseline-csr/`
   - `ssg/`
   - `isr/`
   - `ssr/`
   - `streaming/`

### Kesimpulan Keputusan Arsitektur
Berdasarkan hasil baseline profiling dan karakteristik aplikasi WisataNusa, pendekatan hybrid rendering dipilih karena dapat menggabungkan keunggulan SSG, ISR, SSR, Streaming, dan CSR sesuai kebutuhan setiap halaman. Dengan penerapan strategi tersebut, aplikasi diharapkan mampu memberikan pengalaman pengguna yang lebih baik melalui penyajian konten yang cepat, pembaruan informasi yang sesuai kebutuhan, serta interaksi pemesanan tiket yang responsif. Selain itu, hasil baseline menunjukkan perlunya optimasi lanjutan pada responsivitas interaksi CSR dan stabilitas tata letak pada halaman CSR, SSG, serta ISR.