# Dev Lab

Kumpulan eksperimen kode, demo interaktif, dan studi kasus praktis seputar **UI Motion (CSS/JS)**, **Web Security**, **React**, **Vue**, hingga **JavaScript/TypeScript** oleh [M. Riswan](https://mriswan.my.id).

Setiap folder episode dirancang ringkas dan mandiri agar mudah dipelajari, di-*clone*, atau di-*fork*.

## Daftar Kategori & Episode

### UI Motion (`ui-motion/`)
Demo animasi & teknik layout modern berbasis **100% Vanilla HTML, CSS, & JS** (tanpa *build step* — tinggal buka `index.html`).

| # | Topik | Teknik Utama | Folder Demo |
|---|-------|--------------|-------------|
| 01 | **Interactive Image Hotspot** | `aspect-ratio`, CSS Vars `--x`/`--y`, `@keyframes`, `cubic-bezier`, A11y `Esc` | [ui-motion/01-interactive-image-hotspot](./ui-motion/01-interactive-image-hotspot) |
| 02 | **Springy Button Animation** | `:active` squash, `cubic-bezier()` overshoot, CSS `linear()` spring, 3D Pushable, `prefers-reduced-motion` | [ui-motion/02-springy-button](./ui-motion/02-springy-button) |

### Web Security (`web-security/`)
Studi kasus keamanan aplikasi web (*Vulnerable vs Fixed*: CSP, XSS, Rate Limiting, Auth hardening). *(Segera hadir)*

### React (`react/`) & Vue (`vue/`)
Eksperimen komponen, *state management*, dan *micro-interaction* menggunakan setup Vite ringan. *(Segera hadir)*

### JavaScript / TypeScript (`js-ts/`)
Tips praktis, *pattern*, dan utilitas modern JavaScript & TypeScript. *(Segera hadir)*

---

## Struktur Repositori

```text
dev-lab/
├── ui-motion/         # Demo Vanilla HTML/CSS/JS (buka langsung index.html)
├── web-security/      # Demo edukatif Vulnerable vs Fixed
├── react/             # Mini-project Vite + React
├── vue/               # Mini-project Vite + Vue
└── js-ts/             # Eksperimen JavaScript & TypeScript
```

## Cara Menjalankan

- **Folder `ui-motion/` (Vanilla):** Langsung buka `index.html` di browser atau jalankan lewat ekstensi **Live Server**.
- **Folder dengan `package.json` (`react/`, `vue/`, `web-security/`):** Jalankan `npm install` lalu `npm run dev` di dalam folder episode yang diinginkan (cek `README.md` masing-masing episode).
