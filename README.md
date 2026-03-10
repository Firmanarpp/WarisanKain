# 🧵 Warisan Kain — Batik Premium Nusantara

Sebuah landing page portofolio untuk toko batik premium Indonesia. Dibangun dengan React, Vite, dan Tailwind CSS v4.

![Preview](./public/logo.png)

---

## ✨ Fitur

- **Navbar Responsif** — Sticky, scroll-aware, dengan mobile drawer dan tombol WhatsApp kontak langsung.
- **Hero Section** — Full-viewport dengan animasi teks bertahap dan latar gradient earthy.
- **Katalog Produk** — Grid 7 produk dengan filter kategori interaktif:
  - 👘 **Baju Batik** — Kemeja, Dress, Blus, Sarimbit (lengkap dengan pilihan ukuran)
  - 🧵 **Kain Batik** — Kain tulis dan cap meteran (dengan info panjang kain)
- **Cerita Kami** — Layout dua kolom tentang filosofi & pengrajin, dengan statistik brand.
- **Footer** — Newsletter, navigasi, sosial media, dan tombol Chat WhatsApp.
- **Memesan via WhatsApp** — Setiap produk memiliki tombol "Pesan" yang membuka WA dengan pesan otomatis berisi nama produk.
- **Animasi Framer Motion** — Fade-up, slide-in, dan stagger grid saat scroll.

---

## 🛠️ Tech Stack

| Teknologi | Versi |
|---|---|
| [React](https://react.dev/) | 19 |
| [Vite](https://vite.dev/) | 6 |
| [Tailwind CSS](https://tailwindcss.com/) | v4 |
| [Framer Motion](https://www.framer.com/motion/) | 12 |
| [Lucide React](https://lucide.dev/) | Latest |

---

## 📁 Struktur Proyek

```
WarisanKain/
├── public/
│   ├── logo.png              # Ikon brand batik emas
│   ├── favicon.png           # Favicon browser
│   └── products/             # Gambar produk (AI-generated)
│       ├── kemeja-parang.png
│       ├── dress-kawung.png
│       ├── blus-megamendung.png
│       ├── sarimbit-sekarjagad.png
│       ├── kain-parang.png
│       ├── kain-kawung.png
│       └── kain-megamendung.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navigasi responsif + WA button
│   │   ├── Hero.jsx          # Hero section dengan animasi
│   │   ├── ProductList.jsx   # Katalog dengan filter kategori
│   │   ├── ProductCard.jsx   # Kartu produk individual
│   │   ├── Story.jsx         # Cerita & filosofi brand
│   │   └── Footer.jsx        # Footer dengan newsletter
│   ├── data/
│   │   └── products.js       # Data produk & utils formatRupiah
│   ├── App.jsx
│   ├── App.css
│   ├── index.css             # Tema warna & semantic CSS classes
│   └── main.jsx
├── index.html
└── vite.config.js
```

---

## 🚀 Menjalankan Proyek

### Prasyarat
- Node.js 18+
- npm atau yarn

### Instalasi

```bash
# Clone repositori
git clone https://github.com/username/WarisanKain.git
cd WarisanKain

# Install dependensi
npm install

# Jalankan dev server
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di browser.

### Build Produksi

```bash
npm run build
npm run preview
```

---

## 🎨 Palet Warna

| Nama | Hex | Penggunaan |
|---|---|---|
| Brown 900 | `#2E1505` | Background gelap, judul utama |
| Brown 800 | `#5C2A0E` | Navbar scrolled, tombol primary |
| Brown 600 | `#6B3A1F` | Teks body |
| Gold 400  | `#C9A84C` | Aksen & highlight |
| Cream 100 | `#FDF6EC` | Background utama |

---

## 📞 Kontak Bisnis

Pemesanan dan pertanyaan melalui WhatsApp:
**[wa.me/6281717444053](https://wa.me/6281717444053)**

---

## 📄 Lisensi

Dibuat untuk keperluan portofolio. © 2026 Warisan Kain. Seluruh hak cipta dilindungi.
