"use client";

import Navbar from "@/components/ui/Navbar";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Philosophy from "@/components/sections/Philosophy";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useRef, type ComponentType } from "react";

const EMAIL = "nigussiefolikia@gmail.com";
const MAILTO = `mailto:${EMAIL}`;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.08,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

function Github({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0112 6.8a9.6 9.6 0 012.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
    </svg>
  );
}

function Linkedin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 17H6.5v-7H9v7zm-1.25-8.4a1.35 1.35 0 110-2.7 1.35 1.35 0 010 2.7zM18 17h-2.5v-3.5c0-1.1-.9-2-2-2s-2 .9-2 2V17H9v-7h2.5v1.1C12 9.8 13 9 14.25 9 16.35 9 18 10.65 18 12.75V17z" />
    </svg>
  );
}

const socialLinks: {
  label: string;
  href: string;
  external: boolean;
  icon: ComponentType<{ className?: string }>;
}[] = [
    { label: "GitHub", href: "https://github.com/npholy", external: true, icon: Github },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/folikia-nigussie/",
      external: true,
      icon: Linkedin,
    },
    { label: "Email", href: MAILTO, external: false, icon: Mail },
  ];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] text-accent uppercase mb-5">
      <span className="w-6 h-px bg-accent" />
      {children}
    </div>
  );
}

function AnimatedSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-bg text-ink bg-[radial-gradient(ellipse_at_top_right,rgba(0,136,255,0.08),transparent_50%)]">
        {/* Hero */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center overflow-hidden px-6 sm:px-8"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,136,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,136,255,0.03) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              maskImage:
                "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
            }}
          />
          <div
            className="absolute top-1/4 right-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(0,136,255,0.07) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 w-full max-w-[1100px] mx-auto py-24">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4"
            >
              <p className="font-display font-bold text-xl sm:text-2xl tracking-tight">
                Folikia Nigussie
              </p>
              <button
                type="button"
                onClick={() => {
                  const el = document.querySelector('#contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-accent hover:text-accent-light transition-colors w-fit cursor-pointer"
              >
                Get in touch →
              </button>
            </motion.div>

            <motion.p
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-[#888888] border border-border px-3 py-1.5 rounded-sm mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Full-Stack Software Engineer · Adama, Ethiopia
            </motion.p>

            <motion.h1
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate="show"
              className="font-display font-extrabold leading-[1.08] tracking-[-0.03em] mb-6 max-w-4xl"
              style={{ fontSize: "clamp(2rem, 5.5vw, 3.75rem)" }}
            >
              Building scalable{" "}
              <span className="text-[#888888]">web applications</span>{" "}
              <span className="text-accent">with backend expertise.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate="show"
              className="max-w-[560px] text-base sm:text-lg text-[#888888] font-light leading-[1.85] mb-10"
            >
              Full-Stack Software Engineer specializing in backend development, RESTful
              API design, authentication systems, and database architecture. I build secure,
              scalable web applications that solve real-world problems.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-4 mb-12"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 bg-accent text-white hover:bg-accent-light border border-transparent font-mono text-sm tracking-wide px-7 py-3 rounded-sm transition-all duration-200 hover:-translate-y-px"
              >
                View Projects
                <ArrowRight className="size-4" />
              </a>
              <a
                href={MAILTO}
                className="inline-flex items-center justify-center gap-2 font-mono text-sm tracking-wide px-7 py-3 rounded-sm text-ink-2 border border-border bg-transparent hover:text-ink hover:border-white/20 transition-all duration-200"
              >
                Let&apos;s connect
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={5}
              initial="hidden"
              animate="show"
              className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-8 font-mono text-sm text-[#888888]"
            >
              <span>
                <strong className="text-ink font-display text-lg">4+</strong> Production Projects
              </span>
              <span className="hidden sm:inline text-[#888888]">•</span>
              <span>
                <strong className="text-ink font-display text-lg">3+</strong> Backend Systems
              </span>
              <span className="hidden sm:inline text-[#888888]">•</span>
              <span>
                <strong className="text-ink font-display text-lg">ALX</strong> SE Graduate
              </span>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <About />

        {/* Projects */}
        <Projects />

        {/* Philosophy */}
        <Philosophy />

        {/* Skills badges */}
        <section id="skills" className="py-24 border-t border-border px-6 sm:px-8 bg-bg-2">
          <div className="max-w-[1100px] mx-auto">
            <AnimatedSection>
              <SectionLabel>Skills</SectionLabel>
              <h2 className="font-display font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight mb-10">
                Technical stack
              </h2>
            </AnimatedSection>

            <Skills />
          </div>
        </section>

        {/* Experience */}
        <Experience />

        {/* Resume */}
        <Resume />

        {/* Contact */}
        <Contact />

        {/* Footer */}
        <footer className="border-t border-border py-12 px-6 sm:px-8">
          <div className="max-w-[1100px] mx-auto flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display font-bold text-lg mb-1">Folikia Nigussie</p>
              <p className="font-mono text-xs tracking-widest text-[#888888]">
                © 2025 · Backend Engineer · Adama, Ethiopia
              </p>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    aria-label={link.label}
                    title={link.label}
                    className="relative z-10 pointer-events-auto inline-flex items-center justify-center size-10 border border-border rounded-sm text-[#888888] hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-colors duration-200 no-underline"
                  >
                    <Icon className="size-4 h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
