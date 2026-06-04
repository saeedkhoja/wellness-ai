"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Moon, Zap, Brain, Sparkles, Eye, Heart } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";

const calc = (v: number) => ({
  sleep: Math.round(55+v*.42), energy: Math.round(45+v*.45),
  stress: Math.round(38-v*.32), skin: Math.round(38+v*.32),
  darkEyes: Math.round(28-v*.22), overall: Math.round(50+v*.40),
});

const METS = [
  { key:"sleep"   , label:"Sleep Quality" , icon:Moon    , color:"#00BBFF", invert:false },
  { key:"energy"  , label:"Energy Level"  , icon:Zap     , color:"#00F5D4", invert:false },
  { key:"stress"  , label:"Stress Level"  , icon:Brain   , color:"#00E676", invert:true  },
  { key:"skin"    , label:"Skin Condition", icon:Sparkles, color:"#7B61FF", invert:false },
  { key:"darkEyes", label:"Dark Circles"  , icon:Eye     , color:"#FFC857", invert:true  },
  { key:"overall" , label:"Overall Score" , icon:Heart   , color:"#00F5D4", invert:false },
] as const;

export default function InteractiveDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  const [v, setV] = useState(60);
  const s = calc(v);
  const oC = v<30?"#FFC857":v<55?"#00BBFF":v<80?"#00F5D4":"#00E676";
  const oL = v<30?"Needs Improvement":v<55?"Moderate":v<80?"Good":"Excellent";

  return (
    <section ref={ref} style={{ position:"relative", padding:"120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6 }}>
          <SectionHeader eyebrow="See It In Action" title="Drag to see how" titleGradient="scores change" subtitle="Move the slider and watch every metric update in real time — no upload needed." />
        </motion.div>

        <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
          {/* Face card */}
          <motion.div initial={{ opacity:0,x:-30 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:0.6, delay:0.1 }} style={{ flex:"1 1 280px", minWidth:260 }}>
            <div style={{ borderRadius:22, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.09)", padding:"32px 28px", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${oC}80,transparent)`, transition:"all .5s" }} />
              {/* Face */}
              <div style={{ width:190, height:210, borderRadius:18, margin:"0 auto 24px", background:"rgba(255,255,255,0.03)", border:`2px solid ${oC}30`, position:"relative", overflow:"hidden", transition:"border-color .5s", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ position:"absolute", inset:0, background:`radial-gradient(circle at 50% 40%,${oC}10,transparent 60%)`, transition:"all .5s" }} />
                <div style={{ position:"absolute", left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${oC}90,transparent)`, animation:"scan-face 2.8s ease-in-out infinite", transition:"background .5s" }} />
                {[[50,24],[32,38],[68,38],[42,54],[58,54],[50,68],[50,13],[28,30],[72,30],[38,60],[62,60]].map(([x,y],i) => (
                  <div key={i} style={{ position:"absolute", width:4, height:4, borderRadius:"50%", background:oC, left:`${x}%`, top:`${y}%`, transform:"translate(-50%,-50%)", boxShadow:`0 0 5px ${oC}`, animation:`pulse-dot ${1.3+i*.1}s ease-in-out ${i*.07}s infinite`, transition:"background .5s, box-shadow .5s" }} />
                ))}
                <div style={{ position:"absolute", bottom:10, left:"50%", transform:"translateX(-50%)", padding:"4px 14px", borderRadius:9999, background:oC, fontSize:10, fontWeight:700, color:"#000", transition:"background .5s", whiteSpace:"nowrap" }}>{oL}</div>
              </div>
              {/* Slider */}
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.32)", display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                <span>Poor</span>
                <span style={{ color:oC, fontWeight:700 }}>Score: {s.overall}%</span>
                <span>Peak</span>
              </div>
              <input type="range" min={0} max={100} value={v} onChange={e=>setV(+e.target.value)}
                style={{ width:"100%", background:`linear-gradient(90deg,${oC} ${v}%,rgba(255,255,255,0.1) ${v}%)`, transition:"background .3s" }}
              />
            </div>
          </motion.div>

          {/* Metrics */}
          <div style={{ flex:"1 1 280px", minWidth:260, display:"flex", flexDirection:"column", gap:10 }}>
            {METS.map((m, i) => {
              const display = m.invert ? 100 - s[m.key] : s[m.key];
              return (
                <motion.div key={m.key}
                  initial={{ opacity:0, x:30 }}
                  animate={inView?{opacity:1,x:0}:{}}
                  transition={{ duration:0.45, delay:0.15+i*.07 }}
                  style={{ display:"flex", alignItems:"center", gap:12, borderRadius:14, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", padding:"13px 15px" }}
                >
                  <div style={{ width:34, height:34, borderRadius:10, flexShrink:0, background:`${m.color}12`, border:`1px solid ${m.color}25`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <m.icon size={15} color={m.color} />
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                      <span style={{ fontSize:13, color:"rgba(255,255,255,0.6)", fontWeight:500 }}>{m.label}</span>
                      <span style={{ fontSize:13, fontWeight:800, color:m.color }}>{display}%</span>
                    </div>
                    <div style={{ height:3, borderRadius:9999, background:"rgba(255,255,255,0.07)", overflow:"hidden" }}>
                      <motion.div style={{ height:"100%", background:m.color, borderRadius:9999 }} animate={{ width:`${display}%` }} transition={{ duration:0.35 }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
