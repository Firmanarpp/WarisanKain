import { motion } from "framer-motion";
import { Leaf, Award, Heart } from "lucide-react";

const stats = [
  { icon: Leaf,  value: "25+",    label: "Motif Tradisional" },
  { icon: Award, value: "10+",    label: "Tahun Pengalaman" },
  { icon: Heart, value: "5.000+", label: "Pelanggan Setia" },
];

export default function Story() {
  return (
    <section
      id="cerita"
      style={{ padding: "clamp(3.5rem, 8vw, 6rem) 0", background: "var(--color-cream-100)", overflow: "hidden" }}
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 28rem), 1fr))",
          gap: "clamp(2rem, 6vw, 4rem)",
          alignItems: "center",
        }}>

          {/* ── Left – Image ── */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ position: "relative" }}
          >
            {/* Decorative gold frame — hidden on small screens to avoid overflow */}
            <div style={{
              position: "absolute", top: "-1rem", left: "-0.5rem",
              right: "0.5rem", bottom: "-1rem",
              border: "2px solid rgba(201,168,76,0.35)",
              borderRadius: "1.25rem",
              pointerEvents: "none",
            }} />

            <div style={{
              position: "relative",
              borderRadius: "1rem",
              overflow: "hidden",
              aspectRatio: "4/5",
              boxShadow: "0 24px 64px rgba(46,21,5,0.22)",
            }}>
              <img
                src="/story-batik.png"
                alt="Pengrajin batik sedang membatik dengan canting"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
              />
              {/* Bottom gradient */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(46,21,5,0.45) 0%, transparent 60%)",
              }} />
            </div>

            {/* Floating year badge */}
            <div className="story-badge" style={{
              position: "absolute", bottom: "-1.5rem", right: "-0.5rem",
              background: "var(--color-brown-800)",
              color: "var(--color-cream-100)",
              borderRadius: "1rem",
              padding: "1rem 1.5rem",
              boxShadow: "0 12px 32px rgba(46,21,5,0.30)",
            }}>
              <p className="font-serif badge-year" style={{ fontSize: "2rem", fontWeight: 700, color: "var(--color-gold-400)", lineHeight: 1 }}>1994</p>
              <p className="font-sans" style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(253,246,236,0.65)", marginTop: "0.25rem" }}>Berdiri Sejak</p>
            </div>
          </motion.div>

          {/* ── Right – Text ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
          >
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>Filosofi Kami</p>

            <h2 className="font-serif" style={{
              color: "var(--color-brown-900)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700, lineHeight: 1.2,
              marginBottom: "1.5rem",
            }}>
              Merawat Warisan,{" "}
              <span style={{ color: "var(--color-brown-600)" }}>Merajut Masa Depan</span>
            </h2>

            <div className="gold-divider" style={{ marginBottom: "2rem" }} />

            <p className="font-sans" style={{ color: "var(--color-brown-700)", lineHeight: 1.85, marginBottom: "1.25rem", fontSize: "0.975rem" }}>
              Warisan Kain lahir dari kecintaan mendalam terhadap seni batik nusantara.
              Kami percaya bahwa setiap motif menyimpan cerita — tentang leluhur, tentang
              tanah air, tentang jiwa bangsa yang tak'kan pernah padam.
            </p>
            <p className="font-sans" style={{ color: "rgba(107,58,31,0.75)", lineHeight: 1.85, marginBottom: "2.5rem", fontSize: "0.975rem" }}>
              Bekerja bersama lebih dari 40 pengrajin batik tulis dari Solo, Yogyakarta,
              Pekalongan, dan Cirebon, kami memastikan setiap lembar kain dibuat dengan
              teknik tradisional yang otentik, menggunakan pewarna alam ramah lingkungan.
            </p>

            {/* Stats */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid var(--color-cream-300)",
            }}>
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <Icon size={18} style={{ margin: "0 auto 0.5rem", color: "var(--color-gold-500)", display: "block" }} strokeWidth={1.5} />
                  <p className="font-serif" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-brown-800)" }}>{value}</p>
                  <p className="font-sans" style={{ fontSize: "0.7rem", color: "rgba(107,58,31,0.65)", marginTop: "0.25rem", lineHeight: 1.4 }}>{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
