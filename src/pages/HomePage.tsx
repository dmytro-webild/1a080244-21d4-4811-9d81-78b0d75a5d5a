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
          brand="Undertow Studio"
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
            title: "Undertow",
            description: "A web design studio crafting bespoke, kinetic websites people fall into."
          }}
          chapters={[
            {
              index: "01",
              title: "Every screen is a site we shipped.",
              description: "Watches, cars, coffee, safaris, luxury hotels. Every single one is live.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Scroll faster. The walls keep up.",
              description: "Dive in and the 3D screens spin with you. Reverse and they revolve back.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "At the bottom, there's room for one more.",
              description: "Yours.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scroll to dive"
          interactionHint="Hover to scatter · Drag to spin"
        />
      </div>

      {/* 02 MARQUEE ACCLAIM BADGES */}
      <div id="acclaim" data-webild-section="WavyMarquee" data-webild-section-id="WavyMarquee-1" data-section="marquee" className="py-10 border-y border-border/50 overflow-hidden bg-card/40">
        <WavyMarquee
          speed={70}
          items={[
            { text: "✦ 14x Awwwards Site of the Day" },
            { text: "✦ 60FPS Kinetic WebGL & Motion" },
            { text: "✦ FWA of the Month Winner" },
            { text: "✦ CSSDesignAwards Studio Gold" },
            { text: "✦ Custom Interactive Interfaces" },
            { text: "✦ High-Converting E-Commerce" },
            { text: "✦ Editorial Art Direction" },
            { text: "✦ Shopify Plus & Next.js Experts" },
          ]}
        />
      </div>

      {/* 03 SERVICES PARTICLE BENTO */}
      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Capabilities"
          title="What we build"
          description="One studio for everything your site needs: from visual identity and 3D interactions to high-conversion engineering."
          items={[
            {
              title: "Web design",
              description: "Sites that look like nobody else's. Art direction, bespoke spatial layouts, and fluid motion, designed screen by screen.",
              tags: [
                "Art direction",
                "UI design",
                "Motion"
              ],
              icon: "browser"
            },
            {
              title: "Development",
              description: "Fast, accessible builds on modern stacks. Custom shaders and WebGL animations that hold sixty frames per second.",
              tags: [
                "Next.js",
                "WebGL",
                "Headless CMS"
              ],
              icon: "code"
            },
            {
              title: "Brand identity",
              description: "Names, logos, bespoke type systems and color palettes that carry seamlessly from screen to print.",
              tags: [
                "Logo",
                "Visual system",
                "Guidelines"
              ],
              icon: "nib"
            },
            {
              title: "E-commerce",
              description: "Stores built to sell. Expressive product pages and tailored checkouts that transform casual browsers into buyers.",
              tags: [
                "Shopify",
                "Checkout",
                "Conversion"
              ],
              icon: "bag"
            },
            {
              title: "SEO & Growth",
              description: "Search optimization, analytics telemetry and steady experiment cycles so your site keeps earning after launch.",
              tags: [
                "SEO",
                "Analytics",
                "A/B testing"
              ],
              icon: "growth"
            }
          ]}
        />
      </div>

      {/* 04 SELECTED WORK CURVED REEL */}
      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Selected work"
          linkText="View case study"
          items={[
            {
              name: "Vauclair",
              category: "Watchmaker",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4",
              href: "#contact"
            },
            {
              name: "Showroom 911",
              category: "Car dealer",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4",
              href: "#contact"
            },
            {
              name: "Weeby",
              category: "Prebiotic soda",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4",
              href: "#contact"
            },
            {
              name: "Funkel",
              category: "Craft soda",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4",
              href: "#contact"
            },
            {
              name: "Solenne",
              category: "Seaside hotel",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4",
              href: "#contact"
            },
            {
              name: "Keel",
              category: "SaaS platform",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              href: "#contact"
            },
            {
              name: "Stack Shack",
              category: "Burger joint",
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
              <Sparkles className="w-3.5 h-3.5" /> Interactive Playground
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-normal tracking-tight">
              Throw our tech stack around.
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Every tool and technique we use is built for physical, tactile feedback. Drag, fling, and toss any pill below to test the physics engine in action.
            </p>
          </div>

          <div className="h-[360px] md:h-[480px] w-full rounded-2xl border border-border/70 bg-background/60 p-4 relative shadow-2xl">
            <ThrowableTagPile
              tags={[
                "WebGL Shaders",
                "60FPS Motion",
                "Next.js 15",
                "Tailwind CSS",
                "Three.js 3D",
                "GSAP Physics",
                "TypeScript Strict",
                "Shopify Hydrogen",
                "Sanity CMS",
                "A11y Standards",
                "Kinetic Type",
                "Interactive Reel",
                "Editorial UX",
                "Micro-Interactions",
                "Dark Mode Luxury",
                "Conversion Engine"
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
          title="Real outcomes for real brands"
          description="Craft is meaningless if it doesn't move business metrics. Here is what happens when founders partner with Undertow."
          textAnimation="slide-up"
          features={[
            {
              icon: TrendingUp,
              title: "Average increase in direct revenue and inquiries within 90 days of site launch.",
              stat: { value: 300, suffix: "%" }
            },
            {
              icon: Zap,
              title: "Maintained frame rate across complex WebGL interactions and 3D screen reels.",
              stat: { value: 60, suffix: "fps" }
            },
            {
              icon: Sparkles,
              title: "Lift in mobile & desktop signup conversions reported by client product teams.",
              stat: { value: 34, suffix: "%" }
            },
            {
              icon: Award,
              title: "International design accolades won by sites designed & developed in-house.",
              stat: { value: 14, suffix: "x" }
            }
          ]}
          primaryButton={{ text: "View all projects", href: "#work" }}
          secondaryButton={{ text: "Start a project", href: "#contact" }}
        />
      </div>

      {/* 07 METHODOLOGY / PROCESS SECTION */}
      <div id="process" data-webild-section="ProcessSection" data-webild-section-id="ProcessSection-1" data-section="features" className="py-24 md:py-36 border-t border-border/50">
        <div className="mx-auto w-[var(--container)] space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-accent">Methodology</span>
              <h2 className="text-3xl md:text-5xl font-heading font-normal tracking-tight">
                How we turn ideas into immersive web experiences.
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              No endless committees or generic templates. A focused 4-step studio pipeline designed to ship fast without sacrificing craft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: Compass,
                title: "Discovery & Concept",
                description: "We dive deep into your brand identity, business goals, and audience psychology to craft a distinctive visual narrative."
              },
              {
                step: "02",
                icon: Layers,
                title: "Kinetic Wireframes",
                description: "Before locking design static frames, we prototype motion, typography scale, and 3D layouts directly in code."
              },
              {
                step: "03",
                icon: Cpu,
                title: "Full-Stack Build",
                description: "Bespoke engineering with Next.js, WebGL, dynamic CMS fields, strict TypeScript, and flawless mobile responsiveness."
              },
              {
                step: "04",
                icon: Rocket,
                title: "Launch & Growth",
                description: "Performance optimization, domain handoff, telemetry setup, and continuous post-launch optimization."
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
          label="Transparent Engagement"
          priceLabel="Starting at"
          items={[
            {
              title: "Design Sprint",
              description: "A rapid 2-week transformation for high-priority landing pages or brand pivots.",
              price: "$4,500",
              period: "flat rate",
              features: [
                "1 flagship page design & build",
                "Custom kinetic typography",
                "Mobile & desktop responsiveness",
                "2 iterations rounds",
                "10-day turnaround"
              ],
              cta: { text: "Book a Sprint", href: "#contact" }
            },
            {
              title: "Complete Build",
              description: "Full end-to-end website design, 3D/WebGL animations, and CMS integration.",
              price: "$12,000",
              period: "flat rate",
              featured: true,
              features: [
                "Up to 8 custom page layouts",
                "Bespoke 3D / WebGL motion",
                "Headless CMS setup",
                "Full SEO & Analytics telemetry",
                "60-day post-launch warranty"
              ],
              cta: { text: "Start Complete Build", href: "#contact" }
            },
            {
              title: "Studio Retainer",
              description: "Continuous design & engineering partnership for scaling digital brands.",
              price: "$6,500",
              period: "/ month",
              features: [
                "Dedicated studio hours",
                "Monthly feature drops",
                "A/B testing & CRO experiments",
                "Priority Slack channel",
                "Cancel anytime"
              ],
              cta: { text: "Join Retainer", href: "#contact" }
            }
          ]}
        />
      </div>

      {/* 09 TESTIMONIALS DRAG CAROUSEL */}
      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial">
        <TestimonialDragCarousel
          label="Kind words"
          title="Clients, in their words"
          description="Founders and team leaders on what changed once their Undertow site went live."
          items={[
            {
              quote: "Undertow understood that a luxury watch is sold on microscopic detail. The website carries that exact precision, and inquiries from new international markets have nearly tripled.",
              name: "Julien Moreau",
              role: "Founder & CEO, Vauclair",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-smiling-man-with-beard-1600.webp",
              link: {
                text: "Read case study",
                href: "#work"
              }
            },
            {
              quote: "Our website finally feels like physically arriving at the coastal villa. Direct reservations outpace third-party agencies for the first time in our hotel's history.",
              name: "Elena Rossi",
              role: "Owner, Villa Solenne",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-woman-with-curly-hair-1600.webp",
              link: {
                text: "Read case study",
                href: "#work"
              }
            },
            {
              quote: "They shipped a complex SaaS marketing site on schedule, with a level of visual craft our engineering team still marvels at. Trial signups rose 34% in month one.",
              name: "Sophie Lang",
              role: "COO, Keel",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/businesswoman-happy-be-back-work-1600.webp",
              link: {
                text: "Read case study",
                href: "#work"
              }
            },
            {
              quote: "Buyers used to browse on their phone and drive to a local dealership. Now they reserve viewings straight from the supercar page. Showroom visits jumped 41%.",
              name: "Marcus Hale",
              role: "Managing Director, Showroom 911",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/side-view-smiley-man-working-desk-1600.webp",
              link: {
                text: "Read case study",
                href: "#work"
              }
            },
            {
              quote: "We came asking for a basic food menu site and left with a legendary brand identity. Delivery orders doubled in six weeks.",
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
            title: "Be our next success story.",
            text: "Tell us what you are building and let's craft something remarkable.",
            button: "Start a project",
            href: "#contact"
          }}
          dragText="Drag"
        />
      </div>

      {/* 10 CONTACT SPOTLIGHT ROOM */}
      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Contact"
          title="Contact us"
          description="Tell us about the site you want people to fall into. We review every inquiry and reply within 24 hours."
          email="hello@undertow.studio"
          cta={{
            text: "Start a project",
            href: "mailto:hello@undertow.studio"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="A dark concrete studio, an iMac on a lit steel desk in the middle of the room"
        />
      </div>
    </>
  );
}
