import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Building2, ChevronDown, FileText, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import Flag from "@/components/Flags";

const phoneNumber = "9219151029";
const quoteUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like a quote.")}`;
const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like to talk.")}`;

type NavLinkItem = { label: string; href?: string; to?: string };
const navMenus: { label: string; href: string; groups: { title: string; links: NavLinkItem[] }[] }[] = [
  { label: "Platform", href: "#platform", groups: [
    { title: "Platform", links: [{ label: "Why CAMVORY", href: "#positioning" }, { label: "Capabilities", href: "#platform" }, { label: "How it works", href: "#process" }] },
    { title: "Our approach", links: [{ label: "See more · Know more · Do more", href: "#approach" }, { label: "Why vision intelligence", href: "#why" }] },
  ] },
  { label: "Solutions", href: "#platform", groups: [
    { title: "By industry", links: [{ label: "Fashion", to: "/solutions/industry/fashion" }, { label: "Jewellery", to: "/solutions/industry/jewellery" }, { label: "Furniture", to: "/solutions/industry/furniture" }, { label: "Supermarkets", to: "/solutions/industry/supermarkets" }, { label: "Shopping malls", to: "/solutions/industry/shopping-malls" }, { label: "Exhibitions", to: "/solutions/industry/exhibitions" }, { label: "Temples", to: "/solutions/industry/temples" }] },
    { title: "By use case", links: [{ label: "Footfall analytics", to: "/solutions/use-case/footfall-analytics" }, { label: "Heatmaps & dwell", to: "/solutions/use-case/heatmaps-dwell" }, { label: "Queue & occupancy", to: "/solutions/use-case/queue-occupancy" }, { label: "Multi-store view", to: "/solutions/use-case/multi-store-view" }, { label: "Sales context", to: "/solutions/use-case/sales-context" }] },
    { title: "By role", links: [{ label: "Operations", to: "/solutions/role/operations" }, { label: "Merchandising", to: "/solutions/role/merchandising" }, { label: "Marketing & growth", to: "/solutions/role/marketing-growth" }, { label: "Owners & leaders", to: "/solutions/role/owners-leaders" }] },
  ] },
  { label: "Resources", href: "#journal", groups: [
    { title: "Our research", links: [{ label: "Explore our research", to: "/research" }, { label: "Tracking & footfall accuracy", to: "/research/multi-object-tracking-footfall" }, { label: "Privacy by design", to: "/research/privacy-by-design" }] },
    { title: "Guides", links: [{ label: "Footfall counting guide", to: "/insights/footfall-counting-guide" }, { label: "AI footfall accuracy", to: "/insights/ai-footfall-accuracy" }] },
    { title: "Illustrative case studies", links: [{ label: "Store journey", to: "/case-studies/store-journey" }, { label: "Public-space flow", to: "/case-studies/public-space-flow" }] },
    { title: "Help", links: [{ label: "FAQs", href: "#faq" }, { label: "All guides & stories", href: "#journal" }] },
  ] },
  { label: "Company", href: "/about", groups: [
    { title: "Company", links: [{ label: "About the company", to: "/about" }] },
  ] },
];

export const places = [
  { code: "CA", name: "Canada", note: "Retail intelligence" },
  { code: "IN", name: "India", note: "Retail intelligence" },
  { code: "US", name: "United States", note: "Retail intelligence" },
  { code: "UK", name: "London", note: "Retail intelligence" },
  { code: "AE", name: "UAE", note: "Retail intelligence" },
];

/** Same header on every page. In-page anchors resolve to the home page when used elsewhere. */
export function SiteHeader() {
  const home = useLocation().pathname === "/";
  const a = (href = "") => (href.startsWith("#") && !home ? `/${href}` : href);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <div className="camvory-site sc-chrome">
      <header className="site-header">
        <a className="wordmark" href={home ? "#top" : "/"} aria-label="CAMVORY AI home">
          <span>CAMVORY</span><span className="wordmark-ai">AI</span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav${mobileMenuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navMenus.map((menu) => (
            <div className="nav-item" key={menu.label}>
              <a className="nav-trigger" href={a(menu.href)} onClick={() => setMobileMenuOpen(false)}>{menu.label} <ChevronDown size={13} aria-hidden="true" /></a>
              <div className="nav-menu">
                {menu.groups.map((group) => (
                  <div className="nav-group" key={group.title}>
                    <span className="nav-group-title">{group.title}</span>
                    {group.links.map((link) =>
                      link.to ? (
                        <Link key={link.label} to={link.to} onClick={() => setMobileMenuOpen(false)}>{link.label}</Link>
                      ) : (
                        <a key={link.label} href={a(link.href)} onClick={() => setMobileMenuOpen(false)}>{link.label}</a>
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        <Link className="nav-trigger nav-contact" to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
        </nav>
        <Link className="header-cta" to="/contact">
          Contact us <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </header>
    </div>
  );
}

export function SiteFooter() {
  const home = useLocation().pathname === "/";
  const a = (href = "") => (href.startsWith("#") && !home ? `/${href}` : href);
  return (
    <div className="camvory-site sc-chrome">
      <footer className="site-footer-wrap">
        <div className="site-footer">
          <div className="footer-top">
            <div className="footer-brand">
              <a className="wordmark footer-wordmark" href={home ? "#top" : "/"} aria-label="CAMVORY AI home"><span>CAMVORY</span><span className="wordmark-ai">AI</span></a>
              <p>Retail intelligence from the cameras you already have. Anonymous footfall, dwell and flow insight for stores and public spaces.</p>
              <Link className="footer-cta" to="/contact">Contact us <ArrowUpRight size={15} /></Link>
            </div>
            <nav className="footer-col" aria-label="Platform">
              <h4>Platform</h4>
              <Link to="/about">About the company</Link>
              <a href={a("#positioning")}>Why CAMVORY</a>
              <a href={a("#platform")}>Capabilities</a>
              <Link to="/solutions/use-case/footfall-analytics">Use cases</Link>
              <a href={a("#approach")}>Our approach</a>
              <a href={a("#process")}>How it works</a>
              <Link to="/solutions/role/operations">By role</Link>
              <Link to="/solutions/industry/fashion">Industries</Link>
              <a href={a("#faq")}>FAQ</a>
            </nav>
            <nav className="footer-col" aria-label="Resources">
              <h4>Resources</h4>
              <Link to="/research">Our research</Link>
              <Link to="/insights/footfall-counting-guide">Footfall counting guide</Link>
              <Link to="/insights/ai-footfall-accuracy">AI footfall accuracy</Link>
              <Link to="/case-studies/store-journey">Store journey example</Link>
              <Link to="/case-studies/public-space-flow">Public-space flow example</Link>
            </nav>
            <div className="footer-col" aria-label="Contact">
              <h4>Contact</h4>
              <a href={quoteUrl} target="_blank" rel="noreferrer"><FileText size={15} aria-hidden="true" /> Get quote</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} aria-hidden="true" /> WhatsApp us</a>
              <a className="footer-hl" href="mailto:priyank.bhati@camvory.ai"><Mail size={15} aria-hidden="true" /> priyank.bhati@camvory.ai</a>
              <a className="footer-hl" href="tel:+16473919901"><Phone size={15} aria-hidden="true" /> 647-391-9901</a>
              <span className="footer-co"><Building2 size={15} aria-hidden="true" /> CAMVORY AI INC.</span>
              <Link to="/contact"><Send size={15} aria-hidden="true" /> Send an enquiry</Link>
              <span className="footer-note"><ShieldCheck size={14} /> Aggregate counts, no facial recognition required</span>
            </div>
          </div>
          <div className="footer-regions">
            <span className="footer-regions-label"><MapPin size={14} aria-hidden="true" /> CAMVORY AI across</span>
            <ul>{places.map((place) => <li key={place.name}><Flag code={place.code} label={place.name} />{place.name}</li>)}</ul>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} CAMVORY AI INC. All rights reserved.</span>
            <a href={a("#top")}>Back to top <ArrowDown size={13} style={{ transform: "rotate(180deg)" }} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
