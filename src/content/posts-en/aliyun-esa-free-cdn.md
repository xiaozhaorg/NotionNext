---
title: "Alibaba Cloud ESA Free Tier: Unlimited-Traffic Global CDN, Free for Good?"
pubDatetime: "2026-12-21T00:00:00.000Z"
description: Alibaba Cloud's Edge Security Acceleration (ESA) free tier is permanently free with unlimited traffic and no invitation code, bundling CDN, WAF, DDoS protection and edge functions. This guide covers exactly what's free, how to activate it in three steps, why mainland China is excluded, and how it compares with EdgeOne and Cloudflare.
author: 小吒
tags:
  - CDN
  - Free Tools
  - Freebies
  - Alibaba Cloud
draft: false
sourceUrl: "https://xiaozha.org/en/article/aliyun-esa-free-cdn"
ogImage: "/images/aliyun-esa-free-cdn-en-real.webp"
coverAlt: "Global network nodes and secure data acceleration illustration"
zhSlug: "aliyun-esa-free-cdn"
---

Cloudflare is free, but slow for visitors in mainland China. Tencent EdgeOne is fast domestically, but its free tier caps at 10GB of traffic.

If what you need is **overseas acceleration without a traffic meter hanging over you**, there's another option worth a look — the Alibaba Cloud ESA free tier.

It bundles CDN, WAF, DDoS protection, edge functions and DNS into one product, and the free plan is officially described as "permanently free, unlimited traffic, no invitation code required." Sounds great — but there's one catch you need to know up front, or you'll waste your time.

## 1. What Is ESA

ESA stands for Edge Security Acceleration — Alibaba Cloud's edge acceleration product, formerly DCDN.

It isn't just a CDN. It packs several things together:

- **CDN acceleration**: global edge nodes distributing static assets
- **WAF**: blocks SQL injection, XSS and malicious scanning
- **DDoS protection**: platform-level traffic scrubbing
- **Edge functions**: run JavaScript at the edge
- **DNS and certificates**: free SSL and intelligent resolution

For a personal site, the valuable part is that acceleration and protection live in one place — no more stitching together one vendor for CDN and another for WAF.

## 2. What Exactly Is Free

The most important line first: **the free tier is permanently free, with unlimited traffic, no invitation code and no tasks required.**

That's straight from Alibaba Cloud's international campaign page — the Entrance edition is "Eternal-Free," with "Unlimited free traffic (no SLA)" and "No redemption codes required, and no tasks to unlock." You can activate it any time from the console.

Here's what the free tier actually gives you:

- **Permanently free**: not a one-month trial, but an ongoing free tier
- **Unlimited traffic**: no per-GB billing — the biggest difference from EdgeOne's free tier
- **No invitation code**: no referrals, no sign-up drives
- **Global acceleration**: coverage outside mainland China
- **Free certificates**: SSL/TLS across the full chain, auto-issued
- **Baseline protection**: platform-level DDoS, smart anti-scraping, basic bot management
- **Edge functions**: 100,000 requests per day
- **Logs and analytics**: basic statistics available

For a landscape where most CDNs meter traffic, "unlimited plus free" stacked together genuinely saves money.

## 3. The Biggest Catch: Mainland China Is Excluded

This one deserves its own section, or you'll be in for a surprise.

**The free tier's acceleration region excludes mainland China.**

The campaign page says it plainly: CDN in global regions (exclude the regions in the Chinese mainland). In other words, it accelerates overseas access — it's the right fit if your visitors are mostly overseas or your site targets an international audience.

If your visitors are mostly in mainland China, the free tier won't help. Use EdgeOne or a domestic CDN with proper ICP filing instead.

A simple rule of thumb: **overseas visitors pick ESA free tier, domestic visitors pick EdgeOne, and if you need both, run both.**

## 4. Activate It in Three Steps

The international free tier needs no invitation code — just activate:

**1. Open the console** — go to the ESA console (link at the end) and sign in with an Alibaba Cloud international account. Create one first if you don't have it.

**2. Add a site** — enter your domain and complete ownership verification (usually by adding a DNS record).

**3. Pick the Entrance plan** — on the plan selection page choose the free (Entrance) tier, then CNAME your domain to the address it provides and wait for DNS to propagate.

No referrals, no invitation code. This is a different thing from the domestic site's "refer friends for quota" campaign.

## 5. What It Can and Can't Do

The capable side is covered above — acceleration, protection, certificates, edge functions, all included.

But here's the honest part:

- **No SLA**: officially "no SLA" — the free tier makes no availability guarantee, so don't put core production workloads entirely on it
- **Test-use positioning**: the domestic site defines the free plan as "for personal and non-core business testing only, not for high-traffic workloads"; the international tier is unlimited but likewise carries no SLA
- **Small rule quotas**: five rules each for caching, security and origin — not enough for complex setups
- **No mainland China**: worth repeating, and the easiest thing to overlook

So the sensible use is personal sites, overseas blogs, staging environments and non-core workloads — great value to get for free. For revenue-critical business, move to a paid tier.

## 6. What About That "Refer Friends for a Plan" Campaign

If you arrived via an invitation link, you may have landed on a page about "invite friends to get a free plan and vouchers."

Here's the honest note: **that's a domestic-site referral campaign that ran from 2025-12-11 to 2026-03-15 — it has already ended.**

The leaderboards, vouchers and physical prizes on that page were part of the old campaign and can no longer be claimed. The international free tier doesn't go through that process at all — just open the Entrance tier in the console.

Don't get sidetracked by an expired campaign page, and don't click invitation links with tracking codes shared by others — that only credits someone else's referral count.

## 7. How It Compares with EdgeOne and Cloudflare

The boundaries are fairly clear:

- **ESA free tier**: overseas visitors, unlimited traffic, acceleration plus protection in one → pick this
- **EdgeOne**: domestic visitors, Chinese node performance, 10GB free traffic is enough → pick this
- **Cloudflare**: global ecosystem, rich features and mature documentation → pick this

ESA free tier and EdgeOne free tier aren't substitutes — they cover different directions, one for overseas and one for domestic. A zero-budget personal site can run both, each handling the traffic it's best at.

## Resources

- ESA free tier activation: https://esa.console.aliyun.com/commonBuy
- Free tier claim guide (official docs): https://www.alibabacloud.com/help/doc-detail/2936616.html
- Plan feature comparison: https://www.alibabacloud.com/help/edge-security-acceleration/esa/product-overview/package-function-comparison
- Free campaign page (international): https://www.alibabacloud.com/campaign/esa-referral-program
- ESA product docs: https://help.aliyun.com/zh/edge-security-acceleration/esa

## FAQ

### Is the ESA free tier really free forever?
The international Entrance edition is labeled "Eternal-Free" — an ongoing free tier with unlimited traffic and no invitation code. But there's no SLA, so availability isn't guaranteed.

### Can mainland China visitors use it?
The free tier's acceleration region excludes mainland China. For domestic visitors, use EdgeOne or a domestic CDN.

### Do I need an invitation code or referrals?
The international free tier needs neither — activate directly in the console. The domestic "refer friends for quota" campaign ended on 2026-03-15.

### Is the free tier traffic really unlimited?
The international Entrance edition is officially "Unlimited free traffic." The domestic free plan is positioned for testing and not for high-traffic workloads — don't treat it as a core production environment.

### ESA or EdgeOne free tier?
ESA for overseas visitors, EdgeOne for domestic visitors. They cover different directions, and you can use both.

---

*Data verified on 2026-12-21, sourced from Alibaba Cloud's official campaign page and product documentation. Free policies and campaign periods may change — check the official pages for current terms before activating.*
