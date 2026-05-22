"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const contactLinks = [
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
      </svg>
    ),
    label: "nigussiefolikia@gmail.com",
    href: "mailto:nigussiefolikia@gmail.com",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0112 6.8a9.6 9.6 0 012.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
      </svg>
    ),
    label: "github.com/npholy",
    href: "https://github.com/npholy",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 17H6.5v-7H9v7zm-1.25-8.4a1.35 1.35 0 110-2.7 1.35 1.35 0 010 2.7zM18 17h-2.5v-3.5c0-1.1-.9-2-2-2s-2 .9-2 2V17H9v-7h2.5v1.1C12 9.8 13 9 14.25 9 16.35 9 18 10.65 18 12.75V17z" />
      </svg>
    ),
    label: "linkedin.com/in/folikia-nigussie",
    href: "https://www.linkedin.com/in/folikia-nigussie/",
  },
  {
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    label: "+251 937 116 042",
    href: "tel:+251937116042",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    window.location.href = `mailto:nigussiefolikia@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="py-24 border-t border-white/[0.07]"
      ref={ref}
    >
      <div className="max-w-[1100px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.15em] text-accent uppercase mb-6">
              <span className="w-6 h-px bg-accent" />
              Contact
            </div>
            <h2
              className="font-display font-extrabold tracking-[-0.04em] leading-[1.0] mb-6"
              style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
            >
              Let&apos;s build
              <br />
              <span className="text-accent">something</span>
              <br />
              together.
            </h2>
            <p className="text-[0.95rem] text-ink-2 font-light leading-[1.85] mb-8 max-w-sm">
              Open to backend engineering roles, collaborative projects, and
              opportunities where I can contribute to systems that matter.
            </p>

            <div className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={
                    link.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex items-center gap-4 font-mono text-[0.78rem] tracking-[0.05em] text-ink-2 border border-white/[0.07] px-4 py-3.5 rounded-sm hover:border-accent hover:text-ink hover:bg-accent/10 transition-all duration-200 group"
                >
                  <span className="opacity-50 group-hover:opacity-100 transition-opacity">
                    {link.icon}
                  </span>
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {sent ? (
              <div className="h-full flex flex-col items-start justify-center gap-4 py-12">
                <div className="w-12 h-12 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0088ff"
                    strokeWidth="2"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="font-display font-bold text-xl tracking-tight">
                  Message sent.
                </p>
                <p className="text-sm text-ink-2 font-light">
                  Your email client should have opened. I&apos;ll get back to
                  you shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="font-mono text-xs tracking-widest text-ink-3 hover:text-accent transition-colors mt-2"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {[
                  {
                    id: "name",
                    label: "Name",
                    type: "text",
                    placeholder: "Your name",
                  },
                  {
                    id: "email",
                    label: "Email",
                    type: "email",
                    placeholder: "your@email.com",
                  },
                ].map((field) => (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="block font-mono text-[0.68rem] tracking-[0.12em] text-ink-3 uppercase mb-2"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.id as keyof typeof form]}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, [field.id]: e.target.value }))
                      }
                      className="w-full bg-[#141414] border border-white/[0.07] rounded-sm px-4 py-3 text-ink text-[0.9rem] placeholder:text-ink-3 outline-none focus:border-accent transition-colors duration-200"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[0.68rem] tracking-[0.12em] text-ink-3 uppercase mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className="w-full bg-[#141414] border border-white/[0.07] rounded-sm px-4 py-3 text-ink text-[0.9rem] placeholder:text-ink-3 outline-none focus:border-accent transition-colors duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 font-mono text-[0.825rem] tracking-[0.05em] px-6 py-3.5 bg-accent text-white rounded-sm hover:bg-[#3399ff] transition-all duration-200 hover:-translate-y-px"
                >
                  Send Message
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}