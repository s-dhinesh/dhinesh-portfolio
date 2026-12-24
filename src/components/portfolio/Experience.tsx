import { motion } from "framer-motion";
import { Section } from "./Section";
import { EXPERIENCE, TIMELINE } from "@/lib/portfolio-data";
import { Icon } from "@/components/Icon";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Career journey"
      subtitle="4+ years developing and maintaining responsive web applications."
    >
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Experience cards */}
        <div className="space-y-5">
          {EXPERIENCE.map((e, i) => (
            <motion.div
              key={e.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold">{e.role}</h3>
                <span className="text-xs font-mono text-primary">{e.period}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                <Icon name="building" className="me-1" /> {e.company}
              </div>
              <ul className="mt-4 space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                    <Icon name="arrow-right-short" className="text-primary shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative pl-8">
          <div
            className="absolute left-3 top-2 bottom-2 w-px"
            style={{
              background: "linear-gradient(to bottom, transparent, var(--primary), transparent)",
            }}
          />
          {TIMELINE.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative mb-6 last:mb-0"
            >
              <span
                className="absolute -left-[22px] top-2 h-3 w-3 rounded-full ring-4 ring-background animate-pulse"
                style={{ background: "var(--gradient-primary)" }}
              />
              <div className="glass rounded-xl p-4 transition duration-300 hover:-translate-y-1 hover:translate-x-1">
                <div className="text-xs font-mono text-primary">{t.year}</div>
                <div className="font-semibold mt-0.5">{t.title}</div>
                <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
