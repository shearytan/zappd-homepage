# Zappd pre-launch homepage

A responsive pre-launch studio for sharing robot ideas, joining the Zappd waitlist, and exporting a personal concept card. The procedural robotic arm is a visual study. It does not generate CAD, simulate motion, or describe a production design.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app starts at `http://localhost:3000`. With database settings missing, the page displays a development configuration notice and the signup API returns an unavailable error. It never confirms an email until the database insert succeeds.

## Configure Neon waitlist storage

1. Set `DATABASE_URL` to your Neon pooled connection string for app requests.
2. Set `DATABASE_URL_UNPOOLED` to the direct connection string used for schema migrations. The migration command prefers this value and falls back to `DATABASE_URL`.
3. Set `WAITLIST_RATE_LIMIT_SECRET` to a separate random secret of at least 32 bytes. The API HMAC-hashes the request address before the database sees it.
4. Set `NEXT_PUBLIC_SITE_URL` to the deployed origin and `NEXT_PUBLIC_CONTACT_EMAIL` to a monitored address for privacy requests and support.
5. Run `npm run db:migrate` to create the waitlist tables and rate-limit function. The migration is safe to run more than once.
6. Restart the app.

Public `NEXT_PUBLIC_*` settings are embedded at build time. Rebuild production after changing them. Keep both database URLs and the rate-limit secret server-side. Do not prefix them with `NEXT_PUBLIC_`.

The API accepts JSON bodies up to 8 KiB. It checks email and idea length, rejects the honeypot field, and allows six attempts per hour per request address. A unique email conflict returns `already_joined` and leaves existing information unchanged. The rate-limit function processes concurrent requests atomically and removes expired keys when another request arrives.

For deployment, ensure the hosting proxy supplies a trusted `x-real-ip` or `x-forwarded-for` header. Without one, all requests use the `unknown` bucket and share its rate limit. Rotate the rate-limit secret to reset hashed limiter keys.

## Optional privacy-conscious analytics

Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to enable the Plausible script. Event names are sent without email addresses, ideas, robot names, or form properties. Analytics is off when this variable is blank. Review your deployment's privacy obligations before enabling third-party analytics.

## Add blog articles

Articles are Markdown files in `content/blog/`. Copy `templates/blog-post.md` to a lowercase kebab-case filename, such as `content/blog/first-robot-build.md`, then update its frontmatter:

```yaml
title: Your article title
date: "2026-11-26"
description: A short summary for article cards and search results.
author: Zappd
draft: true
```

`title`, `date` (`YYYY-MM-DD`), and `description` are required. `author` defaults to `Zappd`. Keep `draft: true` while writing; set it to `false` when the article is ready. A future date also keeps an article hidden until that UTC date. Invalid frontmatter reports the filename and the fields to fix.

For images, add files under `public/blog/` and use local paths beginning with `/blog/`. A frontmatter `image` needs accessible `imageAlt` text. Markdown body images need alt text too; add an optional caption with the image title, for example `![Robot arm](/blog/robot-arm.png "Robot arm on the workbench")`. Raw HTML and remote images are not rendered.

The blog updates immediately in development. To publish a production article, commit the Markdown file and its images, then redeploy the site.

## Verification

```bash
npm test
npm run lint
npm run build
```

Tests cover input parsing, idea and direct signup flow, unavailable storage, normalized Neon inserts, duplicate email handling, rate-limit and database failures, request limits, and PNG card creation/download.

## Current limits

- No Neon connection strings are included. Configure the server environment and run the migration to accept persistent registrations.
- Robot names exist only in page state. Reloading clears the name, and the name is not stored with the waitlist entry.
- The viewer is a procedural art asset, not a CAD assembly or engineering specification.
- The optional card share uses the Web Share API when it can share image files. Its fallback copies the site link; visitors can download the PNG separately.
