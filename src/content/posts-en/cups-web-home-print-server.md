---
title: "Stop Booting Your PC Just to Print One Page. Put the USB Printer on Your NAS"
pubDatetime: "2026-12-24T03:00:00.000Z"
description: "Your USB printer is plugged into the desktop, and you're on the couch with a tablet and one page to print. So you boot the PC, send the file over, walk back and hit print. cups-web turns that USB printer into a web print service on your LAN, with browser preview, AirPrint, scheduled photo queues and scanning. Here's how to set it up and where the traps are."
author: 小吒
tags:
  - open source
  - Docker
  - NAS
  - productivity
  - printing
draft: false
sourceUrl: "https://xiaozha.org/en/article/cups-web-home-print-server"
ogImage: "/images/cups-web-home-print-server-en-real.webp"
coverAlt: "cups-web web print service interface diagram"
zhSlug: "cups-web-home-print-server"
---

The printer is plugged into the desktop in the study. You're in the living room with a tablet and one slip of paper to print.

So you get up and boot the PC. You wait for it to slowly come up, send the file over WeChat, walk back to the computer and click print. Then remember to delete the file afterwards. Five minutes, for one page.

If you've got a NAS or a small box that stays on all day, the printer could just hang off that. That's the gap cups-web fills. The code is on [GitHub](https://github.com/hanxi/cups-web), with a [project site](https://hanxi.cc/cups-web/) from the author. Checked on 2026-12-24, it had 1,904 stars, 227 forks and 4 open issues. The latest release was v0.3.0 the day before, written in Go and Vue 3 under MIT.

## Seeing the pages before they hit the paper matters more than you'd think

It puts a web front end on CUPS and handles document conversion along the way. PDF, Office, OFD, images and plain text all drag straight into the browser. You check pagination, fonts and image placement in the preview, pick a page range, paper size, scaling, copies and duplex, and only then submit.

Page ranges accept things like `1-3,5`. When you switch printers, re-check the driver options, and hit refresh if paper sizes or resolutions are missing. I genuinely like this preview step. Nothing ruins a morning like discovering the table got sliced in half after the paper is already warm in the tray.

Saved settings become presets you can pick next time. Print history keeps the original file, so a crooked or jammed job can be reprinted without hunting the file down again. There's a scheduled photo queue of up to 100 JPG, PNG or GIF files, repeating daily, weekly or monthly, which works nicely for printing kids' drawings. All-in-one owners can scan multi-page PDFs from the browser too, confirming each page on a flatbed or filling in the sheet count for an ADF.

That covers the "I upload a file" path. Photos on your phone or notes in a memo app take a different route. The default Compose setup includes Avahi, so cups-web advertises AirPrint on the LAN. On an iPhone or iPad you pick the printer straight from the share sheet, no app to install. If you run 飞牛 fnOS, there's an FPK package documented in the repo, so setup is a few clicks in the web UI.

## Two things to keep straight during setup

Grab `docker-compose.yml` from the [latest release assets](https://github.com/hanxi/cups-web/releases/latest) into an empty folder, create a `.env` next to it and change `CUPSPASSWORD` from the default `print`, then run `docker compose up -d`. The default AIO image runs the web app, CUPS and the Agent in one container, covering USB, scanning, driver management and Windows shared printers.

First, don't mix up the two logins. Port 631 is CUPS's own admin page, user `print`, password from `CUPSPASSWORD` in `.env`. That's where you add and share the printer queue. Port 1180 is cups-web, where you first log in with `admin` / `admin` and change the password immediately. When the web list shows no printers, nine times out of ten nobody added a queue in 631 yet.

Second, look at what that container is allowed to do. The default AIO runs privileged with host networking so it can reach USB devices and LAN discovery. The docs say plainly that it belongs on a trusted host, and that ports 631 and 1180 shouldn't be exposed to the internet. If you already run a CUPS print server, there's no need for a second one: use `docker-compose.web.yml` to connect to it over TCP at an address the container can reach, or mount `/var/run/cups` for a Unix socket. If the privileged AIO makes you nervous, `docker-compose.socket.yml` splits the pieces so only the CUPS container gets privileges.

## Where to look when something breaks

USB device not showing up? Check that `/dev/bus/usb` and `/run/udev` are mounted. AirPrint missing on the phone? LAN multicast is probably blocked, so look for Avahi and D-Bus errors in the CUPS logs. The docs specifically warn against mounting the host's D-Bus socket.

Job submitted but nothing comes out? CUPS accepted it, so don't hit submit again. Run `docker compose exec cups lpstat -o` to see what's queued, then check for a paused queue, empty paper tray or out-of-toner state. Clicking twice just builds a pile of duplicate jobs.

Missing glyphs in a converted document mean the server or browser lacks the font. Install it from the admin page, or confirm the replacement and re-check the layout. One last distinction worth knowing: Web Lite converts documents in the browser and only hands the finished PDF to the server, so it has neither scheduled tasks nor server-side conversion. You want the full build for those.

The project is at [github.com/hanxi/cups-web](https://github.com/hanxi/cups-web), deployment and migration notes at [quick-start.md](https://github.com/hanxi/cups-web/blob/master/docs/quick-start.md), troubleshooting at [faq.md](https://github.com/hanxi/cups-web/blob/master/docs/faq.md), and builds at [Releases](https://github.com/hanxi/cups-web/releases/latest). Figures checked on 2026-12-24.
