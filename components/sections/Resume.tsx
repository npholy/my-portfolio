"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="resume" className="py-24 bg-[#0f0f0f] border-t border-b border-white/[0.07]" ref={ref}>
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column — Info */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] text-accent uppercase mb-5">
                <span className="w-6 h-px bg-accent" />
                Resume & Qualifications
              </div>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.03em] leading-[1.1] mb-6">
                Full technical
                <br />
                background.
              </h2>
              <p className="text-[0.95rem] text-ink-2 font-light leading-[1.85] mb-8 max-w-xl">
                Complete overview of my full-stack software engineering experience, backend development expertise, technical certifications, and professional development. Includes authentication systems implementation, database architecture projects, and comprehensive project portfolio.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { title: "ALX Software Engineering", desc: "Full-stack development, backend engineering, REST API development, Git/GitHub." },
                { title: "B.Sc. CSE Coursework", desc: "Software engineering, database systems, data structures, OOP, networks." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="bg-[#0a0a0a] border border-white/[0.06] p-5 rounded-sm"
                >
                  <h4 className="font-display font-bold text-[0.9rem] tracking-tight text-ink mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-ink-2 font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column — Download Action Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-full max-w-[360px] bg-[#0a0a0a] border border-white/[0.07] p-8 hover:border-accent/40 hover:shadow-[0_0_24px_rgba(0,136,255,0.15)] transition-all duration-300 rounded-sm overflow-hidden text-center relative group"
            >
              {/* Accent top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-16 h-16 mx-auto mb-6 bg-accent/10 border border-accent/20 rounded-sm flex items-center justify-center text-accent">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <polyline points="9 15 12 18 15 15" />
                </svg>
              </div>

              <h3 className="font-display font-bold text-lg tracking-tight mb-2 text-ink">
                Curriculum Vitae
              </h3>
              <p className="text-xs text-ink-3 font-light leading-relaxed mb-6">
                PDF format · Updated June 2026
              </p>

              <a
                href="/resume/Folikia's Resume F.pdf"
                download="Folikia_Nigussie_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 font-mono text-[0.8rem] tracking-[0.05em] px-6 py-3.5 bg-accent text-white rounded-sm hover:bg-accent-light transition-all duration-200"
              >
                Download Resume
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
