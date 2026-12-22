---
title: "Aerial: You Can Replace a Chinese TV's Launcher, But Not Its Boot Ads"
pubDatetime: "2026-12-22T08:00:00.000Z"
description: "Two lines in Aerial's README made me stop: the boot ads can't be removed, and you can hand the install to an AI. It swaps a Chinese Android TV's launcher for something that looks like an Apple TV. These are my notes after reading its device table — what's worth using daily, and what's just decoration."
author: 小吒
tags:
  - open source
  - Android TV
  - launcher
  - no ads
  - Kotlin
draft: false
sourceUrl: "https://xiaozha.org/en/article/aerial-tv-clean-launcher"
ogImage: "/images/aerial-tv-clean-launcher-en-real.webp"
coverAlt: "Aerial clean launcher for Chinese Android TVs"
zhSlug: "aerial-tv-clean-launcher"
---

Two lines in Aerial's README made me stop. One: the boot ads can't be removed. Two: you can hand the install to an AI.

It replaces the launcher on Chinese Android TVs with something that looks like an Apple TV. Checked on 2026-12-22: 15,197 stars, repo only started in October.

The launcher first. Frequent apps sit on a glass shelf at the bottom; scroll down for the full grid, including system apps Xiaomi hides such as the app store and smart-home controls. Long-press OK to drag an app, make a folder, hide it, or set it as the boot app — HDMI included, with an icon for whatever's plugged in, Apple TV or Switch.

The screensaver uses Apple TV's 114 aerial videos, in 4K or Dolby Vision where the TV supports it, playing behind the tiles after ten seconds of idle. I'd call that decoration. The glass shelf is what you actually touch every day.

You don't arrange icons with the remote. Scan a QR code on the TV and the same grid appears on your phone: drag to reorder, rename, swap icons. That part matters more than the aerials.

## The trouble starts after installing

Chinese TVs have a habit: install a third-party launcher, press Home, and you're back on the manufacturer's. Leave it on standby overnight and your launcher is cleared by morning.

Aerial runs an accessibility service watching the foreground window. When the stock launcher appears, it switches back — it looks at the foreground window only, without reading screen content. If the system kills it, a notification listener brings it back, also without reading notifications. On older Xiaomi sets whose launcher doesn't report window changes, it watches usage stats.

That's why setup asks for more than a normal app: accessibility access, notification access, and ADB left on. Xiaomi switches ADB off on standby, so the README mentions a switch to keep it on.

## The Hisense part I read twice

ADB entry differs by brand. On Xiaomi, tap Product model repeatedly in Settings → About. On TCL and Raybird, quickly press directional keys on the About page. On a stock Android TV, tap Build number seven times.

Hisense is the involved one. The factory menu needs To Fac changed from U to M followed by a reboot, with an explicit warning that a wrong change can break USB and force a factory reset — change it once only. I stopped there: replacing a launcher shouldn't mean opening the factory menu.

On Android 11+ TVs with wireless debugging only, such as the Sony BRAVIA on Android 14, pairing comes first: enable Pair device with pairing code on the TV, run `adb pair` on the computer and enter the code, then `adb connect` to the separate address.

Android 4.0–4.4 needs a separate Aerial Lite, still a beta without the accessibility rescue or aerial wallpapers. Android 5.0 and up gets the full build, currently v2.34.

## The install guide has an unexpected trick

The part of the README that surprised me most tells you to send a message to an Agent that can run commands on your computer (WorkBuddy, Trae, Claude Code, Codex), point it at the install guide, and let it work. It tells you when to press something on the TV.

Ask it to paste the raw output of three verification commands. One is `dumpsys window | grep mCurrentFocus` — if the output contains `app.orchard.tv`, the Home key is really under Aerial's control. Listing the verification commands in a README is something I rarely see.

A chatbot on your phone will only give you steps; you need a desktop version that runs commands. A USB stick works without a computer, but with an APK-only install, Home, boot and standby still lead to the stock launcher. The second half needs a command or an Agent.

## The unglamorous part

The boot ads stay. They're played by the firmware; Aerial only replaces the launcher. The original launcher, membership, voice assistant, account and cable TV all remain, with the stock launcher in the app list.

The device table marks three states: working, limited, not working. Most Xiaomi, TCL and Sony models work. There are exceptions: some Raybird firmwares clear the accessibility service every minute, and the JMGO S621 refuses accessibility writes so the Home key can't be taken over. As of 2026-12-22 there were 1,311 forks and 390 open issues, most of them device-specific. Older or low-memory TVs slow down; since 1.48 the app switches to a lighter effect automatically. LG webOS, Samsung Tizen and HarmonyOS screens without Android compatibility aren't supported.

## Links

- Website and downloads: [aerial.qust.me](https://aerial.qust.me)
- Repo: [github.com/pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv) / [Releases](https://github.com/pengchujin/aerial-tv/releases/latest)
- Supported devices: [README device table](https://github.com/pengchujin/aerial-tv#支持的机型)
- Enabling ADB by brand: [adb-by-brand.md](https://github.com/pengchujin/aerial-tv/blob/main/docs/devices/adb-by-brand.md)
- Agent install guide: [aerial.qust.me/agent.md](https://aerial.qust.me/agent.md)
- Restore: [install.sh restore](https://github.com/pengchujin/aerial-tv#还原)
