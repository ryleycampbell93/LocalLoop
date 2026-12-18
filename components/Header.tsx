"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [
 {href:"/",label:"Home",icon:"⌂"},
 {href:"/browse",label:"Explore",icon:"⌕"},
 {href:"/post",label:"Post",icon:"+"},
 {href:"/barters",label:"My deals",icon:"⇄"},
 {href:"/profile",label:"Profile",icon:"○"}
];
export default function Header(){
 const pathname=usePathname();
 return <header className="header"><div className="container nav">
 <Link className="brand" href="/">Local<span>Loop</span></Link>
 <nav className="navlinks app-nav" aria-label="Main navigation">
 {links.map(({href,label,icon})=>{const active=href==="/"?pathname==="/":pathname===href||pathname.startsWith(href+"/");return <Link key={href} href={href} aria-current={active?"page":undefined} className={href==="/post"?"nav-post":undefined}><span aria-hidden="true" className="nav-icon">{icon}</span><span>{label}</span></Link>})}
 </nav></div></header>
}
