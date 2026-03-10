import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94], delay },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="batik-overlay"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "linear-gradient(140deg, #1a0c03 0%, #2e1505 30%, #4a2209 60%, #6b3a1f 100%)",
      }}
    >
      {/* Radial gold glow at bottom */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(ellipse 75% 55% at 50% 105%, rgba(201,168,76,0.28) 0%, transparent 70%)",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 10,
        maxWidth: "56rem", margin: "0 auto",
        padding: "clamp(5rem, 12vh, 8rem) 1.25rem 4rem",
        textAlign: "center",
      }}>
        {/* Eyebrow */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="eyebrow"
          style={{ color: "var(--color-gold-400)", marginBottom: "1.5rem" }}
        >
          Koleksi Batik Premium Nusantara
        </motion.p>

        {/* Headline */}
        <motion.h1
          custom={0.2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-serif"
          style={{
            color: "var(--color-cream-100)",
            fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: "1.5rem",
          }}
        >
          Lestarikan Tradisi,{" "}
          <span style={{ color: "var(--color-gold-400)" }}>Tampil Elegan</span>{" "}
          Masa Kini
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          custom={0.4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-sans"
          style={{
            color: "rgba(253,246,236,0.72)",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            lineHeight: 1.8,
            maxWidth: "42rem",
            margin: "0 auto 2.5rem",
          }}
        >
          Setiap helai kain adalah karya tangan pengrajin terpilih yang merawat
          warisan budaya Indonesia dengan cinta dan dedikasi selama berabad-abad.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          custom={0.6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="hero-cta-row"
          style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}
        >
          <a href="#koleksi" className="btn-primary">
            Jelajahi Koleksi
            <ArrowRight size={16} />
          </a>
          <a href="#cerita" className="btn-ghost">
            Cerita Kami
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        style={{
          position: "absolute", bottom: "2.5rem",
          left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem",
          color: "rgba(253,246,236,0.40)",
        }}
      >
        <span className="font-sans" style={{ fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
