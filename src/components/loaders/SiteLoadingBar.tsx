"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

interface SiteLoadingBarProps {
  brand?: string;
  onComplete?: () => void;
  duration?: number; // duration in seconds for progress to reach 100%
}

export default function SiteLoadingBar({
  brand = "Evlo Digital",
  onComplete,
  duration = 2.0,
}: SiteLoadingBarProps) {
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Lock scroll during loading bar sequence
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    const durationMs = duration * 1000;

    let animationFrameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(100, Math.round((elapsed / durationMs) * 100));

      // Ease out cubic for a smooth, natural left-to-right bar movement
      const normalizedTime = Math.min(1, elapsed / durationMs);
      const easedProgress = Math.min(
        100,
        Math.round((1 - Math.pow(1 - normalizedTime, 3)) * 100)
      );

      setProgress(easedProgress);

      if (rawProgress < 100) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        setIsCompleted(true);
        // Once 100% full, hold briefly then execute exit curtain transition to landing page
        setTimeout(() => {
          setIsDone(true);
          document.body.style.overflow = "";
          if (onComplete) onComplete();
        }, 350);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.body.style.overflow = "";
    };
  }, [duration, onComplete]);

  // Telemetry status text that updates dynamically as bar progresses left to right
  const getStatusLabel = (pct: number) => {
    if (pct < 30) return "Initializing digital growth engine...";
    if (pct < 65) return "Loading 3D interactive assets...";
    if (pct < 95) return "Preparing your digital evolution...";
    return "Ready to evolve";
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="site-loading-screen"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            opacity: 0.98,
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-between bg-black text-white p-6 md:p-12 select-none overflow-hidden"
          role="status"
          aria-label={`Loading ${brand}`}
        >
          {/* Vignette Background Layer */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,2,6,0.85)_100%)]" />

          {/* Background Micro Grid Pattern */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.06)_1px,transparent_1.5px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

          {/* Top Header Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full flex items-center justify-between max-w-5xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono text-white/80 backdrop-blur-md uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
              <span>Digital Presence Evolution</span>
            </div>
            <div className="text-xs font-mono text-accent tracking-[0.2em] uppercase font-medium">
              EST. 2026
            </div>
          </motion.div>

          {/* Main Central Content */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-2xl mx-auto space-y-8 my-auto">
            {/* Brand Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-center space-y-3"
            >
              <h1 className="text-platinum font-(family-name:--font-heading) text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-tight [filter:drop-shadow(0_10px_35px_rgba(0,0,0,0.8))]">
                {brand}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-white/60 tracking-[0.25em] uppercase">
                Revenue Accelerator &amp; Web Development
              </p>
            </motion.div>

            {/* Left-to-Right Loading Bar Section */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full space-y-3.5 max-w-xl"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white/60 tracking-wider uppercase transition-all duration-300">
                  {getStatusLabel(progress)}
                </span>
                <span className="text-accent font-semibold text-sm sm:text-base tabular-nums">
                  {progress}%
                </span>
              </div>

              {/* Loading Bar Track */}
              <div className="relative w-full h-2.5 sm:h-3 rounded-full bg-white/[0.05] border border-white/15 p-[2px] overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                {/* Progress fill bar moving left to right */}
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent/60 via-accent to-white transition-all duration-75 ease-out relative shadow-[0_0_15px_rgba(47,123,255,0.6)]"
                  style={{ width: `${progress}%` }}
                >
                  {/* Glowing leading tip */}
                  <div className="absolute top-0 bottom-0 right-0 w-3 bg-white rounded-r-full shadow-[0_0_10px_#fff,0_0_20px_var(--color-accent)] animate-pulse" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Telemetry Footer */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-3 max-w-5xl mx-auto text-[11px] font-mono text-white/40 border-t border-white/10 pt-4 tracking-wider uppercase"
          >
            <span>Targeted Lead Generation &amp; 3D Motion</span>
            <span className="text-white/70 font-medium">
              {isCompleted ? "Bar Full · Revealing Landing Page..." : "Loading Experience..."}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
