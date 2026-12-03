# Bunko — Rak Buku Melengkung (Book Archive)

Satu halaman *hero* bergaya arsip: 12 buku sastra Jepang terjemahan berdiri di rak yang **melengkung masuk ke kedalaman**. Buku di tengah diputar 90° di 3D sehingga sampulnya menghadap Anda. Klik sampul untuk membuka halaman detail layar penuh.

Dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework, tanpa library).

> Status: kode sudah dicek sintaksnya

---

## Tampilan website

**Halaman utama** (desktop): rak melengkung dengan buku aktif di tengah, caption di bawahnya, dan garis waktu di dasar layar.

![Halaman utama](screenshots/home.jpg)

**Halaman detail** (setelah sampul diklik): kolom teks di kiri, sampul sebagai poster di kanan.

![Halaman detail](screenshots/detail.jpg)

**Tampilan HP** (lebar 390px):

<img src="screenshots/mobile.jpg" alt="Tampilan HP" width="320">

> Tangkapan layar diambil dari halaman ini dengan font cadangan sistem. Jika font Google Fonts termuat, huruf Inter Tight dan Newsreader akan terlihat sedikit berbeda.

---

## 1. Isi paket

| File | Fungsi |
|---|---|
| `index.html` | Kerangka halaman: top bar, kanji latar, rak, caption, tombol panah, garis waktu, footer, kursor, dan panel detail. |
| `style.css` | Seluruh gaya: token warna, tata letak, kursor, panel detail, tampilan HP. |
| `app.js` | Data 12 buku, generator sampul dan punggung (SVG), geometri lengkung, animasi, input, garis waktu, panel detail. |
| `books.json` | Data buku yang sama dalam JSON. **Tidak dimuat oleh halaman**, hanya salinan data. |
| `screenshots/` | Gambar tampilan halaman (`home.jpg`, `detail.jpg`, `mobile.jpg`) yang dipakai di README. |
| `README.md` | Dokumen ini. |

## 2. Cara menjalankan

1. Ekstrak zip.
2. Buka `index.html` di browser modern (Chrome, Edge, Firefox, Safari).
3. Butuh internet hanya untuk font Google Fonts. Tanpa internet, halaman tetap jalan dengan font cadangan.

Tidak ada langkah build dan tidak perlu server.

## 3. Detail tampilan

### Suasana umum
- **Latar**: kertas krem hangat `#ECE8E0` dengan lapisan butiran halus (opasitas .6, mode *multiply*) di atas seluruh layar.
- **Warna**: biru kobalt `#1F3FB0` untuk semua label, judul, garis, dan ikon. Tinta hitam `#141414` untuk tahun dan kursor. Abu hangat `#6D6A63` untuk teks sekunder.
- **Huruf**: label berupa huruf kapital Inter Tight tebal 10,5px dengan jarak antar huruf lebar. Judul memakai Inter Tight semibold. Sinopsis memakai Newsreader (serif). Teks Jepang memakai Noto Sans JP.
- **Gerak**: tidak ada efek memudar. Semua kemunculan berupa geseran mask, klip, atau perubahan skala.

### Dari atas ke bawah
1. **Bilah atas** (tinggi 76px, jarak samping 36px, semuanya kobalt). Kiri: "BUNKO", garis tipis 40px, lalu "BOOK ARCHIVE". Kanan: "BOOKS", "ABOUT", "JOURNAL", dan ikon burger dua garis (26 × 12px).
2. **Kanji latar**: 文学 di kiri (kiri 2,4vw, atas 13vh) dan の記憶 di kanan (kanan 2,4vw, atas 9vh), ditulis vertikal dengan ukuran sekitar 19vh. Hurufnya terisi pola titik halftone biru keabuan (titik 3px) di atas lapisan warna pucat, jadi terlihat seperti cetakan sablon dan berada di belakang rak.
3. **Rak melengkung**: berpusat sekitar 41% tinggi layar, dengan tinggi buku `min(47vh, 33vw)`. Punggung buku berdiri berjajar di kiri dan kanan, masing-masing sekitar sepuluh yang terlihat. Makin ke pinggir punggung makin kecil, makin gelap, makin rapat, makin miring ke arah tengah (sampai 26°), dan makin turun, sehingga rak terlihat seperti mangkuk dangkal.
4. **Buku aktif**: buku di tengah diputar 90° sehingga sampulnya menghadap Anda, sedikit maju ke depan, dengan bayangan lonjong lembut di lantai di bawahnya. Sampul ini mengikuti gerak kursor dengan kemiringan kecil. Lingkaran play 42px (garis kobalt, isi krem tembus pandang, segitiga kobalt) menempel di pojok kiri bawah sampul.
5. **Caption** (di bawah sampul, rata tengah): judul buku besar dan tebal berwarna kobalt (28–46px); baris kecil huruf kapital "PENULIS / judul Jepang"; garis pendek 18px; lalu "TAHUN — GENRE" berwarna tinta.
6. **Panah**: dua tombol 44px berisi panah tipis (garis 1,2px) sejajar dengan judul, di kiri dan kanan caption pada jarak sekitar 19vw dari tengah.
7. **Garis waktu**: membentang antara margin 36px di kiri dan kanan, sekitar 64px dari dasar layar. Ada garis kobalt 1px dengan tanda per tahun dari 1905 sampai 1990. Tanda tiap 10 tahun lebih tinggi dan diberi angka tahun di bawahnya. Sebuah titik kobalt 9px meluncur ke tahun buku aktif, dan area di sekitarnya bisa diklik.
8. **Footer** (24px dari dasar): kiri "© BUNKO. COVERS GENERATED IN-PAGE.", kanan tautan "FB / TW".

### Tampilan sampul dan punggung buku
- **Punggung**: empat warna latar bergantian (pasir, kobalt, krem, merah jingga) dengan bingkai tipis. Di atas ada lingkaran berwarna, di tengah judul dicetak vertikal huruf kapital serif tebal, di bawahnya nama belakang penulis, dan paling bawah kotak "BOOK".
- **Sampul**: latar krem berbingkai tinta. Bagian atas memuat nama penulis dengan jarak huruf lebar, lalu judul besar serif tebal beberapa baris. Di tengah ada ilustrasi sablon dua warna, dan di bawah ada judul kanji berwarna, tahun dan genre, serta lencana hitam "BOOK" di pojok kanan bawah.
- **Empat motif ilustrasi** (berputar menurut urutan buku): matahari bulat dengan pita horizontal, pegunungan bertumpuk dengan bulan, garis gelombang berlapis, dan grid kotak berwarna.
- **Pencahayaan**: buku yang jauh diberi bayangan hitam transparan, sedangkan sampul yang menghadap tidak. Sampul punya bayangan jatuh panjang di bawahnya.

### Kursor kustom (perangkat dengan mouse)
Kursor asli disembunyikan dan diganti cincin tinta 58px dengan titik 6px di tengah, yang mengikuti mouse dengan halus.
- **Di atas sampul aktif**: cincin membesar 1,75 kali dan terisi kobalt, titik hilang, lalu muncul tulisan putih "OPEN / 開く".
- **Di atas punggung buku lain**: cincin mengecil ke sekitar 0,72.
- **Di atas tombol, tautan, atau garis waktu**: cincin mengecil ke sekitar 0,55 dan titik hilang.

### Halaman detail
- **Latar**: kertas lebih terang `#F3F0EA`, tumbuh dari persegi sampul sampai memenuhi layar.
- **Pojok**: tombol "CLOSE / 閉じる" berkotak di kiri atas, dan "BUNKO —— BOOK ARCHIVE" berwarna kobalt di kanan atas.
- **Kolom kiri** (rata tengah vertikal, lebar maks. 520px): label kobalt "PENULIS / judul Jepang"; judul sangat besar (44–80px) berwarna kobalt; baris abu "TAHUN / GENRE / judul asli"; sinopsis serif 17px; kredit miring abu "Written by …"; dan tombol berbingkai kobalt "FIND THE BOOK / 本を探す". Tiap baris naik dari balik mask-nya satu per satu.
- **Kolom kanan**: sampul buku sebagai poster tinggi hingga 78vh. Gambarnya muncul seperti tinta merembes lewat tujuh bercak lingkaran bertepi compang-camping yang membesar bergantian.

### Tampilan HP
Bilah atas jadi 60px dengan hanya burger yang tersisa, buku berukuran `min(68vw, 40svh)` dan rak turun ke 43% tinggi layar, kanji latar mengecil, panah pindah ke dekat dasar di tepi layar, label tahun selang-seling disembunyikan, dan halaman detail menjadi satu kolom dengan poster di atas (46svh). Kursor kustom tidak dipakai, geser dengan jari.

## 4. Daftar buku (urutan rak)

| # | Judul | Penulis | Judul Jepang | Tahun | Genre |
|---|---|---|---|---|---|
| 0 | I Am a Cat | Natsume Soseki | 吾輩は猫である | 1905 | Satire |
| 1 | Kokoro | Natsume Soseki | こゝろ | 1914 | Novel |
| 2 | Naomi | Junichiro Tanizaki | 痴人の愛 | 1925 | Novel |
| 3 | Some Prefer Nettles | Junichiro Tanizaki | 蓼喰う虫 | 1929 | Novel |
| 4 | The Setting Sun | Osamu Dazai | 斜陽 | 1947 | Novel |
| 5 | The Makioka Sisters | Junichiro Tanizaki | 細雪 | 1948 | Novel |
| 6 | Snow Country | Yasunari Kawabata | 雪国 | 1948 | Novel |
| 7 | The Master of Go | Yasunari Kawabata | 名人 | 1951 | Novel |
| 8 | The Sound of the Mountain | Yasunari Kawabata | 山の音 | 1954 | Novel |
| 9 | The Temple of the Golden Pavilion | Yukio Mishima | 金閣寺 | 1956 | Novel |
| 10 | Norwegian Wood | Haruki Murakami | ノルウェイの森 | 1987 | Novel |
| 11 | Kitchen | Banana Yoshimoto | キッチン | 1988 | Novella |

Halaman dibuka pada indeks **5** (*The Makioka Sisters*). Judul, penulis, dan tahun berasal dari hasil pencarian atau pengetahuan umum dan belum diperiksa satu per satu. Sinopsis satu kalimat ditulis sendiri, bukan dikutip.

## 5. Format data (`F` di `app.js` / `books.json`)

Di `app.js`, `F` adalah array berisi 12 larik dengan urutan:

```
[ id, judul, penulis, judulJepang, tahun, genre, judulAsliRomaji, sinopsis ]
```

`books.json` memuat data yang sama dalam bentuk objek (`id`, `title`, `author`, `japaneseTitle`, `originalTitleRomaji`, `year`, `genre`, `synopsis`, `openLibrarySearch`) di bawah `books`.

## 6. Sampul dan punggung buku (digenerate)

Tidak ada file gambar. Fungsi `art(i, kind)` membuat SVG sebagai *data URI*, lalu dipasang sebagai `background-image` dengan `background-size:100% 100%`.

- **Punggung** (`viewBox 142×840`): latar bergantian (pasir, kobalt, krem, merah jingga), bingkai tipis, lingkaran penanda di atas, judul vertikal (diputar 90°), nama belakang penulis, dan kotak "BOOK".
- **Sampul** (`viewBox 474×900`): latar krem, bingkai, nama penulis di atas, judul besar (dipecah per baris maksimal sekitar 11 karakter), satu dari **4 motif** (matahari berpita, pegunungan, gelombang, grid kotak), judul kanji, "tahun — genre", dan lencana "BOOK".
- **Palet**: `PAL` berisi 4 kombinasi kobalt `#1F3FB0`, merah jingga `#D9482B`, krem `#EFE6D2`, dan tinta `#141414`. Buku ke-*i* memakai `PAL[i % 4]` dan motif `i % 4`.
- **Font di dalam SVG**: gambar SVG tidak bisa memakai font halaman, jadi dipakai Georgia untuk Latin dan Noto Sans JP atau Hiragino untuk kanji, tergantung yang ada di sistem. Hasilnya bisa sedikit berbeda antar perangkat.

Rasio sampul `474:900` dan punggung `142:840` sama dengan geometri 3D, jadi gambar pas tanpa dipotong.

## 7. Geometri lengkung (inti desain)

Semua dihitung ulang setiap frame di `requestAnimationFrame`.

**Ukuran dasar** (dari tinggi buku `H`, diukur lewat elemen `#probe` dengan `height:var(--H)`):
- `ws = H·142/840` (lebar punggung)
- `d = H·474/900` (lebar sampul)
- `gap = H·0.035`
- `U = H·1.3` di desktop, `H·1.05` di bawah 768px
- Perspektif CSS `P = 1400px`

**Fungsi:**
- `rel(v, s)`: indeks relatif buku `v` terhadap posisi `s` pada lingkaran 36, hasilnya di rentang [−18, 18).
- `F(r) = r·(ws+gap) + (d − ws + 1.4·gap)·B(r)`: panjang busur dari tengah. `B(r)` mendorong tetangga menjauh secara halus saat sampul terbuka.
- `scl(u) = 1 / (1 + (|u|/U)^1.6)`: skala layar pada panjang busur `u`.
- `XS`: tabel integral `scl` (langkah 2px, sampai 3U) dipakai `xsc(u)` supaya punggung di pinggir terlihat lebih rapat.

**Per buku, tiap frame:**
- `o = smoothstep(max(0, 1−|r|))`: 0 untuk punggung, 1 untuk sampul terbuka.
- Buku disembunyikan jika `|u| > 1.95·U`.
- `z = P·(1−k) + o·H·0.1`, `x = xsc(u)·k`, `y` menurunkan buku jauh sedikit sehingga rak membentuk mangkuk dangkal. Di sini `k = 1/scl`.
- `rotateY = sign(u)·min(1,|u|/U)·26°·(1−o) − 90°·o + tiltY·o`, `rotateX = tiltX·o`.
- Bayangan: punggung `--shade = min(.6, o·.55 + (1−sc)·.32)`, sampul `--shade = (1−o)·.82`.
- `z-index = round(3000 + z)`.

Buku dirender **3 kali** (36 buku, indeks virtual `v = salinan×12 + i`) agar rak berputar tanpa ujung.

## 8. Animasi dan gerak

- **Pegas**: `s += (T−s)·(1−e^(−k·dt))` dengan k = 5.2, atau 18 saat diseret. `dt` dibatasi 50 ms. Saat `s` melewati ±4 putaran, `s` dan `T` digeser kelipatan 12.
- **Miring sampul**: kalau kursor berada di sekitar sampul yang sudah diam, sampul miring mengikuti kursor (maks sekitar 8° horizontal, 5° vertikal). Di luar sampul miringnya sangat kecil.
- **Angkat saat hover**: buku non-aktif terangkat sedikit saat kursor di atasnya.
- **Cincin play**: lingkaran 42px di pojok kiri bawah sampul, membesar saat rak diam dan mengecil saat bergerak atau saat detail terbuka.
- **Caption**: judul, penulis/kanji, dan tahun berganti dengan *mask slide* (650 ms, `cubic-bezier(.2,.8,.2,1)`) lewat Web Animations API. Tidak ada fade opasitas.
- **Titik garis waktu**: meluncur ke tahun buku aktif. Saat rak berputar dari buku terakhir ke pertama, titik melompat di tengah jalan.
- **Latar**: dua kolom kanji besar bertitik halftone (文学 di kiri, の記憶 di kanan) dan lapisan butiran kertas (SVG `feTurbulence`).

## 9. Panel detail

Klik sampul yang sedang aktif (atau tekan Enter):
1. Panel `clip-path` tumbuh dari persegi sampul ke layar penuh, 1050 ms, `cubic-bezier(.76,0,.18,1)`.
2. Teks (penulis/kanji, judul, tahun/genre/judul asli, sinopsis, kredit, tombol) naik dari bawah mask, 900 ms, tertunda `620 + i·75` ms.
3. Poster (sampul yang sama dalam SVG 474×900) muncul seperti tinta: tujuh lingkaran masker membesar sampai r = 720 dengan filter `feTurbulence` + `feDisplacementMap` (skala 120), sehingga tepinya compang-camping.
4. Tombol **"Find the book / 本を探す"** membuka pencarian Open Library untuk buku itu di tab baru.

Tutup lewat tombol CLOSE atau Escape: klip kembali ke persegi sampul (850 ms).

## 10. Kontrol

| Aksi | Hasil |
|---|---|
| Klik punggung buku | Rak bergeser ke buku itu |
| Klik sampul aktif / Enter | Buka detail |
| ← / → atau tombol panah | Buku sebelumnya / berikutnya |
| Seret (mouse atau jari) | Geser rak, lalu menempel ke buku terdekat |
| Roda mouse / trackpad | Geser rak, menempel setelah 160 ms diam |
| Klik garis waktu | Lompat ke buku dengan tahun terdekat |
| Escape / CLOSE | Tutup detail |

Kursor kustom (cincin) hanya muncul di perangkat dengan pointer halus, dengan keadaan `open`, `spine`, dan `btn`.

## 11. Token desain (`style.css`)

```css
--paper:#ECE8E0; --sheet:#F3F0EA; --ink:#141414; --muted:#6D6A63;
--cobalt:#1F3FB0; --rule:rgba(20,20,20,.9);
--ease:cubic-bezier(.2,.8,.2,1);
--H:min(47vh,33vw);   /* tinggi buku; min(68vw,40svh) di HP */
--cy:41%;             /* garis tengah rak; 43% di HP */
```

Font: **Inter Tight** (label, judul, tahun), **Newsreader** (sinopsis dan kredit), **Noto Sans JP** (teks Jepang dan kanji besar). Semua dimuat dari Google Fonts.

## 12. Tampilan HP (≤ 767px)

Tinggi buku mengikuti `min(68vw, 40svh)`, menu teks disembunyikan (burger tetap ada), kanji latar mengecil, panah turun ke dekat bawah, label tahun selang-seling disembunyikan, panel detail menjadi satu kolom dengan poster di atas.

## 13. Mengurangi gerak

Dengan `prefers-reduced-motion: reduce`: pegas dan angkat instan, caption berganti tanpa geser, animasi panel berdurasi 1 ms, dan poster langsung tampil penuh.

## 14. Cara mengubah isi

- **Ganti buku**: edit larik `F` di `app.js`. Jumlah buku harus tetap **12** karena kode memakai `v % 12`, 36 salinan, dan lompatan tahun di indeks 11. Mengubah jumlah berarti mengubah angka-angka itu.
- **Ganti warna sampul**: edit `PAL` di `app.js`, atau tambah motif di larik `m` dalam fungsi `art`.
- **Pakai sampul asli**: ganti `ART[i].cover` dan `ART[i].spine` dengan URL gambar (rasio sampul 474:900 dan punggung 142:840). Periksa lisensi gambarnya. URL dari Open Library perlu Anda uji sendiri.
- **Ubah rentang garis waktu**: ubah `Y0` (tahun awal) dan `SP` (jumlah tahun) di `app.js`. Saat ini 1905 dan 85.
- **Ubah kelengkungan**: `U` mengatur seberapa cepat buku mengecil di pinggir. Sudut 26° dan pengali `.42` di perhitungan `y` mengatur kemiringan dan kedalaman mangkuk.

## 15. Keterbatasan yang diketahui

- Belum diuji visual di browser, jadi penyesuaian kecil mungkin perlu.
- Font tidak ditanam (base64), jadi butuh internet untuk tampilan yang tepat.
- Sampul adalah ilustrasi buatan kode, bukan sampul terbitan asli.
- Konten `books.json` tidak dibaca halaman.
