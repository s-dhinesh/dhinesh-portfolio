import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "./Section";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PROJECTS } from "@/lib/portfolio-data";
import resizeDark from "@/assets/picsfixkit-preview-2.webp";
import resizeLight from "@/assets/picsfixkit-preview-2-light.webp";
import compressDark from "@/assets/picsfixkit-preview-3.webp";
import compressLight from "@/assets/picsfixkit-preview-3-light.webp";
import convertDark from "@/assets/picsfixkit-preview-4.webp";
import convertLight from "@/assets/picsfixkit-preview-4-light.webp";
import { Icon } from "@/components/Icon";

const previews = [
  {
    title: "Resize",
    caption: "Dimensions for every destination",
    dark: resizeDark,
    light: resizeLight,
  },
  {
    title: "Compress",
    caption: "Compare image quality and file size",
    dark: compressDark,
    light: compressLight,
  },
  {
    title: "Convert",
    caption: "Switch formats in your browser",
    dark: convertDark,
    light: convertLight,
  },
];

export function Projects() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("All");

  const tags = useMemo(() => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.tag)))], []);

  const list = PROJECTS.filter((p) => {
    const okTag = filter === "All" || p.tag === filter;
    const okQ =
      !q ||
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.tech.join(" ").toLowerCase().includes(q.toLowerCase());
    return okTag && okQ;
  });

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      subtitle="Products I've built and shipped."
    >
      <div className="mb-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Icon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects…"
            aria-label="Search projects"
            className="w-full glass rounded-lg pl-9 pr-3 py-2.5 text-sm outline-hidden focus:ring-2 focus:ring-primary/40"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                filter === t ? "text-primary-foreground" : "glass hover:text-primary"
              }`}
              style={filter === t ? { background: "var(--gradient-primary)" } : undefined}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-start gap-5 md:grid-cols-2">
        <AnimatePresence>
          {list.map((p) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="min-w-0"
            >
              <div className="project-card flex h-full flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground sm:p-6">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-primary">{p.period}</div>
                    <h3 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-2xl">
                      {p.title}
                    </h3>
                    {p.status && (
                      <p className="mt-2 flex items-center gap-2 text-sm font-medium text-primary">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />
                        {p.status}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider text-foreground border border-border bg-secondary rounded-full px-2.5 py-1">
                    {p.tag}
                  </span>
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>

                <div
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label={`${p.title} technology overview`}
                >
                  {p.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-secondary/60 px-2 py-1 text-xs text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 3 && (
                    <span className="px-2 py-1 text-xs text-muted-foreground">
                      +{p.tech.length - 3} more
                    </span>
                  )}
                </div>
                <Dialog>
                  <div className="mt-5 border-t border-border pt-5">
                    <DialogTrigger asChild>
                      <button aria-label={`Explore project ${p.title}`} className="project-explore">
                        <span className="min-w-0 text-left">
                          <span className="block text-sm font-semibold leading-snug">
                            Explore project
                          </span>
                          <span className="mt-1 block text-xs leading-snug text-muted-foreground">
                            Details, tools & my contributions
                          </span>
                        </span>
                        <span className="project-explore-icon" aria-hidden="true">
                          <Icon name="arrow-right" />
                        </span>
                      </button>
                    </DialogTrigger>
                  </div>
                  <DialogContent className="project-modal max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl bg-card p-5 text-card-foreground sm:p-8">
                    <DialogHeader className="pr-8 text-left">
                      <p className="text-xs font-mono text-primary">
                        {p.tag} · {p.period}
                      </p>
                      <DialogTitle className="font-display text-2xl leading-tight sm:text-3xl">
                        {p.title}
                      </DialogTitle>
                      <DialogDescription className="leading-relaxed">
                        {p.status ?? "Project overview, technology and development work."}
                      </DialogDescription>
                    </DialogHeader>
                    <div>
                      <p className="text-sm leading-relaxed text-foreground sm:text-base">
                        {p.description}
                      </p>
                      {p.title === "PicsFixKit" && (
                        <div
                          className="mt-6 grid gap-3 sm:grid-cols-3"
                          aria-label="PicsFixKit tool previews"
                        >
                          {previews.map((preview) => (
                            <figure
                              key={preview.title}
                              className="min-w-0 overflow-hidden rounded-xl border border-border bg-background/60"
                            >
                              <div className="aspect-video overflow-hidden">
                                <img
                                  src={preview.dark}
                                  alt={`PicsFixKit ${preview.title.toLowerCase()} preview`}
                                  width={1672}
                                  height={941}
                                  loading="lazy"
                                  className="project-preview-dark h-full w-full object-contain"
                                />
                                <img
                                  src={preview.light}
                                  alt={`PicsFixKit ${preview.title.toLowerCase()} preview`}
                                  width={1672}
                                  height={941}
                                  loading="lazy"
                                  className="project-preview-light h-full w-full object-contain"
                                />
                              </div>
                              <figcaption className="p-4">
                                <div className="font-display text-base font-semibold">
                                  {preview.title}
                                </div>
                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                  {preview.caption}
                                </p>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}

                      {p.tools && (
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                          {p.tools.map((t) => (
                            <li key={t.name} className="rounded-xl bg-secondary/70 p-3">
                              <div className="flex items-center gap-2 text-sm font-semibold">
                                <Icon name={t.icon} className="text-primary" /> {t.name}
                              </div>
                              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                {t.desc}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}

                      {p.contributions && (
                        <div className="mt-6 border-t border-border pt-6">
                          <h4 className="text-sm font-semibold">My contributions</h4>
                          <ul className="mt-4 grid gap-3 ">
                            {p.contributions.map((contribution) => (
                              <li
                                key={contribution}
                                className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                              >
                                <Icon name="check2" className="text-primary shrink-0" />
                                <span>{contribution}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {p.results && (
                        <div className="mt-6">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Engineering results
                          </h4>
                          <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            {p.results.map((r) => (
                              <div
                                key={r.label}
                                className="rounded-xl border border-border bg-background/40 p-4"
                              >
                                <div className="font-display text-xl font-bold leading-snug text-primary">
                                  {r.value}
                                </div>
                                <div className="mt-1 text-sm font-semibold">{r.label}</div>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                  {r.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                          {p.resultsNote && (
                            <p className="mt-3 text-xs text-muted-foreground">
                              <Icon name="graph-up-arrow" className="text-primary me-1" />{" "}
                              {p.resultsNote}
                            </p>
                          )}
                        </div>
                      )}

                      <div
                        className="mt-6 flex flex-wrap gap-2"
                        aria-label={`${p.title} full technology stack`}
                      >
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono rounded-md bg-secondary px-2 py-1"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {p.links && (
                        <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-6">
                          {p.links.map((l) => (
                            <a
                              key={l.href}
                              href={l.href}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-primary"
                              aria-label={l.label}
                            >
                              <Icon name={l.icon} />
                              {l.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>

                {p.links && (
                  <div className="mt-6 flex flex-wrap gap-3 text-sm">
                    {p.links.map((l, i) => (
                      <a
                        key={l.href}
                        href={l.href}
                        aria-label={l.label}
                        target="_blank"
                        rel="noreferrer"
                        className={i === 0 ? "btn-primary" : "btn-ghost"}
                      >
                        <Icon name={l.icon} /> {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
        {list.length === 0 && (
          <div className="col-span-full text-center text-muted-foreground py-12">
            No projects match your search.
          </div>
        )}
      </div>
    </Section>
  );
}
