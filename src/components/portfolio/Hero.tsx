import { useEffect, useState } from "react";
import { PROFILE, TYPING_ROLES, MARQUEE_TECH } from "@/lib/portfolio-data";
import portrait from "@/assets/dhinesh-portrait.webp";
import { Tilt } from "./Tilt";
import { Icon } from "@/components/Icon";

function useTypewriter(words: string[], speed = 90, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length] ?? "";
    const t = setTimeout(
      () => {
        if (!del) {
          const next = word.slice(0, text.length + 1);
          setText(next);
          if (next === word) setTimeout(() => setDel(true), pause);
        } else {
          const next = word.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDel(false);
            setI((v) => v + 1);
          }
        }
      },
      del ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(TYPING_ROLES);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-32 pb-10 overflow-hidden"
    >
      <div className="grid-floor" />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 grid gap-12 lg:gap-16 lg:grid-cols-[1.15fr_1fr] items-center">
        <div>
          <div
            style={{ "--i": 0 } as React.CSSProperties}
            className="hero-in inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary-glow opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-glow" />
            </span>
            Available for new opportunities
          </div>

          <h1
            style={{ "--i": 1 } as React.CSSProperties}
            className="hero-in mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02]"
          >
            Hi, I'm <br />
            <span className="text-gradient whitespace-nowrap">Dhinesh S</span>
          </h1>

          <div
            style={{ "--i": 2 } as React.CSSProperties}
            className="hero-in mt-5 text-xl sm:text-2xl font-medium min-h-[2rem]"
          >
            <span className="cursor-blink text-foreground">{typed}</span>
          </div>

          <p
            style={{ "--i": 3 } as React.CSSProperties}
            className="hero-in mt-4 text-base sm:text-lg text-muted-foreground max-w-xl"
          >
            {PROFILE.tagline} {PROFILE.years} · Based in {PROFILE.location}.
          </p>

          <div
            style={{ "--i": 4 } as React.CSSProperties}
            className="hero-in mt-8 flex flex-wrap gap-3"
          >
            <button onClick={() => go("projects")} className="btn-primary hover:-translate-y-0.5">
              <Icon name="rocket-takeoff-fill" /> View Projects
            </button>
            <button onClick={() => go("contact")} className="btn-ghost">
              <Icon name="envelope-fill" /> Contact Me
            </button>
          </div>

          <div
            style={{ "--i": 5 } as React.CSSProperties}
            className="hero-in mt-8 flex items-center gap-3 text-lg"
          >
            {[
              { href: PROFILE.linkedin, icon: "bi-linkedin", label: "LinkedIn" },
              { href: PROFILE.github, icon: "bi-github", label: "GitHub" },
              { href: "https://picsfixkit.com", icon: "bi-globe2", label: "PicsFixKit" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-xl glass transition hover:-translate-y-1 hover:text-primary"
              >
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="portrait-in relative mx-auto w-64 sm:w-80" style={{ perspective: 1200 }}>
          <div className="orbit orbit-a">
            <span className="orbit-dot" />
          </div>
          <div className="orbit orbit-b">
            <span className="orbit-dot" />
          </div>
          <div
            className="absolute inset-0 rounded-[2rem] blur-3xl opacity-60"
            style={{ background: "var(--gradient-aurora)" }}
          />

          <Tilt reveal={false} max={14} depth={0} innerClassName="p-2.5" glow>
            <div className="relative" style={{ transformStyle: "preserve-3d" }}>
              <img
                src={portrait}
                alt="Portrait of Dhinesh S, frontend developer"
                width={720}
                height={720}
                fetchPriority="high"
                className="aspect-square w-full rounded-xl object-cover"
              />
              <div
                className="absolute -left-6 bottom-6 sm:-left-10 glass rounded-xl px-3 py-2 text-xs font-semibold animate-float"
                style={{ transform: "translateZ(70px)" }}
              >
                <Icon name="braces" className="text-primary" /> TypeScript
              </div>
              <div
                className="absolute -right-5 top-6 sm:-right-9 glass rounded-xl px-3 py-2 text-xs font-semibold animate-float"
                style={{ transform: "translateZ(90px)", animationDelay: "1.5s" }}
              >
                <Icon name="lightning-charge-fill" className="text-highlight" /> Angular
              </div>
              <div
                className="absolute -right-4 -bottom-4 sm:-right-8 glass rounded-xl px-3 py-2 text-xs font-semibold animate-float"
                style={{ transform: "translateZ(50px)", animationDelay: "3s" }}
              >
                <Icon name="speedometer2" className="text-primary-glow" /> Web performance
              </div>
            </div>
          </Tilt>
        </div>
      </div>

      <div aria-hidden className="marquee-in relative marquee-wrap mt-20">
        <div className="marquee">
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((t, i) => (
            <span
              key={i}
              className="mx-3 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-mono text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
