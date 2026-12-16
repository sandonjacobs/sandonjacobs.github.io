# sandonjacobs.github.io

Source for [sandonjacobs.github.io](https://sandonjacobs.github.io): articles, short notes, talks and demo repos.
It's built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run it locally

Node is pinned in `mise.toml`.

```bash
mise install
npm install
npm run dev        # http://localhost:4321 (draft content shows up here)
npm run build      # production build into dist/ (drafts are left out)
npm run preview    # serve dist/
```

`npm run check` type-checks the pages and validates every content file against its schema.

## Adding content

Everything is Markdown in `src/content/`. The file name becomes the URL. The fields each kind accepts are defined in
[`src/content.config.ts`](src/content.config.ts), and the build fails if a file doesn't match.
Set `draft: true` on anything to keep it out of the published site.

| Kind  | Folder                | URL               | Required front matter                  |
|-------|-----------------------|-------------------|----------------------------------------|
| Post  | `src/content/posts/`  | `/blog/<file>/`   | `title`, `description`, `date`         |
| Note  | `src/content/notes/`  | `/notes/<file>/`  | `title`, `date`                        |
| Talk  | `src/content/talks/`  | `/talks/<file>/`  | `title`, `abstract`                    |
| Demo  | `src/content/demos/`  | `/demos/<file>/`  | `title`, `repo` (`owner/name`), `summary` |

### A new post

```markdown
---
title: Share groups in practice
description: What changes when you move from a consumer group to a share group.
date: 2027-01-10
tags: [Apache Kafka, KIP-932]
# canonicalUrl: https://...   # if it was first published elsewhere
---

Your post here.
```

### A new talk, or a new event for an existing talk

```yaml
---
title: My Talk
abstract: One paragraph, the same as the CFP.
tags: [Apache Kafka]
repo: sandonjacobs/my-talk-demo      # optional: the "Demo code" button
demos: [some-demo-id]                # optional: file names in src/content/demos/
slidesUrl: https://...               # optional: latest slides
events:
  - name: Some Conference 2027
    date: 2027-03-14
    location: City, ST
    url: https://...
    slidesUrl: https://...
    videoUrl: https://...
---
```

Talks are sorted by their most recent event date. One with a future date gets an "upcoming" badge.

### Demos and the GitHub API

Demo cards show the repo's stars, language and last push. These are fetched from the GitHub API at build time
(`src/lib/github.ts`). Locally, export `GITHUB_TOKEN` if you hit the anonymous rate limit. The deploy workflow passes
one in, and it also rebuilds weekly so those numbers stay current.

## Deploying

The workflow is in `.github/workflows/deploy.yml`. In the repo's **Settings → Pages**, **Source** must be set to
**GitHub Actions**.

For a custom domain later: add `public/CNAME` with the domain, update `site` in `astro.config.mjs`, and set up DNS.
