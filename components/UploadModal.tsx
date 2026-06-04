"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Upload, Camera, X, Sparkles, AlertCircle, Lock, ShieldCheck } from "lucide-react";
import { useFaceAnalyze } from "./useFaceAnalyze";
import ResultsPanel from "./ResultsPanel";
import { useIsMobile } from "./useMediaQuery";

export default function UploadModal() {
  const [open, setOpen] = useState(false);
  const [dragOn, setDragOn] = useState(false);
  const [dots, setDots] = useState(".");
  const inputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();
  const { status, preview, result, error, process, reset } = useFaceAnalyze();

  // Global open trigger
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("wellness:open-upload", handler);
    return () => window.removeEventListener("wellness:open-upload", handler);
  }, []);

  // Esc to close + body scroll lock
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Loading dots
  useEffect(() => {
    if (status !== "loading") return;
    const id = setInterval(() => setDots(d => d.length >= 3 ? "." : d + "."), 460);
    return () => clearInterval(id);
  }, [status]);

  const close = useCallback(() => { setOpen(false); setTimeout(reset, 300); }, [reset]);

  const isResults = status === "done";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={close}
          style={{
            position: "fixed", inset: 0, zIndex: 200,
            background: "rgba(3,4,8,0.78)",
            backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
            display: "flex", alignItems: isMobile ? "flex-end" : "center", justifyContent: "center",
            padding: isMobile ? 0 : 24,
          }}
        >
          <motion.div
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, y: isMobile ? 60 : 24, scale: isMobile ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isMobile ? 60 : 24, scale: isMobile ? 1 : 0.97 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              width: "100%",
              maxWidth: isResults ? 940 : 600,
              maxHeight: isMobile ? "94vh" : "90vh",
              overflowY: "auto",
              background: "linear-gradient(180deg, rgba(20,22,30,0.96), rgba(10,11,16,0.97))",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: isMobile ? "24px 24px 0 0" : 28,
              padding: isMobile ? "20px 16px 28px" : "28px 28px 32px",
              position: "relative",
              boxShadow: "0 -10px 60px rgba(0,0,0,0.6), 0 0 80px rgba(0,245,212,0.06)",
            }}
          >
            {/* Mobile grabber */}
            {isMobile && (
              <div style={{ width: 40, height: 4, borderRadius: 9999, background: "rgba(255,255,255,0.2)", margin: "0 auto 16px" }} />
            )}

            {/* Close */}
            <button onClick={close} aria-label="Close" style={{
              position: "absolute", top: isMobile ? 16 : 18, right: 18,
              width: 36, height: 36, borderRadius: 11,
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.7)", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5,
            }}>
              <X size={18} />
            </button>

            {/* Header */}
            {!isResults && (
              <div style={{ textAlign: "center", marginBottom: 24, paddingTop: isMobile ? 0 : 4 }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 14,
                  padding: "6px 14px", borderRadius: 9999,
                  background: "rgba(0,245,212,0.08)", border: "1px solid rgba(0,245,212,0.2)",
                }}>
                  <Sparkles size={12} color="#00F5D4" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.7)", letterSpacing: "0.04em" }}>
                    Instant AI Wellness Scan
                  </span>
                </div>
                <h3 style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: 6 }}>
                  Analyze Your Face <span className="g-text">Now</span>
                </h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.55, maxWidth: 380, margin: "0 auto" }}>
                  Upload a clear selfie — results in seconds, completely private.
                </p>
              </div>
            )}

            {/* Body */}
            {isResults ? (
              <ResultsPanel result={result!} preview={preview} onReset={reset} />
            ) : (
              <div
                onDrop={e => { e.preventDefault(); setDragOn(false); const f = e.dataTransfer.files[0]; if (f) process(f); }}
                onDragOver={e => { e.preventDefault(); setDragOn(true); }}
                onDragLeave={() => setDragOn(false)}
                style={{
                  borderRadius: 22,
                  background: dragOn ? "rgba(0,245,212,0.05)" : "rgba(255,255,255,0.025)",
                  border: `2px dashed ${dragOn ? "#00F5D4" : status === "error" ? "#FFC857" : "rgba(255,255,255,0.14)"}`,
                  padding: isMobile ? "36px 20px" : "44px 32px",
                  textAlign: "center",
                  transition: "all 0.25s",
                  position: "relative", overflow: "hidden",
                }}
              >
                {/* Preview / icon */}
                <div style={{ marginBottom: 22, display: "flex", justifyContent: "center" }}>
                  {preview ? (
                    <div style={{ position: "relative", display: "inline-block" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={preview} alt="Preview" style={{ width: 168, height: 168, objectFit: "cover", borderRadius: 16, display: "block", border: "2px solid rgba(0,245,212,0.25)" }} />
                      {status === "loading" && (
                        <>
                          <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#00F5D4,transparent)", animation: "scan-face 2.6s ease-in-out infinite" }} />
                          <div style={{ position: "absolute", inset: 0, borderRadius: 16, background: "rgba(0,245,212,0.06)" }} />
                          {[[50,24],[32,40],[68,40],[42,56],[58,56],[50,70]].map(([x,y],i) => (
                            <div key={i} style={{ position: "absolute", width: 5, height: 5, borderRadius: "50%", background: "#00F5D4", left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)", boxShadow: "0 0 6px #00F5D4", animation: `pulse-dot ${1.2 + i*0.12}s ease-in-out ${i*0.09}s infinite` }} />
                          ))}
                        </>
                      )}
                    </div>
                  ) : (
                    <div style={{ width: 80, height: 80, borderRadius: 20, background: "rgba(0,245,212,0.07)", border: "1px solid rgba(0,245,212,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Upload size={30} color="#00F5D4" />
                    </div>
                  )}
                </div>

                {status === "loading" ? (
                  <>
                    <h4 style={{ fontSize: 19, fontWeight: 700, color: "#fff", marginBottom: 6 }}>Analyzing{dots}</h4>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Scanning 468 facial landmarks</p>
                    <div style={{ maxWidth: 240, margin: "0 auto", height: 3, borderRadius: 9999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                      <motion.div style={{ height: "100%", background: "linear-gradient(90deg,#00F5D4,#00BBFF,#7B61FF)" }} animate={{ x: ["-100%", "200%"] }} transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }} />
                    </div>
                  </>
                ) : status === "error" ? (
                  <>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, marginBottom: 7 }}>
                      <AlertCircle size={18} color="#FFC857" />
                      <span style={{ fontSize: 16, fontWeight: 600, color: "#FFC857" }}>Analysis Failed</span>
                    </div>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 18 }}>{error}</p>
                    <button onClick={reset} style={{ padding: "9px 24px", borderRadius: 9999, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: 13, cursor: "pointer" }}>Try Again</button>
                  </>
                ) : (
                  <>
                    <h4 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 8 }}>Drop your selfie here</h4>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 24 }}>JPG, PNG, WEBP up to 10 MB</p>
                    <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                      <button onClick={() => inputRef.current?.click()} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 28px", borderRadius: 9999, background: "linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)", color: "#000", fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", boxShadow: "0 0 24px rgba(0,245,212,0.2)" }}>
                        <Sparkles size={15} /> Choose Photo
                      </button>
                      <button onClick={() => inputRef.current?.click()} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 22px", borderRadius: 9999, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.13)", color: "rgba(255,255,255,0.7)", fontSize: 15, cursor: "pointer" }}>
                        <Camera size={15} /> Camera
                      </button>
                    </div>
                  </>
                )}
                <input ref={inputRef} type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) process(f); e.target.value = ""; }} style={{ display: "none" }} />
              </div>
            )}

            {/* Trust footer */}
            {!isResults && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 18, flexWrap: "wrap" }}>
                {[{ icon: Lock, t: "Never stored" }, { icon: ShieldCheck, t: "Encrypted" }, { icon: Sparkles, t: "No signup" }].map(({ icon: Icon, t }) => (
                  <span key={t} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
                    <Icon size={11} color="rgba(0,245,212,0.6)" /> {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
