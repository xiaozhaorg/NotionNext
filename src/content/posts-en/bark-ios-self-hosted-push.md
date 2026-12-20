---
title: iPhone Not Getting Self-Hosted Pushes? Use Bark to Deliver Alerts to iOS, Pair It With Gotify
pubDatetime: "2026-12-20T13:00:00.000Z"
description: "Gotify's official client is Android-only. What about iPhone? This post covers the iOS half with Bark: install the app, self-host bark-server, send a single POST request from a script, and get alerts on your iPhone. Verified against official docs, including encrypted push and common gotchas."
author: 小吒
tags:
  - tool
  - open-source
  - notifications
draft: false
ogImage: "/images/bark-ios-self-hosted-push-en-real.webp"
coverAlt: "iOS self-hosted push illustration with server alerts arriving in the iPhone notification center"
zhSlug: "bark-ios-self-hosted-push"
---

The last post was about Gotify, and half the comments were probably iPhone users who realized — the official client is Android-only.
The script sends the alert, Android lights up, and the iPhone stays silent.
You want something iOS can use, without handing your messages to a third party?

This post covers the other half. Use **Bark** to push alerts to your iPhone, with a server you can host yourself and a single request from any script. Together with Gotify, you've got both ends — Android and iOS.

Four steps: **install the app and grab a key → self-host the server → point the app at your server → send a message from a script.** The first two are on your phone and server; the last two connect them and fire off a message.

## What is Bark

In one line: **an iOS push app with a server you can self-host. A URL or one POST request delivers a notification to your iPhone.**

The client is `Finb/Bark` and the server is `Finb/bark-server` — two separate repos. As of 2026-12-20: the app has 9,795 stars and is written in Swift; the server has 3,763 stars and is written in Go; both are MIT licensed, both last pushed 2026-12-17. [Client repo](https://github.com/Finb/Bark) · [Server repo](https://github.com/Finb/bark-server)

It rides APNs (Apple's official push channel), so it's battery-friendly and needs no background daemon. Its feature set is broader than most push tools:

- ✅ Notification grouping, custom icons, custom sounds
- ✅ Time-sensitive notifications (show even in Focus mode)
- ✅ Critical alerts (ignore silent and Do Not Disturb)
- ✅ Tap a notification to open a URL
- ✅ Encrypted push (end-to-end; the server can't read the plaintext)
- ✅ Self-hosted server — your data stays yours

The split with Gotify: **Gotify is server + all-platform clients (Android-focused); Bark is an iOS-only client + a separate server.** iPhone users use Bark, Android users use Gotify, and a script fires one request to each.

## Step 1: Install the app and grab a key

Search for Bark in the App Store, or open the [download page](https://apps.apple.com/app/bark-custom-notifications/id1403753865) (the app is `Bark - Custom Notifications`).

Open it and the home screen shows a test URL like:

```
https://api.day.app/YOUR_KEY/test%20message
```

The `YOUR_KEY` segment is the device key — effectively this phone's push address. Copy it somewhere safe.

The default server is `api.day.app`. It works out of the box, but messages pass through the author's server. To keep everything in your own hands, self-host below.

## Step 2: Self-host bark-server

Commands come from the [official server README](https://github.com/Finb/bark-server), checked 2026-12-20.

**Docker** (port 8080 by default):

```bash
docker run -dt --name bark -p 8080:8080 -v `pwd`/bark-data:/data finab/bark-server
```

Or the GHCR image:

```bash
docker run -dt --name bark -p 8080:8080 -v `pwd`/bark-data:/data ghcr.io/finb/bark-server
```

`/data` is the data directory — include it in your backups.

**Docker Compose**:

```bash
mkdir bark-server && cd bark-server
curl -sL https://github.com/Finb/bark-server/raw/master/deploy/docker-compose.yaml > docker-compose.yaml
docker compose up -d
```

**Binary** (no Docker): download your platform from [Releases](https://github.com/Finb/bark-server/releases), then:

```bash
chmod +x bark-server
./bark-server --addr 0.0.0.0:8080 --data ./bark-data
```

Test it — a `pong` response means it's up:

```bash
curl http://127.0.0.1:8080/ping
```

## Step 3: Point the app at your server

In the Bark app, open the server settings (add a new server) and enter your own address, e.g. `https://bark.YOUR_DOMAIN.com`. Save, and the app generates a fresh URL for this device pointing at your server — use the key from that URL to send messages through your own box.

Put a reverse proxy with HTTPS in front of it for public access; don't expose it bare. The server has no built-in auth — anyone with the address can push to your phone — so keep the domain quiet.

## Step 4: Send your first message

Two ways, pick whichever fits.

**Simplest: just request a URL** (from the [official client README](https://github.com/Finb/Bark), checked 2026-12-20):

```
https://bark.YOUR_DOMAIN.com/YOUR_KEY/message%20body
https://bark.YOUR_DOMAIN.com/YOUR_KEY/title/message%20body
https://bark.YOUR_DOMAIN.com/YOUR_KEY/title/subtitle/message%20body
```

Open it in a browser, curl it, or build it as a string in a script. GET and POST both work.

**More structured: the V2 POST endpoint** (from the [official API_V2 doc](https://github.com/Finb/bark-server/blob/master/docs/API_V2.md), checked 2026-12-20):

```bash
curl -X POST "http://127.0.0.1:8080/push" \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d '{
    "body": "Database backup complete",
    "device_key": "YOUR_DEVICE_KEY",
    "title": "Server alert",
    "group": "ops",
    "sound": "minuet"
  }'
```

Only `body` and `device_key` are required; the rest are optional. The useful ones:

- `title` / `subtitle`: title and subtitle
- `group`: notification group, so you can view pushes by group
- `sound`: ringtone, see the [official Sounds directory](https://github.com/Finb/Bark/tree/master/Sounds)
- `level`: `active` (default, lights up the screen), `timeSensitive` (shows in Focus mode), `passive` (notification list only, no screen wake), `critical` (critical alert, ignores silent and Do Not Disturb)
- `url`: link to open when the notification is tapped
- `ciphertext`: encrypted payload

Want an alert that demands attention? Use `level: critical`. Don't want to be woken at 3 a.m.? Use `passive`.

## Encrypted push

Bark supports end-to-end encryption: with it enabled, the server only sees ciphertext and only your phone can decrypt the plaintext. You configure an encryption key in the app, then encrypt the message with the same key on the sender side and put it in the `ciphertext` field. The exact key-generation and encryption flow is in the [official docs site](https://bark.day.app/#/en-us/) — the README doesn't ship a copy-paste command for it, so I won't invent one here. Follow the docs.

## A few things to watch

1. **The server has no auth.** Address + key are the whole credential set; a leak lets anyone push to your phone. Keep the domain private and the key out of public repos.
2. **A key from the wrong server won't arrive.** The key in the app must point at your self-hosted server. A key from the official `api.day.app` sent to your own server won't work.
3. **Critical alerts need system permission.** iOS requires you to grant Bark the critical-alert permission in Settings; without it, `level: critical` does nothing.
4. **Back up the data directory** — `/data` holds device info.
5. **MIT license**, use it freely.

## Resources

- Bark docs: https://bark.day.app
- App Store: https://apps.apple.com/app/bark-custom-notifications/id1403753865
- Client repo: https://github.com/Finb/Bark
- Server repo: https://github.com/Finb/bark-server
- API V2 docs: https://github.com/Finb/bark-server/blob/master/docs/API_V2.md
- Docker image: https://hub.docker.com/r/finab/bark-server
- Official Sounds: https://github.com/Finb/Bark/tree/master/Sounds
- Browser extension bark-sender: https://github.com/ij369/bark-sender
- CLI tool bark-cli: https://github.com/JasonkayZK/bark-cli

## FAQ

### Do I need both Bark and Gotify?

Not both servers, but the clients are separate: Bark on iPhone, Gotify on Android. Each has its own server, and the script fires one request to each. If you only have an iPhone, Bark alone is enough.

### Do I have to self-host?

No. The default server `api.day.app` works out of the box, but messages go through a third party. Self-host `bark-server` for privacy or independence.

### Is it free?

The app is free to download and the server is open-source and free (MIT). Self-hosting means you pay for your own server; for the official server, the README states no send quota.

### Does it work on Android?

Bark is iOS-only. On Android, use Gotify from the previous post, or a third-party Bark Android client (unofficial — use at your own risk).

---

Your iPhone can finally receive its own server alerts. Add Bark for the iOS end, pair it with Gotify, and push a notification from any script with one request. Found it useful? Tell me what push setup you use in the comments.
