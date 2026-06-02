"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useCallback, useEffect } from "react";
import { Upload, Camera, X, Sparkles, AlertCircle, Lock } from "lucide-react";
import ResultsPanel from "./ResultsPanel";
import { Container, Divider, SectionHeader } from "./Section";

type Status = "idle" | "loading" | "done" | "error";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ApiResult = Record<string, any>;

export default function UploadSection() {
  const inputRef  = useRef<HTMLInputElement>(null);
  const [status,  setStatus]  = useState<Status>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const [result,  setResult]  = useState<ApiResult | null>(null);
  const [errMsg,  setErrMsg]  = useState("");
  const [dragOn,  setDragOn]  = useState(false);
  const [dots,    setDots]    = useState(".");

  useEffect(() => {
    if (status !== "loading") return;
    const id = setInterval(() => setDots(d => d.length >= 3 ? "." : d + "."), 480);
    return () => clearInterval(id);
  }, [status]);

  const process = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) { setErrMsg("Please upload a JPG, PNG or WEBP image."); setStatus("error"); return; }
    if (file.size > 10_000_000) { setErrMsg("Image must be under 10 MB."); setStatus("error"); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    setStatus("loading");
    setResult(null);
    setErrMsg("");
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("/api/analyze", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`);
      setResult(data);
      setStatus("done");
    } catch (e: unknown) {
      setErrMsg(e instanceof Error ? e.message : "Analysis failed. Please try again.");
      setStatus("error");
    }
  }, []);

  const reset = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null); setStatus("idle"); setResult(null); setErrMsg("");
  };

  return (
    <section id="upload" style={{ position: "relative", padding: "120px 0" }}>
      <Divider />
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "60vw", height: "50vh",
        background: "radial-gradient(ellipse,rgba(0,245,212,0.07) 0%,rgba(123,97,255,0.04) 50%,transparent 70%)",
        filter: "blur(50px)", pointerEvents: "none",
      }} />

      <Container>
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-60px" }} transition={{ duration:0.6 }}>
          <SectionHeader
            eyebrow="Instant Analysis"
            title="Analyze Your Wellness"
            titleGradient="Now"
            subtitle="Upload a clear selfie and get your personalized wellness report in seconds. Completely private — no account needed."
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {status === "done" ? (
            <motion.div key="results" initial={{ opacity:0,y:14 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }} transition={{ duration:0.4 }}>
              <ResultsPanel result={result!} preview={preview} onReset={reset} />
            </motion.div>
          ) : (
            <motion.div key="upload" initial={{ opacity:0,y:14 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }} transition={{ duration:0.32 }}>
              <div
                onDrop={e=>{e.preventDefault();setDragOn(false);const f=e.dataTransfer.files[0];if(f)process(f);}}
                onDragOver={e=>{e.preventDefault();setDragOn(true);}}
                onDragLeave={()=>setDragOn(false)}
                style={{
                  maxWidth:660, margin:"0 auto",
                  borderRadius:28,
                  background: dragOn?"rgba(0,245,212,0.05)":"rgba(255,255,255,0.03)",
                  border:`2px dashed ${dragOn?"#00F5D4":status==="error"?"#FFC857":"rgba(255,255,255,0.14)"}`,
                  padding:"56px 40px",
                  textAlign:"center",
                  transition:"all .25s",
                  position:"relative", overflow:"hidden",
                }}
              >
                {/* Corner brackets */}
                {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h],i) => (
                  <div key={i} style={{ position:"absolute",[v]:0,[h]:0,width:30,height:30,borderTop:v==="top"?"2px solid rgba(0,245,212,0.4)":"none",borderBottom:v==="bottom"?"2px solid rgba(0,245,212,0.4)":"none",borderLeft:h==="left"?"2px solid rgba(0,245,212,0.4)":"none",borderRight:h==="right"?"2px solid rgba(0,245,212,0.4)":"none" }} />
                ))}

                {/* Preview or icon */}
                <div style={{ marginBottom:26,display:"flex",justifyContent:"center" }}>
                  {preview ? (
                    <div style={{ position:"relative",display:"inline-block" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={preview} alt="Preview" style={{ width:190,height:190,objectFit:"cover",borderRadius:18,display:"block",border:"2px solid rgba(0,245,212,0.25)" }} />
                      {status==="loading" && (
                        <>
                          <div style={{ position:"absolute",left:0,right:0,height:2,background:"linear-gradient(90deg,transparent,#00F5D4,transparent)",animation:"scan-face 2.8s ease-in-out infinite" }} />
                          <div style={{ position:"absolute",inset:0,borderRadius:18,background:"rgba(0,245,212,0.06)" }} />
                          {[[50,24],[32,40],[68,40],[42,56],[58,56],[50,70],[50,12]].map(([x,y],i)=>(
                            <div key={i} style={{ position:"absolute",width:5,height:5,borderRadius:"50%",background:"#00F5D4",left:`${x}%`,top:`${y}%`,transform:"translate(-50%,-50%)",boxShadow:"0 0 6px #00F5D4",animation:`pulse-dot ${1.2+i*.12}s ease-in-out ${i*.09}s infinite` }} />
                          ))}
                        </>
                      )}
                      {status!=="loading" && (
                        <button onClick={reset} style={{ position:"absolute",top:-10,right:-10,width:28,height:28,borderRadius:"50%",background:"#1a1a1a",border:"1px solid rgba(255,255,255,0.15)",color:"rgba(255,255,255,0.7)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ) : (
                    <div style={{ width:84,height:84,borderRadius:21,background:"rgba(0,245,212,0.07)",border:"1px solid rgba(0,245,212,0.2)",display:"flex",alignItems:"center",justifyContent:"center" }}>
                      <Upload size={32} color="#00F5D4" />
                    </div>
                  )}
                </div>

                {status==="loading" ? (
                  <>
                    <h3 style={{ fontSize:21,fontWeight:700,color:"#fff",marginBottom:7 }}>Analyzing{dots}</h3>
                    <p style={{ fontSize:14,color:"rgba(255,255,255,0.38)",marginBottom:22 }}>Neural network scanning 468 facial landmarks</p>
                    <div style={{ maxWidth:260,margin:"0 auto",height:3,borderRadius:9999,background:"rgba(255,255,255,0.08)",overflow:"hidden" }}>
                      <motion.div style={{ height:"100%",background:"linear-gradient(90deg,#00F5D4,#00BBFF,#7B61FF)" }} animate={{ x:["-100%","200%"] }} transition={{ duration:1.3,repeat:Infinity,ease:"easeInOut" }} />
                    </div>
                  </>
                ) : status==="error" ? (
                  <>
                    <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:7,marginBottom:7 }}><AlertCircle size={19} color="#FFC857" /><span style={{ fontSize:17,fontWeight:600,color:"#FFC857" }}>Analysis Failed</span></div>
                    <p style={{ fontSize:13,color:"rgba(255,255,255,0.38)",marginBottom:18 }}>{errMsg}</p>
                    <button onClick={reset} style={{ padding:"9px 26px",borderRadius:9999,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.14)",color:"#fff",fontSize:13,cursor:"pointer" }}>Try Again</button>
                  </>
                ) : (
                  <>
                    <h3 style={{ fontSize:22,fontWeight:700,color:"#fff",marginBottom:9 }}>Drop your selfie here</h3>
                    <p style={{ fontSize:14,color:"rgba(255,255,255,0.4)",marginBottom:28 }}>or click to browse · JPG, PNG, WEBP up to 10 MB</p>
                    <div style={{ display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginBottom:24 }}>
                      <button onClick={()=>inputRef.current?.click()} style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"13px 30px",borderRadius:9999,background:"linear-gradient(135deg,#00F5D4,#00BBFF,#7B61FF)",color:"#000",fontSize:15,fontWeight:700,border:"none",cursor:"pointer",boxShadow:"0 0 24px rgba(0,245,212,0.2)",transition:"transform .2s,box-shadow .2s" }}
                        onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.transform="scale(1.04)";el.style.boxShadow="0 0 36px rgba(0,245,212,0.4)";}}
                        onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.transform="scale(1)";el.style.boxShadow="0 0 24px rgba(0,245,212,0.2)";}}
                      ><Sparkles size={15} />Choose Photo</button>
                      <button onClick={()=>inputRef.current?.click()} style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"13px 24px",borderRadius:9999,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.13)",color:"rgba(255,255,255,0.7)",fontSize:15,cursor:"pointer",transition:"border-color .2s" }}
                        onMouseEnter={e=>((e.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,0.25)")}
                        onMouseLeave={e=>((e.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,0.13)")}
                      ><Camera size={15} />Take Selfie</button>
                    </div>
                    <div style={{ display:"flex",gap:18,justifyContent:"center",flexWrap:"wrap" }}>
                      {["Good lighting","Face the camera","No filters needed"].map(tip=>(
                        <span key={tip} style={{ fontSize:11,color:"rgba(255,255,255,0.24)",display:"flex",alignItems:"center",gap:5 }}>
                          <span style={{ width:4,height:4,borderRadius:"50%",background:"rgba(0,245,212,0.5)",display:"inline-block" }} />{tip}
                        </span>
                      ))}
                    </div>
                  </>
                )}
                <input ref={inputRef} type="file" accept="image/*" onChange={e=>{const f=e.target.files?.[0];if(f)process(f);e.target.value="";}} style={{ display:"none" }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ delay:0.4 }}
          style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:7,marginTop:18 }}>
          <Lock size={11} color="rgba(255,255,255,0.22)" />
          <span style={{ fontSize:12,color:"rgba(255,255,255,0.22)" }}>Your photo is analyzed privately and never stored on our servers.</span>
        </motion.div>
      </Container>
    </section>
  );
}
