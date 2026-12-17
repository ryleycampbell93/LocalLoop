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
 return <main className="container" style={{maxWidth:780,paddingBlock:30,display:"grid",gap:16,gridTemplateColumns:"minmax(0,1fr)"}}>
 <span className="eyebrow">LOCALLOOP / DIRECTORY</span>
 <h1 style={{fontSize:"clamp(32px,6vw,48px)",margin:0}}>Find local places</h1>
 <div>Browse our starter directory of cash services, markets and farm gates. Check details before travelling.</div>
 <div style={{display:"flex",flexWrap:"wrap",gap:10}}>
 <Link className="btn" href="/browse">Browse swaps</Link><Link className="btn secondary" href="/post">Post a swap</Link></div>
 <input style={field} type="search" aria-label="Search places" placeholder="Search by town, name or service" value={query} onChange={e=>{setQuery(e.target.value);setMap("")}}/>
 <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>{["",...options].map(t=><button type="button" key={t} aria-pressed={tag===t} style={{...field,width:"auto",padding:"9px 13px",fontSize:14,background:tag===t?"#173f35":"white",color:tag===t?"white":"#173f35",cursor:"pointer"}} onClick={()=>{setTag(t===tag?"":t);setMap("")}}>{t||"All"}</button>)}</div>
 <details style={box}><summary style={{cursor:"pointer",fontWeight:700}}>+ Save a place on this device</summary>
 <p>Private to this browser. Use a town or public business location only. Nothing is published.</p>
 <form style={{display:"grid",gap:12}} onSubmit={e=>{
 e.preventDefault();const f=e.currentTarget,d=new FormData(f);
 const name=String(d.get("name")).trim(),area=String(d.get("area")).trim(),tags=d.getAll("tags").map(String);
 if(!name||!area||!tags.length){setError("Enter a name, town and at least one option.");return}
 if(save([{name,area,tags,note:"Saved on this device",local:true},...saved])){f.reset();setQuery("");setTag("");f.closest("details")?.removeAttribute("open")}
 }}>
 <input style={field} required maxLength={80} name="name" placeholder="Business name" aria-label="Business name"/>
 <input style={field} required maxLength={100} name="area" placeholder="Town and state" aria-label="Town and state"/>
 {options.map(t=><label key={t}><input type="checkbox" name="tags" value={t}/> {t}</label>)}
 <button disabled={!ready} className="btn">Save privately</button></form></details>
 {error&&<div role="alert">{error}</div>}
 <strong role="status">{results.length} {results.length===1?"place":"places"}{!results.length&&" · Try another filter or save a place above."}</strong>
 {results.map((p,i)=><article style={box} key={i}>
 <div style={{color:"#25624e",fontWeight:700,fontSize:14}}>{p.tags.join(" · ")}</div>
 <h2 style={{marginBlock:10,fontSize:24}}>{p.name}</h2>{p.area}
 <p style={{color:"#45574f"}}>{p.note}</p>
 <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
 {!p.local&&<button className="btn" onClick={()=>setMap(map===p.area?"":p.area)}>{map===p.area?"Hide map":"Show map"}</button>}
 {p.source&&<a href={p.source} target="_blank" rel="noreferrer"><u>Check details ↗</u></a>}
 {p.local&&<button className="btn secondary" onClick={()=>save(saved.filter(r=>r!==p))}>Remove</button>}</div>
 {!p.local&&map===p.area&&<><iframe title={"Map of "+p.name} referrerPolicy="no-referrer" style={{width:"100%",height:285,border:0,borderRadius:14,marginBlock:12}} src={"https://maps.google.com/maps?output=embed&q="+encodeURIComponent(p.area)}/><a target="_blank" rel="noreferrer" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.area)}><u>Open in Google Maps ↗</u></a></>}
 </article>)}
 </main>
}
