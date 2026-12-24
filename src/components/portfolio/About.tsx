import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Section } from "./Section";
import { PROFILE, STATS, ACHIEVEMENTS } from "@/lib/portfolio-data";
import { Icon } from "@/components/Icon";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  const display = Number.isInteger(value) ? Math.round(n) : n.toFixed(1);
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Crafting frontend experiences"
      subtitle="Angular interfaces, browser-based tools and practical engineering — built with care."
    >
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-5 sm:p-8"
        >
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            {PROFILE.bio}
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm">
                <Icon name="check-circle-fill" className="text-primary mt-0.5" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {STATS.map((s, i) => {
            const details = [
              {
                icon: "bi-code-slash",
                title: "Frontend experience",
                text: "Developing Angular applications at Supreme Technologies since September 2022.",
                tags: "Angular · TypeScript · RxJS",
              },
              {
                icon: "bi-images",
                title: "Independent development",
                text: "Built PicsFixKit to crop, resize, compress, convert and extract images in the browser.",
                tags: "Canvas API · Web Workers",
              },
              {
                icon: "bi-speedometer2",
                title: "Measured performance",
                text: "PicsFixKit’s layout stability is rated good on real traffic, measured through Cloudflare Web Analytics.",
                tags: "Core Web Vitals · WebP",
              },
              {
                icon: "bi-chat-square-text",
                title: "Communication",
                text: "Proficient in English and a native Tamil speaker, collaborating within Agile teams.",
                tags: "Code reviews · JIRA · Git",
              },
            ][i];
            return (
              <motion.article
                key={s.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="project-card rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <Icon
                    name={details?.icon}
                    className="rounded-xl bg-primary/10 p-3 text-xl text-primary"
                  />
                  <div className="font-display text-3xl font-bold text-primary">
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                </div>
                <h3 className="mt-4 text-base font-semibold">{details?.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {details?.text}
                </p>
                <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-primary">
                  {details?.tags}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
