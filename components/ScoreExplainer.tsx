"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Moon, Zap, Brain, Sparkles, Eye } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";

const C = [
  { icon:Moon,     color:"#00BBFF", title:"Sleep Score",    sub:"Rest & Recovery",      good:"> 80",  desc:"Analyzes periorbital puffiness, eyelid heaviness, and micro-fatigue patterns invisible to the naked eye.", tags:["Eyelid droop","Puffiness index","Radiance map"] },
  { icon:Zap,      color:"#00F5D4", title:"Energy Score",   sub:"Vitality & Drive",     good:"> 75",  desc:"Measures facial brightness, tension patterns, and micro-vascular blush — key proxies for cellular energy.", tags:["Eye brightness","Tension map","Vascular signal"] },
  { icon:Brain,    color:"#7B61FF", title:"Stress Score",   sub:"Mental Load",          good:"< 25",  desc:"Detects brow furrow depth, jaw tension, and forehead micro-contractions — silent stress signals.", tags:["Brow furrow","Jaw tension","Micro-contractions"] },
  { icon:Sparkles, color:"#FFC857", title:"Skin Score",     sub:"Complexion Health",    good:"> 70",  desc:"Evaluates tone uniformity, hydration texture, and pigmentation spread across the facial canvas.", tags:["Tone uniformity","Hydration","Pigmentation"] },
  { icon:Eye,      color:"#00E676", title:"Dark Eye Score", sub:"Periorbital Wellness", good:"< 20",  desc:"Quantifies under-eye discoloration, shadow depth, and puffiness — classic markers of fatigue.", tags:["Discoloration","Shadow depth","Puffiness volume"] },
];

export default function ScoreExplainer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  return (
    <section ref={ref} style={{ position:"relative", padding:"120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6 }}>
          <SectionHeader eyebrow="Score Breakdown" title="Understanding your" titleGradient="scores" subtitle="Every metric is backed by published research and validated computer vision models." />
        </motion.div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:16 }}>
          {C.map((c,i) => (
            <motion.div key={c.title}
              initial={{ opacity:0,y:28 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.5, delay:i*.09 }}
              whileHover={{ y:-6 }}
              style={{ borderRadius:22, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.09)", padding:"28px 24px", position:"relative", overflow:"hidden", cursor:"default" }}
            >
              <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${c.color}70,transparent)` }} />
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:18 }}>
                <div style={{ width:44,height:44,borderRadius:13,background:`${c.color}12`,border:`1px solid ${c.color}28`,display:"flex",alignItems:"center",justifyContent:"center" }}><c.icon size={20} color={c.color} /></div>
                <div style={{ padding:"4px 10px",borderRadius:9999,fontSize:10,fontWeight:600,background:`${c.color}12`,border:`1px solid ${c.color}25`,color:c.color }}>Optimal: {c.good}</div>
              </div>
              <h3 style={{ fontSize:18,fontWeight:700,color:"#fff",marginBottom:2 }}>{c.title}</h3>
              <p style={{ fontSize:12,fontWeight:500,color:c.color,marginBottom:12 }}>{c.sub}</p>
              <p style={{ fontSize:13,color:"rgba(255,255,255,0.44)",lineHeight:1.65,marginBottom:18 }}>{c.desc}</p>
              <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
                {c.tags.map(t => <span key={t} style={{ fontSize:10,fontWeight:500,padding:"4px 10px",borderRadius:9999,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"rgba(255,255,255,0.44)" }}>{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
