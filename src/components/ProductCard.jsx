import { motion } from "framer-motion";
import { MapPin, MessageCircle, Ruler } from "lucide-react";
import { formatRupiah } from "../data/products";

const WA_NUMBER = "6281717444053";

function buildWaLink(productName, category) {
  const isKain = category === "kain-batik";
  const msg = isKain
    ? `Halo Warisan Kain, saya tertarik dengan *${productName}* (kain batik). Boleh info ketersediaan dan harga per meter?`
    : `Halo Warisan Kain, saya tertarik dengan *${productName}*. Bisa info ukuran yang tersedia?`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

const badgeStyle = {
  gold: { background: "rgba(201,168,76,0.92)", color: "var(--color-brown-900)" },
  maroon: { background: "rgba(123,28,28,0.92)", color: "#fff" },
};

const categoryLabel = {
  "baju-batik": "👘 Baju Batik",
  "kain-batik": "🧵 Kain Batik",
};

export default function ProductCard({ product }) {
  return (
    <article
      className="product-card"
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      {/* ── Image ── */}
      <div className="card-img" style={{ position: "relative" }}>
        <img src={product.imageUrl} alt={product.name} loading="lazy" />
        <div className="card-overlay" />

        {/* Category pill */}
        <span
          className="font-sans"
          style={{
            position: "absolute", bottom: "0.75rem", left: "0.75rem",
            background: "rgba(46,21,5,0.70)",
            backdropFilter: "blur(6px)",
            color: "var(--color-cream-200)",
            fontSize: "0.65rem", fontWeight: 600,
            letterSpacing: "0.08em",
            padding: "0.25rem 0.65rem",
            borderRadius: "9999px",
          }}
        >
          {categoryLabel[product.category]}
        </span>

        {/* Badge */}
        {product.badge && (
          <span
            className="font-sans"
            style={{
              position: "absolute", top: "0.75rem", left: "0.75rem",
              fontSize: "0.65rem", fontWeight: 700,
              letterSpacing: "0.14em", textTransform: "uppercase",
              padding: "0.25rem 0.625rem", borderRadius: "9999px",
              backdropFilter: "blur(4px)",
              ...badgeStyle[product.badgeColor],
            }}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* ── Body ── */}
      <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Motif label */}
        <p className="eyebrow" style={{ marginBottom: "0.375rem" }}>{product.motif}</p>

        {/* Name */}
        <h3
          className="font-serif"
          style={{
            color: "var(--color-brown-900)",
            fontSize: "1.1rem", fontWeight: 700,
            lineHeight: 1.3, marginBottom: "0.5rem",
          }}
        >
          {product.name}
        </h3>

        {/* Origin */}
        <div style={{
          display: "flex", alignItems: "center", gap: "0.3rem",
          color: "var(--color-brown-500)", marginBottom: "0.75rem",
        }}>
          <MapPin size={12} strokeWidth={1.8} />
          <span className="font-sans" style={{ fontSize: "0.78rem" }}>{product.origin}</span>
        </div>

        {/* Material */}
        <p className="font-sans" style={{
          fontSize: "0.75rem",
          color: "rgba(107,58,31,0.58)",
          marginBottom: "0.75rem",
        }}>
          Bahan: {product.material}
        </p>

        {/* Sizes (baju) OR Length (kain) */}
        {product.category === "baju-batik" && product.sizes && (
          <div style={{ marginBottom: "0.75rem" }}>
            <p className="font-sans" style={{
              fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em",
              textTransform: "uppercase", color: "var(--color-brown-600)",
              marginBottom: "0.375rem",
            }}>
              Ukuran Tersedia
            </p>
            <div className="size-chips" style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
              {product.sizes.map((s) => (
                <span
                  key={s}
                  className="font-sans"
                  style={{
                    padding: "0.15rem 0.55rem",
                    border: "1px solid var(--color-cream-300)",
                    borderRadius: "6px",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    color: "var(--color-brown-700)",
                    background: "var(--color-cream-100)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {product.category === "kain-batik" && product.length && (
          <div style={{
            display: "flex", alignItems: "center", gap: "0.4rem",
            marginBottom: "0.75rem",
          }}>
            <Ruler size={13} strokeWidth={1.8} style={{ color: "var(--color-brown-500)" }} />
            <span className="font-sans" style={{
              fontSize: "0.78rem", color: "var(--color-brown-600)",
              fontWeight: 500,
            }}>
              Panjang: {product.length}
            </span>
          </div>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Price + WA Button */}
        <div className="card-price-row" style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: "1rem",
          borderTop: "1px solid var(--color-cream-200)",
          gap: "0.75rem",
          marginTop: "0.75rem",
        }}>
          <div>
            <p className="font-serif" style={{
              fontSize: "1.05rem", fontWeight: 700,
              color: "var(--color-brown-800)",
            }}>
              {formatRupiah(product.price)}
            </p>
            {product.category === "kain-batik" && (
              <p className="font-sans" style={{ fontSize: "0.65rem", color: "rgba(107,58,31,0.5)" }}>
                per lembar
              </p>
            )}
          </div>

          <motion.a
            whileTap={{ scale: 0.96 }}
            href={buildWaLink(product.name, product.category)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa"
          >
            <MessageCircle size={13} strokeWidth={2} />
            Pesan
          </motion.a>
        </div>
      </div>
    </article>
  );
}
