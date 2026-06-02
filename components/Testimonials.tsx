"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";

const T = [
  { name:"Sarah K.", role:"Fitness Coach, NYC", av:"SK", color:"#00F5D4", rating:5, text:"The sleep score matched exactly with my Oura ring data. It's uncanny how accurate the AI is. Now I use it every morning as part of my biohacking routine." },
  { name:"Marcus T.", role:"Software Engineer, Berlin", av:"MT", color:"#00BBFF", rating:5, text:"During a high-pressure sprint at work, my stress score jumped from 12% to 67% — and it felt completely right. This thing reads your face better than you read yourself." },
  { name:"Priya M.", role:"Wellness Blogger, London", av:"PM", color:"#7B61FF", rating:5, text:"My 50K followers love seeing me do live demos. The UI is stunning and results come back so fast. Overwhelmingly positive feedback across all platforms." },
  { name:"James L.", role:"Entrepreneur, Singapore", av:"JL", color:"#FFC857", rating:5, text:"I travel constantly across time zones. Wellness AI helps me understand how jet lag affects me visually. The dark eye detection is frighteningly accurate." },
  { name:"Elena V.", role:"Medical Student, Toronto", av:"EV", color:"#00E676", rating:5, text:"As someone studying medicine I was prepared to poke holes in it — the methodology is sound. The correlations are well-grounded in current research." },
  { name:"Kenji O.", role:"Personal Trainer, Tokyo", av:"KO", color:"#00F5D4", rating:5, text:"I use this with clients to track recovery visually. When energy scores drop below 60% we adjust intensity. Standard in my coaching protocol now." },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive(a => (a+1)%T.length), 5000);
    return () => clearInterval(id);
  }, [auto]);
  const go = (d:number) => { setAuto(false); setActive(a => (a+d+T.length)%T.length); };

  return (
    <section ref={ref} style={{ position:"relative", padding:"120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6 }}>
          <SectionHeader eyebrow="Real People, Real Results" title="What people are" titleGradient="saying" />
        </motion.div>

        <motion.div initial={{ opacity:0,y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6, delay:0.1 }} style={{ marginBottom:20 }}>
          <div style={{ maxWidth:760, margin:"0 auto", borderRadius:24, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", padding:"44px 40px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${T[active].color}80,transparent)`,transition:"all .5s" }} />
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity:0,y:12 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-12 }} transition={{ duration:0.32 }}>
                <div style={{ display:"flex",gap:3,marginBottom:22 }}>
                  {Array.from({ length:T[active].rating }).map((_,i) => <Star key={i} size={15} fill="#FFC857" color="#FFC857" />)}
                </div>
                <p style={{ fontSize:"clamp(16px,2.2vw,20px)",color:"rgba(255,255,255,0.78)",lineHeight:1.68,marginBottom:28 }}>&ldquo;{T[active].text}&rdquo;</p>
                <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                  <div style={{ width:44,height:44,borderRadius:"50%",flexShrink:0,background:`linear-gradient(135deg,${T[active].color},${T[active].color}80)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800,color:"#000" }}>{T[active].av}</div>
                  <div><div style={{ fontSize:14,fontWeight:700,color:"#fff" }}>{T[active].name}</div><div style={{ fontSize:12,color:"rgba(255,255,255,0.38)" }}>{T[active].role}</div></div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginTop:18 }}>
            <button onClick={()=>go(-1)} style={{ width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.12)",color:"rgba(255,255,255,0.6)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}><ChevronLeft size={15} /></button>
            <div style={{ display:"flex",gap:7 }}>
              {T.map((_,i) => <button key={i} onClick={()=>{setAuto(false);setActive(i);}} style={{ height:7,borderRadius:9999,border:"none",cursor:"pointer",transition:"all .3s",width:i===active?22:7,background:i===active?"#00F5D4":"rgba(255,255,255,0.2)" }} />)}
            </div>
            <button onClick={()=>go(1)} style={{ width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.12)",color:"rgba(255,255,255,0.6)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}><ChevronRight size={15} /></button>
          </div>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))", gap:12 }}>
          {T.map((t,i) => (
            <motion.div key={t.name}
              initial={{ opacity:0,y:16 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.4, delay:0.35+i*.06 }}
              onClick={()=>{setAuto(false);setActive(i);}}
              whileHover={{ y:-3 }}
              style={{ borderRadius:16, background:"rgba(255,255,255,0.03)", border:`1px solid ${active===i?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.07)"}`, padding:"15px", cursor:"pointer", position:"relative", overflow:"hidden", transition:"border-color .25s" }}
            >
              {active===i && <div style={{ position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${t.color}80,transparent)` }} />}
              <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:9 }}>
                <div style={{ width:32,height:32,borderRadius:"50%",flexShrink:0,background:`linear-gradient(135deg,${t.color},${t.color}70)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"#000" }}>{t.av}</div>
                <div><div style={{ fontSize:12,fontWeight:600,color:"#fff" }}>{t.name}</div><div style={{ fontSize:10,color:"rgba(255,255,255,0.35)" }}>{t.role}</div></div>
              </div>
              <p style={{ fontSize:11,color:"rgba(255,255,255,0.44)",lineHeight:1.55,display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical" as const,overflow:"hidden" }}>{t.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
