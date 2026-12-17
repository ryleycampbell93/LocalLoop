"use client";
import Link from "next/link";
import {useState,useEffect} from "react";

type Place = {name:string; area:string; tags:string[]; note:string; source?:string; local?:boolean};
const options=["Cash accepted","Card","Bank transfer","Cash-out","ATM","Local producer","Farm gate","Services","Barter welcome"];
const places:Place[]=[
 {name:"Bombala Post Office",area:"141 Maybe St, Bombala NSW",tags:["Services","Cash-out"],note:"Bank@Post counter withdrawals for participating banks. Check limits before travelling.",source:"https://auspost.com.au/locate/post-office/nsw/bombala/2632/bombala-lpo-264401"},
 {name:"Cashcard ATM",area:"116 Maybe St, Bombala NSW",tags:["ATM","Cash-out"],note:"Check access and fees at the machine."},
 {name:"Cooma Rotary Markets",area:"Centennial Park, Cooma NSW",tags:["Local producer"],note:"Local produce, food and crafts on the third Sunday of the month. Payment options vary by stall.",source:"https://www.coomamarkets.com.au/"},
 {name:"Wegner Farm Gate",area:"Gatton Clifton Road & Spinach Creek Road, Fordsdale QLD",tags:["Cash accepted","Farm gate","Local producer"],note:"Seasonal vegetables. Bring cash for the honesty box.",source:"https://seqfoodtrails.com.au/businesses/wegner-farm-gate"}
];
const key="localloop-directory-v1";
export default function Directory(){
 const [saved,setSaved]=useState<Place[]>([]);
 const [error,setError]=useState("");
 const [query,setQuery]=useState("");
 const [tag,setTag]=useState("");
 const [map,setMap]=useState("");
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  try{
   const rows=JSON.parse(localStorage.getItem(key)||"[]");
   if(!Array.isArray(rows)) throw Error();
   setSaved(rows.map(({name,area,tags,note})=>({name:String(name),area:String(area),tags:options.filter(t=>Array.isArray(tags)&&tags.includes(t)),note:String(note),local:true})));
   setReady(true);
  }catch{setError("Saved places unavailable. You can still browse the public directory.")}
 },[]);
 function save(rows:Place[]){
  try{localStorage.setItem(key,JSON.stringify(rows));setSaved(rows);setError("");return true}
  catch{setError("Couldn't save on this device. Check browser storage.");return false}
 }
 const results=[...saved,...places].filter(p=>(!tag||p.tags.includes(tag))&&[p.name,p.area,...p.tags,p.note].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 const field={width:"100%",padding:13,border:"1px solid #cbd7cf",borderRadius:12,background:"white",color:"#173f35",fontSize:16};
 const box={padding:20,borderRadius:18,border:"1px solid var(--line)",background:"white",overflowWrap:"anywhere" as const};
 return <main className="container llDirectory">
 <style>{`
 .llDirectory{max-width:760px;padding:32px 0 50px;display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
 .llDirectory h1{margin:0;color:#173f35;letter-spacing:-1.3px;font-size:clamp(30px,5vw,40px)}
 .llDirectory .llTools{display:grid;grid-template-columns:minmax(0,1fr) 175px;gap:8px;margin:6px 0}
 .llDirectory .llType{display:flex;align-items:center;gap:8px;color:#215c48;font-size:13px;font-weight:700}
 .llDirectory .llRow{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
 .llDirectory button{cursor:pointer}
 .llDirectory .btn{font-size:14px;min-height:44px}
 .llDirectory article a{font-size:14px;color:#205542}
 .llDirectory details[open] form{grid-template-columns:repeat(2,minmax(0,1fr))}
 .llDirectory form>input,.llDirectory form>button{grid-column:1/-1}
 .llDirectory form label{display:flex;align-items:center;gap:6px;min-height:38px;font-size:14px}
 .llDirectory form input[type=checkbox]{width:18px;height:18px;accent-color:#173f35}
 @media(max-width:540px){.llDirectory{padding-top:22px}.llDirectory .llTools{grid-template-columns:minmax(0,1fr)}}
 `}</style>
 <h1>Local directory</h1>
 <div className="llTools">
 <input style={field} type="search" aria-label="Search places" placeholder="Search town, place or service" value={query} onChange={e=>{setQuery(e.target.value);setMap("")}}/>
 <select style={field} aria-label="Filter by service or payment" value={tag} onChange={e=>{setTag(e.target.value);setMap("")}}>
 <option value="">All categories</option>
 {options.map(t=><option key={t}>{t}</option>)}
 </select></div>
 <div className="llRow" id="places">
 <strong role="status">{results.length} {results.length===1?"place":"places"}</strong>
 {(query||tag)&&<button className="btn secondary" onClick={()=>{setQuery("");setTag("");setMap("")}}>Clear filters</button>}
 </div>
 {!results.length&&<div style={box}>Try another town or category, or save a place below.</div>}
 {results.map((p,i)=><article style={box} key={i}>
 <div className="llType"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 <path d={p.local?"M6 3h12v18l-6-4-6 4z":p.tags.includes("Local producer")?"M4 20L15 9M6 18C0 6 14 6 20 3c1 12-4 18-14 15Z":p.tags.includes("ATM")?"M2 5h20v14H2zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 12h1m12 0h1":"M3 5h18v14H3zM3 6l9 7 9-7"}/></svg>{p.tags.join(" · ")}</div>
 <h2 style={{marginBlock:10,fontSize:21}}>{p.name}</h2><span style={{color:"#495f56",fontSize:15}}>{p.area}</span>
 <p style={{color:"#53645d",fontSize:15,lineHeight:1.5}}>{p.note}</p>
 <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
 {!p.local&&<button className="btn" aria-expanded={map===p.area} onClick={()=>setMap(map===p.area?"":p.area)}>{map===p.area?"Hide map":"Show map"}</button>}
 {p.source&&<a href={p.source} target="_blank" rel="noreferrer"><u>Check details ↗</u></a>}
 {p.local&&<button className="btn secondary" onClick={()=>save(saved.filter(r=>r!==p))}>Remove</button>}</div>
 {!p.local&&map===p.area&&<><iframe title={"Map of "+p.name} referrerPolicy="no-referrer" style={{width:"100%",height:285,border:0,borderRadius:14,marginBlock:12}} src={"https://maps.google.com/maps?output=embed&q="+encodeURIComponent(p.area)}/><a target="_blank" rel="noreferrer" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.area)}><u>Open in Google Maps ↗</u></a></>}
 </article>)}
 <details id="save-place" style={box}><summary style={{cursor:"pointer",fontWeight:700}}>+ Save a place on this device</summary>
 <p>Private to this browser. Use a town or public business location only. Nothing is published.</p>
 <form style={{display:"grid",gap:12}} onSubmit={e=>{
 e.preventDefault();const f=e.currentTarget,d=new FormData(f);
 const name=String(d.get("name")).trim(),area=String(d.get("area")).trim(),tags=d.getAll("tags").map(String);
 if(!name||!area||!tags.length){setError("Enter a name, town and at least one option.");return}
 if(save([{name,area,tags,note:"Saved on this device",local:true},...saved])){f.reset();setQuery("");setTag("");f.closest("details")?.removeAttribute("open");document.getElementById("places")?.scrollIntoView()}
 }}>
 <input style={field} required maxLength={80} name="name" placeholder="Business name" aria-label="Business name"/>
 <input style={field} required maxLength={100} name="area" placeholder="Town and state" aria-label="Town and state"/>
 {options.map(t=><label key={t}><input type="checkbox" name="tags" value={t}/> {t}</label>)}
 <button disabled={!ready} className="btn">Save privately</button></form></details>
 {error&&<div role="alert">{error}</div>}
 <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:8}}>
 <Link className="btn secondary" href="/browse">Browse swaps</Link><Link className="btn" href="/post">Post a swap</Link></div>
 <small style={{color:"#55665e"}}>Starter directory · Check details before travelling.</small>
 </main>
}
