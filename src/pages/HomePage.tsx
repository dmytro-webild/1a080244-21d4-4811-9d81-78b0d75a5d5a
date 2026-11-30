import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import ServicesParticleBento from "@/components/sections/features/ServicesParticleBento";
import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";
import WavyMarquee from "@/components/showcase/WavyMarquee";
import ThrowableTagPile from "@/components/animation/ThrowableTagPile";
import FeaturesStatCards from "@/components/sections/features/FeaturesStatCards";
import PricingFlipTickets from "@/components/sections/pricing/PricingFlipTickets";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import { TrendingUp, Zap, Sparkles, Award, Compass, Layers, Cpu, Rocket } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* 01 HERO SECTION */}
      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero" className="contents" data-scene>
        <HeroScreenWell
          brand="Evlo Digital"
          screens={[
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/racing-driver.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/craft-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/saas-product.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/burger-restaurant.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/seaside-hotel.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/joes-coffee.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/le-cercle.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/rev-productions.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/kinimatic.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/ecommerce-dark.mp4"
          ]}
          intro={{
            title: "Evlo Digital",
            description: "The catalyst for professional growth. We evolve your online presence into a high-converting growth engine that captures targeted leads and scales revenue."
          }}
          chapters={[
            {
              index: "01",
              title: "Evolution isn't subtle. Your brand shouldn't be either.",
              description: "We rebuild your digital presence to dominate your market, engage decision makers, and convert traffic into qualified leads.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Targeted lead generation built into every pixel.",
              description: "Bespoke digital experiences engineered to attract high-value clients, accelerate revenue, and outshine your competitors.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "Ready to accelerate your revenue growth?",
              description: "Your digital evolution starts here.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scroll to explore"
          interactionHint="Hover to scatter · Drag to spin"
        />
      </div>

      {/* 02 MARQUEE ACCLAIM BADGES */}
      <div id="acclaim" data-webild-section="WavyMarquee" data-webild-section-id="WavyMarquee-1" data-section="marquee" className="py-10 border-y border-border/50 overflow-hidden bg-card/40">
        <WavyMarquee
          speed={70}
          items={[
            { text: "✦ Evolving Digital Presence" },
            { text: "✦ Targeted Lead Generation" },
            { text: "✦ Accelerated Revenue Growth" },
            { text: "✦ Catalyst for Professional Growth" },
            { text: "✦ Differentiate From Competitors" },
            { text: "✦ High-Converting Web Architecture" },
            { text: "✦ Strategic Market Positioning" },
            { text: "✦ Data-Driven Growth Telemetry" },
          ]}
        />
      </div>

      {/* 03 SERVICES PARTICLE BENTO */}
      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Capabilities"
          title="How we evolve your business"
          description="Full-spectrum digital evolution designed to elevate your brand authority, capture targeted leads, and maximize revenue growth."
          items={[
            {
              title: "Digital Presence Evolution",
              description: "Transform outdated sites into high-impact digital destinations that command respect and position you as an undisputed market leader.",
              tags: [
                "Visual Strategy",
                "Brand Elevation",
                "Market Authority"
              ],
              icon: "browser"
            },
            {
              title: "Targeted Lead Generation",
              description: "Friction-free lead funnels, high-intent landing pages, and smart capture flows engineered to turn qualified prospects into clients.",
              tags: [
                "Lead Funnels",
                "CRO Systems",
                "Pipeline Growth"
              ],
              icon: "growth"
            },
            {
              title: "Revenue Acceleration",
              description: "Transform traffic into measurable enterprise value. Optimized checkout paths, higher order values, and revenue telemetry.",
              tags: [
                "Revenue Strategy",
                "Conversion Flow",
                "ROI Tracking"
              ],
              icon: "code"
            },
            {
              title: "Competitive Differentiators",
              description: "Stand out sharply in crowded markets. We uncover your unique edge so competitors simply cannot compete for your target clients.",
              tags: [
                "Positioning",
                "Brand Distinction",
                "Competitive Edge"
              ],
              icon: "nib"
            },
            {
              title: "Growth Catalyst & SEO",
              description: "Search engine dominance, ultra-fast performance, and steady telemetry optimization cycles that drive sustainable revenue growth.",
              tags: [
                "SEO Dominance",
                "Performance Ops",
                "Scale Systems"
              ],
              icon: "bag"
            }
          ]}
        />
      </div>

      {/* 04 SELECTED WORK CURVED REEL */}
      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Selected Client Evolutions"
          linkText="View Case Study"
          items={[
            {
              name: "Vauclair",
              category: "Luxury Horology · +280% Lead Pipeline",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4",
              href: "#contact"
            },
            {
              name: "Showroom 911",
              category: "Automotive Retail · +190% Revenue Surge",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4",
              href: "#contact"
            },
            {
              name: "Weeby",
              category: "DTC Beverage · Competitive Differentiation",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4",
              href: "#contact"
            },
            {
              name: "Funkel",
              category: "Craft Beverage · Brand Presence Evolution",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4",
              href: "#contact"
            },
            {
              name: "Solenne",
              category: "Boutique Hotel · +310% Direct Bookings",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4",
              href: "#contact"
            },
            {
              name: "Keel",
              category: "Enterprise SaaS · +45% Lead Conversion",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              href: "#contact"
            },
            {
              name: "Stack Shack",
              category: "Hospitality Group · Local Market Dominance",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4",
              href: "#contact"
            }
          ]}
        />
      </div>

      {/* 05 INTERACTIVE PHYSICS PLAYGROUND */}
      <div id="playground" data-webild-section="ThrowableTagPile" data-webild-section-id="ThrowableTagPile-1" data-section="interactive" className="py-24 md:py-36 bg-card/30 border-y border-border/60">
        <div className="mx-auto w-[var(--container)] space-y-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1 text-xs font-mono text-accent">
              <Sparkles className="w-3.5 h-3.5" /> Growth Catalyst Engine
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-normal tracking-tight">
              The Evlo Digital Growth Ecosystem.
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Every tool, framework, and strategy in our stack is engineered for one goal: evolving your business, capturing targeted leads, and expanding your revenue.
            </p>
          </div>

          <div className="h-[360px] md:h-[480px] w-full rounded-2xl border border-border/70 bg-background/60 p-4 relative shadow-2xl">
            <ThrowableTagPile
              tags={[
                "Targeted Lead Gen",
                "Revenue Acceleration",
                "Digital Evolution",
                "Competitive Advantage",
                "High-Intent Funnels",
                "Brand Authority",
                "CRO Systems",
                "Professional Growth",
                "SEO Dominance",
                "Bespoke Engineering",
                "60FPS Motion",
                "Interactive UX",
                "Analytics Telemetry",
                "Market Distinction",
                "TypeScript Strict",
                "Growth Catalyst"
              ]}
              className="h-full"
            />
          </div>
        </div>
      </div>

      {/* 06 CLIENT IMPACT STAT CARDS */}
      <div id="impact" data-webild-section="FeaturesStatCards" data-webild-section-id="FeaturesStatCards-1" data-section="features">
        <FeaturesStatCards
          tag="Proven Impact"
          title="Empirical growth for ambitious brands"
          description="Evlo Digital acts as a catalyst for professional growth. Here is what happens when business leaders evolve their digital presence with us."
          textAnimation="slide-up"
          features={[
            {
              icon: TrendingUp,
              title: "Average increase in targeted lead inquiries within 90 days of launch.",
              stat: { value: 340, suffix: "%" }
            },
            {
              icon: Zap,
              title: "Average revenue growth driven by optimized web presence & funnels.",
              stat: { value: 195, suffix: "%" }
            },
            {
              icon: Sparkles,
              title: "Clients confirming clear competitive separation in their industry.",
              stat: { value: 98, suffix: "%" }
            },
            {
              icon: Award,
              title: "Average return on investment delivered through strategic positioning.",
              stat: { value: 4.8, suffix: "x" }
            }
          ]}
          primaryButton={{ text: "Explore Client Evolutions", href: "#work" }}
          secondaryButton={{ text: "Evolve Your Brand", href: "#contact" }}
        />
      </div>

      {/* 07 METHODOLOGY / PROCESS SECTION */}
      <div id="process" data-webild-section="ProcessSection" data-webild-section-id="ProcessSection-1" data-section="features" className="py-24 md:py-36 border-t border-border/50">
        <div className="mx-auto w-[var(--container)] space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-accent">Methodology</span>
              <h2 className="text-3xl md:text-5xl font-heading font-normal tracking-tight">
                How Evlo Digital fuels your digital evolution.
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              A structured 4-stage catalyst framework designed to elevate your online presence, attract target buyers, and scale revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: Compass,
                title: "Competitive Audit & Strategy",
                description: "We analyze your target market, buyer personas, and key competitors to pinpoint distinct positioning angles and growth opportunities."
              },
              {
                step: "02",
                icon: Layers,
                title: "Digital Presence Evolution",
                description: "We craft a premium visual identity and bespoke digital interface that commands authority and differentiates you from market rivals."
              },
              {
                step: "03",
                icon: Cpu,
                title: "Targeted Lead Architecture",
                description: "We engineer high-converting lead funnels, frictionless conversion flows, and automated CRM telemetry to capture qualified prospects."
              },
              {
                step: "04",
                icon: Rocket,
                title: "Revenue Scale & Launch",
                description: "We optimize performance, deploy search authority strategies, and continuously refine conversion paths for ongoing revenue growth."
              }
            ].map((item, idx) => (
              <AppearOnScroll key={item.step} delay={idx * 0.1}>
                <div className="group relative h-full rounded-2xl border border-border/70 bg-card p-6 md:p-8 space-y-6 hover:border-accent/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-muted-foreground">{item.step}</span>
                    <item.icon className="w-5 h-5 text-accent opacity-80 group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-heading font-normal text-foreground group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AppearOnScroll>
            ))}
          </div>
        </div>
      </div>

      {/* 08 PRICING FLIP TICKETS */}
      <div id="pricing" data-webild-section="PricingFlipTickets" data-webild-section-id="PricingFlipTickets-1" data-section="pricing" className="py-24 md:py-36 bg-card/20 border-t border-border/50">
        <PricingFlipTickets
          label="Strategic Investment"
          priceLabel="Starting at"
          items={[
            {
              title: "Evolution Sprint",
              description: "A rapid 2-week transformation designed to re-align your flagship touchpoint and convert traffic into leads.",
              price: "$4,800",
              period: "flat rate",
              features: [
                "1 flagship page evolution",
                "Targeted lead capture funnel",
                "Competitor separation audit",
                "Full mobile & desktop optimization",
                "10-day rapid delivery"
              ],
              cta: { text: "Book an Evolution Sprint", href: "#contact" }
            },
            {
              title: "Complete Growth Engine",
              description: "End-to-end digital presence evolution, bespoke brand positioning, lead architecture, and revenue optimization.",
              price: "$14,500",
              period: "flat rate",
              featured: true,
              features: [
                "Full digital presence evolution (up to 8 pages)",
                "Targeted lead generation system",
                "Competitive positioning framework",
                "Revenue & CRO analytics telemetry",
                "90-day growth warranty & support"
              ],
              cta: { text: "Start Complete Evolution", href: "#contact" }
            },
            {
              title: "Growth Retainer",
              description: "Continuous design, lead generation optimization, and growth engineering for scaling businesses.",
              price: "$7,200",
              period: "/ month",
              features: [
                "Dedicated Evlo Digital growth team",
                "Monthly CRO & lead funnels optimization",
                "Competitor tracking & market adaptation",
                "Priority Slack channel & growth reviews",
                "Flexible month-to-month agreement"
              ],
              cta: { text: "Join Growth Retainer", href: "#contact" }
            }
          ]}
        />
      </div>

      {/* 09 TESTIMONIALS DRAG CAROUSEL */}
      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial">
        <TestimonialDragCarousel
          label="Success Stories"
          title="Founders on their Evlo Digital evolution"
          description="Hear how business leaders used Evlo Digital to evolve their online presence, generate targeted leads, and achieve unprecedented revenue growth."
          items={[
            {
              quote: "Evlo Digital completely evolved our online presence. We went from blending in with our rivals to generating 280% more qualified leads in the first 90 days. They are a true catalyst for professional growth.",
              name: "Julien Moreau",
              role: "Founder & CEO, Vauclair",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-smiling-man-with-beard-1600.webp",
              link: {
                text: "View Case Study",
                href: "#work"
              }
            },
            {
              quote: "Our previous website was holding us back against larger competitors. Evlo Digital gave us a commanding digital presence that immediately drove a 310% increase in direct, high-margin revenue.",
              name: "Elena Rossi",
              role: "Owner, Villa Solenne",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-woman-with-curly-hair-1600.webp",
              link: {
                text: "View Case Study",
                href: "#work"
              }
            },
            {
              quote: "Evlo Digital acted as an invaluable growth partner. The lead architecture they built resulted in a 45% surge in enterprise trials within weeks of launch.",
              name: "Sophie Lang",
              role: "COO, Keel",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/businesswoman-happy-be-back-work-1600.webp",
              link: {
                text: "View Case Study",
                href: "#work"
              }
            },
            {
              quote: "Before working with Evlo Digital, prospects frequently compared us to low-cost alternatives. Evlo Digital redefined our positioning—we stand out clearly, and revenue has grown by 190%.",
              name: "Marcus Hale",
              role: "Managing Director, Showroom 911",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/side-view-smiley-man-working-desk-1600.webp",
              link: {
                text: "Read case study",
                href: "#work"
              }
            },
            {
              quote: "Evlo Digital transformed our business online. The targeted lead pipeline they created doubled our customer inquiries in six weeks, leaving our competitors scrambling to keep up.",
              name: "Ava Brennan",
              role: "Co-founder, Stack Shack",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/front-view-business-woman-suit-1600.webp",
              link: {
                text: "Read case study",
                href: "#work"
              }
            }
          ]}
          cta={{
            title: "Ready to evolve your business?",
            text: "Tell us about your goals and let's build an online presence that captures targeted leads and outshines competitors.",
            button: "Evolve Your Brand",
            href: "#contact"
          }}
          dragText="Drag"
        />
      </div>

      {/* 10 CONTACT SPOTLIGHT ROOM */}
      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Get In Touch"
          title="Start your digital evolution"
          description="Let's discuss how Evlo Digital can elevate your online presence, generate targeted leads, and drive revenue growth. We reply within 24 hours."
          email="hello@evlo.co"
          cta={{
            text: "Evolve Your Brand",
            href: "mailto:hello@evlo.co"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="A dark concrete studio, an iMac on a lit steel desk in the middle of the room"
        />
      </div>
    </>
  );
}
