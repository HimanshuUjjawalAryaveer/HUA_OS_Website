# HUA OS — Official Website

A multi-page, responsive website for HUA OS, built with Next.js App Router, React, TypeScript, and Tailwind CSS v4.

## Requirements

- Node.js 20.9 or newer
- npm 10+

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate and build

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test:content
npm run build
npm run start
```

## Configure repository integration

Set `HUA_OS_GITHUB_REPO` in `.env.local` to the verified GitHub slug, in `owner/repository` format. The GitHub API routes intentionally return an unavailable state when this variable is missing. No repository URL, statistics, releases, or download artifacts are fabricated.

Optionally set `NEXT_PUBLIC_CONTACT_EMAIL` to an address that is monitored by the project maintainers. The contact page will provide a mail link only when that value is configured.

Set `NEXT_PUBLIC_SITE_URL` to the production origin before deployment to enable canonical URLs and complete metadata.

## Content and status maintenance

Project content is centralized in `data/`:

- `project.ts` — project identity, navigation-facing descriptions, and principles
- `features.ts` — capability categories and status labels
- `architecture.ts` — clickable architecture layers and subsystem relationships
- `docs.ts` — documentation index and individual documentation content
- `roadmap.ts` — phases and planned milestones

The site distinguishes **Implemented**, **Reported passing**, **In progress**, **Planned**, and **Not started**. In this initial snapshot, implementation statements and milestone descriptions come from the supplied HUA OS project brief; they have not been independently audited against the live source tree. Reconcile the central data with the repository and current tests before publishing it as an authoritative engineering status page.

## Downloads and releases

The Downloads and Releases pages are intentionally honest when no public release artifacts exist. If `HUA_OS_GITHUB_REPO` is configured, the server-side route reads public GitHub release metadata. It does not manufacture ISO files, checksums, signatures, build dates, or release channels.

## Accessibility and interaction

- Semantic page structure and keyboard-accessible controls
- Mobile navigation
- Persistent dark, light, and system theme preference
- Search dialog with `Ctrl+K` / `Cmd+K`
- Reduced-motion-aware CSS animation
- Clickable architecture layers with linked technical pages

## Deployment

Deploy as a standard Next.js application on Vercel or another Node-compatible host. Configure the environment variables in the deployment platform, run the validation commands, and deploy the production build. Do not enable the download CTA for unpublished artifacts; the current release-aware interface handles an empty release list by design.

## Project snapshot notes

The website itself is a complete initial content and interface implementation. It is not a claim that HUA OS itself is complete, production-ready, POSIX-compatible, or security-certified.
