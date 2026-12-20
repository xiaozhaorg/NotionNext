---
title: Tired of Googling a Tool for Every Tiny Task? This Open-Source Box Has 86 in One Place
pubDatetime: "2026-12-20T10:00:00.000Z"
description: "IT-Tools is an open-source online toolbox by CorentinTh, with 86 tools in 10 categories — encoding, hashing, regex testing, JSON handling, network calculators and more. Use it at it-tools.tech or self-host with one Docker line. This post walks through what it includes, how to deploy it, and the limits of the free self-hosted route, all from the official repo."
author: 小吒
tags:
  - tool
  - open-source
  - productivity
draft: false
ogImage: "/images/it-tools-dev-toolbox-en-real.webp"
coverAlt: "Online developer toolbox interface illustration with category navigation and multiple utilities"
zhSlug: "it-tools-dev-toolbox"
---

Need to Base64-encode a string, hash a password, or pretty-print some JSON? What do you do — search "online tool", land on an ad-stuffed site, and close three pop-ups before finding the input box?

Worse, you never remember which domain you used last time. So you search again, get a different pile of unfamiliar sites, and some of them quietly ship your data to their servers. A secret key, an access token — would you paste that in?

I recently came across an open-source project called **IT-Tools**. It packs 86 common utilities into a single page, organized by category, running entirely in your browser — your data never leaves it. The hosted version is free to use, and you can self-host it with one Docker line. Here's what it actually includes, how to deploy it, and where the boundaries are, based on the official repo.

## What is IT-Tools

In one line: **an online toolbox for developers and IT people — 86 tools in 10 categories, all running locally in the browser.**

The project is `CorentinTh/it-tools` on GitHub. As of 2026-12-20 it has 41,532 stars and 5,651 forks, is licensed GPL-3.0, written in Vue, and its latest commit was 2026-12-19 — an actively maintained project. [Repository](https://github.com/CorentinTh/it-tools)

The hosted version is at [it-tools.tech](https://it-tools.tech). Open it and use it — no signup, no login. It's continuously deployed via Vercel, with a clean interface and no ad slots.

The key point: **it's front-end only**. Most tools compute locally in your browser, so the text, passwords, and keys you paste in aren't uploaded to a server. That matters when you're handling sensitive data.

## What tools are included

Based on the official source at `src/tools/index.ts` (checked 2026-12-20 on the current `main` branch — 86 tools in 10 categories), here are the notable ones:

- **Crypto (11)**: text hashing (MD5/SHA family), HMAC generation, bcrypt, RSA key pairs, JWT parsing, BIP39 mnemonics, OTP generation and validation
- **Converter (20)**: Base64 file/string conversion, number bases, case conversion, colors, timestamps, Roman numerals, temperature units, JSON/YAML/TOML/CSV interconversion
- **Web (16)**: HTML entity escaping, User-Agent parsing, HTTP status code reference, meta tag generator, MIME types, slugify, Markdown to HTML
- **Development (14)**: JSON viewer/minifier/CSV, SQL prettify, regex tester and memo, Git command memo, crontab generator, Docker run to Compose, chmod calculator
- **Network (6)**: IPv4 subnet calculator, IPv4 address conversion and range expansion, IPv6 ULA generator, MAC address generation and lookup
- **Text (7)**: Lorem Ipsum generator, text statistics, text diff, emoji picker, string obfuscator, ASCII text drawer
- **Images and videos (4)**: QR code generator, WiFi QR code, SVG placeholder generator, camera recorder
- **Math / Measurement / Data**: math expression evaluator, percentage and ETA calculators, chronometer, benchmark builder, phone and IBAN parsers

The full list is in the repo's `src/tools/index.ts`. The tool count grows over time — go by the current source.

## Why self-host it

If the hosted version works, why deploy your own? Three reasons:

1. **Your data never leaves your network.** The hosted version is front-end too, but self-hosting gives you full control — process internal keys, customer data, and tokens without trusting a third-party site.
2. **It works offline.** Install it on a NAS or internal server and access it over the LAN, with no dependency on the public internet or Vercel's uptime.
3. **You can add your own tools.** The repo provides a `pnpm run script:create:tool` script that generates the skeleton for a new tool, so you can add your own recurring operations.

If you run a NAS or a homelab, this is the kind of infrastructure you install once and never search for an online tool again.

## How to deploy

The official README lists several options. The simplest is one Docker line (checked 2026-12-20):

**From Docker Hub**:

```bash
docker run -d --name it-tools --restart unless-stopped -p 8080:80 corentinth/it-tools:latest
```

**From GitHub Packages**:

```bash
docker run -d --name it-tools --restart unless-stopped -p 8080:80 ghcr.io/corentinth/it-tools:latest
```

Then open `http://YOUR_IP:8080`. To change the port, edit the number before the colon (e.g. `-p 9000:80`).

Other deployment options are also listed: [Cloudron](https://www.cloudron.io/store/tech.ittools.cloudron.html), [Tipi](https://www.runtipi.io/docs/apps-available), and [Unraid](https://unraid.net/community/apps?q=it-tools) — install from those app stores if you use them.

To build from source, the repo's steps are `pnpm install` → `pnpm dev` (development) / `pnpm build` (production), requiring Node and pnpm.

## A few notes

- **The tool count changes**: the 86 here is from the `main` branch on 2026-12-20; the site's "100+" figure includes planned tools. Go by what you actually see.
- **GPL-3.0 license**: fine for personal and internal business use; if you modify it and offer it as a service, note that the license requires you to open-source derivative code.
- **Not every tool is purely local**: most compute in the browser, but a few that fetch third-party data (like MAC address lookup) go online — check a tool's behavior before feeding it sensitive data.

## Resources

- IT-Tools website: https://it-tools.tech
- GitHub repo: https://github.com/CorentinTh/it-tools
- Docker Hub image: https://hub.docker.com/r/corentinth/it-tools
- Feature requests and feedback: https://github.com/CorentinTh/it-tools/issues
- Author's site: https://corentin.tech

## FAQ

### Does IT-Tools upload my data to a server?

Most tools run locally in your browser, so the text and passwords you enter aren't uploaded. A few that fetch online data (like MAC address lookup) do connect to the internet. For sensitive data, use a self-hosted instance and check the specific tool's behavior.

### Is IT-Tools free?

Yes, and open-source (GPL-3.0). The hosted version is free, and self-hosting with Docker costs nothing but your own machine's resources.

### What's the advantage over an online tool site?

Mainly data control and availability. A self-hosted instance runs on your internal network, keeps data off the internet, works without a connection, and doesn't depend on a third-party site staying up or staying ad-free.

---

Still Googling a tool for every tiny task? Put IT-Tools on your NAS and get 86 utilities in one shot. Found it useful? Let me know which tool you use most in the comments.
