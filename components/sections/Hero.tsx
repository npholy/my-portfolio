"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

const stats = [
  { num: "4+", label: "Production Projects" },
  { num: "3+", label: "Backend Systems" },
  { num: "ALX", label: "SE Graduate" },
];

export default function Hero() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!gridRef.current) return;
      const x = (e.clientX / window.innerWidth) * 20 - 10;
      const y = (e.clientY / window.innerHeight) * 20 - 10;
      gridRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Animated grid background */}
      <div
        ref={gridRef}
        className="absolute inset-0 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,136,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,136,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Orb */}
      <div
        className="absolute top-1/4 right-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,136,255,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1100px] mx-auto px-8 py-20">
        {/* Tag */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-accent border border-accent/20 bg-accent/10 px-4 py-1.5 rounded-sm mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Backend Engineer · Adama, Ethiopia
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="show"
          className="font-display font-extrabold leading-[1.05] tracking-[-0.03em] mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          Building scalable
          <br />
          <span className="text-ink/50">backend systems</span>
          <br />
          <span className="text-accent">for real impact.</span>
        </motion.h1>

        {/* Bio */}
        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="show"
          className="max-w-[520px] text-base text-ink-2 font-light leading-[1.85] mb-10"
        >
          I design and build the infrastructure that powers reliable digital
          products — from authentication systems and API architectures to
          AI-assisted platforms that solve real-world problems at scale.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate="show"
          className="flex gap-4 flex-wrap mb-16"
        >
          <button
            type="button"
            onClick={() => scrollToSection("#projects")}
            className="inline-flex items-center gap-2 font-mono text-[0.825rem] tracking-[0.05em] px-7 py-3 bg-accent text-white rounded-sm hover:bg-accent-light transition-all duration-200 hover:-translate-y-px"
          >
            View Projects
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="inline-flex items-center gap-2 font-mono text-[0.825rem] tracking-[0.05em] px-7 py-3 bg-transparent text-ink-2 border border-white/[0.12] rounded-sm hover:text-ink hover:border-white/20 transition-all duration-200"
          >
            Let&apos;s connect
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp}
          custom={4}
          initial="hidden"
          animate="show"
          className="flex gap-12 flex-wrap"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display font-bold text-[1.75rem] tracking-[-0.03em] text-ink">
                {s.num.replace(/(\+|\.)/, "")}
                <span className="text-accent">
                  {s.num.includes("+") ? "+" : s.num.includes(".") ? "." : ""}
                </span>
              </div>
              <div className="font-mono text-[0.68rem] tracking-[0.12em] text-ink-3 mt-0.5 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[0.65rem] tracking-[0.2em] text-ink-3 uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-ink-3 to-transparent" />
      </motion.div>
    </section>
  );
}