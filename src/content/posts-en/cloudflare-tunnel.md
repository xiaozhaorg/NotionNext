---
title: "No Public IP? Expose Your Home NAS to the Internet with Cloudflare Tunnel"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "No public IP, and port forwarding feels risky? Cloudflare Tunnel connects outward from your network — no public IP, no open inbound ports. Put your home NAS or Raspberry Pi online in about five minutes."
author: "Xiaozha"
tags: ["Cloudflare", "Self-Hosting", "Tutorial"]
draft: false
ogImage: "/images/cloudflare-tunnel-en-real.webp"
coverAlt: "Data center server rack with blinking network LEDs"
zhSlug: "cloudflare-tunnel"
---

You want to reach your home NAS, Raspberry Pi, or Home Assistant from outside. Then you find out your ISP didn't give you a public IP. Dead end.

Port forwarding is the usual answer — but opening a hole in your router makes you uneasy.

Here's one clean fix: Cloudflare Tunnel. It connects outward from inside your network. No public IP, no inbound ports opened on your router.

## Why It Needs No Public IP and No Port Forwarding

The usual approach lets the outside world come *in* to find you. That's why you need a public IP and an open port on the router.

Cloudflare Tunnel flips it around. `cloudflared` running on your machine reaches out to Cloudflare's edge and opens an encrypted tunnel. When someone visits your domain, the traffic flows back through that tunnel that's already open.

Because you connect outward, your router opens nothing inbound. It doesn't matter whether your ISP gives you a public IP.

## How Do You Install cloudflared

One command per platform:

**Windows** — download the `.msi` from [GitHub Releases](https://github.com/cloudflare/cloudflared/releases), or use winget:

```powershell
winget install Cloudflare.cloudflared
```

**macOS**:

```bash
brew install cloudflared
```

**Linux (Debian/Ubuntu)**:

```bash
wget -q https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared-linux-amd64.deb
```

Check it worked:

```bash
cloudflared version
```

A version number means you're good.

## How Do You Log In and Create a Tunnel

Three steps, one command each:

```bash
# 1. Log in to Cloudflare (opens a browser for authorization)
cloudflared tunnel login

# 2. Create a named tunnel — pick any name
cloudflared tunnel create my-tunnel

# 3. Point a domain at the tunnel (creates a CNAME automatically)
cloudflared tunnel route dns my-tunnel tunnel.yourdomain.com
```

Step 3 adds a CNAME in Cloudflare's DNS pointing to `<UUID>.cfargotunnel.com`. You don't need to touch the dashboard.

## How Do You Write config.yml

Put the config at `~/.cloudflared/config.yml`:

```yaml
tunnel: my-tunnel
credentials-file: ~/.cloudflared/<UUID>.json

ingress:
  - hostname: tunnel.yourdomain.com
    service: http://localhost:8080
  - service: http_status:404
```

`ingress` rules match top to bottom. The first sends traffic for `tunnel.yourdomain.com` to port 8080 on your machine. The last is the fallback — everything else gets a 404.

To hang several services off one tunnel, just add more `hostname` + `service` pairs.

## How Do You Make It Start on Boot

`cloudflared tunnel run my-tunnel` works, but dies on reboot. Install it as a service:

```bash
# Linux (systemd)
sudo cloudflared service install

# Windows (admin PowerShell)
cloudflared service install
```

## What Is It Good For

- Remote access to your NAS (Synology, QNAP)
- Services running on a Raspberry Pi
- Home Assistant smart home
- Game servers
- A local dev service you want to show someone briefly

## What to Know Before You Start

Pros:

- No public IP, no port forwarding — the router opens nothing
- Free, with HTTPS handled at Cloudflare's edge
- One tunnel can serve multiple services

Caveats:

- You need your own domain, managed by Cloudflare
- Traffic routes through Cloudflare's edge, so domestic speed depends on the line
- The free tier has traffic and concurrency caps — check the terms for heavy use

## Resources

- cloudflared downloads: https://github.com/cloudflare/cloudflared/releases
- Cloudflare Tunnel docs: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/
