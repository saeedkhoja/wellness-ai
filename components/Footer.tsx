"use client";
import { Activity } from "lucide-react";
import { Container } from "./Section";

export default function Footer() {
  return (
    <footer style={{ position:"relative", borderTop:"1px solid rgba(255,255,255,0.07)", padding:"52px 0 36px" }}>
      <Container>
        <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:24,marginBottom:36 }}>
          <div style={{ display:"flex",alignItems:"center",gap:10 }}>
            <div style={{ width:32,height:32,borderRadius:9,background:"linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 16px rgba(0,245,212,0.25)" }}><Activity size={16} color="#000" strokeWidth={2.5} /></div>
            <div>
              <div style={{ fontWeight:800,fontSize:16,color:"#fff" }}>Wellness<span style={{ background:"linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>AI</span></div>
              <div style={{ fontSize:11,color:"rgba(255,255,255,0.28)",marginTop:1 }}>AI wellness insights, not medical advice</div>
            </div>
          </div>
          <div style={{ display:"flex",flexWrap:"wrap",gap:24 }}>
            {["Privacy Policy","Terms of Service","Contact","API"].map(l => (
              <a key={l} href="#" style={{ fontSize:13,color:"rgba(255,255,255,0.36)",textDecoration:"none",transition:"color .2s" }}
                onMouseEnter={e=>((e.target as HTMLElement).style.color="rgba(255,255,255,0.7)")}
                onMouseLeave={e=>((e.target as HTMLElement).style.color="rgba(255,255,255,0.36)")}
              >{l}</a>
            ))}
          </div>
          <div style={{ display:"flex",gap:8 }}>
            {["𝕏","GH","in"].map(s => (
              <a key={s} href="#" style={{ width:34,height:34,borderRadius:9,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.09)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"rgba(255,255,255,0.38)",textDecoration:"none",transition:"all .2s" }}
                onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.borderColor="rgba(255,255,255,0.2)"; el.style.color="#fff"; }}
                onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.borderColor="rgba(255,255,255,0.09)"; el.style.color="rgba(255,255,255,0.38)"; }}
              >{s}</a>
            ))}
          </div>
        </div>
        <div style={{ paddingTop:22,borderTop:"1px solid rgba(255,255,255,0.05)",display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:10 }}>
          <p style={{ fontSize:12,color:"rgba(255,255,255,0.2)" }}>© 2026 Wellness AI. All rights reserved.</p>
          <p style={{ fontSize:12,color:"rgba(255,255,255,0.2)" }}>For informational purposes only. Not a medical device.</p>
        </div>
      </Container>
    </footer>
  );
}
