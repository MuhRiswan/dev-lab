# 02 — Springy Button Animation

Demo teknik **Springy Button Animation** menggunakan **HTML, CSS modern (`cubic-bezier()` & `linear()`), dan Vanilla JS ringan** tanpa library animasi tambahan.

## Biasanya Dipakai Untuk Apa?
- **Tombol CTA & Checkout**: Memberikan *tactile feedback* instan saat user menekan tombol aksi utama agar aplikasi terasa responsif.
- **Micro-Interaction (Like, Save, Toggle)**: Pantulan elastis pada ikon atau *badge* membuat interaksi harian terasa hidup layaknya aplikasi native.
- **Design System Berkarakter**: Mengubah tombol statis yang terasa kaku menjadi komponen UI yang terasa *crafted* cukup lewat kurva transisi.

## Kunci Teknis di Balik Efek Ini
1. **Tekan Cepat di `:active` (*Squash Response*)**  
   Saat ditekan, tombol mengecil cepat (`transform: translateY(2px) scale(0.92)`) dengan durasi singkat (`90ms`) agar respons sentuhan terasa instan.
2. **Pantulan Balik dengan `cubic-bezier(0.34, 1.56, 0.64, 1)`**  
   Nilai kontrol vertikal di atas `1` (`1.56`) membuat tombol sejenak melewati ukuran aslinya (*overshoot*) sebelum kembali stabil di `scale(1)`.
3. **True Physics Spring dengan CSS `linear()`**  
   Fungsi `linear(...)` modern memungkinkan kurva pegas multi-pantulan langsung di CSS tanpa perlu *spring engine* JavaScript.
4. **Aksesibilitas & Interaksi Nyata**  
   Mendukung tombol *curve switcher*, mode **Slow-Mo 0.35×**, efek tekan lewat keyboard (`Space` / `Enter`), shortcut `R` untuk reset counter, serta `@media (prefers-reduced-motion: reduce)`.

## Cara Menjalankan
Cukup buka `index.html` di browser atau jalankan dengan *Live Server* — tanpa `npm install` dan tanpa *build step*.
