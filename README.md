# Website Koalisi.id — GitHub Pages

Website statis untuk **Koalisi.id / Kolaborasi Aksi Indonesia**. Dibuat menggunakan HTML, CSS, dan JavaScript murni sehingga dapat dijalankan gratis di GitHub Pages tanpa server dan tanpa proses build.

## Isi Website

- `index.html` — Beranda
- `tentang.html` — Tentang Koalisi.id, visi dan misi
- `ufi.html` — UFI — Urban Farming Indonesia
- `sekolah-koalisi.html` — Sekolah Koalisi
- `koperasi-kita.html` — Koperasi Kita
- `relawan.html` — Formulir relawan
- `kolaborasi.html` — Formulir pengajuan kolaborasi
- `mulai.html` — Landing page khusus link bio Instagram
- `privasi.html` — Keterangan privasi versi awal
- `404.html` — Halaman error
- `assets/` — logo dan dokumentasi kegiatan
- `css/style.css` — seluruh style website
- `js/main.js` — menu mobile dan fungsi formulir

## Cara Launch Gratis di GitHub Pages

1. Buat akun GitHub jika belum punya.
2. Buat repository baru, misalnya `koalisi-id`.
3. Upload **seluruh isi folder ini** ke root repository. Pastikan `index.html` ada di root, bukan di dalam subfolder tambahan.
4. Di repository buka **Settings → Pages**.
5. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main`, folder `/ (root)`, lalu **Save**.
7. Tunggu sekitar 1–5 menit. GitHub akan menampilkan alamat website, biasanya seperti:
   `https://USERNAME.github.io/koalisi-id/`
8. Untuk link bio Instagram, gunakan:
   `https://USERNAME.github.io/koalisi-id/mulai.html`

## Formulir Relawan & Kolaborasi

Karena GitHub Pages tidak memiliki backend, versi awal ini menggunakan metode sederhana:

- pengunjung mengisi formulir;
- tombol **Kirim via Email** membuka aplikasi email mereka;
- email sudah diisi otomatis dengan data formulir;
- pengunjung mengecek lalu menekan **Kirim**.

Tujuan email saat ini:
`kolaboraksiaksiindonesia@gmail.com`

Metode ini gratis dan tidak membutuhkan akun pihak ketiga. Jika jumlah pendaftar mulai banyak, disarankan memindahkan formulir ke Google Forms/Formspree atau backend sendiri.

## Identitas Visual Inisiatif

Website ini sudah menggunakan **logo final yang dipilih** untuk tiga inisiatif Koalisi.id:

- `assets/logos/ufi.png` — UFI / Urban Farming Indonesia
- `assets/logos/sekolah-koalisi.png` — Sekolah Koalisi
- `assets/logos/koperasi-kita.png` — Koperasi Kita

Ketiga logo sudah dibuat berlatar transparan untuk penggunaan di website. Jika suatu saat file logo diperbarui, pertahankan nama file yang sama agar HTML tidak perlu diubah.

## Warna Brand

Palet diambil dari logo Koalisi.id yang diberikan:

- Biru: `#324EA1`
- Kuning: `#FFCB05`
- Merah: `#E31A50`

Warna dapat diubah dari bagian `:root` di `css/style.css`.

## Mengganti Foto

Foto dokumentasi berada di `assets/images/`. Ganti file dengan nama yang sama agar halaman otomatis menggunakan foto baru tanpa perlu mengedit HTML.

## Mengganti Instagram atau Email

Cari teks berikut di seluruh file HTML/JS:

- `kolaborasiaksi.id`
- `kolaboraksiaksiindonesia@gmail.com`

Lalu ganti dengan akun/alamat baru jika diperlukan.

## Jika Domain koalisi.id Sudah Siap

Setelah domain tersedia, GitHub Pages dapat menggunakan custom domain. Di **Settings → Pages → Custom domain**, masukkan domain. Pengaturan DNS bergantung pada penyedia domain dan sebaiknya dilakukan setelah domain benar-benar aktif.

## Catatan

- Website 100% Bahasa Indonesia.
- Tidak ada fitur donasi.
- Tidak ada struktur pengurus karena belum tersedia.
- Tidak ada angka dampak atau daftar mitra yang belum dapat diverifikasi.
- Google Analytics belum dipasang.
