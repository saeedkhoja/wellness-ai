"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Moon, Zap, Brain, Eye, Sparkles, Heart } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";

const BASE = [
  { key:"sleep",    label:"Sleep Quality",         icon:Moon,     color:"#00BBFF", base:88, range:8  },
  { key:"energy",   label:"Energy Level",          icon:Zap,      color:"#00F5D4", base:83, range:10 },
  { key:"stress",   label:"Stress Indicators",     icon:Brain,    color:"#00E676", base:6,  range:6,  low:true },
  { key:"darkEyes", label:"Dark Circle Detection", icon:Eye,      color:"#FFC857", base:7,  range:5,  low:true },
  { key:"skin",     label:"Skin Appearance",       icon:Sparkles, color:"#7B61FF", base:65, range:12 },
  { key:"overall",  label:"Overall Wellness",      icon:Heart,    color:"#00F5D4", base:91, range:5  },
];

export default function AnalysisShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  const [vals, setVals] = useState(BASE.map(m => m.base));

  useEffect(() => {
    const id = setInterval(() => {
      setVals(BASE.map(m => Math.round(Math.min(99, Math.max(1, m.base + (Math.random()-0.5)*m.range)))));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="features" ref={ref} style={{ position:"relative", padding:"120px 0" }}>
      <Divider />
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:400, background:"radial-gradient(ellipse,rgba(0,187,255,0.05),transparent 65%)", filter:"blur(40px)", pointerEvents:"none" }} />
      <Container>
        <motion.div initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6 }}>
          <SectionHeader eyebrow="AI Dashboard" title="Your wellness" titleGradient="at a glance" subtitle="Six wellness dimensions analyzed in real-time by our proprietary neural network." />
        </motion.div>

        <motion.div
          initial={{ opacity:0, y:30 }}
          animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:0.7, delay:0.15 }}
          style={{ borderRadius:24, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.09)", overflow:"hidden" }}
        >
          {/* Title bar */}
          <div style={{ padding:"14px 22px", borderBottom:"1px solid rgba(255,255,255,0.07)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div style={{ display:"flex", gap:8 }}>
              {["#FF5F56","#FFBD2E","#27C93F"].map(c => <div key={c} style={{ width:12, height:12, borderRadius:"50%", background:c }} />)}
            </div>
            <span style={{ fontSize:11, fontFamily:"ui-monospace,monospace", color:"rgba(255,255,255,0.22)" }}>wellness-ai · live analysis</span>
            <div style={{ display:"flex", alignItems:"center", gap:6, padding:"4px 12px", borderRadius:9999, background:"rgba(0,230,118,0.08)", border:"1px solid rgba(0,230,118,0.22)" }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:"#00E676", animation:"pulse-dot 2s ease-in-out infinite" }} />
              <span style={{ fontSize:11, color:"#00E676", fontWeight:600 }}>Live</span>
            </div>
          </div>

          {/* Grid */}
          <div style={{ padding:22, display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:14 }}>
            {BASE.map((m, i) => {
              const display = m.low ? 100 - vals[i] : vals[i];
              return (
                <motion.div key={m.key}
                  initial={{ opacity:0, scale:0.95 }}
                  animate={inView?{opacity:1,scale:1}:{}}
                  transition={{ duration:0.45, delay:0.2+i*0.07 }}
                  whileHover={{ scale:1.02 }}
                  style={{ borderRadius:16, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", padding:"18px", position:"relative", overflow:"hidden", cursor:"default" }}
                >
                  <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg,transparent,${m.color}60,transparent)` }} />
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                    <div>
                      <div style={{ width:34, height:34, borderRadius:10, background:`${m.color}12`, border:`1px solid ${m.color}25`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:8 }}>
                        <m.icon size={15} color={m.color} />
                      </div>
                      <p style={{ fontSize:11, color:"rgba(255,255,255,0.42)", fontWeight:500 }}>{m.label}</p>
                    </div>
                    <span style={{ fontSize:26, fontWeight:900, color:m.color }}>{display}</span>
                  </div>
                  <div style={{ height:3, borderRadius:9999, background:"rgba(255,255,255,0.06)", overflow:"hidden" }}>
                    <motion.div style={{ height:"100%", background:m.color, borderRadius:9999 }} animate={{ width:`${display}%` }} transition={{ duration:0.8 }} />
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:5, marginTop:7 }}>
                    <div style={{ width:4, height:4, borderRadius:"50%", background:m.color, animation:"pulse-dot 2s ease-in-out infinite" }} />
                    <span style={{ fontSize:9, color:"rgba(255,255,255,0.22)", letterSpacing:"0.08em" }}>LIVE</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Overall */}
          <div style={{ margin:"0 22px 22px", borderRadius:14, background:"rgba(0,245,212,0.04)", border:"1px solid rgba(0,245,212,0.12)", padding:"18px 22px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
              <div>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.38)", marginBottom:3 }}>Overall Wellness Score</p>
                <div style={{ display:"flex", alignItems:"baseline", gap:5 }}>
                  <span className="g-text" style={{ fontSize:38, fontWeight:900 }}>{vals[5]}</span>
                  <span style={{ color:"rgba(255,255,255,0.22)", fontSize:15 }}>/100</span>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <p style={{ fontSize:11, color:"rgba(255,255,255,0.3)", marginBottom:3 }}>Percentile</p>
                <p style={{ fontSize:20, fontWeight:800, color:"#00F5D4" }}>Top 7%</p>
              </div>
            </div>
            <div style={{ height:5, borderRadius:9999, background:"rgba(255,255,255,0.06)", overflow:"hidden" }}>
              <motion.div style={{ height:"100%", background:"linear-gradient(90deg,#00F5D4,#00BBFF,#7B61FF)", borderRadius:9999 }} animate={{ width:`${vals[5]}%` }} transition={{ duration:1 }} />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
