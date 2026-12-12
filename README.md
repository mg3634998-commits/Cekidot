# Cekidot

Photobooth berbasis web untuk membuat photo strip dari kamera atau foto yang dipilih. Cekidot dibuat dengan HTML, CSS, dan JavaScript tanpa framework, proses build, backend, atau dependensi paket.

## Fitur

- Ambil foto dengan kamera atau unggah gambar dari perangkat.
- Pilih susunan 4 foto, 3 foto, atau grid 2×2.
- Pilih dari 18 gaya strip: Our Song, Love Letter, Classics Bar, Doodle & QR, Polka Script, Velvet Poster, Pose Duet, Twin 4×2 Sheet, Die-Cut, Pop Circle, Groovy Booth, Sketch Booth, Maroon Line, Theater Ticket, Now Playing, Sticker Pop, Wave Checker, dan Denim Scrapbook.
- Atur warna, filter, latar, teks, dan tanggal pada strip.
- Ambil ulang atau ganti foto pada slot tertentu.
- Simpan hasil sebagai PNG, GIF, atau video 5 detik; format GIF dan video bergantung pada dukungan browser.
- Buka pratinjau penuh atau gunakan fitur berbagi bawaan perangkat jika tersedia.

## Menjalankan secara lokal

Persyaratan: browser modern. Python diperlukan hanya untuk menjalankan server lokal pada langkah berikut.

Buka PowerShell di folder proyek, lalu jalankan:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Buka <http://localhost:8000> di browser. Kamera dapat digunakan pada `localhost`; pada situs publik, kamera memerlukan HTTPS. Jika kamera tidak tersedia, gunakan mode Upload.

Pemeriksaan sintaks JavaScript:

```powershell
node --check .\app.js
```

Belum ada rangkaian tes otomatis di proyek ini.

## Menerbitkan

Cekidot adalah situs statis dan tidak memerlukan proses build. Unggah file berikut ke direktori root hosting:

```text
index.html
app.css
app.js
favicon.svg
```

Aktifkan HTTPS, lalu uji situs pada desktop dan ponsel. Pastikan kamera atau alternatif Upload, serta ekspor PNG, GIF, dan video bekerja pada browser target. Browser atau webview tertentu mungkin membatasi kamera atau unduhan; coba buka situs melalui Chrome atau Safari jika diperlukan.

## Privasi

Foto, filter, dan hasil strip diproses di browser. Aplikasi tidak mengirim foto ke server atau menyimpannya secara permanen; foto berada di memori halaman dan akan hilang saat halaman dimuat ulang atau ditutup. Tidak ada backend atau layanan analitik pihak ketiga yang dikonfigurasi.

## Struktur proyek

| File | Keterangan |
| --- | --- |
| [`index.html`](./index.html) | Struktur halaman dan metadata |
| [`app.css`](./app.css) | Tata letak dan gaya antarmuka |
| [`app.js`](./app.js) | Kamera, editor strip, dan ekspor |
| [`favicon.svg`](./favicon.svg) | Ikon tab browser |

## Lisensi

Lisensi distribusi ulang belum ditetapkan. Jangan menganggap proyek ini sebagai perangkat lunak open source sebelum lisensi ditambahkan.
