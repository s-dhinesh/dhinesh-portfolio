import { Section } from "./Section";
import { Tilt } from "./Tilt";
import { TESTIMONIALS } from "@/lib/portfolio-data";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="What people say"
      subtitle="Kind words from colleagues and collaborators."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Tilt key={t.name} delay={i * 0.1}>
            <blockquote>
            <i className="bi bi-quote text-3xl text-primary" />
            <p className="mt-2 text-sm text-muted-foreground italic">"{t.quote}"</p>
            <footer className="mt-4">
              <div className="font-semibold text-sm">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </footer>
            </blockquote>
          </Tilt>
        ))}
      </div>
    </Section>
  );
}
