---
title: Want Your Own Site Analytics Without a Monthly Bill? Umami Runs on Free Tiers
pubDatetime: "2026-12-20T21:00:00.000Z"
description: "Umami is open-source, cookie-free website analytics (40,907 stars / MIT). This guide covers how it differs from Google Analytics, how to self-host it with Docker, and how to run it for free on Cloudflare/Vercel with Neon's free Postgres — plus the real limits of those free tiers. Data checked 2026-12-20."
author: 小吒
tags:
  - tool
  - open-source
  - analytics
  - free
draft: false
ogImage: "/images/umami-zero-cost-analytics-en-real.webp"
coverAlt: "Website analytics dashboard illustration showing visitors, sources and pageview trends"
enSlug: "umami-zero-cost-analytics"
---

You launched the site. Now you want to know whether anyone actually visits, where they come from, and which pages they read.

You add Google Analytics and get a giant script, cookie banners everywhere, and a privacy headache. You try a domestic analytics tool and find your data living on someone else's server, with ads creeping in.

You want to own your data — without paying a monthly fee just to count visitors.

This guide covers it. **Umami** — open-source, cookie-free, your data stays yours. Run it with Docker on your own box, or ride free tiers on Cloudflare/Vercel at zero cost.

> All policies, limits and star counts were checked on **2026-12-20**. Free tiers change; the official links at the end let you verify the current state before you commit.

## What does Umami do?

Umami is an open-source web and product analytics platform built around **privacy** — no cookies, no individual tracking, just the aggregate numbers you actually want.

Core features:

- ✅ **Visitors / pageviews / duration**: traffic trends, bounce rate and visit length on one screen
- ✅ **Sources**: which search engine, referrer or UTM campaign visitors came from
- ✅ **Behavior**: top pages, live events, user journeys
- ✅ **Conversion & retention**: set a page or event as a goal, track completion, funnels and cohorts
- ✅ **Cookie-free compliance**: no personal data collected, so no cookie-consent banner in most regions

Its positioning is clear: **enough analytics, without bothering your users**. It won't dump ad attribution, audience profiles and everything else on you like GA does. You want "how many, from where" — it gives you exactly that.

Repo data (checked 2026-12-20): `umami-software/umami`, **40,907 stars** / 8,887 forks / MIT / TypeScript / last commit 2026-12-19 — actively maintained.

## Two paths: self-host or free tier

Umami itself is free and open-source. Your only cost is where you put it and which database you use. Two paths — pick by your situation:

| Path | Best for | Cost | What you manage |
|---|---|---|---|
| **Docker self-host** | You have a server / NAS | Free (if server already owned) | Docker, database, reverse proxy |
| **Vercel + Neon free tier** | No server, want it free | $0 (within free limits) | A few signups, env vars |

Either way the data is yours. The only difference is whose machine it runs on. Both paths below.

## Path A: Docker self-host

If you have a server, this is the painless route — the official repo ships a compose file that starts Umami and PostgreSQL together.

```bash
# 1. Clone the official repo (contains docker-compose.yml)
git clone https://github.com/umami-software/umami.git
cd umami

# 2. Start everything (Umami + PostgreSQL)
docker compose up -d
```

Then open `http://your-server-ip:3000`. Default login is `admin` / `umami`, and you're forced to change the password after signing in.

There's also a standalone image if you don't want the whole repo:

```bash
docker pull docker.umami.is/umami-software/umami:latest
```

**Things to watch**:

- Put a reverse proxy + HTTPS in front of it in production (Nginx / Caddy); don't expose port 3000 raw
- Change the default password `umami`
- Postgres data lives in a compose volume — back it up

## Path B: Free tier (Vercel + Neon)

No server needed. The idea: **host the code on Vercel's free tier, use Neon's free Postgres as the database**. Stack the two free tiers and a personal site fits comfortably.

### Step 1: Create a free Postgres database

Sign up at [Neon](https://neon.com/pricing) (no credit card), create a project, and grab the connection string:

```
postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb
```

Neon free-tier limits (checked 2026-12-20):

- ✅ **1 GB storage** per project
- ✅ **100 CU-hours** of compute per month
- ✅ **Auto-pauses after 5 minutes idle** (scale to zero — no compute burn)
- ✅ No credit card, no time limit

For an analytics database, 1 GB holds a long history of visits, and auto-pause means it barely consumes compute — a personal blog is well within the limits.

### Step 2: Deploy to Vercel

1. Fork `umami-software/umami` to your own GitHub
2. Import that repo into [Vercel](https://vercel.com)
3. Set two environment variables:
   - `DATABASE_URL`: the Neon connection string from step 1
   - `APP_SECRET`: a random string — generate with `openssl rand -hex 32`
4. Hit Deploy, wait for the build

Open the Vercel URL you get. Same default login `admin` / `umami` — change it, then add your site in settings, paste the tracking script into your site, and data starts flowing.

**The real limits of the free tier** (don't skip these):

- Neon free is "1 GB per project" — a very high-traffic site will fill it up; upgrade then rather than pushing it
- Vercel free has bandwidth and function-invocation caps — fine for personal sites, but you'll get an over-limit notice if traffic grows
- Free policies are dynamic — **a combo that works today isn't guaranteed free next year**. For a real business, budget for an upgrade

## How it compares to Google Analytics

A few honest points:

- ✅ **Privacy**: no cookies, no individual tracking — Umami's biggest edge, something GA can't match
- ✅ **Data ownership**: self-hosted means your data sits in your own database
- ✅ **Lightweight**: small script, clean pages
- ⚠️ **Less depth**: GA's ad attribution, audience profiles and Google Ads integration aren't here, by design
- ⚠️ **You maintain it**: the self-host path means managing the database, backups and upgrades yourself

If you want "how many visitors, from where, reading what", Umami is more than enough. If you need campaign attribution and detailed user profiles, that's outside its scope.

## FAQ

**Is Umami really free?**
The software is MIT-licensed and free. Your only cost is placement — Docker on your existing server is $0, and Vercel + Neon within free limits is $0 too. You pay only if you exceed free tiers or buy managed hosting.

**Do I need ICP filing (备案)?**
Deployed outside mainland China (Vercel/Cloudflare), no domestic filing needed. Self-hosting on a mainland server follows that server's requirements.

**Can a non-technical person set this up?**
Path B is all clicks in a browser — follow the docs and fill in two environment variables (aside from the one command to generate `APP_SECRET`). Path A needs some Docker familiarity.

**Are visitor numbers accurate?**
Every analytics tool under-counts due to ad blockers, and Umami is no exception. Its value is in trends and sources, not an exact absolute count.

## Resources

- Umami site: https://umami.is
- GitHub: https://github.com/umami-software/umami
- Install docs: https://umami.is/docs
- Neon free tier: https://neon.com/pricing
- Vercel: https://vercel.com

## Wrap-up

If you want to own your site's visitor data without a monthly bill, Umami is the most painless option right now: Docker self-hosting for full control, or Vercel + Neon for a zero-cost start. Before you dive in, remember free policies shift — bookmark the official links above and re-check them periodically.

Found a better zero-cost analytics combo? Let me know in the comments.
