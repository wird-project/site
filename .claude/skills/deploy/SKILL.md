---
name: deploy
description: Deploy the website to production (wird-project.com) from the Mac with wrangler. Use when the owner asks to deploy, ship or publish the site, or to roll a deploy back.
---

# Deploy the site

Deploys run from the Mac and go live at once. Deploy only when the owner asks. Pushing to GitHub is separate: push only if they ask for that too.

1. Commit first. `git status --short` must be empty, so the live site always matches a commit.
2. `bun run check`, then `bun run build`. Stop if either fails.
3. `bunx wrangler d1 migrations list site --remote`. If any are waiting, stop and ask the owner before applying them: they change the production database.
4. Deploy, tagged with the commit:

   ```sh
   bunx wrangler deploy --message "$(git log -1 --format='%h %s')"
   ```

   The output lists `env.DB (local)`. That is only `preview_database_id` being printed: `bunx wrangler versions view <version-id>` shows the real binding.

5. Check the live site: `/en/` and `/ar/` on https://wird-project.com answer 200 and show the change.
6. Tell the owner the version ID, and whether the commits are pushed.

## Rolling back

`bunx wrangler deployments list` shows the earlier versions. After the owner agrees, `bunx wrangler rollback <version-id>`. It restores the code, not the database.

## Not covered

The Quran Worker (`quran/`) deploys apart from the website, with its own `quran/wrangler.jsonc`.
