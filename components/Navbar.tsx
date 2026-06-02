"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Zap, Menu, X } from "lucide-react";

const LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features",     href: "#features"     },
  { label: "Try It",       href: "#upload"        },
  { label: "Privacy",      href: "#privacy"       },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navBg = scrolled
    ? "rgba(5,5,5,0.88)"
    : "transparent";
  const navBorder = scrolled
    ? "1px solid rgba(255,255,255,0.08)"
    : "1px solid transparent";

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0,
          zIndex: 100,
          backdropFilter: scrolled ? "blur(24px) saturate(1.5)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(1.5)" : "none",
          backgroundColor: navBg,
          borderBottom: navBorder,
          transition: "background-color 0.4s, border-color 0.4s, backdrop-filter 0.4s",
        }}
      >
        <div className="container" style={{ height: 66, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 20px rgba(0,245,212,0.35)",
              }}>
                <Activity size={17} color="#000" strokeWidth={2.5} />
              </div>
            </div>
            <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-0.02em", color: "#fff" }}>
              Wellness<span className="g-text">AI</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", gap: 36, alignItems: "center" }} className="hidden md:flex">
            {LINKS.map(l => (
              <a key={l.href} href={l.href} style={{
                fontSize: 14, fontWeight: 500,
                color: "rgba(255,255,255,0.5)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = "#fff")}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
              >{l.label}</a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* CTA */}
            <a href="#upload" style={{
              display: "inline-flex", alignItems: "center", gap: 7,
              padding: "9px 20px", borderRadius: 9999,
              background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
              color: "#000", fontSize: 13, fontWeight: 700,
              textDecoration: "none",
              boxShadow: "0 0 20px rgba(0,245,212,0.2)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "scale(1.04)";
                el.style.boxShadow = "0 0 32px rgba(0,245,212,0.45)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "scale(1)";
                el.style.boxShadow = "0 0 20px rgba(0,245,212,0.2)";
              }}
            >
              <Zap size={13} />
              Free Scan
            </a>
            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", display: "flex" }}
              className="flex md:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed", top: 66, left: 0, right: 0,
              zIndex: 99,
              backgroundColor: "rgba(5,5,5,0.96)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              padding: "20px 24px",
            }}
          >
            {LINKS.map(l => (
              <a key={l.href} href={l.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "block", padding: "12px 0",
                  fontSize: 16, fontWeight: 500,
                  color: "rgba(255,255,255,0.7)",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = "#fff")}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.7)")}
              >{l.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
