---
title: Want a Private Chat Room Without a Server? EdgeChat Runs on Cloudflare
pubDatetime: "2026-12-20T19:00:00.000Z"
description: "EdgeChat is an open-source chat system running entirely on Cloudflare, with realtime group/DM messaging, two-way Telegram bridge, voice, files and encrypted storage. This post covers what it is, how it differs from XinBlog's chat, how to deploy it, and what to watch, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - chat
draft: false
ogImage: "/images/edgechat-cloudflare-chat-en-real.webp"
coverAlt: "Cloudflare self-hosted chat interface with group chat, DMs and Telegram bridge"
zhSlug: "edgechat-cloudflare-chat"
---

Your team wants its own chat space — WeChat is cluttered, Telegram is fine but you want an independent web entry.
Self-host a chat app? The thought of maintaining a server, database, and WebSocket setup is exhausting.
You also want encrypted storage, a bridge to your existing Telegram group, and support on phone and desktop?

This one's for you. With **EdgeChat**, an open-source chat system running entirely on Cloudflare — no always-on server, deployed in your own Cloudflare account, with messages and attachments stored encrypted.

The whole path: **fork the repo → configure Cloudflare resources → deploy via GitHub Actions → set up the admin account → invite people in.**

## What is EdgeChat

In one line: **an open-source team chat system on Cloudflare, with realtime group chat and DMs, Telegram bridge, voice, files, and encrypted storage.**

The project is `aozorae/Edgechat` on GitHub. As of 2026-12-20 it has 1,531 stars and 668 forks, is written in JavaScript, licensed GPL-3.0, and its latest commit was 2026-12-13. [Repository](https://github.com/aozorae/Edgechat) · [Live demo](https://edgechat-demo.wcjxxgaq.workers.dev) · [Docs](https://echat.azora.top/)

## How it differs from XinBlog's chat

This site has covered the chat room bundled with XinBlog before. Here's the distinction so you don't confuse them:

- **XinBlog chat**: a lightweight chat feature that ships with the blog, simple, tied to the blog
- **EdgeChat**: a standalone, full team chat system — groups, DMs, voice, files, Telegram bridge, admin console, encrypted storage; everything a real IM needs

One is a blog add-on; the other is a dedicated chat platform.

## What it can do

The README is thorough:

- 💬 **Realtime group chat and DMs**: Durable Objects + WebSocket
- ✈️ **Two-way Telegram bridge**: bind a group to a Telegram group, sync text/images/video/voice/files both ways; Telegram members need no account
- 🌐 **Cross-instance group linking**: two separate EdgeChat deployments can bind the same group and sync
- 🤖 **WebMCP site tools**: compatible AI clients can log in, list conversations, and read/send messages
- 🎙️ **Voice**: voice messages with waveform and speed control; 1-on-1 voice calls via P2P with TURN fallback
- 🔐 **Encrypted storage**: new messages and attachments use AES-256-GCM, versioned keys with incremental rotation
- 🛡️ **Invite-only**: no open registration; admins create accounts or send invites; permanent and timed bans
- 🔔 **Telegram offline alerts**: bind a Bot for DM and @ mention notices
- 🪟 **All platforms**: Liquid Glass UI, PWA, Android client

Stack: Vue 3 + Cloudflare Workers + Hono + Durable Objects + D1 + KV + R2.

## The encryption, stated plainly

The docs are honest, so here's the honest version:

- New messages and attachments are **stored encrypted with AES-256-GCM**, with keys in your own Worker Secrets
- **This is application-layer storage encryption, not end-to-end encryption.** Account info, conversation relationships, timestamps, and filenames aren't encrypted
- Historical plaintext isn't retroactively encrypted
- A deployer with server-side access can audit data; the default admin console has no message-body viewer
- The Telegram bridge syncs full messages to Telegram; private notices send only the first 8 characters plus a link

Don't mistake it for Signal-level E2EE. It's "data in your own account, encrypted at rest."

## How to deploy

The official route is GitHub Actions. Steps from the [docs](https://echat.azora.top/guide/getting-started.html), checked 2026-12-20.

**Graphical deployment**:

1. Fork the repo, enable Actions in your fork
2. Configure Cloudflare authorization and repo Secrets per the docs
3. Run `00 Deploy Worker` (or push code to trigger)

**First login**: there's no default admin password, the schema SQL creates no account, and open registration is off. Set `EDGECHAT_ADMIN_USERNAME` / `EDGECHAT_ADMIN_PASSWORD` Repository Secrets; after the admin logs in, they can create accounts or send invites.

**Local demo** (no cloud deployment):

```bash
git clone https://github.com/aozorae/Edgechat.git
cd Edgechat
npm install
npm run dev:demo
```

The demo is a front-end simulation with no real backend — refresh or click "reset demo data" to restore its state.

**Manual / Docker**: see the official [DOCKER.md](https://github.com/aozorae/Edgechat/blob/master/DOCKER.md) and deployment docs.

## A few things to watch

1. **Messages are kept 30 days by default**, deleted in batches by a daily job; customize with `MESSAGE_RETENTION_DAYS`. Deleted messages can't be recovered.
2. **Set up the admin yourself.** Forgot the password? Update the `EDGECHAT_ADMIN_PASSWORD` Secret and rerun `00 Deploy Worker`.
3. **Cloudflare logs are billable.** Persistent logs and Logpush are off by default — don't turn them on without watching the bill.
4. **GPL-3.0 license.** Self-host freely; offering a public service requires open-sourcing your changes.
5. **The Android client has no background push.** No FCM; instant notifications aren't guaranteed while the app is closed.

## Resources

- Live demo: https://edgechat-demo.wcjxxgaq.workers.dev
- Docs: https://echat.azora.top
- GitHub repo: https://github.com/aozorae/Edgechat
- Quick start: https://echat.azora.top/guide/getting-started.html
- Actions deploy guide: https://echat.azora.top/guide/actions-deploy.html
- Telegram community: https://t.me/EdgeChatlounge
- Android client docs: https://echat.azora.top/guide/android.html

## FAQ

### Is EdgeChat free?

Open-source and free (GPL-3.0). Running on Cloudflare's free tier is essentially zero cost; high traffic depends on the free limits of each resource.

### Better than a Telegram group?

Your data and keys live in your own Cloudflare account, independent of a third party; you get a separate web entry point, customization, and admin integration. The cost: you deploy and maintain it.

### Can it replace WeChat/Telegram?

For a small circle or team, yes. But it's a self-hosted tool with no existing social graph — you invite people in — and the Android client lacks background push. Better as a "private chat space" than a daily-driver IM.

### EdgeChat or XinBlog's chat?

Want chat on your blog? Use XinBlog's built-in. Want a standalone, full-featured team chat room? Use EdgeChat.

---

Want a private chat room for your circle? Put EdgeChat on Cloudflare — no server ops, encrypted storage. Found it useful? Tell me your chat setup in the comments.
