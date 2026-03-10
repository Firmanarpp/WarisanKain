import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, categories } from "../data/products";
import ProductCard from "./ProductCard";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.10, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function ProductList() {
  const [activeCategory, setActiveCategory] = useState("semua");

  const filtered = activeCategory === "semua"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section
      id="koleksi"
      style={{ padding: "6rem 0", background: "var(--color-cream-50)" }}
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "2.5rem" }}
        >
          <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
            Katalog Kami
          </p>
          <h2
            className="font-serif"
            style={{
              color: "var(--color-brown-900)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: "1rem",
            }}
          >
            Baju & Kain{" "}
            <span style={{ color: "var(--color-brown-600)" }}>Batik Premium</span>
          </h2>
          <p
            className="font-sans"
            style={{
              color: "rgba(107,58,31,0.65)",
              maxWidth: "40rem",
              margin: "0 auto",
              fontSize: "0.975rem",
              lineHeight: 1.8,
            }}
          >
            Pilih dari koleksi baju batik siap pakai maupun kain batik meteran
            pilihan pengrajin terbaik nusantara.
          </p>
          <div className="gold-divider" style={{ margin: "1.5rem auto 0" }} />
        </motion.div>

        {/* ── Category Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.625rem",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="font-sans"
                style={{
                  padding: "0.5rem 1.5rem",
                  borderRadius: "9999px",
                  border: isActive
                    ? "2px solid var(--color-brown-700)"
                    : "2px solid var(--color-cream-300)",
                  background: isActive
                    ? "var(--color-brown-800)"
                    : "transparent",
                  color: isActive
                    ? "var(--color-cream-100)"
                    : "var(--color-brown-600)",
                  fontSize: "0.825rem",
                  fontWeight: 600,
                  letterSpacing: "0.03em",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = "var(--color-brown-500)";
                    e.currentTarget.style.color = "var(--color-brown-800)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = "var(--color-cream-300)";
                    e.currentTarget.style.color = "var(--color-brown-600)";
                  }
                }}
              >
                {cat.label}
                {/* Product count badge */}
                <span style={{
                  marginLeft: "0.5rem",
                  fontSize: "0.7rem",
                  background: isActive
                    ? "rgba(253,246,236,0.18)"
                    : "var(--color-cream-200)",
                  color: isActive ? "var(--color-gold-300)" : "var(--color-brown-500)",
                  borderRadius: "9999px",
                  padding: "0.1rem 0.45rem",
                }}>
                  {cat.id === "semua"
                    ? products.length
                    : products.filter((p) => p.category === cat.id).length}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* ── Product Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={container}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 17rem), 1fr))",
              gap: "2rem",
            }}
          >
            {filtered.map((product) => (
              <motion.div key={product.id} variants={item}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{ textAlign: "center", marginTop: "3.5rem" }}
        >
          <p
            className="font-sans"
            style={{
              color: "rgba(107,58,31,0.55)",
              fontSize: "0.875rem",
              marginBottom: "1rem",
            }}
          >
            Tidak menemukan yang Anda cari? Konsultasikan langsung dengan kami.
          </p>
          <a
            href="https://wa.me/6281717444053?text=Halo%20Warisan%20Kain%2C%20saya%20ingin%20melihat%20koleksi%20lengkap%20dan%20melakukan%20pemesanan."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-brown"
          >
            Konsultasi via WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
