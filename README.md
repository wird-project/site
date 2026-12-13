# Wird site

The website of [Wird](https://wird-project.com), an iPhone app that keeps your daily adhkar and Qurʾān, each at its time by the prayer times. This repo holds three things:

- **The website**: the landing, open source, contact, privacy, terms and imprint pages, in English and Arabic (`/en/`, `/ar/`).
- **The contributor platform** (`/contribute/`, off in production until it launches): contributors sign in by email link,
  and their edits to the corpus go to GitHub through a GitHub App.
- **The Qurʾān Worker** (`quran/`, on `api.wird-project.com`): serves the Qurʾān data to the iOS app behind App Attest.

## Stack

[Astro](https://astro.build) on Cloudflare Workers, with D1 through [Drizzle](https://orm.drizzle.team),
[Better Auth](https://better-auth.com) for sign-in, React islands with shadcn/ui on Tailwind, and Bun as the package
manager and script runner. Node runs astro, wrangler and drizzle-kit; the site's own code runs on workerd.

## Layout

```
src/            the website and contributor platform
  pages/        routes, per language under [lang]/
  content/      the legal pages in Markdown
  db/           Drizzle schema
quran/          the Qurʾān Worker and its own wrangler.jsonc
drizzle/        D1 migrations, shared by both Workers
scripts/        local helpers (dev sign-in)
```

## Running it locally

Install [mise](https://mise.jdx.dev) (or Bun and Node at the versions in `mise.toml`), then:

```sh
bun install
bunx wrangler d1 migrations apply site --local
bun run dev                       # the site, on http://localhost:4330
bun run quran                     # the Qurʾān Worker, on http://localhost:4331
```

Secrets go in `.dev.vars` and `quran/.dev.vars`, which are not committed: copy the `.dev.vars.example` next to each. The
site needs `BETTER_AUTH_SECRET`,
`BETTER_AUTH_URL` (`http://localhost:4330`), `OWNER_EMAIL`, and Turnstile keys (Cloudflare's
[test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) work). Set `CONTRIBUTE=on` to open
the contributor platform, which also needs a GitHub App (`GITHUB_APP_ID`, `GITHUB_APP_PRIVATE_KEY`,
`GITHUB_WEBHOOK_SECRET`). The Qurʾān Worker needs `CHALLENGE_KEY`, and `DEV_TOKEN` to skip App Attest locally.

`bun run login [email]` signs you in locally without sending an email. `bun run check` type-checks, `bun test` runs
the tests, and `bun run build` builds.

## Deploying

By hand, from `main`: Actions → deploy → Run workflow, for the website, the Qurʾān Worker or both. It stops if a database
migration is waiting. Actions → rollback returns to an earlier version.

## License

The code is under the [MIT License](LICENSE). The Wird name, the Wird mark, and the images in `src/assets/` and
`public/` are not: all rights reserved.
