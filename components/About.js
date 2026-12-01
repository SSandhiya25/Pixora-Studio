import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="container about-layout">
        <div className="about-label"><span className="eyebrow">A LITTLE ABOUT US / 03</span><div className="about-stamp">GOOD<br/>IDEAS<br/><b>GROW</b><span>✳</span></div></div>
        <div className="about-content"><h2>Small studio.<br/><em>Wide-open thinking.</em></h2>
          <p className="about-lead">We’re an independent creative studio partnering with people who believe the details make the difference.</p>
          <p className="about-body">PIXORA brings strategy, design and technology into one curious, collaborative process. No off-the-shelf answers. Just considered work, made with care, that helps good businesses take their next step.</p>
          <a className="text-link" href="#contact">Get to know us <ArrowUpRight size={17}/></a>
          <div className="about-values"><div><strong>01</strong><span>Curiosity first</span></div><div><strong>02</strong><span>Clarity always</span></div><div><strong>03</strong><span>Craft in every detail</span></div></div>
        </div>
      </div>
    </section>
  );
}
