import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const WA_NUMBER = "6281717444053";
const WA_MSG = encodeURIComponent("Halo Warisan Kain, saya ingin bertanya tentang koleksi batik Anda.");
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

const navLinks = [
  { label: "Home",       href: "#home" },
  { label: "Koleksi",   href: "#koleksi" },
  { label: "Cerita Kami", href: "#cerita" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const logoColor  = isScrolled ? "var(--color-brown-800)" : "var(--color-cream-100)";
  const logoGold   = "var(--color-gold-400)";
  const menuColor  = isScrolled ? "var(--color-brown-800)" : "var(--color-cream-100)";

  return (
    <header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        transition: "all 0.5s ease",
        background: isScrolled ? "rgba(253,246,236,0.96)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled ? "1px solid var(--color-cream-200)" : "none",
        boxShadow: isScrolled ? "0 2px 20px rgba(46,21,5,0.10)" : "none",
      }}
    >
      <nav style={{
        maxWidth: "80rem", margin: "0 auto",
        padding: "1rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <a href="#home" className="font-serif" style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          fontSize: "1.5rem", fontWeight: 700, letterSpacing: "0.04em",
          color: logoColor, textDecoration: "none", transition: "color 0.3s",
        }}>
          <img 
            src="/logo.png" 
            alt="Warisan Kain Logo" 
            style={{ 
              height: "2.5rem", 
              width: "auto",
              filter: isScrolled ? "none" : "brightness(1.2) contrast(1.1)" 
            }} 
          />
          <span>Warisan<span style={{ color: logoGold }}> Kain</span></span>
        </a>

        {/* Desktop Nav */}
        <ul style={{ display: "flex", gap: "2rem", listStyle: "none" }}
            className="hidden md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`nav-link ${isScrolled ? "nav-link-dark" : "nav-link-light"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right – WA + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {/* WhatsApp button (desktop) */}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa hidden md:inline-flex"
          >
            <MessageCircle size={15} strokeWidth={2} />
            Hubungi Kami
          </a>

          {/* Hamburger (mobile) */}
          <button
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden"
            style={{
              background: "none", border: "none", padding: "0.5rem",
              cursor: "pointer", color: menuColor, transition: "color 0.3s",
            }}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              overflow: "hidden",
              background: "rgba(253,246,236,0.98)",
              backdropFilter: "blur(12px)",
              borderTop: "1px solid var(--color-cream-200)",
            }}
          >
            <ul style={{ padding: "1rem 2rem 1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem", listStyle: "none" }}>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="nav-link nav-link-dark"
                    style={{ fontSize: "1rem" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              {/* WA button in mobile menu */}
              <li>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa"
                  style={{ display: "inline-flex", marginTop: "0.25rem" }}
                >
                  <MessageCircle size={15} strokeWidth={2} />
                  Hubungi via WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
