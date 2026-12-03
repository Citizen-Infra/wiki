# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The public **Citizen Infrastructure** wiki — a free, plain-language resource **for citizens** about citizen infrastructure (deliberation, civic tech, the commons, real-world run reports). Built with **Astro 7 + Starlight**, deployed to **wiki.citizeninfra.org**.

The audience is the **citizen**, not a CIBC member. CIBC is the *steward/publisher*, not the subject — anything about membership, governance, or joining the collective lives in Notion (cibc.notion.site) and is only linked from here, never described as the wiki's topic. The reader-facing positioning is on the `about` page.

## Commands

```bash
npm run dev       # local dev server (astro dev) — http://localhost:4321
npm run build     # production build → dist/ (also builds the Pagefind search index)
npm run preview   # serve the built dist/ locally
```

Node **≥22.23.4** (Netlify pins `NODE_VERSION=22`). Run `npm run build` before deploying any change that can affect the published site — content under `src/`, public assets, navigation/configuration, dependencies, or build tooling. Repository-only governance and workflow documentation does not require a local Astro build. The required `build` workflow classifies PR files, runs the full build for any site-affecting or unknown path, and records a successful no-build result only when every changed path is explicitly allowlisted as repository documentation. The **`starlight-links-validator`** plugin fails the build on any broken internal link or heading anchor (so dead `[x](/section/slug/)` links can no longer ship silently), and Starlight errors on sidebar `slug`s that have no page. The orphan case — a page that exists but was never wired into the sidebar — is caught by a `prebuild` check (`scripts/check-sidebar.mjs`, run automatically before every `npm run build`): it fails the build and names any `.md`/`.mdx` with no sidebar `slug`. So the three failure modes (broken link, missing page, orphan page) are all build-gated when the site can change.

## Deploy

Deploys are **automatic** — Netlify is git-connected and builds every push to `main`, so **merge = live** at wiki.citizeninfra.org. Don't run a manual `netlify deploy`; just merge a green PR. `netlify.toml` sets the build command (`npm run build`), publish dir (`dist`), and Node 22. A clean local `npm run build` is required before pushing site-affecting changes, not repository-only documentation.

`main` is protected: a PR needs a green `build` check, one approving review from a [`wiki-editors`](https://github.com/orgs/Citizen-Infra/teams/wiki-editors) maintainer or owner, and resolved review conversations. Repository owners are the exception: they may self-merge their own green PRs after reviewing the final diff. Owners can still push directly for maintenance. See **`GOVERNANCE.md`** for roles and the merge model and **`CONTRIBUTING.md`** for the branch → PR flow.

### Maintenance exceptions

An approved CIBC digest handoff that only appends to `docs/source-queue.md` may be committed directly to `main`, under `### From the Telegram digest`. **`GOVERNANCE.md` → "What counts as maintenance" is the definition** — its conditions (dedup against both Queue and Processed, explicit approval) and its exclusions are binding, so read it there rather than working from this summary. An owner may also push a **small correction** (a verified name, date, figure, typo or broken-link fix inside existing text, no structural change, primary source in the commit message, local `npm run build` green) straight to `main` under the same section. Everything else, including research extractions and any other page or sidebar edit, takes the branch → PR path with a green `npm run build`.

## Architecture

A standard Starlight docs site with one critical convention:

- **All content is Markdown in `src/content/docs/<section>/*.md`.** Each top-level folder is a sidebar group: `start/`, `idea/`, `concepts/`, `toolkit/`, `run-reports/`, `stories/`, `ecosystem/`, `library/`, plus `about.md` and the `index.mdx` homepage. A few **navigation hubs are `.mdx`** (the homepage and the `concepts/` + `run-reports/` overviews) so they can use `<CardGrid>`/`<LinkCard>`. Body pages stay plain `.md`. Note: `starlight-links-validator` is **pinned to 0.24.0** — 0.24.1 has a regression (upstream #166) that false-flags inbound links to non-root `.mdx` pages. Unpin once it's fixed.
- **The sidebar is hand-curated in `astro.config.mjs`.** Adding a `.md` file does **not** make it appear in navigation — you must add its `{ slug: '<section>/<name>' }` to the `sidebar` array. Forgetting this is the most common mistake; the page builds but is unreachable. **Concepts and Run Reports are split into collapsible theme sub-groups** (nested `{ label, collapsed: true, items: [...] }`) that mirror the H2/H3 groups on each section's overview page — add a new page to the matching sub-group in *both* the sidebar and that overview page, keeping the two in sync.
- **Page conventions:** frontmatter `title` + `description`; plain language; internal links as `/section/slug/`; most concept/run-report pages end with a `## Sources` section. Cross-link generously between Concepts ↔ Run Reports/Stories ↔ Toolkit ↔ Ecosystem. **Asides** (`:::note`, `:::tip`, `:::caution`, `:::danger`, optionally `:::caution[Custom title]`) work in plain `.md` — use them *sparingly* to promote a genuine standout warning/principle into a callout (one per page at most), not to box-ify ordinary prose.
- **Theme uses the approved shared Open Index foundation** — `src/styles/open-index.css` maps the pinned `@citizen-infra/design-system` roles into native Starlight. Keep the wiki a reading resource, preserve its navigation/search and theme ownership, and do not replace its content structure with the club homepage. Shared typography/palette adoption does not authorize new logo or image artwork; the asset rule below remains binding.
- **Mobile typography is task-specific** — retain Open Index colours and Public Sans, but do not force its desktop/display-oriented minimum type sizes into Starlight's phone UI. Use the wiki's compact mobile reading/control scale, preserve touch targets and user text resizing, and judge real heading wrapping, reading density and chrome proportions rather than treating zero overflow or accessibility scans as visual approval.
- **Reading takes priority over chrome** — page titles wrap whole words without automatic hyphenation. Keep the desktop contents rail independently bounded and responsive; do not reuse the left navigation rail's width or let empty contents space squeeze the article. Verify actual column allocations and heading wrapping, not only document overflow.

## How content is produced

Pages are written by **decomposing external sources** (talks, podcasts, papers) across the wiki. When processing a source, route each extracted item to its container, and **create a new page/section (and wire it into the sidebar) when nothing fits** rather than force-fitting:

| Item | Goes to |
|------|---------|
| A usable tool | `toolkit/` (grouped by what a citizen is trying to do) |
| An organisation / community / network | `ecosystem/overview.md` |
| A specific, dated deliberation | `run-reports/` |
| A method, idea, or thinker's argument | `concepts/` |
| A grassroots, non-deliberation case | `stories/` |
| A book / paper / talk / article | `library/reading-and-sources.md` |

Per-source backlog (items not yet written) is tracked as **GitHub Issues labelled `content-backlog`** on this repo, one issue per source.

## Editorial discipline (load-bearing)

- **Verify names and figures against primary sources before publishing.** Auto-transcribed talks garble names (e.g. an interviewee's org or a platform). Cite every figure to a public source; mark unknowns or ongoing processes as pending; omit anything you can't verify rather than guess.
- **Cite, don't republish, semi-private sources.** When a source was shared in a group thread or as a link-shared doc (HackMD, Google Drive), attribute the ideas in the page's `## Sources` by title/author **without** a hyperlink. Only genuinely-public URLs (published articles, product sites, videos) go in the Library.
- **Link relevant Book Power companions.** When a Book Power MCP is built from a book or toolbox that materially underpins a page, add a contextual link in `## Sources`; when the MCP is itself a useful tool for the page's job, include it in the relevant Toolkit page too. Link to the public `bookpower.org/<slug>/` catalog page rather than the raw MCP endpoint so readers get the current access, licence, and installation details. Do not attach these links to passing mentions of an author or topic.
- **No AI-generated brand assets and no AI attribution** in published content or commit trailers on this public repo. Match the existing clean, imperative commit style.

## Local-only directories (gitignored — do not publish their contents)

- `docs/research/` — `/process-source` extractions: full working notes a page is written *from*, never published as-is. May contain sensitive material.
- `docs/superpowers/` — brainstorming specs/plans that name collaborators and internal recordings.
- `docs/process-notes.md` — per-session process log.
