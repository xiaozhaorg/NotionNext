---
title: "Tencent EdgeOne Hands-On: Free Domestic CDN, the Best Cloudflare Alternative"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Put your site on Cloudflare but it's still slow in mainland China? Tencent EdgeOne offers quality domestic CDN nodes and a free tier — a Cloudflare alternative built for Chinese visitors. What it does, how to set it up, and whether the free plan is enough."
author: "Xiaozha"
tags: ["Cloudflare", "CDN", "Free Tools"]
draft: false
ogImage: "/images/tencent-edgeone-en-real.webp"
coverAlt: "Data center server rack with blinking network LEDs"
zhSlug: "tencent-edgeone"
---

Put your site on Cloudflare, but friends back home still see it load at a crawl?

Cloudflare has nodes all over the world, but the route into mainland China has always been its weak spot.

Here's an option built to patch exactly that gap: Tencent EdgeOne. It has quality domestic nodes, a free tier, and bundles DDoS and WAF protection in. What it does, how to set it up, and whether the free plan is enough — all in one place.

## What Can EdgeOne Actually Do

It's not just a CDN. It packages CDN, DDoS protection, WAF, and edge computing into one platform. The bits that matter most for a personal site:

- **Domestic acceleration** — all three Chinese carriers plus major overseas regions
- **DDoS protection** — 2 Gbps even on the free plan
- **WAF** — blocks SQL injection, XSS, and CC attacks
- **HTTPS certificates** — free SSL, auto-renewing
- **Edge functions** — run JavaScript at the edge
- **Live stats** — traffic, bandwidth, and request counts

## How Do You Set It Up

Four steps:

**1. Activate** — search `EdgeOne` in the Tencent Cloud console and activate it. New accounts get a free trial allowance.

**2. Add your site** — enter your domain; it scans your existing DNS records automatically. Choose NS or CNAME onboarding.

**3. Set cache rules** — long cache for static assets (images, CSS, JS), short cache for HTML.

**4. Enable HTTPS** — request a free SSL cert in one click; it deploys automatically. Forced redirects and HSTS are supported.

## Is It Actually Faster in China

Use a tool like Pingdom or GTmetrix to test the same site before and after, watching two numbers in particular: load speed and Time to First Byte (TTFB).

What I saw: visitors in mainland China opened the site noticeably faster, with TTFB dropping from the several-hundred-millisecond range to around two hundred.

That said, speed-test numbers depend heavily on the site, the line, and the time of day — don't copy someone else's figures. Test your own site once; that's the number that counts.

## Versus Cloudflare: Which Should You Pick

Short version: **mostly Chinese visitors → EdgeOne; need global reach too → Cloudflare is steadier.**

EdgeOne wins on domestic nodes and access speed. Cloudflare wins on global node count, ecosystem, and feature depth.

Want both? Route domestic traffic through EdgeOne and international traffic through Cloudflare.

## Is the Free Tier Enough

The free plan includes, per month:

- **10 GB** of traffic
- **1 million** requests
- **2 Gbps** DDoS protection

Enough for a personal blog or small site. Beyond that it's pay-as-you-go, at reasonable rates.

## What to Know Before You Start

Pros:

- Quality domestic nodes, a real speed boost for Chinese visitors
- CDN plus security in one place, no stitching tools together
- Free tier is friendly to personal sites

Caveats:

- Overages cost money
- Overseas nodes and ecosystem are thinner than Cloudflare's
- Requires a Tencent Cloud account, and sites hosted in China need an ICP filing

## Resources

- Tencent EdgeOne: https://cloud.tencent.com/product/teo
- Free tier details: https://cloud.tencent.com/document/product/1552
