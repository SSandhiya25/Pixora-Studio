import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">p.</span><span>PIXORA<sup>®</sup></span></a><span>INDEPENDENT BY NATURE.<br/>CONNECTED BY DESIGN.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2025 PIXORA STUDIO. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION <b>✳</b></span><a href="mailto:hello@pixora.studio">SAY HELLO <ArrowUpRight size={13}/></a></div></div></footer>;
}
