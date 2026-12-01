 "use client";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [status,setStatus]=useState("");
  const [form,setForm]=useState({name:"",email:"",subject:"",message:""});
  function update(e){setForm({...form,[e.target.name]:e.target.value});}
  function submit(e){
    e.preventDefault();
    if(!e.currentTarget.reportValidity()) return;
    setStatus("Thanks for reaching out. Your message is ready — connect an email service to receive submissions.");
    setForm({name:"",email:"",subject:"",message:""});
  }
  return (
    <section className="contact section-pad" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy"><span className="eyebrow">HAVE A GOOD ONE? / 04</span><h2>Let’s make<br/><em>something</em><br/>matter.</h2><p>Have a challenge, a big idea or just want to say hello? Our inbox is open.</p><a href="mailto:hello@pixora.studio" className="contact-email">hello@pixora.studio <ArrowUpRight size={18}/></a></div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-heading"><span>START A CONVERSATION</span><span>✳</span></div>
          <label>Your name<input name="name" value={form.name} onChange={update} placeholder="What should we call you?" required minLength="2"/></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label>
          <label>What’s this about?<input name="subject" value={form.subject} onChange={update} placeholder="A new project, collaboration..." required/></label>
          <label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little about what you have in mind..." rows="3" required minLength="10"/></label>
          <button className="submit-btn" type="submit">Send your message <ArrowUpRight size={18}/></button>
          {status && <p className="form-status" role="status"><CheckCircle2 size={17}/>{status}</p>}
          <small>We’ll only use your details to get back to you.</small>
        </form>
      </div>
    </section>
  );
}
