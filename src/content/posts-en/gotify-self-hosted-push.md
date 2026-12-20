---
title: Server Down and You're the Last to Know? Push Alerts to Your Phone With Gotify
pubDatetime: "2026-12-20T12:00:00.000Z"
description: "Gotify is a self-hosted message push service. Install it in a few commands, then send an alert from any script with a single curl call. This post covers what it is, how to deploy it, how to send your first message, and what iOS users can do, all from the official README and API docs."
author: 小吒
tags:
  - tool
  - open-source
  - notifications
draft: false
ogImage: "/images/gotify-self-hosted-push-en-real.webp"
coverAlt: "Self-hosted push notification service illustration with server alerts arriving on a phone"
zhSlug: "gotify-self-hosted-push"
---

Server crashed at 3 a.m. and you found out over breakfast?
A script failed, the error is sitting in a log nobody reads?
You tried a push bot, but it's a pile of configuration, group keys, and yet another account?

If any of that sounds familiar, this one's for you. With **Gotify** you run your own push service — once it's up, a single line in any script sends a message straight to your phone, with no third-party platform involved.

The whole thing is four steps: **install the server → create an app and grab a token → send a message from a script → install the phone app and receive it.** The first two happen on your server, the last two on your computer and phone. Let's go in order.

## What is Gotify

In one line: **a self-hosted push service. You send messages through a REST API and receive them in real time over WebSocket.**

The project is `gotify/server` on GitHub. Its official pitch is "a simple server for sending and receiving messages," with self-hosting as a hard requirement. As of 2026-12-20 it has 16,576 stars and 925 forks, is written in Go, licensed MIT, and its latest commit was 2026-12-19 — still actively maintained. [Repository](https://github.com/gotify/server)

It's made of a few pieces:

- **Server**: the core — receives, stores, and manages messages, users, and devices
- **Web UI**: bundled in; view messages, create apps and clients right in the browser
- **CLI**: `gotify/cli`, send messages from the terminal
- **Android app**: official client, on both Google Play and F-Droid

Compared with WeChat or DingTalk bots, the difference is that all your data stays on your own server — no third party, no message limits. The trade-off: you need a server of your own.

## What it can do

The official README keeps the feature list short, but every item is practical:

- ✅ **Send via REST API**: anything that can make an HTTP request can push — shell scripts, Python, cron jobs, monitoring tools
- ✅ **Receive via WebSocket**: messages arrive instantly, no refreshing
- ✅ **Manage users, clients, apps**: separate control over who can send and who can receive
- ✅ **Plugins**: extensible
- ✅ **Built-in Web UI**: works out of the box, no front-end to build
- ✅ **Multiple clients**: Android app + CLI + web

If you run a NAS, a few scripts, or a couple of servers, it solves one thing: letting your programs tell you when something happens.

## Step 1: Install the server

Two common ways, commands from the [official docs](https://gotify.net/docs/install), checked 2026-12-20.

**Docker** (listens on port 80 by default):

```bash
docker run -p 80:80 -v /var/gotify/data:/app/data gotify/server
```

`gotify/server` and `ghcr.io/gotify/server` are the same image from two sources, both multi-arch (amd64 / i386 / arm64 / armv7 / riscv64), so a Raspberry Pi works too. `/app/data` holds the database, app images, and certificates — **include this directory in your backups**.

To set a timezone (e.g. in China), add a `TZ` variable:

```bash
docker run -p 80:80 -e TZ="Asia/Shanghai" -v /var/gotify/data:/app/data gotify/server
```

**Docker Compose** (and set the default admin password up front, so you don't have to look it up later):

```yaml
---
services:
  gotify:
    image: gotify/server
    ports:
      - 8080:80
    environment:
      GOTIFY_DEFAULTUSER_PASS: 'admin'
    volumes:
      - './gotify_data:/app/data'
```

No Docker? The official builds cover every platform (Linux / Windows / ARM / RISC-V). Grab one from the [Releases page](https://github.com/gotify/server/releases), unzip, and run — it also listens on port 80 by default.

Then open `http://YOUR_IP` (or `http://YOUR_IP:8080` for the Compose example) and log in with `admin` and the password you set.

## Step 2: Create an app and grab a token

Once logged in, find **Applications** in the Web UI and create one — call it "server alerts" or similar. You'll get an **app token**. That's the key for sending messages; copy it somewhere safe.

Gotify has two token types, and the official docs are explicit about the split:

| Token type | Used by | Purpose |
|---|---|---|
| **app token** | senders (scripts, CLI, monitoring) | push messages into Gotify |
| **client token** | receivers (Android app, web) | fetch messages, create tokens, delete messages |

Remember it this way: **scripts send with an app token; your phone receives with a client token.** This guide only needs the former.

## Step 3: Send your first message

The endpoint is `POST /message`, with the token in the `X-Gotify-Key` header (it can also go in a `token` query parameter). Only `message` is required in the body; `title` and `priority` are optional. From the [official API spec](https://gotify.net/api-docs), checked 2026-12-20:

```bash
curl -X POST "https://gotify.example.com/message" \
  -H "X-Gotify-Key: YOUR_APP_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Backup done","message":"Database backed up successfully","priority":5}'
```

Swap in your domain and token, hit enter — a notification pops up on your phone.

The fields, explained:

- `message`: the body, **required**, supports Markdown (no HTML)
- `title`: the title, optional
- `priority`: an integer, optional. **If unset, the app's default priority is used** (0 by default), and the client decides how to alert you based on it

At this point the alert pipeline is live. The rest is just wiring it into your scripts — add a curl line at the end of a backup script, or send a high-priority message from a failure branch.

## Step 4: Install the phone app and receive

On Android, install the official client from [Google Play](https://play.google.com/store/apps/details?id=com.github.gotify) or [F-Droid](https://f-droid.org/packages/com.github.gotify/). Enter your server address, sign in with the **client token** generated in the Web UI, and messages start arriving.

One heads-up for iPhone users: there's currently no official iOS client. The common approach is to pair Gotify with Bark (also self-hosted) on iOS — a two-end setup. I'll cover that separately.

## A few things to watch

1. **Don't expose the server bare on the public internet.** Gotify has built-in auth, but put it behind a reverse proxy with HTTPS for public access. With Nginx, make sure WebSocket is enabled (`Upgrade` / `Connection` headers), or you won't get real-time messages.
2. **Treat tokens like passwords.** A leaked app token lets anyone spam your phone. Don't commit it to a public repo — pass it in via an environment variable.
3. **Back up the data directory.** As noted, `/app/data` holds the SQLite database; delete the container and the data goes with it.
4. **MIT license**, so use it freely, including commercially.

## Resources

- Gotify site: https://gotify.net
- Docs: https://gotify.net/docs
- Install docs: https://gotify.net/docs/install
- API docs: https://gotify.net/api-docs
- GitHub repo: https://github.com/gotify/server
- CLI: https://github.com/gotify/cli
- Android app: https://github.com/gotify/android
- Docker Hub: https://hub.docker.com/r/gotify/server

## FAQ

### How is Gotify better than WeChat or DingTalk bots?

Your data stays on your own server — no third party, no message limits, no dependence on another platform's account system. The cost: you need a server and you maintain it.

### Do I need a public IP?

Not necessarily. A public IP with a port forward is simplest, but Cloudflare Tunnel or Tailscale also work — your phone still connects and receives messages.

### Is there a message length limit?

The official API spec doesn't state a hard cap on `message`; the practical limit depends on your deployment and client. Fine for everyday alerts — don't use it as a log pipeline.

### Does it support Apple devices?

There's currently only an official Android app (Google Play / F-Droid) and a web UI. iOS users typically pair it with a self-hosted push service like Bark.

---

Want your servers, scripts, and cron jobs to tell you when something happens? Run your own Gotify push service and send an alert with a single curl. Found it useful? Tell me what you'd monitor first in the comments.
