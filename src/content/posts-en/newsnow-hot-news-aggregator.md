---
title: Eight Apps Just to Check the Trends? Self-Host a Clean NewsNow Feed
pubDatetime: "2026-12-20T14:00:00.000Z"
description: "NewsNow is an open-source aggregator that pulls multiple platforms' trending lists into one clean page. Deploy it on Cloudflare Pages/Vercel or with Docker, and it even supports MCP. This post covers what it is, how to deploy and configure it, and the transition state to know about, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - news
draft: false
ogImage: "/images/newsnow-hot-news-aggregator-en-real.webp"
coverAlt: "Trending news aggregator interface with multiple platforms' hot lists on one clean page"
zhSlug: "newsnow-hot-news-aggregator"
---

Weibo trending, Zhihu hot, Bilibili popular, Douban, GitHub Trending… to see what people are talking about today, you open app after app, tab after tab.
By the time you're done, you've actually done nothing — but sat through a dozen ads.
You want one clean page that shows it all, without handing your browsing habits to somebody else?

This one's for you. With **NewsNow** you self-host a trending aggregator: multiple platforms' hot lists on one clean page, free on Cloudflare Pages, with your data staying yours.

The whole path: **fork the repo → import to a platform → configure caching → open and browse.** Login sync and the database are advanced steps — I'll cover them later. Get it running first.

## What is NewsNow

In one line: **it pulls multiple platforms' trending lists onto one clean page that updates in real time, and you can host it yourself.**

The project is `newsnext/newsnow` on GitHub. As of 2026-12-20 it has 22,766 stars and 6,221 forks, is written in TypeScript, licensed MIT, and its latest commit was 2026-11-27. [Repository](https://github.com/newsnext/newsnow) · [Live demo](https://newsnow.busiyi.world)

The official README lists:

- ✅ **Clean UI**: designed for reading, without the clutter
- ✅ **Real-time updates**: trending lists refresh automatically
- ✅ **GitHub OAuth login**: sync your data after signing in
- ✅ **30-minute cache**: caches for half an hour by default; logged-in users can force refresh
- ✅ **Adaptive scraping**: adjusts the interval by source update frequency (minimum 2 minutes) to save resources and avoid IP bans
- ✅ **MCP support**: usable as an MCP server from AI tools

If you just want "one clean page to see today's trends," it solves one thing: a clean entry point, everything in one place.

## How to deploy

Commands and config come from the [official README](https://github.com/newsnext/newsnow), checked 2026-12-20.

**Simplest: fork + platform import** (use this when you don't need login or caching)

1. Fork the repo to your own GitHub
2. Import it into Cloudflare Pages or Vercel

Cloudflare Pages build settings:

- Build command: `pnpm run build`
- Output directory: `dist/output/public`

Once it builds, add a domain and you're browsing. This is the cheapest route — Cloudflare Pages' free tier is plenty for personal use.

**Docker**

In the project root:

```bash
docker compose up
```

Set environment variables in `docker-compose.yml`.

**Local development** (Node.js ≥ 20 required):

```bash
corepack enable
pnpm i
pnpm dev
```

## Advanced: login sync and database

For GitHub login + data sync, follow these steps.

**Step 1, create a GitHub App**: open the [GitHub App creation page](https://github.com/settings/applications/new), no special permissions needed, set the callback URL to `https://YOUR_DOMAIN.com/api/oauth/github`, then grab the Client ID and Client Secret.

**Step 2, set environment variables**: rename `example.env.server` to `.env.server` and fill in as needed:

```env
G_CLIENT_ID=your-client-id
G_CLIENT_SECRET=your-client-secret
JWT_SECRET=usually-the-same-client-secret
INIT_TABLE=true
ENABLE_CACHE=true
```

`INIT_TABLE=true` is only needed on first run to create tables; turn it off afterward. `ENABLE_CACHE` toggles caching.

**Step 3, configure the database**: Cloudflare D1 is recommended. Create a D1 database in the Cloudflare dashboard, put `database_id` and `database_name` into `wrangler.toml` (if the file doesn't exist, rename `example.wrangler.toml`). Takes effect on the next deploy. Supported connectors are listed at [unjs/db0](https://db0.unjs.io/connectors).

## Hook it up to AI tools (MCP)

The README ships this MCP config, ready to drop into an MCP-capable AI tool:

```json
{
  "mcpServers": {
    "newsnow": {
      "command": "npx",
      "args": ["-y", "newsnow-mcp-server"],
      "env": {
        "BASE_URL": "https://newsnow.busiyi.world"
      }
    }
  }
}
```

Change `BASE_URL` to your own domain so the AI reads your own trending data.

## The transition state to know about

The official README itself spells this out — worth being straight about:

1. **The project is in a transition phase.** A pinned note says "NewsNext, the next gen of NewsNow, is coming soon" with a waitlist link, the contribution guide is struck through with "we will no longer accept contributions," and the last commit sits at 2026-11-27. Forking and self-hosting works fine today, but keep an eye on the repo announcements and the [waitlist](https://tally.so/r/yPBBYg) for the new version.
2. **The README doesn't fix a source count.** Some write-ups give a specific "supports XX sources" number, but the official README doesn't — so I won't invent one. Check the actual contents of `shared/sources` and `server/sources` in the repo.
3. **Scraping depends on source sites.** Trends come from each platform's pages; when a source redesigns or adds anti-scraping, that list can break. That's a common weakness of all aggregators.
4. **MIT license**, use it freely.

## Resources

- GitHub repo: https://github.com/newsnext/newsnow
- Live demo: https://newsnow.busiyi.world
- Chinese README: https://github.com/newsnext/newsnow/blob/main/README.zh-CN.md
- DB connectors: https://db0.unjs.io/connectors
- MCP package: https://www.npmjs.com/package/newsnow-mcp-server
- NewsNext waitlist: https://tally.so/r/yPBBYg

## FAQ

### Is NewsNow free?

Open-source and free (MIT). Deploying on Cloudflare Pages or Vercel fits within the free tier; a self-hosted server costs whatever you pay for it. The author includes a sponsorship link in the README — entirely voluntary.

### Do sources break?

They can. Trends are scraped from platform pages, so a redesign or anti-scraping change can break a list. Adaptive scraping intervals reduce the risk of bans but can't guarantee every source stays stable.

### How is it different from an RSS reader?

RSS follows sources you choose; NewsNow aggregates what's trending on each platform — one is by your interest, the other by platform heat. Different jobs.

### Is it worth self-hosting now?

Yes, with a caveat: the current version is complete and deploys fine, but it's in a handover phase — the next-gen NewsNext is on the way and official contributions are paused. If long-term maintenance matters to you, watch the new version before investing heavily.

---

Want one clean page for today's trends? Self-host NewsNow and browse for free on Cloudflare Pages. Found it useful? Tell me which platform you'd add first in the comments.
