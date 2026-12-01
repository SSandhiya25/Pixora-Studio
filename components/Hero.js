 "use client";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Plus } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero section-pad" id="home">
      <div className="container hero-inner">
        <div className="hero-topline"><span><i className="status-dot"/> INDEPENDENT CREATIVE STUDIO</span><span>CHENNAI · WORKING EVERYWHERE</span></div>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.2,.7,.2,1] }}>
          <h1>Make it<br/><em>matter.</em><span className="hero-star">✳</span></h1>
        </motion.div>
        <div className="hero-bottom">
          <p className="hero-copy">We build thoughtful brands and digital experiences for people moving the world forward.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight size={27}/></a>
          <div className="hero-note"><span>DESIGN WITH INTENT.</span><span>BUILT TO BE REMEMBERED.</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract graphic artwork">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-core"><span>PX</span><Plus className="art-plus" size={25}/></div>
          <div className="art-caption">IDEAS IN MOTION <span>— 01/04</span></div>
          <div className="art-side">CREATIVE<br/>ENERGY</div>
        </div>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><div/></div>
      </div>
    </section>
  );
}
