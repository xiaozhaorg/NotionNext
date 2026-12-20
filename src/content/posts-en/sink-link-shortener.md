---
title: Paying for a Link Shortener? Self-Host Sink on Cloudflare's Free Tier, Analytics Included
pubDatetime: "2026-12-20T17:00:00.000Z"
description: "Sink is an open-source link shortener that runs entirely on Cloudflare, with click analytics, custom slugs, passwords, expiry, device/country routing, QR codes and MCP. This post covers what it is, how to deploy it, who it's for, and what to watch, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - link-shortener
draft: false
ogImage: "/images/sink-link-shortener-en-real.webp"
coverAlt: "Cloudflare link shortener interface with link list and click analytics dashboard"
zhSlug: "sink-link-shortener"
---

Share a link and the URL is a screenful of gibberish.
Use someone else's shortener, and your traffic goes through a third party — one day they shut down and every link 404s.
You want to host your own, but don't want a server just for that.

This one's for you. With **Sink**, an open-source link shortener that runs entirely on Cloudflare's free tier — no server, click analytics built in, and routing by device or country.

The whole path: **fork the repo → deploy to Cloudflare Workers → set a Site Token → start shortening.** The official docs recommend Workers; Pages deployment is marked deprecated.

## What is Sink

In one line: **a simple, fast, secure, serverless link shortener with analytics, running entirely on Cloudflare.**

The project is `miantiao-me/Sink` on GitHub. As of 2026-12-20 it has 7,348 stars and 5,515 forks, is written in TypeScript (Nuxt 4), licensed AGPL-3.0, and its latest commit was 2026-12-20 — very active. [Repository](https://github.com/miantiao-me/Sink) · [Site](https://sink.cool) · [Docs](https://docs.sink.cool)

It's been featured on Hacker News, and the official positioning is a self-hosted shortener for **individuals and small teams**. For enterprise needs (multi-user, SLA), they point you to their commercial S.EE.

## What it can do

From the official README:

- 🔗 **URL shortening**: compress to the minimum
- 📈 **Analytics**: link data and visitor stats
- 🎨 **Custom slugs**: personalized short codes, UTM parameters, optional case sensitivity
- 🪄 **AI assistance**: optional Workers AI to generate slugs and social preview metadata from the destination
- ⏰ **Link control**: expiry, passwords, unsafe-link warning pages
- 📱 **Smart routing**: redirect by device or country
- 🖼️ **Social previews**: custom title, description, image
- 📊 **Near-real-time analytics**: a live 3D globe and event log via 10-second polling (not SSE/WebSocket)
- 🔲 **QR codes**: generate one for each short link
- 📦 **Import/export**: links via JSON, analytics via CSV
- 🌍 **Multi-language**: full i18n for the dashboard and redirect pages

There's also a **built-in MCP endpoint** at `POST /api/mcp` so AI clients can manage links and read analytics.

## How to deploy

Cloudflare Workers is the recommended route (Pages deprecated). Steps and links from the [official docs](https://docs.sink.cool/deployment/workers), checked 2026-12-20.

**Graphical deployment**: fork the repo → import into Cloudflare → configure the D1 database and environment variables per the docs → deploy.

**Fastest way to try it**: use the official demo at [sink.cool/dashboard](https://sink.cool/dashboard), with Site Token `SinkCool`.

Tech stack (from the README):

- **Framework**: Nuxt 4
- **Database**: Cloudflare D1 as the authoritative store; Workers KV as a write-through read cache
- **Analytics**: Cloudflare Workers Analytics Engine
- **Object storage**: R2 for optional logical JSON snapshots
- **AI**: optional Workers AI
- **ORM**: Drizzle ORM

Full environment variables and wrangler config are in the [configuration docs](https://docs.sink.cool/configuration/) — I won't invent commands; follow that page.

## Hook it up to AI (MCP)

Sink ships an MCP endpoint. Official example:

```sh
claude mcp add --transport http sink https://sink.cool/api/mcp \
  --header "Authorization: Bearer SinkCool"
```

Swap in your own domain and `NUXT_SITE_TOKEN`. Any client supporting HTTP transport with custom headers can connect. Tools exposed cover link CRUD, tags, counts, and analytics reads (counters, time series, top values per dimension).

## Relationship to Slite

The README notes: Sink and [Slite](https://github.com/miantiao-me/Slite) are sibling versions of the same link-management and analytics project. Sink runs on Cloudflare serverless; Slite runs as a local Node.js 24+ / Docker process. Features, API contracts, and file organization stay compatible where practical; neither is a legacy branch or replacement.

Want Docker/local? Use Slite. Want zero ops? Use Sink.

## A few things to watch

1. **Pages deployment is deprecated.** Official docs recommend Workers only — don't follow old Pages tutorials.
2. **AGPL-3.0 license.** Fine for self-hosting; offering it as a network service triggers open-source obligations.
3. **Free tiers have limits.** D1, KV, and Analytics Engine are free up to a point — fine for personal use, not for a high-traffic public shortener.
4. **Guard the Site Token.** It's the dashboard credential; a leak lets others edit your links.
5. **Enterprise needs? S.EE.** Multi-user and SLAs aren't in the free version.

## Resources

- Site: https://sink.cool
- Live demo: https://sink.cool/dashboard (Token: `SinkCool`)
- Docs: https://docs.sink.cool
- API reference: https://sink.cool/_docs/scalar
- GitHub repo: https://github.com/miantiao-me/Sink
- Workers deployment: https://docs.sink.cool/deployment/workers
- Local version Slite: https://github.com/miantiao-me/Slite
- Video tutorial: https://www.youtube.com/watch?v=MkU23U2VE9E

## FAQ

### Is Sink free?

Open-source and free (AGPL-3.0). Deployment within Cloudflare's free tier is essentially zero cost. The demo is free to try; the commercial S.EE is separate.

### How does it compare to paid shorteners?

For individuals and small teams it has more than enough, plus analytics and self-hosting. What's missing is multi-user permissions, SLA, and support — the official answer there is S.EE.

### Can I migrate my data?

Yes. Links via JSON import/export, analytics via CSV. It's all in your own account, so you're not locked in.

### Do I have to use Cloudflare?

Sink itself is the Cloudflare edition. For local/self-hosted server use, there's the sibling Slite (Node.js 24+ / Docker) with broadly matching features.

---

Tired of depending on third-party shorteners? Self-host Sink on Cloudflare — free, with click analytics. Found it useful? Tell me your short-link setup in the comments.
