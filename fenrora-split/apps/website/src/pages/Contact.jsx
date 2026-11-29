import React, { useState } from 'react';
import { Mail, MessageCircle, Instagram, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { submitEnquiry } from '../lib/data';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  category: 'Software Development',
  project: '',
  budget: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState({ loading: false, error: '', success: false });
  const email = import.meta.env.VITE_CONTACT_EMAIL || 'your-email@example.com';
  const wa = import.meta.env.VITE_WHATSAPP_NUMBER || '';

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setState({ loading: true, error: '', success: false });
    try {
      await submitEnquiry({ ...form, status: 'new', source: 'website' });
      setState({ loading: false, error: '', success: true });
      setForm(initialForm);
    } catch (error) {
      setState({ loading: false, error: error.message || 'Unable to send your enquiry. Please try again.', success: false });
    }
  }

  return <>
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow eyebrow-light">LET'S CONNECT</span>
        <h1>Tell us what you're <em>thinking about.</em></h1>
        <p>Have a project in mind? Share a few details and let's explore how to bring it to life.</p>
      </div>
    </section>
    <section className="section">
      <div className="container contact-layout">
        <div className="contact-info">
          <span className="eyebrow">CONTACT FENRORA</span>
          <h2>Good things start with a <span className="gradient-text">conversation.</span></h2>
          <p className="muted">Reach out for project discussions, collaborations, student project support or general enquiries.</p>
          <a className="contact-method" href={`mailto:${email}`}><span><Mail/></span><div><small>EMAIL US</small><b>{email}</b></div></a>
          {wa && <a className="contact-method" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer"><span><MessageCircle/></span><div><small>WHATSAPP</small><b>Chat with our team</b></div></a>}
          <a className="contact-method" href={import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/fenrora_tech/'} target="_blank" rel="noreferrer"><span><Instagram/></span><div><small>INSTAGRAM</small><b>@fenrora_tech</b></div></a>
          <div className="contact-note"><MapPin size={17}/> Serving project needs through online and direct collaboration.</div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <h3>Start a project enquiry</h3>
          <p className="muted">Fields marked * are required.</p>
          {state.success && <div className="alert success"><CheckCircle2/> Your enquiry has been submitted. We'll be in touch.</div>}
          {state.error && <div className="alert error" role="alert">{state.error}</div>}
          <div className="form-row">
            <label htmlFor="contact-name">Full name *<input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={change} required placeholder="Your name"/></label>
            <label htmlFor="contact-email">Email address *<input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
          </div>
          <div className="form-row">
            <label htmlFor="contact-phone">Phone / WhatsApp<input id="contact-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={change} placeholder="Optional"/></label>
            <label htmlFor="contact-category">Project category<select id="contact-category" name="category" autoComplete="off" value={form.category} onChange={change}><option>Software Development</option><option>Electronics & Embedded Systems</option><option>Mechanical Design</option><option>AI / Machine Learning</option><option>Other</option></select></label>
          </div>
          <div className="form-row">
            <label className="full" htmlFor="contact-project">Project title<input id="contact-project" name="project" autoComplete="off" value={form.project} onChange={change} placeholder="What would you like to build?"/></label>
          </div>
          <div className="form-row">
            <label className="full" htmlFor="contact-budget">Estimated budget<input id="contact-budget" name="budget" autoComplete="off" value={form.budget} onChange={change} placeholder="Optional — tell us your range"/></label>
          </div>
          <label htmlFor="contact-message">Project requirements *<textarea id="contact-message" name="message" autoComplete="off" value={form.message} onChange={change} required rows="5" placeholder="Describe your idea, requirements, timeline or challenges..."/></label>
          <button className="btn btn-primary submit-btn" disabled={state.loading}>{state.loading ? 'Sending...' : 'Send enquiry'} <Send size={17}/></button>
          <small className="form-disclaimer">Your details are used only to respond to this enquiry.</small>
        </form>
      </div>
    </section>
  </>;
}
