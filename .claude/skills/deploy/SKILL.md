---
name: deploy
description: Deploy to production through the GitHub workflow (wird-project.com, and the Qurʾān Worker on api.wird-project.com). Use when the owner asks to deploy, ship or publish, or to roll a deploy back.
---

# Deploy

Production is deployed by the `deploy` workflow on GitHub, run by hand, from `main` only. Deploy only when the owner asks. "Deploy" includes pushing `main`.

1. Commit first. `git status --short` must be empty. Show the owner what will go out: `git log --oneline origin/main..HEAD`.
2. `git push origin main`.
3. Start it, for the website unless the owner names the Qurʾān Worker. `target` is `website`, `quran` or `both`:

   ```sh
   gh workflow run deploy --ref main -f target=website
   ```

4. Find the run (`gh run list --workflow deploy --limit 1`; it takes a few seconds to appear), and check its commit is yours. Then `gh run watch <id> --exit-status`, in the background.
5. The workflow checks types, tests, builds, and checks that production answers. Check for yourself that the change shows on the live site.
6. Tell the owner the version ID (it is in the run's summary), or which step failed: `gh run view <id> --log-failed`.

## A migration is waiting

The workflow stops before deploying. Migrations change the production database, so show the owner the SQL and ask. After they agree: `bunx wrangler d1 migrations apply site --remote`, then run the workflow again.

## Rolling back

Ask the owner first. It restores the code, not the database. `target` is `website` or `quran`; without `version` it goes back one:

```sh
gh workflow run rollback --ref main -f target=website -f version=<version-id>
```

`bunx wrangler deployments list` shows the website's versions; add `-c quran/wrangler.jsonc` for the Qurʾān Worker.

## The token

The workflows use `CLOUDFLARE_API_TOKEN`, in the repo's `production` environment. It expires after a year: if a run fails with an authentication error, the owner makes a new one in Cloudflare and runs `gh secret set CLOUDFLARE_API_TOKEN --env production`. Never ask for it in the chat.

## Emergencies only: from the Mac

When GitHub Actions is down, and the owner agrees. Commit first, then:

```sh
bun run check && bun test && bun run build && scripts/check-migrations.sh
bunx wrangler deploy --message "$(git log -1 --format='%h %s')"     # the Qurʾān Worker: add -c quran/wrangler.jsonc
scripts/check-live.sh website                                       # or quran
```

The output lists `env.DB (local)`. That is only `preview_database_id` being printed: `bunx wrangler versions view <version-id>` shows the real binding. Push as soon as GitHub is back.
