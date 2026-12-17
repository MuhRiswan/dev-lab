# 01 — Interactive Image Hotspot

Demo teknik **Interactive Image Hotspot** menggunakan **HTML, CSS modern, dan Vanilla JS ringan** tanpa library tambahan.

## Biasanya Dipakai Untuk Apa?
- **Katalog E-Commerce & Interior** (seperti IKEA / *shop the look*): menandai tiap produk dalam 1 foto lengkap dengan harga & detail.
- **Product Showcase & Tour**: menyorot fitur utama perangkat keras, aplikasi, atau dashboard.
- **Denah & Infografis Interaktif**: peta ruangan, diagram arsitektur, atau *desk setup* developer.

## Kunci Teknis di Balik Efek Ini
1. **Koordinat Responsif (`%` + `aspect-ratio`)**  
   Container memakai `position: relative` dan `aspect-ratio: 4 / 3`, lalu tiap pin ditempatkan memakai CSS custom properties `left: var(--x); top: var(--y); transform: translate(-50%, -50%);`. Saat ukuran layar berubah, pin tidak pernah bergeser dari objeknya.
2. **Radar Pulse Indicator (`@keyframes pulse-ring`)**  
   Animasi gelombang halus di sekeliling pin memberi sinyal visual (*affordance*) bahwa titik tersebut bisa diklik atau di-hover.
3. **Springy Glass Tooltip**  
   Transisi `cubic-bezier(0.34, 1.56, 0.64, 1)` memberikan efek memantul ringan saat kartu muncul, ditambah `data-align="left|right"` agar kartu tidak terpotong di tepi gambar.
4. **Aksesibilitas & Mobile Ready**  
   Hover bekerja murni dengan CSS, sementara `script.js` (~35 baris) menambahkan dukungan *tap* di mobile, `aria-expanded`, dan tombol `Escape`.

## Cara Menjalankan
Cukup buka `index.html` di browser atau jalankan dengan *Live Server*.
