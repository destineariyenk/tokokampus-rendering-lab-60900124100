# Laporan Baseline Browser Profiling

## 1. Tujuan Pengujian
Pengujian dilakukan untuk menganalisis performa aplikasi WisataNusa menggunakan Chrome DevTools melalui Lighthouse, Performance Profiling, dan Network Timing. Pengujian membandingkan lima strategi rendering, yaitu Client-Side Rendering (CSR), Static Site Generation (SSG), Incremental Static Regeneration (ISR), Server-Side Rendering (SSR), dan Streaming.

Pengujian bertujuan mengetahui kecepatan pemuatan halaman, responsivitas interaksi pengguna, stabilitas tata letak, serta waktu respons server pada setiap strategi rendering. Hasil pengujian digunakan sebagai dasar untuk menentukan strategi rendering yang paling sesuai dengan karakteristik aplikasi WisataNusa.

## 2. Hasil Pengukuran
Berdasarkan hasil pengujian menggunakan Chrome DevTools dan Lighthouse, diperoleh data pengukuran sebagai berikut.

| Rute | Strategi Rendering | Performance | LCP | INP | CLS | TTFB |
|---|---|---:|---:|---:|---:|---:|
| /baseline-csr | CSR | 61 | 1,34 s | 442 ms* | 0,32 | 576,27 ms |
| /ssg | SSG | 72 | 1,31 s | – | 0,97 | 587,00 ms |
| /isr | ISR | 93 | 1,35 s | – | 0,84 | 865,50 ms |
| /ssr | SSR | 95 | – | – | 0 | 979,92 ms |
| /streaming | SSR + Streaming | 96 | – | – | 0 | 585,12 ms |

### Keterangan Hasil Pengukuran
1. Performance merupakan skor Lighthouse.
2. LCP (Largest Contentful Paint), INP (Interaction to Next Paint), dan CLS (Cumulative Layout Shift) diperoleh dari Chrome DevTools Performance Profiling.
3. TTFB (Time to First Byte) diperoleh dari Network Timing, yaitu durasi Waiting for server response.
4. Nilai CLS sebesar 0 menunjukkan tidak terdeteksi pergeseran tata letak selama sesi pengujian.
5. Tanda (–) menunjukkan metrik belum tersedia pada hasil pengukuran yang didokumentasikan, bukan berarti nilainya 0.
6. Nilai INP CSR sebesar 442 ms merupakan hasil pengukuran interaksi sebelumnya, sedangkan screenshot pengukuran terbaru belum menampilkan nilai INP.
7. TBT (Total Blocking Time) belum dicatat secara terpisah pada dokumentasi hasil Lighthouse.

## 3. Identifikasi Bottleneck

### 3.1 Client-Side Fetch Menunda Tampilan Konten
Pada rute /baseline-csr, data destinasi diambil menggunakan useEffect dan fetch() setelah JavaScript dijalankan di browser. Proses tersebut menyebabkan konten utama harus menunggu pengambilan data API sebelum ditampilkan. Hal ini menjadi salah satu faktor yang memengaruhi performa CSR, dengan skor Lighthouse sebesar 61.

### 3.2 Pemrosesan JavaScript dan Pergeseran Layout pada CSR
Hasil pengukuran sebelumnya menunjukkan INP sebesar 442 ms dengan durasi pemrosesan interaksi mencapai 357 ms. Hal ini menunjukkan adanya pekerjaan JavaScript yang cukup berat pada main thread sehingga respons aplikasi terhadap interaksi pengguna perlu dioptimalkan.

Selain itu, hasil Performance Profiling terbaru menunjukkan LCP sebesar 1,34 detik dan CLS sebesar 0,32. Pergeseran tata letak terdeteksi selama halaman dimuat, salah satunya berkaitan dengan kemunculan banner promosi yang terlambat. Kondisi ini menunjukkan bahwa ruang untuk elemen dinamis perlu disediakan sejak awal agar tidak menggeser konten lainnya.

### 3.3 Pergeseran Layout pada SSG
Pada rute /ssg, hasil pengukuran terbaru menunjukkan LCP sebesar 1,31 detik dan CLS sebesar 0,97. Nilai CLS tersebut menunjukkan adanya pergeseran tata letak yang cukup besar selama proses pemuatan halaman. Oleh karena itu, struktur dan ukuran elemen halaman perlu diperiksa agar posisi konten lebih stabil.

### 3.4 Pergeseran Layout pada ISR
Pada rute /isr, hasil pengukuran terbaru menunjukkan LCP sebesar 1,35 detik dan CLS sebesar 0,84. Meskipun menggunakan mekanisme caching dan revalidation setiap 30 detik, halaman masih mengalami pergeseran tata letak selama proses pemuatan. Hal ini menunjukkan bahwa strategi caching tidak secara otomatis menjamin stabilitas layout.

### 3.5 Waktu Respons Server pada SSR
Pada rute /ssr, TTFB tercatat sebesar 979,92 ms, tertinggi di antara seluruh rute yang diuji. Hal ini menunjukkan bahwa waktu tunggu respons server masih perlu diperhatikan, terutama pada proses pengambilan dan pemrosesan data sebelum respons dikirimkan kepada browser.

Nilai CLS pada pengujian terbaru tercatat 0, sehingga tidak ditemukan pergeseran tata letak selama sesi pengujian. Sementara itu, nilai LCP dan INP belum tersedia pada dokumentasi pengukuran.

### 3.6 Pengiriman Konten Bertahap pada Streaming
Pada rute /streaming, informasi destinasi dikirim lebih dahulu oleh server agar konten utama dapat segera ditampilkan. Sementara itu, ulasan pengunjung membutuhkan waktu pemrosesan tambahan sekitar 1,8 detik dan ditampilkan secara bertahap menggunakan React Suspense.

Hasil Performance Profiling menunjukkan CLS sebesar 0. Hal ini menunjukkan bahwa tidak terdeteksi pergeseran tata letak selama sesi pengujian. Sementara itu, LCP dan INP belum tersedia pada dokumentasi pengukuran.

## 4. Lampiran Dokumentasi
Dokumentasi pengujian disimpan dalam folder baseline-profiling dengan rincian sebagai berikut.

### 4.1 Hasil Lighthouse

- lighthouse-csr.png
- lighthouse-ssg.png
- lighthouse-isr.png
- lighthouse-ssr.png
- lighthouse-streaming.png

### 4.2 Hasil Network Timing

- network-timing-csr.png
- network-timing-ssg.png
- network-timing-isr.png
- network-timing-ssr.png
- network-timing-streaming.png

### 4.3 Hasil Network Response

- network-response-csr.png
- network-response-ssg.png
- network-response-isr.png
- network-response-ssr.png
- network-response-streaming.png

### 4.4 Hasil Performance Profiling

- performance-profiling-csr.png
- performance-profiling-ssg.png
- performance-profiling-isr.png
- performance-profiling-ssr.png
- performance-profiling-streaming.png
- performance-inp-breakdown-csr.png

Seluruh dokumentasi tersebut digunakan sebagai bukti pengujian dan dasar analisis perbandingan strategi rendering pada aplikasi WisataNusa.