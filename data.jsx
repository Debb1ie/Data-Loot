import { useState, useRef } from "react";

const formatSize = (b) => b < 1024 ? `${b} B` : b < 1048576 ? `${(b/1024).toFixed(1)} KB` : `${(b/1048576).toFixed(1)} MB`;
const getExt = (name) => name.split(".").pop().toLowerCase();
const mono = "'JetBrains Mono','Courier New',monospace";
const EXT_COLORS = {
  csv:  { bg:"rgba(110,231,183,0.13)", color:"#6ee7b7" },
  xlsx: { bg:"rgba(74,222,128,0.13)",  color:"#4ade80" },
  xls:  { bg:"rgba(74,222,128,0.13)",  color:"#4ade80" },
  json: { bg:"rgba(251,146,60,0.13)",  color:"#fb923c" },
  txt:  { bg:"rgba(148,163,184,0.13)", color:"#94a3b8" },
  pdf:  { bg:"rgba(248,113,113,0.13)", color:"#f87171" },
  zip:  { bg:"rgba(250,204,21,0.13)",  color:"#facc15" },
};
const ec = (ext) => EXT_COLORS[ext] || { bg:"rgba(129,140,248,0.13)", color:"#818cf8" };
const TAGS = ["tabular","NLP","vision","time-series","geo","finance","medical","other"];
const LICENSES = ["Select a license…","CC0: Public Domain","CC BY 4.0","CC BY-SA 4.0","CC BY-NC 4.0","MIT","Apache 2.0","ODC-BY","Other / Custom"];

const BG = () => (
  <>
    <div style={{ position:"fixed",inset:0,backgroundImage:"linear-gradient(rgba(110,231,183,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(110,231,183,0.025) 1px,transparent 1px)",backgroundSize:"44px 44px",pointerEvents:"none",zIndex:0 }}/>
    <div style={{ position:"fixed",top:-180,right:-80,width:560,height:560,background:"radial-gradient(circle,rgba(129,140,248,0.08) 0%,transparent 70%)",pointerEvents:"none",zIndex:0 }}/>
    <div style={{ position:"fixed",bottom:-150,left:-80,width:400,height:400,background:"radial-gradient(circle,rgba(110,231,183,0.05) 0%,transparent 70%)",pointerEvents:"none",zIndex:0 }}/>
  </>
);

const LogoMark = () => (
  <div style={{ width:32,height:32,background:"linear-gradient(135deg,#6ee7b7,#818cf8)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="8" height="5" rx="1.5" fill="#09090f"/>
      <rect x="13" y="3" width="8" height="5" rx="1.5" fill="#09090f" opacity="0.6"/>
      <rect x="3" y="10" width="18" height="5" rx="1.5" fill="#09090f" opacity="0.8"/>
      <rect x="3" y="17" width="11" height="4" rx="1.5" fill="#09090f" opacity="0.5"/>
    </svg>
  </div>
);

const Card = ({ children, style }) => (
  <div style={{ background:"#111118",border:"1px solid #1e1e2e",borderRadius:14,padding:"24px 26px",marginBottom:18,position:"relative",overflow:"hidden",...style }}>
    <div style={{ position:"absolute",top:0,left:0,right:0,height:1,background:"linear-gradient(90deg,transparent,rgba(110,231,183,0.3),transparent)" }}/>
    {children}
  </div>
);

const SectionTitle = ({ children }) => (
  <div style={{ fontFamily:mono,fontSize:10,color:"#6ee7b7",letterSpacing:2.5,textTransform:"uppercase",marginBottom:16,display:"flex",alignItems:"center",gap:8 }}>
    <span style={{ width:6,height:6,borderRadius:"50%",background:"#6ee7b7",boxShadow:"0 0 6px #6ee7b7",display:"inline-block",flexShrink:0 }}/>
    {children}
  </div>
);

const Field = ({ label, children }) => (
  <div style={{ marginBottom:16 }}>
    <label style={{ fontFamily:mono,fontSize:10,color:"#475569",textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:6 }}>{label}</label>
    {children}
  </div>
);

// ── Published success screen ──────────────────────────────────────────────────
const PublishedScreen = ({ info, onEdit }) => {
  const publishedAt = new Date().toLocaleString();
  return (
    <div style={{ minHeight:"100vh",background:"#09090f",color:"#e2e8f0",fontFamily:"'DM Sans','Segoe UI',sans-serif",position:"relative",overflow:"hidden" }}>
      <BG/>
      <nav style={{ position:"relative",zIndex:10,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 40px",borderBottom:"1px solid #1e1e2e",background:"rgba(9,9,15,0.9)",backdropFilter:"blur(20px)" }}>
        <div style={{ display:"flex",alignItems:"center",gap:10,fontFamily:mono,fontSize:17,fontWeight:700,color:"#6ee7b7" }}>
          <LogoMark/> DataForge
        </div>
        {/* LIVE status badge in nav */}
        <div style={{ display:"flex",alignItems:"center",gap:8,background:"rgba(110,231,183,0.08)",border:"1px solid rgba(110,231,183,0.3)",borderRadius:20,padding:"6px 14px" }}>
          <span style={{ width:8,height:8,borderRadius:"50%",background:"#6ee7b7",boxShadow:"0 0 8px #6ee7b7",display:"inline-block",animation:"pulse 2s infinite" }}/>
          <span style={{ fontFamily:mono,fontSize:11,color:"#6ee7b7",fontWeight:700 }}>PUBLISHED</span>
        </div>
      </nav>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} } @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }`}</style>

      <div style={{ position:"relative",zIndex:1,maxWidth:700,margin:"0 auto",padding:"64px 24px" }}>
        {/* Big success indicator */}
        <div style={{ textAlign:"center",marginBottom:48,animation:"fadeUp 0.6s ease forwards" }}>
          <div style={{ width:72,height:72,borderRadius:"50%",background:"rgba(110,231,183,0.1)",border:"2px solid rgba(110,231,183,0.4)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px" }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M7 17l6 6L25 10" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ fontSize:36,fontWeight:800,letterSpacing:-1.5,marginBottom:8 }}>Dataset Published</div>
          <div style={{ fontFamily:mono,fontSize:12,color:"#475569" }}>Your dataset is now live and accessible</div>
        </div>

        {/* Dataset info card */}
        <Card style={{ animation:"fadeUp 0.6s 0.1s ease both" }}>
          <SectionTitle>Dataset Details</SectionTitle>
          <div style={{ display:"grid",gap:16 }}>

            {/* Name + visibility */}
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10 }}>
              <div>
                <div style={{ fontFamily:mono,fontSize:10,color:"#475569",textTransform:"uppercase",letterSpacing:1.5,marginBottom:4 }}>Name</div>
                <div style={{ fontSize:20,fontWeight:700 }}>{info.name || "Untitled Dataset"}</div>
              </div>
              <div style={{ display:"flex",gap:8 }}>
                <span style={{ fontFamily:mono,fontSize:10,padding:"5px 12px",borderRadius:20,border:"1px solid rgba(110,231,183,0.3)",color:"#6ee7b7",background:"rgba(110,231,183,0.08)",fontWeight:700 }}>
                  {info.isPublic ? "PUBLIC" : "PRIVATE"}
                </span>
                <span style={{ fontFamily:mono,fontSize:10,padding:"5px 12px",borderRadius:20,border:"1px solid rgba(110,231,183,0.3)",color:"#6ee7b7",background:"rgba(110,231,183,0.08)",fontWeight:700 }}>
                  LIVE
                </span>
              </div>
            </div>

            <div style={{ borderTop:"1px solid #1e1e2e" }}/>

            {/* Description */}
            {info.desc && (
              <>
                <div>
                  <div style={{ fontFamily:mono,fontSize:10,color:"#475569",textTransform:"uppercase",letterSpacing:1.5,marginBottom:6 }}>Description</div>
                  <div style={{ fontSize:13,color:"#94a3b8",lineHeight:1.7 }}>{info.desc}</div>
                </div>
                <div style={{ borderTop:"1px solid #1e1e2e" }}/>
              </>
            )}

            {/* Stats row */}
            <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12 }}>
              {[
                ["Files", info.fileCount],
                ["Total Size", info.size],
                ["License", info.license !== LICENSES[0] ? info.license : "None"],
              ].map(([lbl,val]) => (
                <div key={lbl} style={{ background:"#0d0d16",border:"1px solid #1e1e2e",borderRadius:10,padding:"14px 16px" }}>
                  <div style={{ fontFamily:mono,fontSize:9,color:"#475569",textTransform:"uppercase",letterSpacing:1.2,marginBottom:6 }}>{lbl}</div>
                  <div style={{ fontFamily:mono,fontSize:14,fontWeight:700,color:"#6ee7b7" }}>{val}</div>
                </div>
              ))}
            </div>

            {/* Tags */}
            {info.tags.length > 0 && (
              <>
                <div style={{ borderTop:"1px solid #1e1e2e" }}/>
                <div>
                  <div style={{ fontFamily:mono,fontSize:10,color:"#475569",textTransform:"uppercase",letterSpacing:1.5,marginBottom:8 }}>Tags</div>
                  <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
                    {info.tags.map(t => (
                      <span key={t} style={{ fontFamily:mono,fontSize:10,padding:"4px 12px",borderRadius:20,border:"1px solid #6ee7b7",color:"#6ee7b7",background:"rgba(110,231,183,0.08)" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Files list */}
            {info.files.length > 0 && (
              <>
                <div style={{ borderTop:"1px solid #1e1e2e" }}/>
                <div>
                  <div style={{ fontFamily:mono,fontSize:10,color:"#475569",textTransform:"uppercase",letterSpacing:1.5,marginBottom:8 }}>Files Uploaded</div>
                  <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
                    {info.files.map((f,i) => {
                      const ext = getExt(f.name);
                      const { bg, color } = ec(ext);
                      return (
                        <div key={i} style={{ display:"flex",alignItems:"center",gap:10,background:"#0d0d16",border:"1px solid #1e1e2e",borderRadius:8,padding:"8px 12px" }}>
                          <div style={{ width:28,height:28,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:mono,fontSize:8,fontWeight:700,background:bg,color,flexShrink:0 }}>{ext.toUpperCase().slice(0,4)}</div>
                          <span style={{ fontSize:13,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{f.name}</span>
                          <span style={{ fontFamily:mono,fontSize:10,color:"#475569",flexShrink:0 }}>{formatSize(f.size)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Timestamp */}
            <div style={{ borderTop:"1px solid #1e1e2e" }}/>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
              <div>
                <div style={{ fontFamily:mono,fontSize:9,color:"#475569",textTransform:"uppercase",letterSpacing:1.2,marginBottom:4 }}>Published At</div>
                <div style={{ fontFamily:mono,fontSize:12,color:"#6ee7b7" }}>{publishedAt}</div>
              </div>
              <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                <span style={{ width:8,height:8,borderRadius:"50%",background:"#6ee7b7",display:"inline-block",boxShadow:"0 0 8px #6ee7b7" }}/>
                <span style={{ fontFamily:mono,fontSize:11,color:"#6ee7b7",fontWeight:700 }}>Active</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div style={{ display:"flex",gap:12,animation:"fadeUp 0.6s 0.2s ease both" }}>
          <button
            onClick={onEdit}
            style={{ flex:1,padding:"13px",background:"transparent",color:"#6ee7b7",fontFamily:mono,fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",border:"1px solid rgba(110,231,183,0.3)",borderRadius:10,cursor:"pointer",transition:"all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background="rgba(110,231,183,0.06)"; e.currentTarget.style.borderColor="#6ee7b7"; }}
            onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.borderColor="rgba(110,231,183,0.3)"; }}
          >
            Edit Dataset
          </button>
          <button
            onClick={() => { const el = document.createElement("input"); el.value=window.location.href; document.body.appendChild(el); el.select(); document.execCommand("copy"); document.body.removeChild(el); alert("Link copied!"); }}
            style={{ flex:1,padding:"13px",background:"linear-gradient(135deg,#6ee7b7,#818cf8)",color:"#09090f",fontFamily:mono,fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",border:"none",borderRadius:10,cursor:"pointer",transition:"all 0.3s",boxShadow:"0 8px 28px rgba(110,231,183,0.2)" }}
            onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 14px 36px rgba(110,231,183,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 8px 28px rgba(110,231,183,0.2)"; }}
          >
            Copy Link
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Main config form ──────────────────────────────────────────────────────────
export default function DatasetConfig() {
  const [files, setFiles]       = useState([]);
  const [drag, setDrag]         = useState(false);
  const [dsName, setDsName]     = useState("");
  const [dsDesc, setDsDesc]     = useState("");
  const [license, setLicense]   = useState(LICENSES[0]);
  const [tags, setTags]         = useState([]);
  const [isPublic, setIsPublic] = useState(true);
  const [preview, setPreview]   = useState(null);
  const [focused, setFocused]   = useState(null);
  const [published, setPublished] = useState(null); // null = not published yet
  const fileRef = useRef();

  const totalSize = files.reduce((a,f) => a+f.size, 0);
  const pct = Math.min(100,
    (files.length>0?35:0)+(dsName.trim()?25:0)+(dsDesc.trim()?20:0)+(license!==LICENSES[0]?20:0)
  );

  const addFiles = (incoming) => {
    const list = Array.from(incoming);
    setFiles(prev => {
      const seen = new Set(prev.map(f=>f.name+f.size));
      const fresh = list.filter(f=>!seen.has(f.name+f.size));
      if (fresh.length) parsePreview(fresh[0]);
      return [...prev,...fresh];
    });
  };

  const removeFile = (i) => {
    setFiles(prev => {
      const next = prev.filter((_,j)=>j!==i);
      if (next.length) parsePreview(next[0]); else setPreview(null);
      return next;
    });
  };

  const parsePreview = (file) => {
    const ext = getExt(file.name);
    if (["csv","txt"].includes(ext)) {
      const r = new FileReader();
      r.onload = e => {
        const lines = e.target.result.split("\n").slice(0,7).map(l=>l.replace(/\r/g,"").split(","));
        setPreview(lines.length>1 ? {name:file.name,headers:lines[0],rows:lines.slice(1,6)} : {name:file.name,headers:null,rows:null});
      };
      r.readAsText(file);
    } else if (ext==="json") {
      const r = new FileReader();
      r.onload = e => {
        try {
          const j = JSON.parse(e.target.result);
          if (Array.isArray(j)&&j.length) {
            const keys = Object.keys(j[0]);
            setPreview({name:file.name,headers:keys,rows:j.slice(0,5).map(o=>keys.map(k=>String(o[k]??"")))});
          } else setPreview({name:file.name,headers:null,rows:null});
        } catch { setPreview({name:file.name,headers:null,rows:null}); }
      };
      r.readAsText(file);
    } else {
      setPreview({name:file.name,headers:null,rows:null});
    }
  };

  const toggleTag = (t) => setTags(prev=>prev.includes(t)?prev.filter(x=>x!==t):[...prev,t]);

  const publish = () => {
    setPublished({
      name: dsName.trim() || "Untitled Dataset",
      desc: dsDesc.trim(),
      license,
      tags,
      isPublic,
      files,
      fileCount: files.length,
      size: formatSize(totalSize),
    });
  };

  const inputBase = { width:"100%",background:"#0d0d16",borderRadius:8,padding:"9px 13px",color:"#e2e8f0",fontFamily:mono,fontSize:12,outline:"none",boxSizing:"border-box",border:"1px solid" };

  // ── Show published screen ──
  if (published) {
    return <PublishedScreen info={published} onEdit={() => setPublished(null)} />;
  }

  // ── Config form ──
  return (
    <div style={{ minHeight:"100vh",background:"#09090f",color:"#e2e8f0",fontFamily:"'DM Sans','Segoe UI',sans-serif",position:"relative",overflowX:"hidden" }}>
      <BG/>

      <nav style={{ position:"relative",zIndex:10,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 40px",borderBottom:"1px solid #1e1e2e",background:"rgba(9,9,15,0.9)",backdropFilter:"blur(20px)" }}>
        <div style={{ display:"flex",alignItems:"center",gap:10,fontFamily:mono,fontSize:17,fontWeight:700,color:"#6ee7b7" }}>
          <LogoMark/> DataForge
        </div>
        {/* Draft badge — shown before publish */}
        <div style={{ display:"flex",alignItems:"center",gap:8,background:"rgba(71,85,105,0.15)",border:"1px solid #1e1e2e",borderRadius:20,padding:"6px 14px" }}>
          <span style={{ width:8,height:8,borderRadius:"50%",background:"#475569",display:"inline-block" }}/>
          <span style={{ fontFamily:mono,fontSize:11,color:"#475569",fontWeight:700 }}>DRAFT</span>
        </div>
      </nav>

      <div style={{ position:"relative",zIndex:1,maxWidth:1080,margin:"0 auto",padding:"44px 20px 80px" }}>
        <div style={{ fontSize:42,fontWeight:800,letterSpacing:-2,background:"linear-gradient(135deg,#e2e8f0,#475569)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",lineHeight:1.1,marginBottom:8 }}>New Dataset</div>
        <div style={{ fontFamily:mono,fontSize:11,color:"#475569",marginBottom:40 }}>// upload files · configure metadata · publish</div>

        <div style={{ display:"grid",gridTemplateColumns:"1fr 300px",gap:18,alignItems:"start" }}>

          {/* ── Left ── */}
          <div>
            <Card>
              <SectionTitle>Data Files</SectionTitle>
              <div
                onDragOver={e=>{e.preventDefault();setDrag(true);}}
                onDragLeave={()=>setDrag(false)}
                onDrop={e=>{e.preventDefault();setDrag(false);addFiles(e.dataTransfer.files);}}
                onClick={()=>fileRef.current.click()}
                style={{ border:`2px dashed ${drag?"#6ee7b7":"#1e1e2e"}`,borderRadius:12,padding:"44px 24px",textAlign:"center",cursor:"pointer",background:drag?"rgba(110,231,183,0.04)":"#0d0d16",transition:"all 0.25s" }}
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{marginBottom:12}}>
                  <rect x="4" y="8" width="40" height="32" rx="5" stroke="#2a2a3d" strokeWidth="2"/>
                  <path d="M24 30V18" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M17 24l7-7 7 7" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 38h20" stroke="#2a2a3d" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <div style={{ fontSize:16,fontWeight:700,marginBottom:8 }}>Drop files here</div>
                <div style={{ fontFamily:mono,fontSize:11,color:"#475569",lineHeight:1.9,marginBottom:20 }}>CSV · XLSX · JSON · TXT · ZIP · any format</div>
                <button onClick={e=>{e.stopPropagation();fileRef.current.click();}} style={{ background:"#6ee7b7",color:"#09090f",border:"none",borderRadius:8,padding:"9px 22px",fontFamily:mono,fontSize:11,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase",cursor:"pointer" }}>
                  Browse Files
                </button>
                <input ref={fileRef} type="file" multiple style={{display:"none"}} onChange={e=>addFiles(e.target.files)}/>
              </div>

              {files.length>0 && (
                <div style={{marginTop:14}}>
                  {files.map((f,i)=>{
                    const ext=getExt(f.name); const {bg,color}=ec(ext);
                    return (
                      <div key={i} onClick={()=>parsePreview(f)}
                        style={{display:"flex",alignItems:"center",gap:12,background:"#0d0d16",border:"1px solid #1e1e2e",borderRadius:10,padding:"10px 13px",marginBottom:8,cursor:"pointer"}}
                        onMouseEnter={e=>e.currentTarget.style.borderColor="#818cf8"}
                        onMouseLeave={e=>e.currentTarget.style.borderColor="#1e1e2e"}
                      >
                        <div style={{width:36,height:36,borderRadius:8,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:mono,fontSize:9,fontWeight:700,background:bg,color}}>{ext.toUpperCase().slice(0,4)}</div>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:2}}>{f.name}</div>
                          <div style={{fontFamily:mono,fontSize:10,color:"#475569"}}>{formatSize(f.size)}</div>
                        </div>
                        <span style={{fontFamily:mono,fontSize:9,padding:"3px 7px",borderRadius:4,fontWeight:700,textTransform:"uppercase",background:bg,color,flexShrink:0}}>.{ext}</span>
                        <button onClick={e=>{e.stopPropagation();removeFile(i);}}
                          style={{padding:"4px 9px",borderRadius:5,cursor:"pointer",fontFamily:mono,fontSize:10,fontWeight:700,background:"transparent",color:"#f87171",border:"1px solid rgba(248,113,113,0.25)",flexShrink:0}}
                          onMouseEnter={e=>e.currentTarget.style.background="rgba(248,113,113,0.1)"}
                          onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                        >remove</button>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            {preview && (
              <Card>
                <SectionTitle>Data Preview</SectionTitle>
                <div style={{fontFamily:mono,fontSize:10,color:"#475569",marginBottom:10}}>{preview.name}{preview.rows?.length?` — first ${preview.rows.length} rows`:""}</div>
                {preview.headers?.length ? (
                  <div style={{overflowX:"auto",borderRadius:8,border:"1px solid #1e1e2e"}}>
                    <table style={{width:"100%",borderCollapse:"collapse",fontFamily:mono,fontSize:11}}>
                      <thead><tr>{preview.headers.map((h,i)=><th key={i} style={{background:"#0d0d16",color:"#6ee7b7",padding:"8px 13px",textAlign:"left",fontSize:10,letterSpacing:1,textTransform:"uppercase",whiteSpace:"nowrap",borderBottom:"1px solid #1e1e2e"}}>{h}</th>)}</tr></thead>
                      <tbody>{preview.rows.map((row,ri)=>(
                        <tr key={ri} onMouseEnter={e=>e.currentTarget.style.background="rgba(110,231,183,0.02)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                          {preview.headers.map((_,ci)=><td key={ci} style={{padding:"7px 13px",color:"#e2e8f0",borderBottom:ri===preview.rows.length-1?"none":"1px solid rgba(30,30,46,0.5)",whiteSpace:"nowrap",maxWidth:160,overflow:"hidden",textOverflow:"ellipsis"}}>{row[ci]??""}</td>)}
                        </tr>
                      ))}</tbody>
                    </table>
                  </div>
                ) : <div style={{fontFamily:mono,fontSize:11,color:"#334155",padding:"20px 0",textAlign:"center"}}>No table preview for this file type</div>}
              </Card>
            )}
          </div>

          {/* ── Right ── */}
          <div>
            <Card>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
                {[["Files",files.length],["Size",formatSize(totalSize)]].map(([lbl,val])=>(
                  <div key={lbl} style={{background:"#0d0d16",border:"1px solid #1e1e2e",borderRadius:10,padding:14,textAlign:"center"}}>
                    <span style={{fontFamily:mono,fontSize:18,fontWeight:700,color:"#6ee7b7",display:"block"}}>{val}</span>
                    <div style={{fontFamily:mono,fontSize:9,color:"#475569",marginTop:4,textTransform:"uppercase",letterSpacing:1}}>{lbl}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontFamily:mono,fontSize:9,color:"#475569",textTransform:"uppercase",letterSpacing:1.5}}>Completeness</span>
                <span style={{fontFamily:mono,fontSize:10,color:"#6ee7b7",fontWeight:700}}>{pct}%</span>
              </div>
              <div style={{height:4,background:"#1e1e2e",borderRadius:2,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#6ee7b7,#818cf8)",borderRadius:2,transition:"width 0.4s ease"}}/>
              </div>
            </Card>

            <Card>
              <SectionTitle>Configuration</SectionTitle>
              <Field label="Dataset Name">
                <input style={{...inputBase,borderColor:focused==="name"?"#6ee7b7":"#1e1e2e"}} type="text" value={dsName} placeholder="my-awesome-dataset"
                  onChange={e=>setDsName(e.target.value)} onFocus={()=>setFocused("name")} onBlur={()=>setFocused(null)}/>
              </Field>
              <Field label="Description">
                <textarea style={{...inputBase,borderColor:focused==="desc"?"#6ee7b7":"#1e1e2e",resize:"vertical",minHeight:76,lineHeight:1.7}} value={dsDesc} placeholder="Describe what this dataset contains..."
                  onChange={e=>setDsDesc(e.target.value)} onFocus={()=>setFocused("desc")} onBlur={()=>setFocused(null)}/>
              </Field>
              <Field label="Tags">
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {TAGS.map(t=>{const on=tags.includes(t); return(
                    <span key={t} onClick={()=>toggleTag(t)} style={{fontFamily:mono,fontSize:10,padding:"4px 11px",borderRadius:20,cursor:"pointer",border:`1px solid ${on?"#6ee7b7":"#1e1e2e"}`,color:on?"#6ee7b7":"#475569",background:on?"rgba(110,231,183,0.08)":"transparent",transition:"all 0.2s",userSelect:"none"}}>{t}</span>
                  );})}
                </div>
              </Field>
              <Field label="License">
                <select style={{...inputBase,borderColor:focused==="lic"?"#6ee7b7":"#1e1e2e",appearance:"none",cursor:"pointer"}} value={license}
                  onChange={e=>setLicense(e.target.value)} onFocus={()=>setFocused("lic")} onBlur={()=>setFocused(null)}>
                  {LICENSES.map(l=><option key={l} value={l} style={{background:"#0d0d16"}}>{l}</option>)}
                </select>
              </Field>
              <div style={{borderTop:"1px solid #1e1e2e",margin:"16px 0"}}/>
              <Field label="Visibility">
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",background:"#0d0d16",border:"1px solid #1e1e2e",borderRadius:8,padding:"11px 13px"}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:600,marginBottom:3}}>{isPublic?"Public":"Private"}</div>
                    <div style={{fontFamily:mono,fontSize:10,color:"#475569"}}>{isPublic?"Anyone can view":"Only you can see"}</div>
                  </div>
                  <div onClick={()=>setIsPublic(p=>!p)} style={{width:40,height:22,borderRadius:11,background:isPublic?"#6ee7b7":"#1e1e2e",position:"relative",cursor:"pointer",transition:"background 0.3s",flexShrink:0}}>
                    <div style={{position:"absolute",width:16,height:16,background:"white",borderRadius:"50%",top:3,left:isPublic?21:3,transition:"left 0.3s",boxShadow:"0 1px 4px rgba(0,0,0,0.4)"}}/>
                  </div>
                </div>
              </Field>
              <button onClick={publish}
                style={{width:"100%",padding:14,background:"linear-gradient(135deg,#6ee7b7,#818cf8)",color:"#09090f",fontFamily:mono,fontSize:11,fontWeight:700,letterSpacing:2,textTransform:"uppercase",border:"none",borderRadius:10,cursor:"pointer",transition:"all 0.3s",boxShadow:"0 8px 28px rgba(110,231,183,0.2)",marginTop:4}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 14px 36px rgba(110,231,183,0.3)";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 8px 28px rgba(110,231,183,0.2)";}}
              >Publish Dataset</button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
