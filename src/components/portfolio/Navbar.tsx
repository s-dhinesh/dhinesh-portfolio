import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/portfolio-data";
import { ThemeToggle } from "./ThemeToggle";
import portrait from "@/assets/dhinesh-portrait.webp";
import { Icon } from "@/components/Icon";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    let bounds: { id: string; top: number; bottom: number }[] = [];
    const measure = () => {
      bounds = NAV_LINKS.flatMap((l) => {
        const el = document.getElementById(l.id);
        return el ? [{ id: l.id, top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight }] : [];
      });
    };

    let ticking = false;
    const read = () => {
      ticking = false;
      setScrolled(window.scrollY > 40);
      const y = window.scrollY + 120;
      for (const b of bounds) {
        if (b.top <= y && b.bottom > y) {
          setActive(b.id);
          break;
        }
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "py-3" : "py-5"}`}>
      <div className="mx-auto max-w-6xl px-4">
        <nav
          className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-4 py-3 transition-all ${
            scrolled ? "glass" : ""
          }`}
        >
          <button
            onClick={() => go("home")}
            aria-label="Dhinesh S — Back to home"
            className="flex min-w-0 items-center gap-3 text-left"
          >
            <img
              src={portrait}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-full border border-border object-cover"
            />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate font-display text-lg font-bold leading-tight sm:text-xl">
                Dhinesh S
              </span>
              <span className="truncate text-[11px] leading-snug text-muted-foreground sm:text-sm">
                Frontend Developer
              </span>
            </span>
          </button>

          <div className="flex items-center gap-2">
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    className={`px-3 py-2 text-sm rounded-lg transition relative ${
                      active === l.id
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {l.label}
                    {active === l.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full"
                        style={{ background: "var(--gradient-primary)" }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <ThemeToggle />
            <button
              className="lg:hidden grid h-10 w-10 place-items-center rounded-full glass"
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
            >
              <Icon name={open ? "bi-x-lg" : "bi-list"} className="text-lg" />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="lg:hidden mt-2 glass rounded-2xl p-3"
            >
              <ul className="grid gap-1">
                {NAV_LINKS.map((l) => (
                  <li key={l.id}>
                    <button
                      onClick={() => go(l.id)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-secondary transition"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
