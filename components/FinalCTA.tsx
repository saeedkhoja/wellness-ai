"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container, Divider } from "./Section";
import { openUpload } from "./useFaceAnalyze";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  return (
    <section ref={ref} style={{ position:"relative", padding:"160px 0", overflow:"hidden" }}>
      <Divider />
      <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"70vw",height:"60vh",background:"radial-gradient(ellipse,rgba(0,245,212,0.10) 0%,rgba(123,97,255,0.06) 40%,transparent 68%)",filter:"blur(40px)",pointerEvents:"none" }} />
      {Array.from({length:10}).map((_,i) => (
        <div key={i} style={{ position:"absolute",width:3,height:3,borderRadius:"50%",left:`${15+i*7.5}%`,top:`${20+(Math.sin(i)*.5+.5)*60}%`,background:["#00F5D4","#00BBFF","#7B61FF"][i%3],animation:`pulse-dot ${2+i*.3}s ease-in-out ${i*.4}s infinite` }} />
      ))}
      <Container>
        <motion.div initial={{ opacity:0,y:28 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.7 }} style={{ textAlign:"center" }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:8,marginBottom:32,padding:"8px 20px",borderRadius:9999,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)" }}>
            <Sparkles size={13} color="#00F5D4" />
            <span style={{ fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.5)",letterSpacing:"0.06em" }}>100% Free · No Signup · Results in 5 Seconds</span>
          </div>
          <h2 style={{ fontSize:"clamp(36px,7vw,80px)",fontWeight:900,lineHeight:1.04,letterSpacing:"-0.03em",marginBottom:22,color:"#fff" }}>
            Discover Your Wellness<br />
            <span style={{ background:"linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>Score Today.</span>
          </h2>
          <p style={{ fontSize:"clamp(15px,2vw,19px)",color:"rgba(255,255,255,0.44)",maxWidth:460,margin:"0 auto 44px",lineHeight:1.65 }}>
            One selfie. Five seconds. Instant insights into your sleep, stress, energy, and skin condition.
          </p>
          <button onClick={openUpload} style={{
            display:"inline-flex",alignItems:"center",gap:12,
            padding:"17px 44px",borderRadius:9999, border:"none", cursor:"pointer",
            background:"linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",
            backgroundSize:"200% 200%",animation:"gradient-shift 5s ease infinite",
            color:"#000",fontSize:18,fontWeight:800,
            boxShadow:"0 0 48px rgba(0,245,212,0.26)",
            transition:"transform .2s, box-shadow .2s",
          }}
            onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="scale(1.05) translateY(-2px)"; el.style.boxShadow="0 0 72px rgba(0,245,212,0.5)"; }}
            onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="scale(1) translateY(0)"; el.style.boxShadow="0 0 48px rgba(0,245,212,0.26)"; }}
          >
            <Sparkles size={19} />
            Start Free Scan
            <ArrowRight size={19} strokeWidth={2.5} />
          </button>
          <div style={{ display:"flex",flexWrap:"wrap",gap:20,justifyContent:"center",marginTop:28 }}>
            {["No credit card","No account needed","Results in 5 seconds","GDPR compliant","Zero data retention"].map(t => (
              <div key={t} style={{ display:"flex",alignItems:"center",gap:7,fontSize:13,color:"rgba(255,255,255,0.32)" }}>
                <div style={{ width:4,height:4,borderRadius:"50%",background:"#00E676" }} />{t}
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
