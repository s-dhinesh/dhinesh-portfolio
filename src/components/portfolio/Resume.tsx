import { motion } from "framer-motion";
import { Section } from "./Section";
import { PROFILE, EDUCATION, LANGUAGES } from "@/lib/portfolio-data";
import { Icon } from "@/components/Icon";

export function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title="My resume"
      subtitle="Experience, skills, and education at a glance — full PDF on request."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-5 sm:p-8 relative overflow-hidden"
        >
          <div
            className="absolute top-0 right-0 h-40 w-40 rounded-full blur-3xl opacity-30"
            style={{ background: "var(--gradient-primary)" }}
          />
          <div className="relative">
            <div className="flex items-center gap-4">
              <div
                className="grid h-14 w-14 place-items-center rounded-xl text-primary-foreground text-xl"
                style={{ background: "var(--gradient-primary)" }}
              >
                <Icon name="file-earmark-person-fill" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">Dhinesh S — Resume</h3>
                <p className="text-sm text-muted-foreground">
                  Frontend developer with backend knowledge
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${PROFILE.email}?subject=Resume%20request`} className="btn-primary">
                <Icon name="envelope-paper-fill" /> Request my resume
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
                <Icon name="linkedin" /> LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                aria-label="GitHub"
              >
                <Icon name="github" /> GitHub
              </a>
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
              <div className="glass rounded-xl p-4">
                <div className="text-xs text-muted-foreground">Experience</div>
                <div className="font-semibold mt-1">4+ Years</div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="text-xs text-muted-foreground">Focus</div>
                <div className="font-semibold mt-1">Angular · TS</div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="text-xs text-muted-foreground">Location</div>
                <div className="font-semibold mt-1">Chennai, IN</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <Icon name="mortarboard-fill" className="text-primary" /> Education
          </h3>
          {EDUCATION.map((e) => (
            <div key={e.degree} className="mt-4">
              <div className="font-semibold">{e.degree}</div>
              <div className="text-sm text-muted-foreground">{e.school}</div>
              <div className="text-xs font-mono text-primary mt-1">{e.period}</div>
            </div>
          ))}
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="font-semibold flex items-center gap-2">
              <Icon name="translate" className="text-primary" /> Languages
            </h4>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {LANGUAGES.map((language) => (
                <div key={language.name} className="rounded-xl bg-secondary/60 p-4">
                  <div className="font-semibold">{language.name}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{language.level}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
