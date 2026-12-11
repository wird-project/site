# site

## Runtimes
- **Bun** installs packages and launches scripts (`bun install`, `bun run …`). For one-off tools on the Mac, follow
  [docs/agents/bun.md](docs/agents/bun.md), Bun's own agent rules (from bun.com/llms-rules.txt; refresh it when Bun is
  bumped). Docs: bun.com/llms.txt.
- **Node** runs astro, wrangler and drizzle-kit. Never run them with `bun --bun`: Cloudflare doesn't support Miniflare on
  the Bun runtime, and the build hangs.
- **workerd** runs the site's code, locally and on Cloudflare. That code uses Web and workerd APIs only: no `Bun.*`, no
  `bun:sqlite`, and Astro keeps Vite.

## Astro
Follow [docs/agents/astro.md](docs/agents/astro.md), Astro's own agent notes.

## Checks
`bun run check` (types) and `bun run build` before each commit.

## ui-sdk
Before using ui-sdk, follow the ui-sdk skill if it's installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`. To
build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to
it.
