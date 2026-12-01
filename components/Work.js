 "use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  { name:"Form & Field", type:"BRAND IDENTITY · DIGITAL", year:"2025", image:"photo-1494438639946-1ebd1d20bf85", className:"project-wide" },
  { name:"Auré", type:"E-COMMERCE · ART DIRECTION", year:"2025", image:"photo-1540555700478-4be289fbe4b".replace(" ",""), className:"" },
  { name:"Northstar", type:"DIGITAL PRODUCT · UX/UI", year:"2024", image:"photo-1558655146-d09347e92766", className:"" },
  { name:"Objects of Use", type:"CAMPAIGN · CREATIVE DIRECTION", year:"2024", image:"photo-1490312278390-ab64016e0aa9", className:"project-wide" }
];

export default function Work() {
  return (
    <section className="work section-pad" id="work">
      <div className="container">
        <div className="section-head work-head">
          <div><span className="eyebrow">SELECTED WORK / 02</span><h2>Made to<br/><em>move you.</em></h2></div>
          <a className="text-link" href="#contact">Have a project in mind? <ArrowUpRight size={17}/></a>
        </div>
        <div className="project-grid">
          {projects.map((p,i)=><motion.a href="#contact" className={`project ${p.className}`} key={p.name} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.08}}>
            <div className="project-image">
              <Image src={`https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=1400&q=85`} alt={`${p.name} project visual`} fill sizes="(max-width: 700px) 100vw, 50vw"/>
              <span className="project-open"><ArrowUpRight size={22}/></span>
              <span className="project-index">0{i+1}</span>
            </div>
            <div className="project-info"><div><h3>{p.name}</h3><span>{p.type}</span></div><span>{p.year}</span></div>
          </motion.a>)}
        </div>
        <div className="work-end"><span>MORE GOOD THINGS IN THE WORKS</span><span>✳</span></div>
      </div>
    </section>
  );
}
