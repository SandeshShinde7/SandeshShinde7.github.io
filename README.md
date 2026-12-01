# Sandesh Shinde — Portfolio

Personal portfolio built with **React + TypeScript + Vite + Tailwind CSS**, deployed to **GitHub Pages** by GitHub Actions on every push to `main`.

## Edit your content

Everything personal lives in one file: [`src/data/profile.ts`](src/data/profile.ts) — name, role, about, skills, experience, projects, education and links. Empty values hide their section (e.g. add `linkedin` / `email` to show those buttons).

GitHub accounts shown in the **Where I commit** section are listed in [`src/data/accounts.json`](src/data/accounts.json) (`hideRepos` hides repos from the live list).

## How the CI/CD works

`.github/workflows/deploy.yml` runs on every push to `main`, every pull request (build check only), daily at 03:17 UTC and on demand:

1. `npm ci` and lint
2. `scripts/fetch-github.mjs` pulls fresh repos, commits and contribution calendars from the GitHub API into `src/data/github.json`
3. `tsc` typecheck + `vite build`
4. Upload `dist/` and deploy to GitHub Pages

The build stamps its commit SHA and run link into the page (hero terminal, CI/CD section, footer).

> **Private work commits:** GitHub only counts contributions to private repos once you enable
> **Settings → Public profile → Contributions & activity → Include private contributions on my profile**.
> The calendar then picks them up on the next deploy (contents of private repos are never shown).
> Optional: set a repo secret `GH_STATS_TOKEN` (a fine-grained token) if the default `GITHUB_TOKEN` is rate-limited.

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
```
