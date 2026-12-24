import { PROFILE } from "@/lib/portfolio-data";
import { Icon } from "@/components/Icon";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 sm:grid-cols-[1fr_auto] items-center">
        <div>
          <div className="font-display font-bold text-lg">Dhinesh S</div>
          <p className="text-xs text-muted-foreground mt-1">
            © 2026 Dhinesh S. All Rights Reserved. · Built with React & TanStack Start.
          </p>
        </div>
        <div className="flex gap-3 text-xl">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-primary transition"
          >
            <Icon name="linkedin" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-primary transition"
          >
            <Icon name="github" />
          </a>
          <a
            href="https://picsfixkit.com"
            target="_blank"
            rel="noreferrer"
            aria-label="PicsFixKit"
            className="hover:text-primary transition"
          >
            <Icon name="globe2" />
          </a>
        </div>
      </div>
    </footer>
  );
}
