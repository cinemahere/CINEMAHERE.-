import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowRight, Camera, Check, ChevronDown, Instagram, Lock, Menu, Plus, Sparkles, X } from "lucide-react";
import "./styles.css";

const DEFAULT_PRICES = { Haldi: 15000, Sangeet: 25000, Wedding: 50000 };
const DEFAULT_PIN = "2468"; // Demo-only PIN. Replace with real authentication before public launch.
const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(n || 0));

function App() {
  const [prices, setPrices] = useState(() => {
    try { return { ...DEFAULT_PRICES, ...JSON.parse(localStorage.getItem("ch-prices") || "{}") }; }
    catch { return DEFAULT_PRICES; }
  });
  const [selected, setSelected] = useState(["Haldi", "Wedding"]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [draftPrices, setDraftPrices] = useState(prices);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => localStorage.setItem("ch-prices", JSON.stringify(prices)), [prices]);
  const total = useMemo(() => selected.reduce((sum, f) => sum + Number(prices[f] || 0), 0), [selected, prices]);

  const toggleFunction = (fn) => setSelected((old) => old.includes(fn) ? old.filter(x => x !== fn) : [...old, fn]);
  const submit = (e) => {
    e.preventDefault();
    if (!selected.length) return alert("Please select at least one function.");
    const booking = { id: Date.now(), name, phone, city, date, selected, total, notes, createdAt: new Date().toISOString() };
    const all = JSON.parse(localStorage.getItem("ch-enquiries") || "[]");
    localStorage.setItem("ch-enquiries", JSON.stringify([booking, ...all]));
    setSent(true);
    const message = `Hello Cinema Here! I would like to enquire about a booking.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACity: ${encodeURIComponent(city)}%0ADate: ${encodeURIComponent(date || "Not decided")}%0AFunctions: ${encodeURIComponent(selected.join(", "))}%0AEstimated package: ${encodeURIComponent(money(total))}%0ANotes: ${encodeURIComponent(notes)}`;
    window.open(`https://wa.me/919664771982?text=${message}`, "_blank", "noopener,noreferrer");
  };

  const openAdmin = () => { setAdminOpen(true); setAdminUnlocked(false); setPin(""); setDraftPrices(prices); };
  const unlock = (e) => { e.preventDefault(); if (pin === DEFAULT_PIN) setAdminUnlocked(true); else alert("Incorrect demo PIN."); };
  const savePrices = (e) => { e.preventDefault(); setPrices(Object.fromEntries(Object.entries(draftPrices).map(([k,v]) => [k, Math.max(0, Number(v)||0)]))); setAdminOpen(false); };

  return <div className="site-shell">
    <div className="grain" />
    <header className="nav">
      <a className="brand" href="#home" aria-label="Cinema Here home"><img className="brand-logo" src="/assets/cinema-here-logo.png" alt="Cinema Here — Photo & Cinema"/><span className="brand-caption">PHOTO & CINEMA</span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav-links show" : "nav-links"}>
        <a href="#experience" onClick={()=>setMenuOpen(false)}>Experience</a><a href="#gallery" onClick={()=>setMenuOpen(false)}>Portfolio</a><a href="#packages" onClick={()=>setMenuOpen(false)}>Packages</a><a href="#booking" onClick={()=>setMenuOpen(false)}>Enquire</a>
        <a className="nav-cta" href="#booking">Plan your story <ArrowRight size={15}/></a>
      </nav>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow"><span/> WEDDING FILMS · PHOTOGRAPHY · STORIES</div>
          <h1>Some moments<br/>deserve to be <em>forever.</em></h1>
          <p>We turn your once-in-a-lifetime celebrations into timeless photographs and cinematic films.</p>
          <div className="hero-actions"><a className="button button-pink" href="#booking">Create your experience <ArrowRight size={16}/></a><a className="text-link" href="#experience">Discover our approach <ArrowDown size={15}/></a></div>
        </div>
        <div className="hero-note"><span>01 / 03</span><i/> MADE TO FEEL. MADE TO LAST.</div>
        <div className="vertical-label">CINEMA HERE — INDIA</div>
      </section>

      <section className="intro section" id="experience">
        <div className="section-kicker">THE ART OF REMEMBERING</div>
        <div className="intro-grid"><h2>Not just pictures.<br/><em>Your story, beautifully told.</em></h2><div className="intro-copy"><p>Every celebration has its own rhythm, emotion and little in-between moments. We believe in preserving all of it — honestly, thoughtfully and cinematically.</p><a href="#booking" className="under-link">Let's create something meaningful <ArrowRight size={15}/></a></div></div>
        <div className="stats"><div><b>01</b><span>PERSONAL<br/>APPROACH</span></div><div><b>∞</b><span>MEMORIES<br/>PRESERVED</span></div><div><b>100%</b><span>MADE AROUND<br/>YOUR STORY</span></div></div>
      </section>

      <section className="visual-break">
        <div className="visual-photo"><div className="photo-caption"><span>THE WEDDING COLLECTION</span><b>Feel it all.<br/><em>Remember it forever.</em></b></div></div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-kicker">A FEW STORIES WE HAVE TOLD</div>
        <div className="gallery-head"><h2>Frames full of<br/><em>feeling.</em></h2><p>A glimpse into the celebrations, details and honest moments we love preserving.</p></div>
        <div className="gallery-grid">
          <figure className="gallery-item gallery-tall"><img src="/assets/portfolio-1.jpg" alt="Couple portrait in a garden" loading="lazy"/><figcaption>THE IN-BETWEEN MOMENTS</figcaption></figure>
          <figure className="gallery-item"><img src="/assets/portfolio-2.jpg" alt="Wedding couple portrait" loading="lazy"/><figcaption>THE WEDDING DAY</figcaption></figure>
          <figure className="gallery-item"><img src="/assets/portfolio-3.jpg" alt="Couple sharing a quiet moment" loading="lazy"/><figcaption>THE LITTLE STORIES</figcaption></figure>
          <figure className="gallery-item"><img src="/assets/portfolio-4.jpg" alt="Black and white couple portrait" loading="lazy"/><figcaption>TIMELESS PORTRAITS</figcaption></figure>
          <figure className="gallery-item"><img src="/assets/portfolio-5.jpg" alt="Wedding ceremony details" loading="lazy"/><figcaption>EVERY DETAIL MATTERS</figcaption></figure>
          <figure className="gallery-item"><img src="/assets/portfolio-6.jpg" alt="Wedding couple under a floral canopy" loading="lazy"/><figcaption>CELEBRATE TOGETHER</figcaption></figure>
          <figure className="gallery-item gallery-wide"><img src="/assets/portfolio-7.jpg" alt="Wedding photography story collage" loading="lazy"/><figcaption>STORIES THAT STAY</figcaption></figure>
        </div>
        <div className="gallery-signature"><img src="/assets/cinema-here-logo.png" alt="Cinema Here logo"/><span>DAKSH'S CINEMA · CAPTURE YOUR SPECIAL MOMENTS</span></div>
      </section>

      <section className="packages section" id="packages">
        <div className="section-kicker">A CELEBRATION, YOUR WAY</div>
        <div className="packages-head"><h2>Choose your<br/><em>moments.</em></h2><p>Build your celebration collection by selecting the functions you want us to capture. Your estimate updates instantly.</p></div>
        <div className="package-grid">
          {Object.entries(prices).map(([fn, price], i) => <button key={fn} className={`package-card ${selected.includes(fn) ? "selected" : ""}`} onClick={()=>toggleFunction(fn)}>
            <span className="package-index">0{i+1} / COLLECTION</span><span className="package-check">{selected.includes(fn) ? <Check size={16}/> : <Plus size={16}/>}</span>
            <span className="package-name">{fn}</span><span className="package-price">{money(price)}<small> / starting at</small></span><span className="package-bottom">{selected.includes(fn) ? "ADDED TO YOUR STORY" : "ADD THIS FUNCTION"} <ArrowRight size={14}/></span>
          </button>)}
        </div>
        <div className="estimate"><div><span>YOUR CURRENT ESTIMATE</span><strong>{money(total)}</strong><small>Final quote may vary based on coverage, location and requirements.</small></div><a className="button button-pink" href="#booking">Continue to enquiry <ArrowRight size={16}/></a></div>
      </section>

      <section className="booking section" id="booking">
        <div className="booking-left"><div className="section-kicker">LET'S MAKE IT OFFICIAL</div><h2>Your day.<br/><em>Your people.<br/>Your story.</em></h2><p>Tell us a little about your celebration. We'll get back to you to understand your plans and create the right coverage for you.</p><div className="contact-line"><Instagram size={17}/><span>@_cinema_here._</span></div></div>
        <form className="booking-form" onSubmit={submit}>
          {sent ? <div className="success"><span><Check size={25}/></span><h3>Your story starts here.</h3><p>Your enquiry has been saved in this browser. WhatsApp should open with your enquiry details so you can send them to us.</p><button type="button" className="button button-outline" onClick={()=>setSent(false)}>Send another enquiry</button></div> : <>
            <div className="form-title"><Sparkles size={17}/> BOOKING ENQUIRY <span>01 — 04</span></div>
            <div className="form-row"><label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name"/></label><label>Phone / WhatsApp<input required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 00000 00000" inputMode="tel"/></label></div>
            <div className="form-row"><label>Wedding / event date<input type="date" value={date} onChange={e=>setDate(e.target.value)} /></label><label>City<input value={city} onChange={e=>setCity(e.target.value)} placeholder="Where is the celebration?"/></label></div>
            <label>Selected functions<div className="selected-chips">{selected.length ? selected.map(x=><span key={x}>{x}</span>) : <small>No functions selected — choose from packages above.</small>}</div></label>
            <label>Anything else we should know?<textarea rows="3" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Venue, number of days, special requests..."/></label>
            <div className="form-total"><span>ESTIMATED TOTAL</span><b>{money(total)}</b></div>
            <button className="button button-pink submit-button" type="submit">Send enquiry on WhatsApp <ArrowRight size={16}/></button>
            <small className="privacy-note">By submitting, you agree to be contacted about your enquiry.</small>
          </>}
        </form>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><img className="brand-logo" src="/assets/cinema-here-logo.png" alt="Cinema Here logo"/><span className="brand-caption">PHOTO & CINEMA</span></a><span>MADE WITH FEELING. REMEMBERED FOREVER.</span><a href="https://wa.me/919664771982" className="admin-link">Contact us <ArrowRight size={13}/></a><span>© {new Date().getFullYear()} CINEMA HERE</span></footer>

    {adminOpen && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setAdminOpen(false)}}><div className="admin-modal">
      <button className="modal-close" onClick={()=>setAdminOpen(false)}><X/></button>
      {!adminUnlocked ? <form onSubmit={unlock}><div className="section-kicker">CINEMA HERE / ADMIN</div><h3>Admin access</h3><p>Enter the demo PIN to edit starting prices.</p><label>Admin PIN<input autoFocus type="password" value={pin} onChange={e=>setPin(e.target.value)} placeholder="Enter PIN"/></label><button className="button button-pink" type="submit">Unlock panel <ArrowRight size={15}/></button><small>Demo PIN: 2468</small></form> :
      <form onSubmit={savePrices}><div className="section-kicker">CINEMA HERE / ADMIN</div><h3>Manage package prices</h3><p>Changes are saved in this browser and reflected on the website immediately.</p>{Object.entries(draftPrices).map(([fn,v])=><label key={fn}>{fn} — starting price (₹)<input type="number" min="0" step="500" value={v} onChange={e=>setDraftPrices(old=>({...old,[fn]:e.target.value}))}/></label>)}<button className="button button-pink" type="submit">Save prices <Check size={15}/></button></form>}
    </div></div>}
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
