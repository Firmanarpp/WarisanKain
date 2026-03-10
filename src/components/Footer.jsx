import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Instagram, Facebook, Twitter, Send, MessageCircle } from "lucide-react";

const WA_LINK = "https://wa.me/6281717444053?text=Halo%20Warisan%20Kain%2C%20saya%20ingin%20bertanya%20tentang%20koleksi%20batik%20Anda.";

const quickLinks = [
  { label: "Home",       href: "#home" },
  { label: "Koleksi",   href: "#koleksi" },
  { label: "Cerita Kami", href: "#cerita" },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook,  label: "Facebook" },
  { icon: Twitter,   label: "Twitter" },
];

export default function Footer() {
  const [email, setEmail]       = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); }
  };

  const dotPattern = {
    backgroundImage: "radial-gradient(circle, rgba(201,168,76,0.12) 1px, transparent 1px)",
    backgroundSize: "40px 40px",
  };

  return (
    <footer className="footer-bg" style={{ position: "relative", overflow: "hidden" }}>
      {/* Gold top line */}
      <div style={{
        height: "1px", width: "100%",
        background: "linear-gradient(to right, transparent, rgba(201,168,76,0.55), transparent)",
      }} />

      {/* Dot pattern overlay */}
      <div style={{ position: "absolute", inset: 0, ...dotPattern, opacity: 1, pointerEvents: "none" }} />

      <div style={{
        position: "relative",
        maxWidth: "80rem", margin: "0 auto",
        padding: "4rem 2rem",
      }}>
        {/* 3-column grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
          gap: "3rem",
        }}>

          {/* Col 1 – Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <img src="/logo.png" alt="Warisan Kain Logo" style={{ height: "2.5rem", width: "auto" }} />
              <h3 className="font-serif" style={{
                color: "var(--color-cream-100)",
                fontSize: "1.5rem", fontWeight: 700, letterSpacing: "0.04em",
                marginBottom: 0,
              }}>
                Warisan<span style={{ color: "var(--color-gold-400)" }}> Kain</span>
              </h3>
            </div>
            <p className="font-sans" style={{
              color: "rgba(253,246,236,0.55)", fontSize: "0.875rem",
              lineHeight: 1.75, maxWidth: "20rem", marginBottom: "1.5rem",
            }}>
              Merawat seni batik nusantara sejak 1994. Setiap kain, sebuah karya —
              sebuah warisan yang hidup.
            </p>

            {/* Socials */}
            <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem" }}>
              {socials.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  style={{
                    width: "2.25rem", height: "2.25rem",
                    borderRadius: "9999px",
                    border: "1px solid rgba(253,246,236,0.18)",
                    background: "transparent",
                    color: "rgba(253,246,236,0.45)",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.65)";
                    e.currentTarget.style.color = "var(--color-gold-400)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(253,246,236,0.18)";
                    e.currentTarget.style.color = "rgba(253,246,236,0.45)";
                  }}
                >
                  <Icon size={15} strokeWidth={1.8} />
                </button>
              ))}
            </div>

            {/* WA CTA */}
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <MessageCircle size={14} strokeWidth={2} />
              Chat WhatsApp
            </a>
          </div>

          {/* Col 2 – Navigation */}
          <div>
            <h4 className="font-sans" style={{
              color: "var(--color-cream-100)", fontSize: "0.75rem",
              fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase",
              marginBottom: "1.25rem",
            }}>
              Navigasi
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="footer-link">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 – Newsletter */}
          <div>
            <h4 className="font-sans" style={{
              color: "var(--color-cream-100)", fontSize: "0.75rem",
              fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase",
              marginBottom: "0.5rem",
            }}>
              Dapatkan Penawaran
            </h4>
            <p className="font-sans" style={{
              color: "rgba(253,246,236,0.55)", fontSize: "0.875rem",
              lineHeight: 1.7, marginBottom: "1.25rem",
            }}>
              Daftarkan email Anda untuk koleksi baru dan penawaran eksklusif.
            </p>

            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-sans"
                style={{ color: "var(--color-gold-400)", fontSize: "0.9rem", fontWeight: 500 }}
              >
                🎉 Terima kasih! Anda telah berlangganan.
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "0.5rem" }}>
                <div style={{ position: "relative", flex: 1 }}>
                  <Mail
                    size={14}
                    strokeWidth={1.8}
                    style={{
                      position: "absolute", left: "0.875rem",
                      top: "50%", transform: "translateY(-50%)",
                      color: "rgba(253,246,236,0.35)",
                    }}
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@anda.com"
                    className="newsletter-input"
                    style={{ paddingLeft: "2.25rem" }}
                  />
                </div>
                <button
                  type="submit"
                  aria-label="Subscribe"
                  style={{
                    flexShrink: 0, width: "2.75rem", height: "2.75rem",
                    borderRadius: "9999px",
                    background: "var(--color-gold-400)",
                    border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--color-brown-900)",
                    transition: "all 0.25s ease",
                    boxShadow: "0 4px 12px rgba(201,168,76,0.25)",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--color-gold-300)"; e.currentTarget.style.transform = "scale(1.08)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "var(--color-gold-400)"; e.currentTarget.style.transform = "scale(1)"; }}
                >
                  <Send size={14} strokeWidth={2} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: "3.5rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(253,246,236,0.08)",
          display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "space-between",
          gap: "0.75rem",
        }}>
          <p className="font-sans" style={{ color: "rgba(253,246,236,0.30)", fontSize: "0.78rem" }}>
            © {new Date().getFullYear()} Warisan Kain. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-sans" style={{ color: "rgba(253,246,236,0.20)", fontSize: "0.78rem" }}>
            Dibuat dengan cinta untuk Nusantara
          </p>
        </div>
      </div>
    </footer>
  );
}
