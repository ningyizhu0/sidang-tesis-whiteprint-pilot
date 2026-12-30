# Sidang Tesis OVO Jakarta — Deck HTML (Engineering Whiteprint)

Deck presentasi sidang tesis Magister Manajemen, 26 slide (18 slide utama + divider lampiran + 7 backup B1–B7).

## Cara membuka

> Jika CSS tampak tidak muncul saat dibuka lewat `file://`, kemungkinan browser (Safari/Orion dengan sandbox file lokal) memblokir subresource di folder `assets/`. Gunakan `index.html` yang sekarang sudah self-contained, atau jalankan `python3 -m http.server 8000` di folder ini lalu buka `http://localhost:8000`.


```bash
open index.html
```

Tidak ada build step. Semua aset lokal ada di folder ini.

## Navigasi

| Tombol | Fungsi |
| --- | --- |
| `←` / `→` / `Space` | Slide sebelumnya / berikutnya |
| `F` | Fullscreen |
| `O` | Overview grid semua slide |
| `S` | Presenter window (current / next / timer) |
| `Home` / `End` | Slide pertama / terakhir |
| `#/12` di URL | Deep-link ke slide 12 |

Di HP/tablet: swipe kiri/kanan.

## Ekspor PDF

`Cmd + P` → Landscape → aktifkan **Background graphics** → Save as PDF.
Setiap `.slide` menjadi satu halaman 16:9.

## Struktur

- `index.html` — 26 slide, **self-contained** (CSS, JS, dan gambar sudah di-inline; bisa dibuka langsung tanpa folder `assets/`)
- `assets/base.css`, `assets/themes/engineering-whiteprint.css` — tema html-ppt
- `assets/deck.css` — lapisan whiteprint + anatomi komponen shadcn
- `assets/shadcn-preset-b5xKlRdy6.css` — token preset shadcn (luma / mist / violet / Space Grotesk)
- `assets/deck.js` — count-up angka (menghormati `prefers-reduced-motion`)
- `assets/runtime.js` — navigasi, overview, presenter, print
- `images/` — logo UB, diagram model konseptual, grafik pilot study, ringkasan uji asumsi

## Catatan desain

- **Tema:** `engineering-whiteprint` (grid paper, navy `#0a1e46`, aksen biru `#1e5ac4`, merah `#c42a10`, JetBrains Mono, sudut 0px).
- **shadcn preset `b5xKlRdy6`** (luma / mist / violet / radius large / Space Grotesk) dipakai sebagai **anatomi struktur** komponen: card header–content–footer, badge, table, separator. Violet hanya menjadi aksen sekunder pada slide backup.
- **Koreksi judul:** Slide 10 memakai judul "Perceived Ease of Use Memperoleh Apresiasi Tertinggi..." karena data menunjukkan PE (3,819) di atas PU (3,799). Judul B2 dipisah menjadi "Pilot Study Terbukti Andal" agar tidak tumpang tindih dengan B3.
- **Speaker notes tidak diembed** sesuai permintaan; tombol `S` tetap membuka presenter window dengan preview slide dan timer.

## Modern Web Guidance

Panduan `modern-web-guidance` diterapkan secara selektif untuk konteks deck statis:

- `prefers-reduced-motion` (animasi masuk dan count-up dimatikan, nilai akhir tetap tampil).
- Animasi hanya pada `opacity` dan `transform`; `text-wrap: balance` pada judul; `color-mix()` untuk tint.
- Container query untuk ukuran stat di kartu sempit.
- HTML semantik: `main`, `section`, `header`, `footer`, `figure`, `table`.
- Print stylesheet dengan ukuran halaman 16:9.
