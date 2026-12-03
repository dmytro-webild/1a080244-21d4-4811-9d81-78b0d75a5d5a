import { useEffect, useRef } from "react";
import MarkerText from "@/components/kit/MarkerText";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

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

const ContactSpotlightRoom = ({ label, title, description, email, cta, roomSrc, roomAlt }: ContactSpotlightRoomProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    <section ref={sectionRef} className="relative min-h-svh w-full overflow-hidden bg-background text-white py-20 md:py-32" aria-label={label}>
      <canvas ref={canvasRef} role="img" aria-label={roomAlt} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-background/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/80 to-transparent" />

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

        {/* Contact Lead CTA Box */}
        <div className="rounded-3xl border border-white/15 bg-card/80 p-8 sm:p-12 backdrop-blur-xl shadow-2xl text-center space-y-8 flex flex-col items-center">
          <div className="space-y-3 max-w-xl">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-normal text-white">
              Ready to evolve your business &amp; generate targeted leads?
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Click below to request a tailored consultation with our strategy team. Tell us about your goals, budget, and timeline.
            </p>
          </div>

          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
            className="rounded-full bg-primary px-8 sm:px-10 py-4 text-sm sm:text-base font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.03] hover:bg-primary/90 flex items-center justify-center gap-3 cursor-pointer shadow-xl shadow-accent/20"
          >
            {cta?.text || "Book a Call"} <ArrowRight className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-white/50 font-mono pt-6 border-t border-white/10 w-full">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-accent" /> Confidential &amp; secure
            </span>
            <span>•</span>
            <span>24hr response time</span>
            <span>•</span>
            <a href={`mailto:${email}`} className="hover:text-white transition-colors">
              Email: {email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSpotlightRoom;
