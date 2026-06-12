"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Project {
  num: string;
  name: string;
  tagline: string;
  tech: string[];
  github: string;
}

const projects: Project[] = [
  {
    num: "01",
    name: "Kuriftu AI",
    tagline: "AI-powered cultural exploration platform designed to help users discover Ethiopian destinations, cultural experiences, and tourism opportunities with intelligent recommendation features and personalized insights.",
    tech: ["Next.js", "AI Integration", "JavaScript", "PostgreSQL"],
    github: "https://github.com/mosisafeyissa/Kuriftu-AI-Cultural-Exploration-Platform",
  },
  {
    num: "02",
    name: "Smart Emergency Response System",
    tagline: "Platform focused on improving emergency response coordination and public safety with location-aware functionalities supporting rapid incident reporting, emergency assistance workflows, and reliable communication systems.",
    tech: ["Web Technologies", "Geolocation Services", "JavaScript"],
    github: "https://github.com/haradejene/smart-emergency-response-system",
  },
  {
    num: "03",
    name: "Digital Broker Platform",
    tagline: "Digital platform connecting users with brokerage and service opportunities through centralized system with secure workflows, backend structures for managing user data and transactions, and scalable architecture principles.",
    tech: ["Web Technologies", "Database Management", "Secure Workflows"],
    github: "https://github.com/npholy/digital-broker-platform",
  },
  {
    num: "04",
    name: "CareLink",
    tagline: "Healthcare-focused digital platform improving access to critical health information with patient-centered experiences, healthcare accessibility features, application architecture planning, and workflow design focused on maintainability.",
    tech: ["Modern Web Technologies", "Healthcare Solutions"],
    github: "https://github.com/npholy/CareLink",
  },
];

const GithubIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0112 6.8a9.6 9.6 0 012.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
  </svg>
);

function ProjectCard({
  project,
  delay,
}: {
  project: Project;
  delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="group relative bg-[#0f0f0f] border border-white/[0.07] p-8 hover:bg-[#141414] hover:border-accent/40 hover:shadow-[0_0_24px_rgba(0,136,255,0.15)] transition-all duration-300 rounded-sm overflow-hidden flex flex-col justify-between"
    >
      {/* Top accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div>
        <p className="font-mono text-[0.68rem] tracking-[0.12em] text-ink-3 mb-2.5">
          {project.num}
        </p>
        <h3 className="font-display font-bold tracking-[-0.02em] mb-3 text-[1.35rem] group-hover:text-accent transition-colors duration-200">
          {project.name}
        </h3>
        <p className="text-[0.875rem] text-ink-2 font-light leading-[1.75] mb-5">
          {project.tagline}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[0.68rem] tracking-[0.03em] px-2.5 py-1 bg-accent/10 border border-accent/[0.15] rounded-sm text-accent"
            >
              {t}
            </span>
          ))}
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.06em] text-ink-2 hover:text-accent transition-colors duration-200"
        >
          <GithubIcon />
          Source Code
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="projects" className="py-24 border-t border-white/[0.07]">
      <div className="max-w-[1100px] mx-auto px-8">
        <div
          ref={headerRef}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] text-accent uppercase mb-4">
              <span className="w-6 h-px bg-accent" />
              Featured Work
            </div>
            <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.03em] leading-[1.1]">
              Featured projects
              <br />
              solving real problems.
            </h2>
          </motion.div>
          <motion.a
            href="https://github.com/npholy"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-mono text-[0.8rem] tracking-[0.05em] text-ink-2 border border-white/[0.12] px-5 py-2.5 rounded-sm hover:text-ink hover:border-white/20 transition-all duration-200 self-start sm:self-auto"
          >
            All on GitHub →
          </motion.a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}