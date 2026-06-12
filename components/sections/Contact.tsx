"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

// ── Contact info links ─────────────────────────────────────────────────────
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

// ── Toast notification component ───────────────────────────────────────────
type ToastType = "success" | "error";

function Toast({
  message,
  type,
  onClose,
}: {
  message: string;
  type: ToastType;
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-[100] max-w-sm"
    >
      <div
        className={`flex items-start gap-3 px-5 py-4 rounded-sm border backdrop-blur-xl shadow-2xl ${type === "success"
          ? "bg-accent/10 border-accent/30 text-accent"
          : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}
      >
        {/* Icon */}
        <div className="mt-0.5 shrink-0">
          {type === "success" ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          )}
        </div>

        {/* Text */}
        <div className="flex-1">
          <p className="font-mono text-[0.8rem] tracking-wide font-medium">
            {type === "success" ? "Message sent!" : "Something went wrong"}
          </p>
          <p className="text-[0.75rem] text-ink-2 font-light mt-0.5 leading-relaxed">
            {message}
          </p>
        </div>

        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 opacity-50 hover:opacity-100 transition-opacity mt-0.5"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}

// ── Spinner component ──────────────────────────────────────────────────────
function Spinner() {
  return (
    <svg
      className="animate-spin"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="31.4 31.4"
        strokeDashoffset="10"
      />
    </svg>
  );
}

// ── Main Contact component ─────────────────────────────────────────────────
export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const dismissToast = useCallback(() => setToast(null), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    // Client-side quick validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setToast({ message: "Please fill in all fields.", type: "error" });
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        // Validation errors from API
        if (data.errors) {
          setFieldErrors(data.errors);
          const firstError = Object.values(data.errors).flat()[0];
          setToast({ message: (firstError as string) || "Please check your input.", type: "error" });
        } else {
          setToast({ message: data.error || "Failed to send message. Please try again.", type: "error" });
        }
        setStatus("error");
        return;
      }

      // Success
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setToast({
        message: "Your message has been delivered. I'll get back to you soon!",
        type: "success",
      });
    } catch {
      setStatus("error");
      setToast({
        message: "Network error. Please check your connection and try again.",
        type: "error",
      });
    }
  };

  const isSending = status === "sending";

  return (
    <>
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
                Open to full-stack and backend engineering roles, collaborative software
                development projects, and opportunities to build scalable systems that solve
                meaningful problems.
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
              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="h-full flex flex-col items-start justify-center gap-4 py-12"
                >
                  <div className="w-14 h-14 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0088ff"
                      strokeWidth="2"
                    >
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <p className="font-display font-bold text-xl tracking-tight">
                    Message sent successfully!
                  </p>
                  <p className="text-sm text-ink-2 font-light leading-relaxed max-w-xs">
                    Thank you for reaching out. I&apos;ll review your message
                    and get back to you as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-ink-3 hover:text-accent transition-colors mt-2 group"
                  >
                    Send another message
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="group-hover:translate-x-0.5 transition-transform"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </motion.div>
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
                        suppressHydrationWarning
                        id={field.id}
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        value={form[field.id as keyof typeof form]}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, [field.id]: e.target.value }))
                        }
                        disabled={isSending}
                        className={`w-full bg-[#141414] border rounded-sm px-4 py-3 text-ink text-[0.9rem] placeholder:text-ink-3 outline-none transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${fieldErrors[field.id]
                          ? "border-red-500/50 focus:border-red-500"
                          : "border-white/[0.07] focus:border-accent"
                          }`}
                      />
                      {fieldErrors[field.id] && (
                        <p className="text-red-400 text-xs font-mono mt-1.5 tracking-wide">
                          {fieldErrors[field.id][0]}
                        </p>
                      )}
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
                      suppressHydrationWarning
                      id="message"
                      rows={5}
                      required
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      disabled={isSending}
                      className={`w-full bg-[#141414] border rounded-sm px-4 py-3 text-ink text-[0.9rem] placeholder:text-ink-3 outline-none transition-colors duration-200 resize-none disabled:opacity-50 disabled:cursor-not-allowed ${fieldErrors.message
                        ? "border-red-500/50 focus:border-red-500"
                        : "border-white/[0.07] focus:border-accent"
                        }`}
                    />
                    {fieldErrors.message && (
                      <p className="text-red-400 text-xs font-mono mt-1.5 tracking-wide">
                        {fieldErrors.message[0]}
                      </p>
                    )}
                  </div>

                  <button
                    suppressHydrationWarning
                    type="submit"
                    disabled={isSending}
                    className="w-full flex items-center justify-center gap-2 font-mono text-[0.825rem] tracking-[0.05em] px-6 py-3.5 bg-accent text-white rounded-sm hover:bg-[#3399ff] transition-all duration-200 hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-accent"
                  >
                    {isSending ? (
                      <>
                        <Spinner />
                        Sending...
                      </>
                    ) : (
                      <>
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
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p className="text-center text-xs text-ink-3 font-mono tracking-wide">
                      Having trouble?{" "}
                      <a
                        href="mailto:nigussiefolikia@gmail.com"
                        className="text-accent hover:underline"
                      >
                        Email me directly
                      </a>
                    </p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={dismissToast}
          />
        )}
      </AnimatePresence>
    </>
  );
}