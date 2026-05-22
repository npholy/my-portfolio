"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "HTML / CSS"],
  },
  {
    title: "Frameworks & Runtime",
    skills: ["Django", "Next.js", "Node.js", "Prisma"],
  },
  {
    title: "Data & Infrastructure",
    skills: ["PostgreSQL", "REST APIs", "JWT Auth", "Git / GitHub"],
  },
  {
    title: "Engineering Concepts",
    skills: ["MVC Architecture", "API-First Design", "TDD", "CRUD Systems"],
  },
];

const meta = [
  { label: "Location", value: "Adama, Ethiopia" },
  { label: "Education", value: "B.Sc. CSE · ASTU · 2027" },
  { label: "Focus", value: "Backend · APIs · Scalable Systems" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] text-accent uppercase mb-5">
      <span className="w-6 h-px bg-accent" />
      {children}
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  return (
    <section id="about" className="py-24">
      <div className="max-w-[1100px] mx-auto px-8">
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
        >
          {/* Left — bio */}
          <div>
            <motion.div variants={item}>
              <SectionLabel>About</SectionLabel>
            </motion.div>
            <motion.h2
              variants={item}
              className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.03em] leading-[1.1] mb-8"
            >
              Engineer first.
              <br />
              Architect by thinking.
            </motion.h2>
            <motion.p
              variants={item}
              className="text-ink-2 font-light leading-[1.9] mb-5"
            >
              Backend Engineer focused on building scalable, intelligent, and
              user-centered digital systems. Passionate about backend
              architecture, AI-assisted platforms, and solving real-world
              problems through technology.
            </motion.p>
            <motion.p
              variants={item}
              className="text-ink-2 font-light leading-[1.9] mb-8"
            >
              Experienced in developing modern web applications using Django,
              Next.js, Prisma, PostgreSQL, and API-driven architectures — with a
              strong emphasis on clean engineering, performance, and impactful
              product design.
            </motion.p>

            <motion.div
              variants={item}
              className="inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.06em] text-ink-2 bg-bg-3 border border-white/[0.12] px-4 py-2 rounded-sm mb-8"
            >
              <span className="text-accent text-[0.6rem]">✦</span>
              Graduate — ALX Software Engineering Program
            </motion.div>

            <motion.div variants={item} className="flex flex-col gap-3 mt-2">
              {meta.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center gap-3 font-mono text-[0.8rem] text-ink-2"
                >
                  <span className="text-ink-3 min-w-[80px]">{m.label}</span>
                  <span>{m.value}</span>
                </div>
              ))}
              <div className="flex items-center gap-3 font-mono text-[0.8rem] text-ink-2">
                <span className="text-ink-3 min-w-[80px]">Email</span>
                <a
                  href="mailto:nigussiefolikia@gmail.com"
                  className="text-accent hover:text-accent-light transition-colors"
                >
                  nigussiefolikia@gmail.com
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right — skills */}
          <div>
            <motion.div variants={item}>
              <SectionLabel>Technical Stack</SectionLabel>
            </motion.div>
            <div className="flex flex-col gap-7">
              {skillCategories.map((cat) => (
                <motion.div key={cat.title} variants={item}>
                  <p className="font-mono text-[0.68rem] tracking-[0.12em] text-ink-3 uppercase mb-3">
                    {cat.title}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-[0.75rem] tracking-[0.02em] px-3 py-1.5 bg-bg-3 border border-white/[0.07] rounded-sm text-ink-2 hover:border-accent hover:text-accent transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}