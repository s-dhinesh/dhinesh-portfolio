import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { resolve } from "node:path";

// Plugin order matters: tanstackStart must come before viteReact.
export default defineConfig({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      // src/server.ts wraps the SSR entry so a thrown error renders a page
      // instead of h3's bare {"unhandled":true} JSON.
      server: { entry: "server" },
      // This portfolio has no dynamic data, so render it to real HTML at build
      // time. That gives a plain static site any host can serve, and the
      // fastest possible first paint — no server, no serverless function.
      prerender: { enabled: true, crawlLinks: true },
      pages: [{ path: "/" }],
    }),
    viteReact(),
  ],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "./src") },
    // one copy of each, or hooks break across chunk boundaries
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-store"],
  },
  server: { port: 8080, host: true },
  preview: { port: 8080, host: true },
});
