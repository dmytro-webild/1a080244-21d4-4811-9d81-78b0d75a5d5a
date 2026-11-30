import { useEffect, useRef } from "react";
import MarkerText from "@/components/kit/MarkerText";
import { useSiteForm } from "@/components/kit/submitForm";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Sparkles, ShieldCheck } from "lucide-react";

type ContactSpotlightRoomProps = {
  label: string;
  title: string;
  description: string;
  email: string;
  cta?: { text: string; href: string };
  roomSrc: string;
  roomAlt: string;
};

const SPOT_FLOOR = 0.3;
const SPOT_STOPS = [0, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.7, 1];
const SPOT_FOLLOW = 0.16;
const spotFactor = (t: number) => SPOT_FLOOR + (1 - SPOT_FLOOR) * Math.pow(1 - Math.min(1, t), 4);

const ContactSpotlightRoom = ({ label, title, description, email, roomSrc, roomAlt }: ContactSpotlightRoomProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const form = useSiteForm();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const room = new Image();
    room.decoding = "async";
    let dirty = true;
    room.onload = () => (dirty = true);
    room.src = roomSrc;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let spotOn = finePointer.matches;
    const onPointerType = () => {
      spotOn = finePointer.matches;
      dirty = true;
    };
    finePointer.addEventListener("change", onPointerType);

    let width = 1;
    let height = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const spot = { x: NaN, y: NaN };
    const aim = { x: NaN, y: NaN };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;
      const r = section.getBoundingClientRect();
      aim.x = e.clientX - r.left;
      aim.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(section);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const ratio = Math.min(3, (now - last) / (1000 / 60));
      last = now;
      if (!visible) return;

      if (Number.isNaN(spot.x)) {
        spot.x = width / 2;
        spot.y = height / 2;
      }
      if (!Number.isNaN(aim.x)) {
        const k = 1 - Math.pow(1 - SPOT_FOLLOW, ratio);
        const dx = (aim.x - spot.x) * k;
        const dy = (aim.y - spot.y) * k;
        spot.x += dx;
        spot.y += dy;
        if (spotOn && Math.abs(dx) + Math.abs(dy) > 0.01) dirty = true;
      }
      if (!dirty) return;
      dirty = false;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
      if (room.complete && room.naturalWidth > 0) {
        const s = Math.max(width / room.naturalWidth, height / room.naturalHeight);
        const w = room.naturalWidth * s;
        const h = room.naturalHeight * s;
        ctx.drawImage(room, (width - w) / 2, (height - h) / 2, w, h);
      }

      if (spotOn) {
        const reach = height;
        const shade = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        const glint = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        for (const t of SPOT_STOPS) {
          const v = Math.round(255 * spotFactor(t));
          shade.addColorStop(t, `rgb(${v},${v},${v})`);
          glint.addColorStop(t, `rgba(255,255,255,${(0.045 * Math.pow(1 - t, 2)).toFixed(4)})`);
        }
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = glint;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      finePointer.removeEventListener("change", onPointerType);
      ro.disconnect();
      io.disconnect();
    };
  }, [roomSrc]);

  return (
    <section ref={sectionRef} className="relative min-h-svh w-full overflow-hidden bg-black text-white py-20 md:py-32" aria-label={label}>
      <canvas ref={canvasRef} role="img" aria-label={roomAlt} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-mono text-white/90 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-accent" /> {label}
          </div>
          <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
            {title}
          </MarkerText>
          <p className="max-w-xl text-base text-white/70 md:text-lg">{description}</p>
        </div>

        {/* Contact Lead Form */}
        <div className="rounded-3xl border border-white/15 bg-black/60 p-6 md:p-10 backdrop-blur-xl shadow-2xl space-y-6">
          <form onSubmit={form.onSubmit} className="space-y-6">
            {form.honeypot}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                  Name <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Mobile Number */}
              <div className="space-y-2">
                <label htmlFor="mobile" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                  Mobile Number <span className="text-accent">*</span>
                </label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  required
                  placeholder="e.g. +44 7700 900077"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Business Name */}
              <div className="space-y-2">
                <label htmlFor="business_name" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                  Business Name <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  id="business_name"
                  name="business_name"
                  required
                  placeholder="e.g. Acme Innovations Ltd"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                  Email Address <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. sarah@acme.com"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Service Interested In */}
              <div className="space-y-2">
                <label htmlFor="service" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                  Service Interested In <span className="text-accent">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-white/15 bg-neutral-900/90 px-4 py-3 text-sm text-white backdrop-blur-md transition-all focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option value="" disabled className="bg-neutral-900 text-white/50">Select service focus</option>
                  <option value="Digital Presence Evolution" className="bg-neutral-900 text-white">Digital Presence Evolution</option>
                  <option value="Targeted Lead Generation" className="bg-neutral-900 text-white">Targeted Lead Generation</option>
                  <option value="Revenue Acceleration" className="bg-neutral-900 text-white">Revenue Acceleration</option>
                  <option value="Complete Growth Engine" className="bg-neutral-900 text-white">Complete Growth Engine</option>
                  <option value="Growth Retainer & SEO" className="bg-neutral-900 text-white">Growth Retainer & SEO</option>
                  <option value="Other / Bespoke Request" className="bg-neutral-900 text-white">Other / Bespoke Request</option>
                </select>
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label htmlFor="budget" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                  Budget <span className="text-accent">*</span>
                </label>
                <select
                  id="budget"
                  name="budget"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-white/15 bg-neutral-900/90 px-4 py-3 text-sm text-white backdrop-blur-md transition-all focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <option value="" disabled className="bg-neutral-900 text-white/50">Select budget range</option>
                  <option value="Under $5,000" className="bg-neutral-900 text-white">Under $5,000</option>
                  <option value="$5,000 - $15,000" className="bg-neutral-900 text-white">$5,000 - $15,000</option>
                  <option value="$15,000 - $30,000" className="bg-neutral-900 text-white">$15,000 - $30,000</option>
                  <option value="$30,000+" className="bg-neutral-900 text-white">$30,000+</option>
                </select>
              </div>
            </div>

            {/* Optional Details */}
            <div className="space-y-2">
              <label htmlFor="details" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                Project Details / Goals <span className="text-white/40">(Optional)</span>
              </label>
              <textarea
                id="details"
                name="details"
                rows={3}
                placeholder="Tell us about your business goals, target audience, or current online presence..."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent resize-none"
              />
            </div>

            {/* Status alerts */}
            {form.sent && (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300 text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                <div>
                  <p className="font-semibold">Details submitted successfully!</p>
                  <p className="text-xs text-emerald-300/80 mt-1">
                    Thank you. We have received your information and will contact you directly via phone/email to schedule your brand evolution consultation.
                  </p>
                </div>
              </div>
            )}

            {form.failed && (
              <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-300 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
                <div>
                  <p className="font-semibold">Unable to submit form</p>
                  <p className="text-xs text-rose-300/80 mt-1">
                    {form.error || "Please check your information and try again."}
                  </p>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="submit"
                disabled={form.sending}
                className="w-full sm:w-auto rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.02] hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-accent/20"
              >
                {form.sending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Evolve My Brand <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center gap-4 text-xs text-white/50 font-mono">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Confidential &amp; secure
                </span>
                <span>•</span>
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  Or email {email}
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSpotlightRoom;
