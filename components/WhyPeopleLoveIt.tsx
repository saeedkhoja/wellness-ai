"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, ShieldCheck, UserX, Brain, Clock, Gift, Globe, Lock } from "lucide-react";
import { Container, Divider, SectionHeader } from "./Section";

const F = [
  { icon:Zap,         color:"#00F5D4", title:"Instant Results",    desc:"Complete wellness report in under 5 seconds. No waiting, no loading screens." },
  { icon:ShieldCheck, color:"#00BBFF", title:"Privacy First",      desc:"Photos analyzed in memory only. Zero data retention. Your images never stored." },
  { icon:UserX,       color:"#7B61FF", title:"No Signup Required", desc:"Start immediately. No account, no email, no friction — just results." },
  { icon:Brain,       color:"#FFC857", title:"AI Powered",         desc:"Proprietary neural network trained on millions of validated wellness data points." },
  { icon:Clock,       color:"#00E676", title:"5-Second Analysis",  desc:"Edge-computing infrastructure delivers results at the speed of thought." },
  { icon:Gift,        color:"#00F5D4", title:"Free To Use",        desc:"Core wellness scanning is free. No hidden fees, no premium paywalls." },
  { icon:Globe,       color:"#00BBFF", title:"Works Worldwide",    desc:"50+ countries, diverse skin tones and facial features — all supported." },
  { icon:Lock,        color:"#7B61FF", title:"End-to-End Secure",  desc:"Military-grade encryption on all data in transit. Your wellness data stays yours." },
];

export default function WhyPeopleLoveIt() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:"-60px" });
  return (
    <section ref={ref} style={{ position:"relative", padding:"120px 0" }}>
      <Divider />
      <Container>
        <motion.div initial={{ opacity:0,y:20 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.6 }}>
          <SectionHeader eyebrow="Why Choose Us" title="Why people" titleGradient="love it" />
        </motion.div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))", gap:14 }}>
          {F.map((f,i) => (
            <motion.div key={f.title}
              initial={{ opacity:0,y:22 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.45, delay:i*.06 }}
              whileHover={{ y:-5 }}
              style={{ borderRadius:18, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", padding:"22px 20px", position:"relative", overflow:"hidden", cursor:"default" }}
            >
              <div style={{ width:40,height:40,borderRadius:11,background:`${f.color}10`,border:`1px solid ${f.color}22`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:14 }}><f.icon size={17} color={f.color} /></div>
              <h3 style={{ fontSize:15,fontWeight:700,color:"#fff",marginBottom:7 }}>{f.title}</h3>
              <p style={{ fontSize:13,color:"rgba(255,255,255,0.42)",lineHeight:1.6 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
