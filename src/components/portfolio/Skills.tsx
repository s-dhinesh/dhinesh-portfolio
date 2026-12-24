import { motion } from "framer-motion";
import { Section } from "./Section";
import { SKILLS } from "@/lib/portfolio-data";
import { Icon } from "@/components/Icon";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tech stack & expertise"
      subtitle="A practical toolkit for interfaces, performance and the systems behind them."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {SKILLS.map((group, index) => (
          <motion.article
            key={group.category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className={`group relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-lg sm:p-7 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${index === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
          >
            <div className="absolute inset-x-0 top-0 h-0.5 bg-primary/60" />
            <div className="flex items-center justify-between gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-xl text-primary">
                <Icon name={group.icon} />
              </div>
              <span className="font-mono text-xs tracking-wider text-muted-foreground">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold">{group.category}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {group.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-border bg-secondary/50 px-3 py-2 text-xs font-medium text-foreground transition-colors group-hover:border-primary/20 sm:text-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
