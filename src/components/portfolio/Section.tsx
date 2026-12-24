import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 text-center sm:mb-10 lg:mb-12"
        >
          {eyebrow && (
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-highlight" />
              {eyebrow}
            </div>
          )}
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-balance">
            {title.split(" ").map((w, i, arr) => (
              <span key={i}>
                {i === arr.length - 1 ? <span className="text-gradient">{w}</span> : w}
                {i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-5 h-1 w-24 rounded-full"
            style={{ background: "var(--gradient-aurora)" }}
          />
          {subtitle && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-2xl mx-auto sm:text-base">
              {subtitle}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
