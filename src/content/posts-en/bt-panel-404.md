---
title: "BT Panel Login Returns 404, HTTPS Won't Connect — What's Wrong?"
pubDatetime: "2026-04-17T00:00:00.000Z"
description: "BT Panel returns 404, and the usual advice — port not open, wrong security entry — isn't the cause. A real case: the panel port was taken by Nginx. Change the port and open the firewall."
author: "Xiaozha"
tags: ["Tutorial", "Self-Hosting"]
draft: false
ogImage: "/images/bt-panel-404-en-real.webp"
coverAlt: "Racks of neatly arranged server cabinets and network equipment in a data center"
zhSlug: "bt-panel-404"
---

A WordPress site suddenly went white screen. I went into BT Panel to investigate — and the panel itself wouldn't open.

HTTPS gave "This site can't provide a secure connection." HTTP gave a plain 404 Not Found.

Search online and every answer says the same thing: port not open, or wrong security entry path. Run `bt 14` to check, they say. But I'd already verified — IP, port, and entry path were all correct.

Here's the real cause from this case, and the fix. It wasn't the port config — the port was taken.

## Rule Out the Usual Answers First

First, I checked each common answer in turn:

- Port open? Yes
- Security entry right? Checked with `bt 14` — correct
- Typo in the IP or port? Verified repeatedly

None of the common answers fit, which means the problem is elsewhere. Don't keep spinning on this layer.

## The Real Cause: Nginx Took the Port

With web searches going nowhere, I switched to an SSH terminal with an AI assistant to inspect the server directly. That's when I found it: **the BT Panel port was occupied by another process.**

Which process? **Nginx.**

The panel service and Nginx were fighting over the same port. Nginx held it, so the panel couldn't start — and from outside that shows up as a 404 or a failed connection.

## The Fix

Two steps:

**1. Give BT Panel a different port.** I switched mine to `8888`.

**2. Open the new port in the firewall.** Allow 8888 in the server management console.

That was it — the panel came back.

## Next Time, Check in This Order

- First check whether the port is taken (`ss -tlnp` or `lsof -i:PORT`) — don't rush to change the security entry
- Find out who's holding it — Nginx, Apache, or something else
- Move to a free port, and remember to open it in the firewall

Port conflicts are misleading on the surface — 404, connection refused — but the root cause is often one command away.
