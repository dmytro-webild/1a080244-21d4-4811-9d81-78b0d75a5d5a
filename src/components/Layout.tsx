import { Outlet } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import ContactModal from "@/components/sections/contact/ContactModal";
import { ArrowUpRight, Globe } from "lucide-react";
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

  const copyEmail = () => {
    navigator.clipboard.writeText("hello@evlo.co");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground selection:bg-accent selection:text-white">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="Evlo Digital"
          navItems={[
            { name: "Services", href: "#services" },
            { name: "Work", href: "#work" },
            { name: "Growth Stack", href: "#playground" },
            { name: "Impact", href: "#impact" },
            { name: "Methodology", href: "#process" },
            { name: "Pricing", href: "#pricing" },
            { name: "Contact", href: "#contact" },
          ]}
          primaryButton={{ text: "Evolve My Brand", href: "#contact" }}
        />
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer data-section="footer" className="border-t border-border bg-card/60 pt-20 pb-12 text-card-foreground">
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
            <div className="flex items-center gap-4">
              <button
                onClick={copyEmail}
                className="btn-secondary rounded-full text-xs font-mono"
              >
                {copied ? "Copied to clipboard!" : "Copy: hello@evlo.co"}
              </button>
              <a href="#contact" className="btn-primary rounded-full">
                Evolve My Brand <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Timezones bar */}
          <div className="flex flex-wrap items-center justify-between gap-6 py-4 px-6 rounded-2xl bg-background/50 border border-border/50">
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
              <Globe className="w-3.5 h-3.5 text-accent" /> Global Presence
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <DigitalClock timeZone="Europe/London" label="London" />
              <DigitalClock timeZone="Europe/Paris" label="Paris" />
              <DigitalClock timeZone="America/New_York" label="New York" />
              <DigitalClock timeZone="Asia/Tokyo" label="Tokyo" />
            </div>
          </div>

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="space-y-4 md:col-span-1">
              <h3 className="text-2xl font-heading tracking-tight text-foreground">Evlo Digital</h3>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                A catalyst for professional growth. We evolve business presence online, capture targeted leads, and drive accelerated revenue for market leaders.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Navigation</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
                <li><a href="#work" className="hover:text-accent transition-colors">Selected Work</a></li>
                <li><a href="#playground" className="hover:text-accent transition-colors">Growth Stack</a></li>
                <li><a href="#impact" className="hover:text-accent transition-colors">Client Impact</a></li>
                <li><a href="#process" className="hover:text-accent transition-colors">Methodology</a></li>
                <li><a href="#pricing" className="hover:text-accent transition-colors">Pricing &amp; Plans</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Core Focus</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>Digital Presence Evolution</li>
                <li>Targeted Lead Generation</li>
                <li>Revenue Acceleration</li>
                <li>Competitive Differentiators</li>
                <li>High-Converting Web Architecture</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Proven Growth</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                340% Avg Lead Increase · 2.8x Revenue Growth · 100% Market Differentiation
              </p>
              <div className="flex items-center gap-3">
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border text-xs hover:border-accent hover:text-accent transition-colors">
                  X (Twitter)
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border text-xs hover:border-accent hover:text-accent transition-colors">
                  Instagram
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border text-xs hover:border-accent hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/40 text-xs text-muted-foreground font-mono">
            <div>© 2026 Evlo Digital Agency Ltd. All rights reserved.</div>
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Engagement</span>
              <a href="#hero" className="hover:text-accent transition-colors flex items-center gap-1">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ContactModal />
    </div>
  );
}

