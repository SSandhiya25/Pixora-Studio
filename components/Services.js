 "use client";
import { motion } from "framer-motion";
import { Aperture, PanelsTopLeft, Shapes, TrendingUp, ArrowUpRight } from "lucide-react";

const services = [
  { n:"01", icon:Aperture, title:"Brand identity", desc:"Distinctive identities that give ambitious ideas a voice, a point of view and a place to belong.", tag:"STRATEGY · VISUAL SYSTEMS" },
  { n:"02", icon:PanelsTopLeft, title:"Digital experiences", desc:"Intuitive websites and products that turn complex journeys into effortless moments.", tag:"UX/UI · WEB DESIGN" },
  { n:"03", icon:Shapes, title:"Creative direction", desc:"A clear creative vision, carried consistently from the first spark to the smallest detail.", tag:"ART DIRECTION · CAMPAIGNS" },
  { n:"04", icon:TrendingUp, title:"Development", desc:"Fast, accessible and considered digital builds made to perform beautifully everywhere.", tag:"NEXT.JS · ENGINEERING" }
];

export default function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="section-head">
          <div><span className="eyebrow">WHAT WE DO / 01</span><h2>Good thinking.<br/><em>Great making.</em></h2></div>
          <p className="section-intro">From the first big question to the final pixel, we bring clarity and craft to every part of the process.</p>
        </div>
        <div className="service-grid">
          {services.map((s, i) => {
            const Icon=s.icon;
            return <motion.article className="service-card" key={s.n} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.08,duration:.55}}>
              <div className="service-meta"><span>{s.n} / 04</span><Icon size={23} strokeWidth={1.5}/></div>
              <h3>{s.title}</h3><p>{s.desc}</p><div className="service-foot"><span>{s.tag}</span><ArrowUpRight size={17}/></div>
            </motion.article>
          })}
        </div>
      </div>
    </section>
  );
}
