import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Building2, FileText, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Flag from "@/components/Flags";
import { solutionPages, solutionPath } from "@/lib/solution-pages";

const phoneNumber = "16473919901";
const quoteUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like a quote.")}`;
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like to talk.")}`;


type NavLinkItem = { label: string; href?: string; to?: string };
const navMenus: { label: string; href: string; groups: { title: string; links: NavLinkItem[] }[] }[] = [
  { label: "Platform", href: "#platform", groups: [
    { title: "Platform", links: [{ label: "Why CAMVORY", href: "#positioning" }, { label: "Capabilities", href: "#platform" }, { label: "Monitor · Alert · Analyse", href: "#monitor-alert-analyse" }, { label: "How it works", href: "#process" }] },
    { title: "Our approach", links: [{ label: "See more · Know more · Do more", href: "#approach" }, { label: "Why vision intelligence", href: "#why" }] },
  ] },
  { label: "Solutions", href: "#platform", groups: [
    
    { title: "By use case", links: [{ label: "People counting", to: "/solutions/use-case/footfall-analytics" }, { label: "Queue management", to: "/solutions/use-case/queue-occupancy" }, { label: "Gender & age recognition", to: "/solutions/use-case/gender-age-recognition" }, { label: "Heatmap & zone analytics", to: "/solutions/use-case/heatmaps-dwell" }, { label: "Storefront analytics", to: "/solutions/use-case/storefront-analytics" }, { label: "Real-time occupancy", to: "/solutions/use-case/real-time-occupancy" }, { label: "Staff exclusion", to: "/solutions/use-case/staff-exclusion" }, { label: "Traffic index", to: "/solutions/use-case/traffic-index" }, { label: "Multi-store view", to: "/solutions/use-case/multi-store-view" }, { label: "Sales context", to: "/solutions/use-case/sales-context" }] },
    { title: "By role", links: [{ label: "Operations", to: "/solutions/role/operations" }, { label: "Merchandising", to: "/solutions/role/merchandising" }, { label: "Marketing & growth", to: "/solutions/role/marketing-growth" }, { label: "Owners & leaders", to: "/solutions/role/owners-leaders" }] },
  ] },
  { label: "Resources", href: "#journal", groups: [
    { title: "Our research", links: [{ label: "Explore our research", to: "/research" }] },
    { title: "Guides", links: [{ label: "Footfall counting guide", to: "/insights/footfall-counting-guide" }, { label: "AI footfall accuracy", to: "/insights/ai-footfall-accuracy" }] },
    { title: "Illustrative case studies", links: [{ label: "Store journey", to: "/case-studies/store-journey" }, { label: "Public-space flow", to: "/case-studies/public-space-flow" }] },
    { title: "Help", links: [{ label: "All guides & stories", href: "#journal" }] },
  ] },
  { label: "Company", href: "/about", groups: [
    { title: "Company", links: [{ label: "About the company", to: "/about" }, { label: "Blog", to: "/blog" }, { label: "FAQs", to: "/faq" }] },
    { title: "Industries we cover", links: [...solutionPages.filter((p) => p.group === "industry").map((p) => ({ label: p.name, to: solutionPath(p) })), { label: "All industries", to: "/industries" }] },
  ] },
];

export const places = [
  { code: "CA", name: "Canada", note: "Retail intelligence" },
  { code: "IN", name: "India", note: "Retail intelligence" },
  { code: "US", name: "United States", note: "Retail intelligence" },
  { code: "UK", name: "London", note: "Retail intelligence" },
  { code: "AE", name: "UAE", note: "Retail intelligence" },
];

/** Short editorial card shown beside each menu's links. */
const spotlights: Record<string, { title: string; text: string; to: string }> = {
  Platform: { title: "One screen for every camera", text: "Monitor, alert and analyse on the CCTV you already have.", to: "/#monitor-alert-analyse" },
  Solutions: { title: "Act before the queue grows", text: "See how queue limits help teams open a counter in time.", to: "/solutions/use-case/queue-occupancy" },
  Resources: { title: "Reading a store journey", text: "An illustrative walk through zones, paths and checkout.", to: "/case-studies/store-journey" },
  Company: { title: "Old cameras. New intelligence.", text: "Meet CAMVORY AI and browse the company presentation.", to: "/about" },
};

/** Same header on every page. In-page anchors resolve to the home page when used elsewhere. */
export function SiteHeader() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const a = (href = "") => (href.startsWith("#") && !home ? `/${href}` : href);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const close = () => {
    setOpen(null);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`camvory-site sc-chrome nv-shell${scrolled ? " is-scrolled" : ""}`}>
      <header
        className="site-header nv-bar"
        onPointerLeave={(event) => { if (event.pointerType === "mouse") setOpen(null); }}
        onKeyDown={(event) => { if (event.key === "Escape") setOpen(null); }}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}
      >
        <a className="wordmark" href={home ? "#top" : "/"} aria-label="CAMVORY AI home">
          <span>CAMVORY</span><span className="wordmark-ai">AI</span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMobileMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <nav className={`nv-nav${mobileMenuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navMenus.map((menu) => {
            const spot = spotlights[menu.label]!;
            const current = menu.groups.some((group) => group.links.some((link) => link.to === pathname));
            const expanded = open === menu.label;
            return (
              <div className={`nv-item${expanded ? " is-open" : ""}`} key={menu.label} onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(menu.label); }}>
                <button
                  type="button"
                  className={`nv-trigger${current ? " is-current" : ""}`}
                  aria-expanded={expanded}
                  onClick={(event) => {
                    const mouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
                    setOpen((value) => (value === menu.label && !mouse ? null : menu.label));
                  }}
                >
                  {menu.label}
                </button>
                <div className="nv-panel">
                  <div className="nv-columns">
                    {menu.groups.map((group) => (
                      <div className={`nv-group${group.links.length > 20 ? " is-huge" : group.links.length > 8 ? " is-long" : ""}`} key={group.title}>
                        <span className="nv-title">{group.title}</span>
                        <div className="nv-links">
                          {group.links.map((link) =>
                            link.to ? (
                              <Link key={link.label} to={link.to} onClick={close} aria-current={link.to === pathname ? "page" : undefined}>{link.label}</Link>
                            ) : (
                              <a key={link.label} href={a(link.href)} onClick={close}>{link.label}</a>
                            ),
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link className="nv-spot" to={spot.to} onClick={close}>
                    <strong>{spot.title}</strong>
                    <span>{spot.text}</span>
                  </Link>
                </div>
              </div>
            );
          })}
          <Link className={`nv-trigger${pathname === "/dashboard" ? " is-current" : ""}`} to="/dashboard" onClick={close}>Dashboard</Link>
        </nav>
        <Link className="header-cta" to="/contact">Book a demo</Link>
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
              <ul className="footer-badges" aria-label="Certifications and recognition">
            <li><img src="/badges/aws-partner.webp" alt="AWS Partner: Solution Provider" loading="lazy" /></li>
            <li><img src="/badges/g2-fastest-implementation.webp" alt="G2 Spring 2025: Fastest Implementation" loading="lazy" /></li>
            <li><img src="/badges/goodfirms-ai.webp" alt="Goodfirms: Top Artificial Intelligence Company" loading="lazy" /></li>
            <li><img src="/badges/iso-27001.webp" alt="ISO 27001 certified" loading="lazy" /></li>
            <li><img src="/badges/soc2-type2.jpg" alt="SOC 2 Type 2" loading="lazy" /></li>
          </ul>
            </div>
            <nav className="footer-col" aria-label="Platform">
              <h4>Platform</h4>
              <Link to="/about">About the company</Link>
              <Link to="/dashboard">Dashboard</Link>
              <a href={a("#positioning")}>Why CAMVORY</a>
              <a href={a("#platform")}>Capabilities</a>
              <Link to="/solutions/use-case/footfall-analytics">Use cases</Link>
              <a href={a("#approach")}>Our approach</a>
              <a href={a("#process")}>How it works</a>
              <Link to="/solutions/role/operations">By role</Link>
              <Link to="/industries">Industries</Link>
              <Link to="/faq">FAQ</Link>
            </nav>
            <nav className="footer-col" aria-label="Resources">
              <h4>Resources</h4>
              <Link to="/blog">Blog</Link>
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
              <a className="footer-hl" href="tel:+16473919901"><Phone size={15} aria-hidden="true" /> +1 647-391-9901</a>
              <span className="footer-co"><Building2 size={15} aria-hidden="true" /> CAMVORY AI INC.</span>
              <Link to="/contact"><Send size={15} aria-hidden="true" /> Send an enquiry</Link>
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
