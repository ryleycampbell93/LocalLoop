import Link from "next/link";
export default function Home(){
 return <main className="container page">
 <section className="home-banner"><span className="eyebrow">YOUR LOCAL COMMUNITY</span><h1>Your town.<br/>Your trades.</h1><p>Swap skills, goods and favours with people nearby. No cash required.</p><Link className="btn" href="/browse">Find something local →</Link></section>
 <section className="home-actions" aria-label="Quick actions">
 <Link className="home-tile" href="/browse"><span className="tile-icon" aria-hidden="true">⇄</span><strong>Swap &amp; Trade</strong><span>Find a local exchange.</span></Link>
 <Link className="home-tile" href="/post"><span className="tile-icon" aria-hidden="true">+</span><strong>Post a listing</strong><span>Offer something or ask for help.</span></Link>
 </section>
 <section className="section"><h2>Make a local connection</h2><div className="grid">
 <div className="card"><h3>Offer what you have</h3><p>Produce, tools, skills or transport.</p></div>
 <div className="card"><h3>Ask for what you need</h3><p>Find a useful exchange near you.</p></div>
 <div className="card"><h3>Agree on the trade</h3><p>Decide together what feels fair.</p><Link href="/barters" className="btn secondary">My deals</Link></div>
 </div></section>
 <section className="card"><h2>Local directory</h2><p>Businesses, farm gates, services and ATMs are coming in a future update.</p></section>
 </main>
}
