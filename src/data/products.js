/**
 * Katalog Produk Warisan Kain
 * Dua kategori: Baju Batik & Kain Batik
 * Gambar: AI-generated, disimpan di /public/products/
 */

export const categories = [
  { id: "semua",      label: "Semua Produk" },
  { id: "baju-batik", label: "Baju Batik" },
  { id: "kain-batik", label: "Kain Batik" },
];

export const products = [
  /* ── BAJU BATIK ──────────────────────────────────── */
  {
    id: 1,
    category: "baju-batik",
    name: "Kemeja Parang Rusak",
    motif: "Kemeja Batik Pria",
    origin: "Solo, Jawa Tengah",
    material: "Katun Prima 100%",
    sizes: ["S", "M", "L", "XL", "XXL"],
    price: 385000,
    badge: "Best Seller",
    badgeColor: "gold",
    imageUrl: "/products/kemeja-parang.png",
    description:
      "Kemeja batik tulis motif Parang Rusak, simbol keberanian dan kekuasaan. Cocok untuk acara formal maupun kasual. Bahan katun prima yang nyaman dan adem.",
  },
  {
    id: 2,
    category: "baju-batik",
    name: "Dress Kawung Nitik",
    motif: "Dress Batik Wanita",
    origin: "Yogyakarta",
    material: "Sutra Alam ATBM",
    sizes: ["XS", "S", "M", "L", "XL"],
    price: 765000,
    badge: "New",
    badgeColor: "maroon",
    imageUrl: "/products/dress-kawung.png",
    description:
      "Dress elegan dengan motif Kawung Nitik yang melambangkan kesucian hati dan harapan mulia. Berbahan sutra alam pilihan yang mewah dan nyaman dipakai.",
  },
  {
    id: 3,
    category: "baju-batik",
    name: "Blus Mega Mendung",
    motif: "Blus Batik Wanita",
    origin: "Cirebon",
    material: "Voile Sutra",
    sizes: ["S", "M", "L", "XL"],
    price: 520000,
    badge: "Eksklusif",
    badgeColor: "gold",
    imageUrl: "/products/blus-megamendung.png",
    description:
      "Blus batik formal dengan motif Mega Mendung khas Cirebon. Awan biru bertingkat melambangkan kedamaian jiwa. Voile sutra yang ringan dan jatuh sempurna.",
  },
  {
    id: 4,
    category: "baju-batik",
    name: "Sarimbit Sekar Jagad",
    motif: "Set Pasangan Batik",
    origin: "Solo, Jawa Tengah",
    material: "Katun Doby Premium",
    sizes: ["S", "M", "L", "XL"],
    price: 890000,
    badge: "Limited",
    badgeColor: "maroon",
    imageUrl: "/products/sarimbit-sekarjagad.png",
    description:
      "Sarimbit (couple set) dengan motif Sekar Jagad – peta keindahan dunia. Satu set terdiri dari kemeja pria & blus wanita berbahan katun doby premium.",
  },

  /* ── KAIN BATIK ──────────────────────────────────── */
  {
    id: 5,
    category: "kain-batik",
    name: "Kain Parang Rusak Barong",
    motif: "Batik Tulis",
    origin: "Solo, Jawa Tengah",
    material: "Sutra Alam ATBM",
    length: "2.5 meter",
    price: 1850000,
    badge: "Best Seller",
    badgeColor: "gold",
    imageUrl: "/products/kain-parang.png",
    description:
      "Kain batik tulis motif Parang Rusak Barong berbahan sutra alam. Dikerjakan dengan canting oleh pengrajin terpilih Solo. Setiap lembar membutuhkan waktu 3–4 bulan pengerjaan.",
  },
  {
    id: 6,
    category: "kain-batik",
    name: "Kain Kawung Keraton",
    motif: "Batik Keraton",
    origin: "Yogyakarta",
    material: "Katun Prima",
    length: "2 meter",
    price: 975000,
    badge: null,
    badgeColor: null,
    imageUrl: "/products/kain-kawung.png",
    description:
      "Kain batik Kawung bermotif geometris buah kapuk randu, simbol kesucian. Batik keraton Yogyakarta berkualitas tinggi berbahan katun prima halus.",
  },
  {
    id: 7,
    category: "kain-batik",
    name: "Kain Mega Mendung Cirebon",
    motif: "Batik Pesisir",
    origin: "Cirebon",
    material: "Kain Batiste Premium",
    length: "2.5 meter",
    price: 1250000,
    badge: "Eksklusif",
    badgeColor: "gold",
    imageUrl: "/products/kain-megamendung.png",
    description:
      "Kain batik Mega Mendung ikon Cirebon dengan gradasi merah marun elegan. Motif awan bertingkat melambangkan pembawa hujan. Bahan batiste premium, cocok untuk baju formal.",
  },
];

/**
 * Format harga ke Rupiah
 */
export const formatRupiah = (price) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
