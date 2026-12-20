---
title: Every Signup Floods Your Inbox? Self-Host a Temporary Email on Cloudflare
pubDatetime: "2026-12-20T22:00:00.000Z"
description: "cloudflare_temp_email is a self-hosted temporary email service built entirely on Cloudflare's free services, with send/receive, attachments, SMTP/IMAP, Telegram and AI code extraction. This post covers what it does, how to deploy it, how it differs from a domain mailbox, and what to watch, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - email
draft: false
ogImage: "/images/cloudflare-temp-email-en-real.webp"
coverAlt: "Self-hosted temporary email interface with inbox, code extraction and admin console"
zhSlug: "cloudflare-temp-email"
---

Every signup needs an email — put your real one and the spam never stops.
Use a public disposable inbox and its domain is blacklisted everywhere, codes never arrive, and privacy is questionable.
You want a temporary mailbox on your own domain, without running a mail server?

This one's for you. With **cloudflare_temp_email**, a full-featured temporary email service built entirely on Cloudflare's free services — your own domain, zero cost, with code extraction, Telegram, and AI.

The whole path: **prepare a domain → deploy the Worker and front end → configure Email Routing → get an address and receive mail.** The official docs offer CLI, Cloudflare dashboard, and GitHub Actions deployment.

## What is cloudflare_temp_email

In one line: **a full-featured temporary email service on Cloudflare, on your own domain, self-hosted at zero cost.**

The project is `dreamhunter2333/cloudflare_temp_email` on GitHub. As of 2026-12-20 it has 12,267 stars, is written in TypeScript, licensed MIT, and its latest commit was 2026-12-20 — very active. [Repository](https://github.com/dreamhunter2333/cloudflare_temp_email) · [Docs](https://temp-mail-docs.awsl.uk/en/) · [Live demo](https://mail.awsl.uk/)

Official disclaimer: for learning and personal use only; don't use it for illegal activity.

## What it can do

From the official README:

- 📧 **Send/receive**: read, search, forward, send, with attachments
- 🤖 **AI**: extract verification codes, summarize, translate
- 🏠 **Addresses & accounts**: create mailboxes on your domains, per-address passwords, OAuth2 or passkey sign-in
- 🔐 **Admin**: roles, sending permissions, spam controls, scheduled cleanup
- 🔌 **Integrations**: SMTP, IMAP, Telegram, webhooks, S3-compatible storage, AI agents
- 🌐 **11 languages**
- ⚡ **Performance**: Rust WASM MIME parsing
- 📱 **Mobile admin**: the community CloudMail client manages the backend and mailboxes
- 🪶 **Agent-friendly**: a built-in mailbox skill for AI agents

## How it differs from a domain mailbox

This site has covered building a domain mailbox with Cloudflare (cloudflare-cloud-mail). The distinction:

- **Domain mailbox**: a real, long-term mailbox under your domain for personal correspondence
- **Temporary email**: disposable, use-and-discard, for signup verification and protecting your real inbox

One is for a long-term identity, the other for one-off scenarios. This temp email also uses your domain, but its purpose is "read once and burn."

## How to deploy

Deployment methods from the [official docs](https://temp-mail-docs.awsl.uk/en/guide/quick-start), checked 2026-12-20.

**Three ways**: CLI, Cloudflare dashboard, and GitHub Actions. The docs walk through the quick start.

**Deploy with an AI agent** (the docs even provide a prompt):

```text
Help me deploy Cloudflare Temp Email using this guide: list what I need first, then share the frontend and API URLs and the verification results after deployment.
https://temp-mail-docs.awsl.uk/en/guide/quick-start
```

Architecture (from the README):

- **Front end**: Vue 3 + Vite + TypeScript on Cloudflare Pages
- **Mail & API**: Cloudflare Email Routing delivers to a TypeScript Worker
- **Storage**: D1 for mail and mailbox records, KV for settings, optional R2/S3 for attachments
- **Parsing**: Rust WebAssembly for MIME
- **Mail clients**: an optional Python proxy connects standard SMTP/IMAP clients to the Worker API

Try the official demo at [mail.awsl.uk](https://mail.awsl.uk/).

## A few things to watch

1. **Learning/personal use only.** The disclaimer is explicit — don't use it for illegal activity.
2. **Free tiers have limits.** Zero cost within Cloudflare's free services; heavy use is another story.
3. **Your domain must receive mail.** Connect it to Cloudflare Email Routing and follow the docs for DNS.
4. **Blacklist issues can persist.** A self-hosted domain is clean at first, but some sites block by domain reputation — that depends on the domain's history.
5. **Don't use it for important mail.** It's a disposable mailbox by design.

## Resources

- Deployment docs: https://temp-mail-docs.awsl.uk/en/guide/quick-start
- Feature guide: https://temp-mail-docs.awsl.uk/en/guide/features/overview
- GitHub repo: https://github.com/dreamhunter2333/cloudflare_temp_email
- Live demo: https://mail.awsl.uk/
- Telegram community: https://t.me/cloudflare_temp_email
- Chinese README: https://github.com/dreamhunter2333/cloudflare_temp_email/blob/main/README.ZH-CN.md

## FAQ

### Is it really free?

Built on Cloudflare's free services (Workers / D1 / KV / Pages / Email Routing), so free within the free tier. You provide the domain.

### Can it receive verification codes?

A self-hosted domain has better delivery rates than public disposable inboxes, depending on your domain's reputation and the site's policy. It also has AI code extraction that reads the code right in the inbox.

### How is it different from a disposable-email site like 10minutemail?

Those are public inboxes with burned domains that many sites reject. This is your own domain — controllable, password-protectable, usable long-term or cleared whenever you want.

### Can it send mail?

Yes. The README explicitly supports sending mail with attachments, and you can configure SMTP/IMAP to use standard clients.

---

Don't let signups pollute your real inbox? Build a temporary email on Cloudflare — free, on your own domain. Found it useful? Tell me how you fight spam in the comments.
