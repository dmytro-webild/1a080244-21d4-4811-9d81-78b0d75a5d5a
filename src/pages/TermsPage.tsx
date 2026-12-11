import AppearOnScroll from "@/components/animation/AppearOnScroll";
import { ArrowLeft, ShieldCheck, Mail, Globe, FileText, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const termsSections = [
  {
    id: "about-us",
    num: "01",
    title: "1. About Us",
    content: "Evlo Digital provides digital marketing, advertising, creative production, web development and consulting services.",
    details: [
      { label: "Website", value: "evlodigital.com", href: "https://evlodigital.com" },
      { label: "Email", value: "admin@evlodigital.com", href: "mailto:admin@evlodigital.com" },
    ],
  },
  {
    id: "services",
    num: "02",
    title: "2. Services",
    content: "Services include marketing, advertising, content creation, website development, analytics and consulting. Deliverables, timelines and fees are outlined in a separate proposal, invoice or written Service Agreement. If inconsistencies arise, the Service Agreement prevails.",
  },
  {
    id: "no-guarantee",
    num: "03",
    title: "3. No Guarantee of Results",
    content: "Marketing results are not guaranteed. Evlo Digital makes no promises regarding revenue, profit, ROAS, traffic, leads or sales. Services are provided on a best-efforts basis.",
  },
  {
    id: "client-responsibilities",
    num: "04",
    title: "4. Client Responsibilities",
    content: "Clients must provide accurate information, approve work promptly, hold rights to supplied materials and comply with applicable laws and platform policies. Delays may affect results, timelines and costs.",
  },
  {
    id: "fees-payment",
    num: "05",
    title: "5. Fees and Payment",
    content: "Fees are in AUD unless agreed otherwise. Invoices must be paid by the due date. Overdue payments may result in interest, suspended services or withheld deliverables.",
  },
  {
    id: "intellectual-property",
    num: "06",
    title: "6. Intellectual Property",
    content: "Evlo Digital retains ownership of its tools, templates, frameworks and processes. Clients retain ownership of supplied materials. Final deliverables transfer to clients upon full payment unless agreed otherwise. Evlo Digital may showcase non-confidential work in its portfolio and marketing.",
  },
  {
    id: "confidentiality",
    num: "07",
    title: "7. Confidentiality",
    content: "Both parties must protect confidential information unless disclosure is legally required or authorised. This obligation continues after termination.",
  },
  {
    id: "third-party-platforms",
    num: "08",
    title: "8. Third-Party Platforms",
    content: "Evlo Digital is not responsible for third-party outages, policy changes, account suspensions, bans or advertising costs, including those involving Meta, Google, Shopify and hosting providers. Third-party terms apply separately.",
  },
  {
    id: "limitation-liability",
    num: "09",
    title: "9. Limitation of Liability",
    content: "To the extent permitted by law, Evlo Digital excludes liability for indirect or consequential loss. Total liability is limited to fees paid during the three months preceding a claim. Australian Consumer Law rights are not excluded.",
  },
  {
    id: "indemnity",
    num: "10",
    title: "10. Indemnity",
    content: "Clients indemnify Evlo Digital against claims or losses arising from breaches of these Terms, supplied materials infringing third-party rights, or the client's business, products or services.",
  },
  {
    id: "termination",
    num: "11",
    title: "11. Termination",
    content: "Either party may terminate under the Service Agreement or immediately following a material breach. Outstanding fees remain payable upon termination.",
  },
  {
    id: "website-use",
    num: "12",
    title: "12. Website Use",
    content: "You must not misuse, disrupt, copy or scrape our Website or use it unlawfully. We may restrict access at our discretion.",
  },
  {
    id: "privacy",
    num: "13",
    title: "13. Privacy",
    content: "Website and service use is subject to our Privacy Policy, which explains how personal information is collected and used.",
  },
  {
    id: "force-majeure",
    num: "14",
    title: "14. Force Majeure",
    content: "Evlo Digital is not liable for delays caused by events beyond reasonable control, including natural disasters, internet outages or platform failures.",
  },
  {
    id: "governing-law",
    num: "15",
    title: "15. Governing Law",
    content: "These Terms are governed by Victorian, Australian law. Parties submit to the jurisdiction of Victorian courts.",
  },
  {
    id: "changes-terms",
    num: "16",
    title: "16. Changes to Terms",
    content: "We may update these Terms at any time. Changes take effect upon publication on our Website.",
  },
  {
    id: "contact",
    num: "17",
    title: "17. Contact",
    content: "For any inquiries or notice regarding these Terms, please contact Evlo Digital:",
    details: [
      { label: "Company", value: "Evlo Digital" },
      { label: "Website", value: "https://evlodigital.com", href: "https://evlodigital.com" },
      { label: "Email", value: "admin@evlodigital.com", href: "mailto:admin@evlodigital.com" },
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-32 w-full max-w-full overflow-x-clip">
      <div className="mx-auto w-[var(--container)] space-y-12">
        {/* Breadcrumb & Back Link */}
        <AppearOnScroll variant="slide-up" delay={0.05}>
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-accent transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 text-[11px] font-mono text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              Legal Document
            </div>
          </div>
        </AppearOnScroll>

        {/* Page Title & Preamble Header */}
        <AppearOnScroll variant="slide-up" delay={0.1}>
          <div className="rounded-2xl border border-border bg-card/40 p-6 md:p-10 backdrop-blur-sm relative overflow-hidden space-y-6">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <FileText className="w-48 h-48 text-accent" />
            </div>
            
            <div className="space-y-3 relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-mono text-accent border border-accent/20">
                Evlo Digital Legal Terms
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading tracking-tight text-foreground">
                Evlo Digital – Terms and Conditions
              </h1>
              <p className="text-xs font-mono text-muted-foreground">
                Last updated: 11th December 2026
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-accent/20 bg-accent/5 text-sm md:text-base text-foreground/90 leading-relaxed font-sans relative z-10">
              These Terms govern your use of <span className="font-semibold text-foreground">evlodigital.com</span> and services provided by <span className="font-semibold text-foreground">Evlo Digital</span>. By using our website or services, you agree to these Terms.
            </div>
          </div>
        </AppearOnScroll>

        {/* Main Content Grid: Sticky Sidebar TOC + Terms Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Quick Navigation */}
          <aside className="lg:col-span-4 sticky top-28 hidden lg:block">
            <AppearOnScroll variant="slide-up" delay={0.15}>
              <div className="rounded-2xl border border-border bg-card/50 p-5 space-y-4 max-h-[75vh] overflow-y-auto scrollbar-thin">
                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground pb-2 border-b border-border/60 flex items-center justify-between">
                  <span>Table of Contents</span>
                  <span className="text-[10px] text-accent font-semibold">{termsSections.length} Sections</span>
                </div>
                <nav className="space-y-1">
                  {termsSections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="group flex items-center justify-between py-1.5 px-2.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                    >
                      <span className="truncate pr-2">{sec.title}</span>
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-accent transition-opacity flex-shrink-0" />
                    </a>
                  ))}
                </nav>
              </div>
            </AppearOnScroll>
          </aside>

          {/* Sections List */}
          <main className="lg:col-span-8 space-y-6">
            {termsSections.map((sec, idx) => (
              <AppearOnScroll key={sec.id} variant="slide-up" delay={Math.min(0.05 * idx, 0.4)}>
                <article
                  id={sec.id}
                  className="rounded-2xl border border-border/80 bg-card/60 p-6 md:p-8 space-y-4 hover:border-border transition-colors relative group scroll-mt-28"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-border/40 pb-3">
                    <h2 className="text-xl sm:text-2xl font-heading text-foreground tracking-tight">
                      {sec.title}
                    </h2>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-accent">
                      {sec.num}
                    </span>
                  </div>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                    {sec.content}
                  </p>

                  {sec.details && sec.details.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
                      {sec.details.map((item) => (
                        <div
                          key={item.label + item.value}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/60 bg-background/60"
                        >
                          {item.label === "Email" ? (
                            <Mail className="w-3.5 h-3.5 text-accent" />
                          ) : item.label === "Website" ? (
                            <Globe className="w-3.5 h-3.5 text-accent" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          )}
                          <span className="text-muted-foreground">{item.label}:</span>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-foreground hover:text-accent transition-colors font-medium hover:underline"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <span className="text-foreground font-medium">{item.value}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </AppearOnScroll>
            ))}

            {/* Bottom Contact CTA Box */}
            <AppearOnScroll variant="slide-up" delay={0.3}>
              <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-card to-accent/10 p-6 md:p-8 space-y-4 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-heading text-foreground">Questions about our Terms?</h3>
                  <p className="text-xs text-muted-foreground">
                    Reach out to our administrative team directly for any legal inquiries or service agreements.
                  </p>
                </div>
                <a
                  href="mailto:admin@evlodigital.com"
                  className="btn-primary rounded-full text-xs font-mono whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" /> admin@evlodigital.com
                </a>
              </div>
            </AppearOnScroll>
          </main>
        </div>
      </div>
    </div>
  );
}
