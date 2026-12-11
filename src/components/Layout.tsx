import { Outlet, Link } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import ContactModal from "@/components/sections/contact/ContactModal";
import { ArrowUp, ArrowUpRight, Globe } from "lucide-react";
import { useEffect, useState } from "react";

function DigitalClock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setTime(formatted);
      } catch {
        setTime("--:--");
      }
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [timeZone]);

  return (
    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
      <span className="text-foreground/80 font-medium">{label}</span>
      <span className="text-accent">{time}</span>
    </div>
  );
}

export default function Layout() {
  const [copied, setCopied] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("admin@evlodigital.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground selection:bg-accent selection:text-white w-full max-w-full overflow-x-clip">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="Evlo Digital"
          navItems={[
            { name: "Services", href: "/#services" },
            { name: "Growth Stack", href: "/#playground" },
            { name: "Impact", href: "/#impact" },
            { name: "Methodology", href: "/#process" },
            { name: "Contact", href: "/#contact" },
          ]}
          primaryButton={{ text: "Evolve My Brand", href: "/#contact" }}
        />
      </header>

      <main className="flex-grow w-full max-w-full overflow-x-clip">
        <Outlet />
      </main>

      <footer data-section="footer" className="border-t border-border bg-card/60 pt-20 pb-12 text-card-foreground w-full max-w-full overflow-hidden">
        <div className="mx-auto w-[var(--container)] space-y-16">
          {/* Top Banner */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-12 border-b border-border/60">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-mono text-accent mb-4 border border-accent/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Now accepting clients for Q1 / Q2 growth sprints
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-normal tracking-tight text-foreground">
                Ready to evolve your business &amp; outshine competitors?
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <button
                onClick={copyEmail}
                className="btn-secondary rounded-full text-xs font-mono max-w-full truncate"
              >
                {copied ? "Copied to clipboard!" : "Copy: admin@evlodigital.com"}
              </button>
              <a href="#contact" className="btn-primary rounded-full">
                Evolve My Brand <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Timezones bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 px-4 sm:px-6 rounded-2xl bg-background/50 border border-border/50 w-full overflow-hidden">
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
              <Globe className="w-3.5 h-3.5 text-accent" /> Global Presence
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <DigitalClock timeZone="Europe/London" label="London" />
              <DigitalClock timeZone="Europe/Paris" label="Paris" />
              <DigitalClock timeZone="America/New_York" label="New York" />
              <DigitalClock timeZone="Asia/Tokyo" label="Tokyo" />
              <DigitalClock timeZone="Australia/Melbourne" label="Melbourne, AU" />
            </div>
          </div>

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="space-y-4 md:col-span-1">
              <h3 className="text-2xl font-heading tracking-tight text-foreground">Evlo Digital</h3>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                A catalyst for professional growth. We evolve business presence online, capture targeted leads, and drive accelerated revenue for market leaders.
              </p>
              <p className="text-xs font-mono text-accent">
                <a href="mailto:admin@evlodigital.com" className="hover:underline">admin@evlodigital.com</a>
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Navigation</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="/#services" className="hover:text-accent transition-colors">Services</a></li>
                <li><a href="/#playground" className="hover:text-accent transition-colors">Growth Stack</a></li>
                <li><a href="/#impact" className="hover:text-accent transition-colors">Client Impact</a></li>
                <li><a href="/#process" className="hover:text-accent transition-colors">Methodology</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Core Focus</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>Evolving Digital Presence</li>
                <li>3D Animation Website Build</li>
                <li>Revenue Accelerator</li>
                <li>Meta Ads & Google Ads</li>
                <li>Search Engine Optimization (SEO)</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Proven Growth</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                340% Avg Lead Increase · 2.8x Revenue Growth · 100% Market Differentiation
              </p>
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/evlo.digital" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border text-xs hover:border-accent hover:text-accent transition-colors">
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/40 text-xs text-muted-foreground font-mono">
            <div>© 2026 Evlo Digital Agency Ltd. All rights reserved.</div>
            <div className="flex items-center gap-6">
              <Link to="/terms" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-accent transition-colors">Terms &amp; Conditions</Link>
              <button
                type="button"
                onClick={scrollToTop}
                className="hover:text-accent transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 text-xs font-mono text-muted-foreground"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-card/80 text-foreground shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-accent hover:text-white hover:border-accent hover:scale-110 active:scale-95 cursor-pointer ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <ContactModal />
    </div>
  );
}

