"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Zap, Menu, X } from "lucide-react";
import { useIsMobile } from "./useMediaQuery";
import { openUpload } from "./useFaceAnalyze";

const LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features",     href: "#features"     },
  { label: "Try It",       href: "#upload"        },
  { label: "Privacy",      href: "#privacy"       },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close menu when switching to desktop
  useEffect(() => { if (!isMobile) setOpen(false); }, [isMobile]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          backdropFilter: scrolled || open ? "blur(24px) saturate(1.5)" : "none",
          WebkitBackdropFilter: scrolled || open ? "blur(24px) saturate(1.5)" : "none",
          backgroundColor: scrolled || open ? "rgba(5,5,5,0.9)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
          transition: "background-color 0.4s, border-color 0.4s, backdrop-filter 0.4s",
        }}
      >
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          padding: isMobile ? "0 20px" : "0 48px",
          height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          {/* Logo */}
          <a href="#" onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(0,245,212,0.35)",
            }}>
              <Activity size={17} color="#000" strokeWidth={2.5} />
            </div>
            <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-0.02em", color: "#fff" }}>
              Wellness<span className="g-text">AI</span>
            </span>
          </a>

          {/* Desktop nav */}
          {!isMobile && (
            <nav style={{ display: "flex", gap: 34, alignItems: "center" }}>
              {LINKS.map(l => (
                <a key={l.href} href={l.href} style={{
                  fontSize: 14, fontWeight: 500,
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none", transition: "color 0.2s",
                }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = "#fff")}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
                >{l.label}</a>
              ))}
            </nav>
          )}

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {!isMobile && (
              <button onClick={openUpload} style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                padding: "9px 20px", borderRadius: 9999, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
                color: "#000", fontSize: 13, fontWeight: 700,
                boxShadow: "0 0 20px rgba(0,245,212,0.2)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "scale(1.04)"; el.style.boxShadow = "0 0 32px rgba(0,245,212,0.45)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "scale(1)"; el.style.boxShadow = "0 0 20px rgba(0,245,212,0.2)"; }}
              >
                <Zap size={13} /> Free Scan
              </button>
            )}
            {isMobile && (
              <button
                onClick={() => setOpen(o => !o)}
                aria-label="Toggle menu"
                style={{
                  width: 42, height: 42, borderRadius: 11,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            )}
          </div>
        </div>
      </motion.header>

      {/* Mobile fullscreen drawer */}
      <AnimatePresence>
        {open && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed", inset: 0, top: 64, zIndex: 99,
              backgroundColor: "rgba(5,5,5,0.97)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              padding: "32px 24px",
              display: "flex", flexDirection: "column",
            }}
          >
            {LINKS.map((l, i) => (
              <motion.a
                key={l.href} href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.06 }}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "20px 4px",
                  fontSize: 22, fontWeight: 600,
                  color: "rgba(255,255,255,0.85)",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {l.label}
                <span style={{ color: "rgba(0,245,212,0.6)", fontSize: 18 }}>→</span>
              </motion.a>
            ))}

            <motion.button
              onClick={() => { setOpen(false); openUpload(); }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              style={{
                marginTop: 32,
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 9,
                padding: "17px 32px", borderRadius: 9999, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
                color: "#000", fontSize: 16, fontWeight: 700,
                boxShadow: "0 0 32px rgba(0,245,212,0.3)",
              }}
            >
              <Zap size={16} /> Start Free Scan
            </motion.button>

            <p style={{ marginTop: "auto", textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
              AI wellness insights · Not medical advice
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
