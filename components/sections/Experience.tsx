"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const timeline = [
  {
    date: "2023 – Present",
    title: "B.Sc. Computer Science & Engineering",
    org: "Adama Science and Technology University",
    desc: "Pursuing a Bachelor of Science in Computer Science & Engineering with focus on software engineering, database systems, data structures and algorithms, object-oriented programming, computer networks, and operating systems. Expected graduation 2027.",
  },
  {
    date: "2023 – 2024",
    title: "ALX Software Engineering Program",
    org: "ALX Africa",
    desc: "Successfully completed the intensive ALX Software Engineering Program covering full-stack software development, backend engineering, frontend development, database design, REST API development, Git and GitHub workflows, and professional software engineering foundations.",
  },
  {
    date: "2024 – Present",
    title: "Full-Stack Developer | Academic & Personal Projects",
    org: "Independent Engineering Projects",
    desc: "Designed and developed full-stack web applications using Next.js, Django, PostgreSQL, and Prisma. Built secure authentication and authorization systems using JWT and Bcrypt. Developed scalable RESTful APIs supporting user management, task tracking, and content management. Implemented filtering, sorting, pagination, and search functionality. Designed relational database structures and optimized data retrieval using ORM technologies.",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 border-t border-white/[0.07]">
      <div className="max-w-[1100px] mx-auto px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] text-accent uppercase mb-5">
            <span className="w-6 h-px bg-accent" />
            Background
          </div>
          <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.03em] leading-[1.1]">
            Education &amp;
            <br />
            Milestones.
          </h2>
        </motion.div>

        <div className="max-w-[680px] relative">
          {/* Vertical line */}
          <div className="absolute left-[119px] top-2 bottom-0 w-px bg-white/[0.07] hidden sm:block" />

          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + i * 0.12,
                  ease: "easeOut",
                }}
                className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-4 sm:gap-8 relative"
              >
                {/* Date */}
                <div className="font-mono text-[0.68rem] tracking-[0.1em] text-ink-3 sm:text-right pt-0.5">
                  {item.date}
                </div>

                {/* Dot */}
                <div className="hidden sm:block absolute left-[113px] top-1.5 w-3 h-3 rounded-full bg-[#0a0a0a] border-2 border-accent" />

                {/* Content */}
                <div className="sm:pl-6">
                  <h3 className="font-display font-bold text-[1.05rem] tracking-[-0.02em] mb-1">
                    {item.title}
                  </h3>
                  <p className="font-mono text-[0.72rem] tracking-[0.05em] text-accent mb-3">
                    {item.org}
                  </p>
                  <p className="text-[0.875rem] text-ink-2 font-light leading-[1.85]">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}