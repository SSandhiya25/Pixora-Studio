 "use client";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [["Services", "#services"], ["Selected work", "#work"], ["Studio", "#about"], ["Contact", "#contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home" aria-label="Pixora home"><span className="brand-mark">p.</span><span>PIXORA<sup>®</sup></span></a>
        <div className="nav-links">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </div>
        <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
      </nav>
      {open && <div className="mobile-menu">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a href="#contact" onClick={() => setOpen(false)}>Start a project ↗</a></div>}
    </header>
  );
}
