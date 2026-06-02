"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Eye, Database, Lock, CheckCircle2, XCircle } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";

const POINTS = [
  { icon:ShieldCheck, color:"#00F5D4", badge:"Encrypted",      title:"Photos Analyzed Securely",  desc:"All image processing happens in an isolated, encrypted environment. Your selfie is never written to disk." },
  { icon:Eye,         color:"#00BBFF", badge:"Wellness Only",  title:"Not a Medical Diagnosis",   desc:"Wellness AI provides lifestyle insights only — not a substitute for professional medical advice." },
  { icon:Database,    color:"#7B61FF", badge:"Zero Retention", title:"No Health Records Stored",  desc:"Every session is ephemeral. When you close the page, all data is permanently deleted." },
  { icon:Lock,        color:"#00E676", badge:"Private",        title:"Your Image Stays Private",  desc:"Images are never shared with third parties, used for training, or sold. Period." },
];
const DO   = ["Process images in secure, isolated environments","End-to-end encryption on all data in transit","Delete all data immediately after analysis","GDPR and CCPA compliant operations"];
const DONT = ["Store, sell, or share your photos","Build health profiles or records","Use images for AI model training","Share data with third parties"];

export default function PrivacySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  return (
    <section id="privacy" ref={ref} style={{ position:"relative", padding:"120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6 }}>
          <SectionHeader eyebrow="Your Trust Matters" title="Built with" titleGradient="privacy in mind" subtitle="No data harvesting, no health tracking — just instant insights you control." />
        </motion.div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:16, marginBottom:20 }}>
          {POINTS.map((p,i) => (
            <motion.div key={p.title}
              initial={{ opacity:0,y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.5, delay:i*.09 }}
              whileHover={{ y:-4 }}
              style={{ borderRadius:20, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.09)", padding:"22px", position:"relative", overflow:"hidden" }}
            >
              <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${p.color}60,transparent)` }} />
              <div style={{ display:"flex",alignItems:"flex-start",gap:14 }}>
                <div style={{ width:42,height:42,borderRadius:12,flexShrink:0,background:`${p.color}10`,border:`1px solid ${p.color}25`,display:"flex",alignItems:"center",justifyContent:"center" }}><p.icon size={19} color={p.color} /></div>
                <div>
                  <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:6,flexWrap:"wrap" }}>
                    <h3 style={{ fontSize:15,fontWeight:700,color:"#fff" }}>{p.title}</h3>
                    <span style={{ fontSize:9,fontWeight:700,padding:"2px 8px",borderRadius:9999,background:`${p.color}12`,border:`1px solid ${p.color}25`,color:p.color }}>{p.badge}</span>
                  </div>
                  <p style={{ fontSize:13,color:"rgba(255,255,255,0.44)",lineHeight:1.6 }}>{p.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:16 }}>
          {[{ icon:CheckCircle2,color:"#00E676",title:"What we DO",items:DO },{ icon:XCircle,color:"#FFC857",title:"What we DON'T",items:DONT }].map((sec,si) => (
            <motion.div key={sec.title}
              initial={{ opacity:0,y:18 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.5, delay:0.4+si*.1 }}
              style={{ borderRadius:20, background:"rgba(255,255,255,0.03)", border:`1px solid ${sec.color}18`, padding:"22px" }}
            >
              <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:16 }}><sec.icon size={17} color={sec.color} /><span style={{ fontSize:14,fontWeight:700,color:"#fff" }}>{sec.title}</span></div>
              {sec.items.map(item => (
                <div key={item} style={{ display:"flex",alignItems:"flex-start",gap:9,marginBottom:10 }}>
                  <div style={{ width:5,height:5,borderRadius:"50%",background:sec.color,marginTop:5,flexShrink:0 }} />
                  <span style={{ fontSize:13,color:"rgba(255,255,255,0.5)",lineHeight:1.5 }}>{item}</span>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
