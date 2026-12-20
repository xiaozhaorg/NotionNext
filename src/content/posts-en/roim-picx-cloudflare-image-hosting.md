---
title: Image Hosting With No Fees or Egress Bills? Build One on Cloudflare's Free Tier
pubDatetime: "2026-12-20T18:00:00.000Z"
description: "roim-picx is a free image host built on Cloudflare Worker, R2, Pages and D1, with batch upload, album management, access stats, expiry deletion and multi-platform login. This post covers what it does, how to deploy it, the free-tier limits, and what to watch, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - image-hosting
draft: false
ogImage: "/images/roim-picx-cloudflare-image-hosting-en-real.webp"
coverAlt: "Cloudflare self-hosted image gallery interface with image list, albums and upload"
zhSlug: "roim-picx-cloudflare-image-hosting"
---

Upload an image to a public host, and one day the host dies and every post shows a broken image.
Use object storage directly, and egress fees pile up as your images grow.
You want a free, stable image host you control — with batch upload and management?

This one's for you. With **roim-picx**, a free image host built on Cloudflare's full stack (Worker + R2 + Pages + D1) — 10GB storage, 3 million unmetered requests per month, and zero server cost.

The whole path: **fork the repo → enable Cloudflare R2 → create a Pages project linked to the repo → bind R2/KV and set env vars → import the D1 schema → done.**

## What is roim-picx

In one line: **a free image host on Cloudflare — images in R2, metadata in D1, Vue 3 front end, self-hosted at zero cost.**

The project is `roimdev/roim-picx` on GitHub. As of 2026-12-20 it has 300 stars, is TypeScript / Vue 3, and its latest commit was 2026-03-16. [Repository](https://github.com/roimdev/roim-picx) · [Live preview](https://roim.page)

Free tier (from the README, checked 2026-12-20):

- 💾 **10GB free storage**
- 🚀 **3 million unmetered image requests/month** (100,000/day cap)
- 📤 **1 million uploads/month**
- 🆓 **Zero-cost deployment**, no server to buy

⚠️ The live preview is a demo with daily limits and periodic data purges — **don't use it for production**.

## What it can do

A thorough feature list from the README:

- 📦 Batch upload, upload by directory, keep original names, custom expiry
- 📋 Image list, pagination, query by directory, prefix search
- 📁 Create directories, rename images, delete
- 🔗 One-click link copy, delete links
- 🔐 Simple auth, multi-platform login (GitHub / Google / Steam)
- ⏰ Auto-delete expired files
- 👤 Uploads tied to logged-in users
- 📊 Access stats and popularity analysis
- 🖼️ Album management (create, edit, public/encrypted sharing)
- 📱 Mobile-responsive
- 🛡️ NSFW detection, text watermarks
- 💾 D1-persistent metadata, one-click sync of historical R2 data to D1
- 🌐 Optional Hugging Face storage

For bloggers and note-takers, it solves one thing: a stable free place for images that you control.

## How to deploy

Steps from the [official README](https://github.com/roimdev/roim-picx), checked 2026-12-20.

**1. Fork** the repo to your GitHub.

**2. Enable Cloudflare R2** (requires a card, but free-tier usage costs nothing).

**3. Create a Pages project** and connect your fork.

**4. Set environment variables** (Settings → Variables and Secrets). Required:

| Variable | Example | Purpose |
|---|---|---|
| `BASE_URL` | `https://picx.your-domain.com` | App root domain, used to build full links |
| `PICX_AUTH_TOKEN` | `your-secret-token` | Admin token |

Optional vars cover GitHub / Google / Steam OAuth, Hugging Face storage, and more — see the README table.

**5. Bind R2 and KV** in the project's function settings, with names matching the code's Env.

**6. Import the D1 schema**:

```bash
npx wrangler d1 execute --remote --file=./migrations/0001_init.sql
```

For the first upgrade:

```bash
wrangler d1 migrations apply --remote
```

Once the build succeeds, it's live.

## Syncing historical data

If you already have images in R2 but not in D1, use the built-in API:

```bash
curl -X POST -H "Authorization: " \
  -H "Content-Type: application/json" \
  -d '{"limit": 100}' \
  "https://your-domain.com/rest/admin/sync-r2-to-d1"
```

If the response has `hasMore: true`, pass `nextCursor` as the `cursor` parameter on the next call.

## A few things to watch

1. **R2 requires a credit card.** Free tier costs nothing, but no card means no R2. Consider the Hugging Face storage mode (`STORAGE_TYPE=HF`).
2. **100,000 requests/day cap.** Three million a month looks generous, but the daily ceiling is 100k — don't run a high-traffic image host on it.
3. **Don't treat the preview as production.** The docs say data is purged and daily limits apply.
4. **Know the stack.** Vue 3 + Element Plus + Hono + Cloudflare Pages Functions — modifying the code means learning that.
5. **A ~300-star project.** Latest commit 2026-03-16; check the issues before committing.

## Resources

- Live preview: https://roim.page
- GitHub repo: https://github.com/roimdev/roim-picx
- Reference project cfworker-kv-image-hosting: https://github.com/realByg/cfworker-kv-image-hosting
- Cloudflare R2: https://developers.cloudflare.com/r2/
- Cloudflare D1: https://developers.cloudflare.com/d1/

## FAQ

### Is it really free?

Within Cloudflare's free tier: 10GB storage, 3 million unmetered requests/month, 1 million uploads/month. R2 needs a card but costs nothing at that level. Beyond the tier, standard Cloudflare pricing applies.

### Will my images get purged?

Not on your own deployment (unless you set an expiry). The official preview purges data periodically — don't store important images there.

### Does it work with PicGo?

The README doesn't document PicGo integration; it focuses on web batch upload. There's a REST endpoint (`/rest/upload`), but no PicGo config is provided — you'd need to wire that up yourself.

### How is it different from using R2 directly?

Plain R2 is storage with no management UI, albums, stats, or login. roim-picx adds a full image-hosting front end on top of R2 — useful if you don't want to build one.

---

Want a free image host you control? Build roim-picx on Cloudflare — 10GB storage, no egress fees. Found it useful? Tell me your image-hosting setup in the comments.
