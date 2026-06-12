"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const pillars = [
  {
    num: "01 / ARCHITECTURE",
    title: "RESTful API Design",
    body: "Every system starts with clean API contracts. I design RESTful APIs that follow MVC architecture, separate concerns clearly, and enable scalable development — because well-structured interfaces enable maintainable systems.",
  },
  {
    num: "02 / SECURITY",
    title: "Authentication & Authorization",
    body: "Security is foundational. I implement JWT authentication, bcrypt password hashing, and role-based access control (RBAC) to ensure user data is protected and access is properly managed across all application layers.",
  },
  {
    num: "03 / DATABASE",
    title: "Database Architecture",
    body: "Data modeling decisions impact everything. I design normalized relational database structures, optimize queries with ORMs, and build scalable data layers that support application growth and maintain data integrity.",
  },
];

export default function Philosophy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="philosophy"
      className="py-24 bg-[#0f0f0f] border-t border-b border-white/[0.07]"
    >
      <div className="max-w-[1100px] mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
          ref={ref}
        >
          <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] text-accent uppercase mb-5">
            <span className="w-6 h-px bg-accent" />
            Engineering Philosophy
          </div>
          <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.03em] leading-[1.1]">
            How I think
            <br />
            about systems.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07]">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
              className="py-8 md:py-0 md:px-8 first:pl-0 last:pr-0"
            >
              <p className="font-mono text-[0.65rem] tracking-[0.15em] text-accent mb-4 uppercase">
                {p.num}
              </p>
              <h3 className="font-display font-bold text-[1.05rem] tracking-[-0.02em] mb-4">
                {p.title}
              </h3>
              <p className="text-[0.875rem] text-ink-2 font-light leading-[1.9]">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}