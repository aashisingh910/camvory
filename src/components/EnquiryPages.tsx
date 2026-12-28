import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Building2, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { contactEnquirySchema } from "@/lib/contact-enquiry";
import { submitEnquiry } from "@/lib/api";

const WA = "919219151029";
const EMAIL = "priyank.bhati@camvory.ai";
const WA_CANADA = "16473919901";
const PHONE_TEXT = "647-391-9901";
const PHONE_TEL = "+16473919901";

function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="story-site ep-site">
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}

function ContactCards() {
  return (
    <aside className="ep-cards" aria-label="Contact details">
      <a className="ep-card ep-card-hl" href={`mailto:${EMAIL}`}><Mail size={20} aria-hidden="true" /><span><small>Email</small><strong>{EMAIL}</strong></span></a>
      <a className="ep-card ep-card-hl" href={`tel:${PHONE_TEL}`}><Phone size={20} aria-hidden="true" /><span><small>Phone</small><strong>{PHONE_TEXT}</strong></span></a>
      <a className="ep-card" href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like to talk.")}`} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" /><span><small>WhatsApp India</small><strong>Message us</strong></span></a>
      <a className="ep-card" href={`https://wa.me/${WA_CANADA}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like to talk.")}`} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" /><span><small>WhatsApp Canada</small><strong>Message us</strong></span></a>
      <div className="ep-card"><Building2 size={20} aria-hidden="true" /><span><small>Company</small><strong>CAMVORY AI INC.</strong></span></div>
      <p className="ep-note"><ShieldCheck size={16} aria-hidden="true" /> Visitor analytics are designed around anonymous counts and movement patterns, not facial recognition.</p>
    </aside>
  );
}

function EnquiryForm() {
  const demo = true;
  const [status, setStatus] = useState("");
  const [ok, setOk] = useState(false);
  const [wa, setWa] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(""); setWa(""); setOk(false);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const g = (k: string) => String(fd.get(k) ?? "");
    const day = g("day");
    const slot = g("slot");
    const when = demo ? [day && `Preferred day: ${day}`, slot && `Preferred time: ${slot}`].filter(Boolean).join(" · ") : "";
    const message = [g("message"), when].filter(Boolean).join("\n");
    const parsed = contactEnquirySchema.safeParse({ name: g("name"), email: g("email"), organization: g("organization"), space: g("space"), phone: g("phone"), locations: g("locations"), message });
    if (!parsed.success) { setStatus(parsed.error.issues[0]?.message ?? "Please check the form and try again."); return; }
    const d = parsed.data;
    const text = [demo ? "Hi CAMVORY AI, I’d like to get in touch or book a demo." : "Hi CAMVORY AI, I’d like to get in touch.", `Name: ${d.name}`, `Email: ${d.email}`, d.organization && `Organization: ${d.organization}`, d.phone && `Phone: ${d.phone}`, `Space: ${d.space}`, d.locations && `Locations: ${d.locations}`, `Message: ${d.message}`].filter(Boolean).join("\n");
    setWa(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`);
    setBusy(true); setStatus("Sending…");
    const saved = await submitEnquiry({ name: d.name, email: d.email, organization: d.organization, phone: d.phone, space: d.space, locations: d.locations, message: d.message, website: g("website") }, "contact");
    setBusy(false);
    if (saved.ok) { form.reset(); setOk(true); setStatus(`Thanks, we’ve received your ${demo ? "request" : "message"}${saved.id ? ` (ref #${saved.id})` : ""}. You can also send it on WhatsApp for a faster reply.`); }
    else if (saved.reason === "limited") setStatus("You’ve sent a few requests just now. Please use WhatsApp below, or try again in a few minutes.");
    else setStatus("We couldn’t reach our server, so nothing was saved. Review it in WhatsApp and tap Send, or email us directly.");
  };

  return (
    <form className="contact-form ep-form" onSubmit={onSubmit} noValidate aria-label="Contact CAMVORY AI or book a demo">
      <div className="contact-form-heading"><span>CAMVORY AI / CONTACT &amp; DEMO</span><small>Fields marked * are required</small></div>
      <div className="contact-fields-grid">
        <input className="hp-field" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label className="contact-field">Your name *<input name="name" autoComplete="name" placeholder="Name" required maxLength={100} /></label>
        <label className="contact-field">Work email *<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={255} /></label>
        <label className="contact-field">Organization<input name="organization" autoComplete="organization" placeholder="Company or venue" maxLength={120} /></label>
        <label className="contact-field">Phone (optional)<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+1 …" maxLength={20} /></label>
        <label className="contact-field">Type of space *<select name="space" required defaultValue=""><option value="" disabled>Select a space</option><option>Retail store</option><option>Fashion store</option><option>Jewellery showroom</option><option>Furniture showroom</option><option>Shopping mall</option><option>Supermarket</option><option>Exhibition</option><option>Temple or public venue</option><option>Other</option></select></label>
        <label className="contact-field">How many locations?<select name="locations" defaultValue=""><option value="">Choose one</option><option>1 location</option><option>2–5 locations</option><option>6–20 locations</option><option>20+ locations</option></select></label>
        {demo && <label className="contact-field">Preferred demo day (optional)<input name="day" type="date" /></label>}
        {demo && <label className="contact-field">Preferred time (optional)<select name="slot" defaultValue=""><option value="">Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>}
        <label className="contact-field contact-field-wide">How can we help? *<textarea name="message" placeholder="Ask a question, request a quote, or tell us what you’d like to see in a demo…" required minLength={10} maxLength={1200} /></label>
      </div>
      <button className="button button-primary contact-submit" type="submit" disabled={busy}>Send message <ArrowUpRight size={16} /></button>
      {status && <p className={`contact-status${ok ? " is-ready" : wa ? "" : " is-error"}`} role={ok ? "status" : "alert"}>{status}</p>}
      {wa && <a className="button button-secondary whatsapp-draft-link" href={wa} target="_blank" rel="noreferrer">Send on WhatsApp India <ArrowUpRight size={15} /></a>}
      {wa && <a className="button button-secondary whatsapp-draft-link" href={wa.replace(`wa.me/${WA}?`, `wa.me/${WA_CANADA}?`)} target="_blank" rel="noreferrer">Send on WhatsApp Canada <ArrowUpRight size={15} /></a>}
    </form>
  );
}

export function ContactPage() {
  return (
    <Shell>
      <section className="ep-hero ep-hero-split">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> CONTACT &amp; DEMO</p>
          <h1>Let’s talk about<br /><em>your cameras.</em></h1>
          <p className="ep-lede">Questions, a quote, or a demo on your own cameras? Send us a message and, if you like, a day and time that suits you.</p>
        </div>
        <img className="ep-photo" src="/pages/53.png" alt="A ceiling camera watching a store floor" width={379} height={336} />
      </section>
      <section className="ep-grid"><EnquiryForm /><ContactCards /></section>
    </Shell>
  );
}
