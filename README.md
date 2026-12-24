# Dhinesh S — Portfolio

Personal portfolio of Dhinesh S, frontend developer with backend knowledge, based in Chennai.

Built with TanStack Start, React 19, TypeScript and Tailwind CSS 4.

## Development

Requires Node.js 20 or newer.

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # client + SSR bundles into dist/
npm run preview
npm run lint
```

### If Windows blocks the Rolldown binary

On a machine with Smart App Control or a WDAC policy, `npm run dev` can fail with
*An Application Control policy has blocked this file* pointing at
`@rolldown/binding-win32-x64-msvc`. Vite 8 uses Rolldown, which ships as an
unsigned native binary. Install its WebAssembly build instead:

```sh
npm i --no-save @rolldown/binding-wasm32-wasi --force
```

`--force` is needed because the package declares `cpu: wasm32`; `--no-save`
keeps it out of `package.json`, or Linux CI would fail on the same platform
check. Re-run it if you delete `node_modules`.

## Layout

| Path | What |
|---|---|
| `src/lib/portfolio-data.ts` | All content — profile, skills, experience, projects, education. Change it here and the whole site follows. |
| `src/components/portfolio/` | One component per section, plus the reusable `Section` and `Tilt`. |
| `src/routes/` | TanStack Start routes, root document and sitemap. |
| `src/assets/` | Portrait and PicsFixKit screenshots, bundled with the build. |
| `src/styles.css` | Design tokens, aurora clouds, orbit rings, grid floor, glow borders. |
| `src/server.ts` | SSR entry wrapper that renders an error page instead of raw JSON on a 500. |

Images are bundled in the repository — there is no external asset host.
