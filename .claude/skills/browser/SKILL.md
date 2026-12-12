---
name: browser
description: Drive the local site in a real browser with Playwright CLI, signed in as the owner or any contributor. Use to click through a page, check a change in the browser, take screenshots, or test RTL, dark mode and contrast.
---

# Browser checks with Playwright CLI

Needs `playwright-cli` on the PATH (`npm install -g @playwright/cli@latest`). If it's missing, ask the owner to install it; don't fall back to another tool. `playwright-cli --help` lists every command.

The dev server must be running (`bun run dev`, port 4330; `bunx astro dev status` to check).

## One persistent profile per user

Always open with a persistent profile, one per person, under `.playwright/profiles/` (git-ignored). Name the session after the person, so their sign-in survives between runs:

```sh
playwright-cli -s=owner open --persistent --profile "$PWD/.playwright/profiles/owner" http://localhost:4330/en/
playwright-cli -s=amina open --persistent --profile "$PWD/.playwright/profiles/amina" http://localhost:4330/en/
```

Pass the same `-s=<name>` to every later command for that person (`playwright-cli -s=owner snapshot`). Never use a throwaway profile. Give the profile as an absolute path. If `open` says the browser "is already in use", a
stale one holds the profile: `playwright-cli kill-all`, then open again.

## Signing in

Never sign in through the email form. Make the link with the login command, `--print` so it doesn't open the owner's own browser, and visit it in the person's session:

```sh
url=$(bun run login --print | tail -1)                       # the owner (OWNER_EMAIL)
url=$(bun run login --print amina@example.com | tail -1)     # any other person
playwright-cli -s=amina goto "$url"
```

Each link is single use and lasts an hour. A contributor also needs grants (see `CLAUDE.local.md`). Only sign in again when the session lands on a sign-in page.

## Driving the page

- Refs (like `f3e31`) change on every load: run `snapshot` after each `goto` or `reload`, then use the new refs.
- After `press Escape` on a dialog or sheet, `reload` before the next check, or wait for it to finish closing.
- `eval "() => …"` reads layout and state, for example whether a popover sits on the right side in Arabic.

## Checks worth doing

- Both languages: `/en/…` and `/ar/…`; in Arabic, popovers, menus and dialogs must open on the correct side.
- `set-color-scheme dark`, `set-contrast more`, then `clear-color-scheme` / `clear-contrast`.
- `console` after each page, for hydration errors.
- Close with `playwright-cli -s=<name> close` when done.
