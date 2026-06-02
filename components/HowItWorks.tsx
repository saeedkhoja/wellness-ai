"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Cpu, BarChart3 } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";

const STEPS = [
  {
    num: "01", icon: Upload, color: "#00F5D4",
    title: "Upload Your Selfie",
    desc: "Take a quick selfie or upload any photo. No special lighting or app download needed.",
    visual: (
      <div style={{ height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 76, height: 92, borderRadius: 14, border: "2px dashed rgba(0,245,212,0.35)", background: "rgba(0,245,212,0.04)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <Upload size={28} color="#00F5D4" />
          {[0,1,2].map(i => (
            <div key={i} style={{ position: "absolute", width: 6, height: 6, borderRadius: "50%", background: "#00F5D4", top: `${-8 - i * 13}px`, left: `${22 + i * 16}px`, animation: `pulse-dot ${1.2 + i * 0.3}s ease-in-out ${i * 0.2}s infinite`, opacity: 0.7 }} />
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "02", icon: Cpu, color: "#00BBFF",
    title: "AI Scans Your Face",
    desc: "Our neural network maps 468 facial landmarks in milliseconds, detecting wellness patterns invisible to the naked eye.",
    visual: (
      <div style={{ height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 74, height: 88, borderRadius: 12, border: "1px solid rgba(0,187,255,0.25)", background: "rgba(0,187,255,0.04)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#00BBFF,transparent)", animation: "scan-face 2.5s ease-in-out infinite" }} />
          {[[50,22],[30,38],[70,38],[42,52],[58,52],[50,66]].map(([x,y],i) => (
            <div key={i} style={{ position: "absolute", width: 4, height: 4, borderRadius: "50%", background: "#00BBFF", left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)", animation: `pulse-dot ${1 + i * 0.12}s ease-in-out ${i * 0.08}s infinite`, boxShadow: "0 0 4px #00BBFF" }} />
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "03", icon: BarChart3, color: "#7B61FF",
    title: "Get Wellness Insights",
    desc: "Receive your complete wellness report — sleep, energy, stress, skin and more — instantly.",
    visual: (
      <div style={{ height: 110, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 150 }}>
          {[{ l:"Sleep",val:92,c:"#00BBFF" },{ l:"Energy",val:87,c:"#00F5D4" },{ l:"Stress",val:6,c:"#00E676",inv:true }].map((m,i) => (
            <div key={m.l} style={{ marginBottom: 10 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, marginBottom:4 }}>
                <span style={{ color:"rgba(255,255,255,0.5)" }}>{m.l}</span>
                <span style={{ color:m.c, fontWeight:700 }}>{m.inv ? 100-m.val : m.val}%</span>
              </div>
              <div style={{ height:4, borderRadius:9999, background:"rgba(255,255,255,0.07)", overflow:"hidden" }}>
                <motion.div style={{ height:"100%", background:m.c, borderRadius:9999 }}
                  initial={{ width:0 }}
                  whileInView={{ width:`${m.inv?100-m.val:m.val}%` }}
                  viewport={{ once:true }}
                  transition={{ duration:1, delay:0.4+i*0.15 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="how-it-works" ref={ref} style={{ position: "relative", padding: "120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity:0, y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6 }}>
          <SectionHeader eyebrow="Simple Process" title="From selfie to insights in" titleGradient="three steps" subtitle="No app download. No account required. Just instant results." />
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:20 }}>
          {STEPS.map((s, i) => (
            <motion.div key={s.num}
              initial={{ opacity:0, y:32 }}
              animate={inView?{opacity:1,y:0}:{}}
              transition={{ duration:0.55, delay:i*0.12 }}
              whileHover={{ y:-6 }}
              style={{
                borderRadius:22, padding:"32px 28px",
                background:"rgba(255,255,255,0.03)",
                border:"1px solid rgba(255,255,255,0.09)",
                position:"relative", overflow:"hidden", cursor:"default",
              }}
            >
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${s.color}80,transparent)` }} />
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <span style={{ fontSize:40, fontWeight:900, color:"rgba(255,255,255,0.06)" }}>{s.num}</span>
                <div style={{ width:40, height:40, borderRadius:12, background:`${s.color}12`, border:`1px solid ${s.color}28`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <s.icon size={18} color={s.color} />
                </div>
              </div>
              {s.visual}
              <h3 style={{ fontSize:20, fontWeight:700, color:"#fff", marginBottom:10 }}>{s.title}</h3>
              <p style={{ fontSize:14, color:"rgba(255,255,255,0.45)", lineHeight:1.65 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
