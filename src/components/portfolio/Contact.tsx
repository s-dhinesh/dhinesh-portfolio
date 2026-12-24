import { motion } from "framer-motion";
import { Section } from "./Section";
import { PROFILE } from "@/lib/portfolio-data";
import { Icon } from "@/components/Icon";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's start a conversation"
      subtitle="A good idea starts with a simple hello."
    >
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-9"
        >
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/5"
          />
          <div className="relative">
            <div className="inline-flex rounded-xl border border-primary/20 bg-primary/10 p-4 text-2xl text-primary">
              <Icon name="chat-square-heart" />
            </div>
            <h3 className="mt-6 max-w-sm font-display text-3xl font-semibold leading-tight">
              Your next frontend idea.
              <br />
              <span className="text-primary">Let’s talk about it.</span>
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Connect with me about Angular development, browser-based tools or my work. Share a
              little about what you have in mind.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Frontend Development", "Angular", "Independent Projects"].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
        <div className="grid gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Dhinesh S"
            className="project-card group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Icon name="envelope" className="rounded-xl bg-primary/10 p-3 text-xl text-primary" />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold">Email me</h3>
              <p className="mt-1 break-all text-sm text-primary">{PROFILE.email}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                For project discussions and professional enquiries.
              </p>
            </div>
            <Icon name="arrow-up-right" className="text-primary" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Connect on LinkedIn"
            className="project-card grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Icon name="linkedin" className="rounded-xl bg-primary/10 p-3 text-xl text-primary" />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold">Connect on LinkedIn</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Explore my professional profile and send a message.
              </p>
            </div>
            <Icon name="arrow-up-right" className="text-primary" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="View my GitHub profile"
            className="project-card grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Icon name="github" className="rounded-xl bg-primary/10 p-3 text-xl text-primary" />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold">Explore my GitHub</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Visit my developer profile and explore my public repositories.
              </p>
            </div>
            <Icon name="arrow-up-right" className="text-primary" />
          </a>
          <a
            href="#resume"
            aria-label="Read my resume"
            className="project-card grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Icon
              name="file-earmark-person"
              className="rounded-xl bg-primary/10 p-3 text-xl text-primary"
            />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold">Read my resume</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Experience, skills and education — right here on the website.
              </p>
            </div>
            <Icon name="arrow-up" className="text-primary" />
          </a>
        </div>
      </div>
    </Section>
  );
}
