---
title: "Do Cloudflare's Fast IPs Stop Working? Auto-Switching and When to Bother"
pubDatetime: "2026-12-04T00:00:00.000Z"
description: "Picking fast Cloudflare IPs is not a one-time fix. Here's why those IPs degrade, how to tell a bad IP from a broken origin, how to auto-switch, and when the whole exercise isn't worth it."
author: 小吒
tags:
  - Cloudflare
  - Self-hosting
  - Troubleshooting
draft: false
ogImage: "/images/cloudflare-ip-selected-risk-en-real.webp"
coverAlt: "Network nodes and a latency curve showing a fast route degrading over time"
enSlug: "cloudflare-ip-selected-risk"
---

The day you pick fast Cloudflare IPs is great. Latency drops from hundreds of milliseconds to a few dozen, pages open instantly. Then you forget about it.

Weeks or months later, the site is slow again — or returns 502. Is the IP blocked? Should you pick a new batch? Or is something else wrong?

Short answer: **selected IPs do degrade, but slowdowns and 502s aren't always their fault.** Before swapping addresses, work out which segment is failing. Otherwise you can replace ten batches of IPs and still have the same problem.

## Why selected IPs stop working?

They aren't a leased private line. You're borrowing the Cloudflare Anycast addresses that happen to perform well on your route right now. Since "right now" changes, so does the performance:

- **Routes shift.** Carriers and Cloudflare both adjust routing dynamically. A node that exited through one city last week may take a different path today, doubling latency.
- **Some ranges get throttled.** Certain IP blocks get QoS'd or interfered with on some networks. Performance drops without you changing anything.
- **The IP pool changes.** Cloudflare adds and retires address ranges. A few addresses you picked manually may no longer belong to it.
- **Aggressive use wears out faster.** Running a public CDN through obscure ports gets you blocked far sooner than a personal blog does.

So the precise answer to "do they get blocked" is: **rarely by an administrator, constantly by routing drift.** You're defending against ongoing degradation, not a single ban.

## Locate the problem before swapping IPs

This was an expensive lesson. A site I run started returning 502 and my first instinct was "the selected IP finally got blocked." I was about to rotate addresses when I found the real cause: the container had been deleted. There was no backend listening at all. No IP would have fixed it.

**Work from near to far, not far to near:**

1. **The origin.** `curl 127.0.0.1:port` on the server itself. If that fails, the problem is your app or container, not the CDN. I skipped this step and guessed at IPs instead.
2. **Origin to edge.** Use `curl -w` to check TTFB. A high value means slow processing upstream or a bad link to Cloudflare.
3. **Edge to you.** Test from a different browser or network, such as a phone hotspot. If only your line is slow, suspect local DNS or carrier routing.
4. **The IP itself.** Resolve the same domain to different selected IPs and compare latency and packet loss. Only if a few are clearly worse is the IP actually at fault.

The same approach is laid out in [how to fix a slow Cloudflare Tunnel](./cloudflare-tunnel-slow/): find the segment first, then decide what to touch.

A useful rule of thumb: **502 usually means the origin didn't respond; slowness usually means the link is bad.** Don't treat them as the same disease.

## How to auto-switch?

If you've confirmed genuine IP degradation, swapping a batch manually helps for a while — then stops helping. Automation is the answer.

### Option 1: Scheduled speed tests plus DNS updates

Write a script that tests candidate IPs from multiple vantage points, picks the best few, and updates DNS through the Cloudflare API. Plenty of ready-made implementations exist.

What matters:

- **Don't optimize for latency alone.** Packet loss predicts experience better. An IP at 30 ms dropping 5% of packets is worse than a stable 80 ms one.
- **Use multiple probe points.** Results from your own machine describe your own line only. Probes across different networks are far more reliable.
- **Switch smoothly.** DNS has a TTL, so changes aren't instant. Changing records too often leaves some users stuck on a stale IP, making things worse.

### Option 2: Smart DNS routing

If your DNS provider supports geo- or ISP-based records, you can send different regions to different nodes instead of forcing everyone onto one batch. Configure once, maintain less.

### Option 3: Take a route that doesn't need selected IPs

For many personal sites this is the least maintenance: [Cloudflare Tunnel](./cloudflare-tunnel/) hides the origin and removes the need to pick addresses. The trade-off is that speed is capped by the Tunnel itself, and slowness needs its own [troubleshooting pass](./cloudflare-tunnel-slow/).

No option is universally best: **pick 1 for maximum speed, 2 for low maintenance, 3 for stability and a hidden origin.**

## Is it worth doing?

This should be the first question, not the last. The benefit depends on where your visitors are:

**Worth it** when visitors are mostly domestic, the origin is overseas, and you can't use a domestic CDN. Latency can drop from hundreds of milliseconds to dozens — a visible difference that justifies some upkeep. See [Cloudflare acceleration for China traffic](./cloudflare-ip-optimization/) for the measurement and selection steps.

**Not worth it** when visitors are mainly overseas, the origin is already domestic, or you're behind a domestic CDN. The gain is small while the maintenance never stops.

**One caveat**: if the site is for personal use or gets little traffic, spend the time on content instead of probing IPs. My own approach is to automate what can be automated and stop watching it.

## Bottom line

Selected IPs are an expiring coupon, not a permanent asset. Once configured, the useful work is knowing when they degrade, checking quickly whether they're actually to blame, and having a lower-maintenance fallback. Get those three right and a slowdown stops being an emergency.

---

**Further reading**

- [Cloudflare acceleration for China traffic: selecting IPs](./cloudflare-ip-optimization/)
- [How to fix a slow Cloudflare Tunnel](./cloudflare-tunnel-slow/)
- [What is Cloudflare Tunnel](./cloudflare-tunnel/)
