"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillCategories = [
  { title: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { title: "Backend", skills: ["Django", "Node.js", "Prisma", "PostgreSQL"] },
  { title: "DevOps", skills: ["Git", "GitHub", "Vercel"] },
  { title: "Languages", skills: ["JavaScript", "Python", "HTML", "CSS"] },
];

export default function Skills() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {skillCategories.map((category, index) => (
        <SkillCard key={category.title} category={category} delay={index * 0.08} />
      ))}
    </div>
  );
}

function SkillCard({
  category,
  delay,
}: {
  category: { title: string; skills: string[] };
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
      className="group relative bg-[#0f0f0f] border border-white/[0.07] p-6 hover:bg-[#141414] hover:border-accent/40 hover:shadow-[0_0_24px_rgba(0,136,255,0.15)] transition-all duration-300 rounded-sm overflow-hidden"
    >
      <h3 className="font-display font-bold text-lg tracking-tight text-ink mb-4 group-hover:text-accent transition-colors duration-200">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="font-mono text-xs tracking-wide px-3 py-1.5 bg-accent/10 border border-accent/20 text-accent rounded-sm hover:bg-accent/20 hover:border-accent/40 transition-colors duration-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
