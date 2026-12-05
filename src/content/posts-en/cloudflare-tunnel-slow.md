---
title: "Cloudflare Tunnel Slow? Find the Bottleneck, Then Fix It"
pubDatetime: "2026-12-02T00:00:00.000Z"
description: "Your Cloudflare Tunnel works, but pages take seconds to load, Jellyfin buffers, and Nextcloud uploads time out. Slowness has more than one cause. Split the path into local, tunnel, edge and client, find which segment is actually slow, then apply the right fix."
author: "Xiaozha"
tags: ["Cloudflare", "Tutorial", "Self-Hosted"]
draft: false
ogImage: "/images/cloudflare-tunnel-slow-en-real.webp"
coverAlt: "A network path split into local service, tunnel, edge and client segments"
zhSlug: "cloudflare-tunnel-slow"
---

"The tunnel is connected. Why is it so much slower than going direct?"

That's the most common complaint once Cloudflare Tunnel is up and running. It shows up in different flavours: pages take seconds to open, the homepage is fine but video stutters, small uploads work but big ones die halfway, it's fast at home but slow outside, fast on your phone but slow on the TV box.

Different symptoms, different causes. Copying someone's `--protocol` flag or switching DNS before you know which part is slow usually fixes nothing. Spend three minutes locating the bottleneck first.

## Step 1: break "slow" into pieces

Every request crosses four segments: **client → Cloudflare edge → tunnel → your local service**. Any one of them being slow feels like "Cloudflare Tunnel is slow."

Measure two numbers instead of guessing:

```bash
# 1. Time to first byte through your public domain
curl -o /dev/null -s -w "TTFB=%{time_starttransfer}s total=%{time_total}s\n" https://your-domain/

# 2. Hit the local service directly from the same machine at home
curl -o /dev/null -s -w "local TTFB=%{time_starttransfer}s\n" http://127.0.0.1:PORT/
```

- **Slow locally too** → nothing to do with the tunnel. Check your service: slow queries, a sleeping NAS disk, a container pegging the CPU.
- **Local is fast, domain is slow, and TTFB is close to total time** → it's a transfer problem, likely the link or the protocol.
- **High TTFB, total barely above it** → handshake is slow at the edge or in the tunnel. See steps 2 and 3.
- **Only one device is slow** → client side. See step 5.

Side note: I handled a reverse-proxy 502 recently where the site looked "down." It turned out the backend container had been deleted — nothing to do with the proxy or the CDN. Tunnel 502/530 errors work the same way: **check that the local service is actually alive before blaming Cloudflare.**

## Step 2: if you're in China, suspect QUIC first

This is the first thing to try for anyone searching "cloudflare tunnel 国内解决."

cloudflared prefers QUIC (UDP 443) to reach the edge by default. Many ISPs in China treat long-lived UDP connections badly, and the symptom is distinctive: fine at first, then slow, or fast and slow in cycles.

Force TCP 443 instead:

```yaml
# add at the top of ~/.cloudflared/config.yml
protocol: http2
```

Or pass the flag when starting:

```bash
cloudflared tunnel --protocol http2 run your-tunnel
```

Restart the tunnel and rerun the `curl` test. If TTFB drops from seconds to a few hundred milliseconds, that was it.

If you don't want to change it globally, switch networks (WiFi to mobile hotspot). An instant improvement points at the ISP path, not your config.

## Step 3: where the tunnel actually runs

A lot of people shove cloudflared onto a router, an old mini PC, or a NAS container, then wonder why it's slow.

The tunnel itself barely uses CPU, but it has to talk to your local service. If cloudflared and the service aren't in the same network namespace, traffic takes a detour:

- Running cloudflared in Docker with `service: http://localhost:8080`? That `localhost` is **the container itself**, not the host. Use the host gateway or `host.docker.internal`.
- Tunnel on the NAS, service on another machine? Same problem — `localhost` points at the wrong place. Use the machine's LAN IP.
- The box is maxed out (Jellyfin transcoding, for example) and the tunnel thread starves. Latency follows.

A quick rule: **if you can't reach the address from an internal client, don't put it in `service:`.** A wrong address often doesn't produce a clean error — just slowness or intermittent 502s.

## Step 4: some services don't belong on a Tunnel

The searches "cloudflare tunnel jellyfin slow" and "nextcloud cloudflare tunnel slow" say a lot — the slow ones are usually these.

**Jellyfin and media servers:** video is large and continuous. Cloudflare's free plan sets limits on bulk media distribution; using it as a public CDN sits in a grey area. For family access, Tailscale fits better, or publish only the web UI through the Tunnel and keep playback on the LAN. Buffering may also be transcoding, not network — check the active session in Jellyfin: Direct Play or Transcode?

**Nextcloud and file storage:** large uploads are sensitive to timeouts and buffering and break more easily behind a proxy. First work out whether it's slow or outright failing; if failing, look at request-body size limits rather than adding bandwidth.

**Home Assistant:** `home assistant bad request` shows up often in search suggestions. Usually it's a WebSocket long connection being cut by a middle layer — the UI opens but states never update. Fix the proxy's WebSocket headers before touching tunnel settings.

The test is simple: **is this "a web page for people to look at," or "a continuous stream of large files or long-lived connections"?** The first suits a Tunnel. The second needs a different architecture.

## Step 5: the client side

Fast at home, slow outside, or slow on one device only — the problem usually isn't the tunnel:

- **IPv6 preferred but broken:** the device tries IPv6, times out, then falls back to IPv4. In a browser that's "spinner, spinner, page."
- **DNS pointing at a distant edge:** Anycast should route you locally, but poisoned or stale DNS can send you halfway across the world. Try another resolver.
- **Browser cache and extensions:** ad blockers and privacy plugins drop requests. Open an incognito window and compare.
- **TV boxes and old devices:** Wi-Fi signal, router QoS, or the device itself. Test with a phone on the same network to isolate it quickly.

## When to switch tools?

If you've tried all of the above and it's still slow, and what you actually want is "access everything at home from outside — SSH, databases, admin panels" — Cloudflare Tunnel was never the right tool.

It's a **publishing** tool: exposing a web service to people you don't know.
You want **connecting**: your own devices on your LAN, wherever you are.

Tailscale is less work here. WireGuard peer-to-peer, LAN-speed once connected, no Cloudflare edge or QUIC in the path. I have a [full comparison here](./tailscale-vs-cloudflare-tunnel/) so I won't repeat it.

You can also run both: Tunnel for public services, Tailscale for your own admin access.

## The checklist

Work down this list in order:

1. Test locally — confirm the service itself isn't slow
2. Measure TTFB through the domain — handshake or transfer?
3. In China, try `protocol: http2` to rule out QUIC
4. Verify the tunnel's `service:` address actually reaches something
5. Check the service type — big files, long video, WebSockets may need another tool
6. Change device, network and DNS to isolate the client
7. Still slow? Consider Tailscale

## The bottom line

"Cloudflare Tunnel slow" isn't one problem — it's four problems with the same symptom. Locate the segment first, then match the fix. That beats copying someone else's config every time.

---

**Further reading**

- [Cloudflare Tunnel: free reverse proxy explained](./cloudflare-tunnel/) — install, create a tunnel, basic config
- [Tailscale vs Cloudflare Tunnel](./tailscale-vs-cloudflare-tunnel/) — publishing vs connecting
- [Cloudflare IP optimization](./cloudflare-ip-optimization/) — another angle on edge routing
