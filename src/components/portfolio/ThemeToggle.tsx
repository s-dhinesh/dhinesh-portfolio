import { Icon } from "@/components/Icon";

/**
 * Light is the site's default and ships in the HTML as <html class="light">,
 * so there is nothing to detect and no script to run before paint. This button
 * only lets a visitor switch to dark while they are on the page.
 */
export function ThemeToggle() {
  return (
    <button
      onClick={() => document.documentElement.classList.toggle("light")}
      aria-label="Toggle theme"
      title="Toggle light and dark"
      className="grid h-10 w-10 place-items-center rounded-full glass hover:scale-110 transition"
    >
      {/* Both icons are rendered and CSS shows one, so the correct icon is
          already right in the HTML rather than swapping in after hydration. */}
      <Icon name="moon-stars-fill" className="text-primary theme-icon theme-icon-dark" />
      <Icon name="sun-fill" className="text-primary theme-icon theme-icon-light" />
    </button>
  );
}
