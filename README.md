# Davinch1k Lab

Dmytro Prysukha’s personal portfolio and a public catalog of full-stack projects. The site is built with Next.js in an Nx workspace.

## Requirements

- Node.js `24.20.0` from [.nvmrc](.nvmrc)
- pnpm `12.3.4` from [package.json](package.json)

## Getting started

Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm exec nx dev web
```

Open [localhost:3000](http://localhost:3000).

## Lint and production build

```sh
pnpm exec nx lint web
pnpm exec nx build web
```

## Structure

- `apps/web/src/app/` contains the Next.js routes and layout.
- `apps/web/src/content/profile.ts` holds the profile and its links.
- `apps/web/src/features/portfolio/` contains the homepage header and intro.
- `apps/web/src/features/projects/` contains the catalog components, types, and server-side loader.
- `apps/web/public/` holds static assets, including the CV.

The catalog currently contains one entry, Davinch1k Lab. Edit `apps/web/src/features/projects/projects.local.ts` to update the entries. The homepage reads that local array through `listProjects()`.
