import { useCallback, useEffect, useState } from "react";
import { useSiteForm } from "@/components/kit/submitForm";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, ShieldCheck, Sparkles, X, ChevronDown } from "lucide-react";

export type ContactModalProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

export default function ContactModal({ isOpen: externalIsOpen, onClose: externalOnClose }: ContactModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const form = useSiteForm();

  const isControlled = typeof externalIsOpen === "boolean";
  const isOpen = isControlled ? externalIsOpen : internalIsOpen;

  const handleClose = useCallback(() => {
    if (externalOnClose) {
      externalOnClose();
    } else {
      setInternalIsOpen(false);
    }
    if (window.location.hash === "#contact") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [externalOnClose]);

  useEffect(() => {
    const handleOpenEvent = () => setInternalIsOpen(true);
    const handleCloseEvent = () => handleClose();

    window.addEventListener("open-contact-modal", handleOpenEvent);
    window.addEventListener("close-contact-modal", handleCloseEvent);

    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        'a[href="#contact"], button[href="#contact"], [data-open-contact="true"]'
      );
      if (target) {
        e.preventDefault();
        setInternalIsOpen(true);
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === "#contact") {
        setInternalIsOpen(true);
      }
    };

    if (window.location.hash === "#contact") {
      setInternalIsOpen(true);
    }

    document.addEventListener("click", handleGlobalClick);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("open-contact-modal", handleOpenEvent);
      window.removeEventListener("close-contact-modal", handleCloseEvent);
      document.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [handleClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 bg-neutral-950 p-6 sm:p-8 md:p-10 text-white shadow-2xl backdrop-blur-2xl transition-all scale-100">
        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-8 mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-mono text-accent backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-accent" /> Start Your Evolution
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-normal tracking-tight text-white">
            Book a Call
          </h2>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
            Provide your details below to schedule your brand evolution consultation. We reply within 24 hours.
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={form.onSubmit} className="space-y-5">
          {form.honeypot}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="modal-name" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                Name <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                id="modal-name"
                name="name"
                required
                placeholder="e.g. Sarah Jenkins"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            {/* Mobile Number */}
            <div className="space-y-1.5">
              <label htmlFor="modal-mobile" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                Mobile Number <span className="text-accent">*</span>
              </label>
              <input
                type="tel"
                id="modal-mobile"
                name="mobile"
                required
                placeholder="e.g. +61 412 345 678"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            {/* Business Name */}
            <div className="space-y-1.5">
              <label htmlFor="modal-business" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                Business Name <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                id="modal-business"
                name="business_name"
                required
                placeholder="e.g. Acme Innovations Ltd"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="modal-email" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                Email Address <span className="text-accent">*</span>
              </label>
              <input
                type="email"
                id="modal-email"
                name="email"
                required
                placeholder="e.g. sarah@acme.com"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            {/* Service Interested In */}
            <div className="space-y-1.5">
              <label htmlFor="modal-service" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                Service Interested In <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <select
                  id="modal-service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full appearance-none rounded-xl border border-white/15 bg-neutral-900 px-4 py-2.5 pr-10 text-sm text-white backdrop-blur-md transition-all focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                >
                  <option value="" disabled className="bg-neutral-900 text-white/50">Select service option</option>
                  <option value="3D Animation Website Build" className="bg-neutral-900 text-white">3D Animation Website Build</option>
                  <option value="Revenue Accelerator" className="bg-neutral-900 text-white">Revenue Accelerator</option>
                  <option value="Evolving Digital Presence" className="bg-neutral-900 text-white">Evolving Digital Presence</option>
                  <option value="Custom Web Design & Development" className="bg-neutral-900 text-white">Custom Web Design & Development</option>
                  <option value="Lead Generation & Ads Campaign" className="bg-neutral-900 text-white">Lead Generation & Ads Campaign</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-1.5">
              <label htmlFor="modal-budget" className="block text-xs font-mono uppercase tracking-wider text-white/80">
                Budget <span className="text-accent">*</span>
              </label>
              <div className="relative">
                <select
                  id="modal-budget"
                  name="budget"
                  required
                  defaultValue=""
                  className="w-full appearance-none rounded-xl border border-white/15 bg-neutral-900 px-4 py-2.5 pr-10 text-sm text-white backdrop-blur-md transition-all focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                >
                  <option value="" disabled className="bg-neutral-900 text-white/50">Select budget range</option>
                  <option value="Under $5,000" className="bg-neutral-900 text-white">Under $5,000</option>
                  <option value="$5,000 - $15,000" className="bg-neutral-900 text-white">$5,000 - $15,000</option>
                  <option value="$15,000 - $30,000" className="bg-neutral-900 text-white">$15,000 - $30,000</option>
                  <option value="$30,000+" className="bg-neutral-900 text-white">$30,000+</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Optional Details */}
          <div className="space-y-1.5">
            <label htmlFor="modal-details" className="block text-xs font-mono uppercase tracking-wider text-white/80">
              Project Details / Goals <span className="text-white/40">(Optional)</span>
            </label>
            <textarea
              id="modal-details"
              name="details"
              rows={3}
              placeholder="Tell us about your business goals, target audience, or current online presence..."
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-accent focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-accent resize-none"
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
              className="w-full sm:w-auto rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.02] hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-accent/20"
            >
              {form.sending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                </>
              ) : (
                <>
                  Book a Call <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center gap-3 text-xs text-white/50 font-mono">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Confidential &amp; secure
              </span>
              <span>•</span>
              <span>24hr response time</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
