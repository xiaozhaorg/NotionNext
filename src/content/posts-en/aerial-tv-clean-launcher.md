---
title: "Aerial: A Clean Launcher for Chinese TVs, But the Boot Ads Stay"
pubDatetime: "2026-12-22T08:00:00.000Z"
description: "Chinese TVs play ads on boot, then greet you with a screen full of recommendations. Aerial installs a tvOS-style launcher on Android TVs — no promo tiles, just apps, wallpapers and aerial screensavers. The hard part isn't installing an app, it's keeping the launcher alive. Here's how it does that, what setup requires, and which TVs won't work."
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

The TV boots, plays fifteen seconds of ads, then drops you into a wall of show recommendations with membership badges in the corner. Finding an app you just installed means scrolling past cards. Press Home and you land on the same screen again.

That launcher comes from the manufacturer and can't be edited. The launcher itself can be replaced. Aerial puts a tvOS-style one on Chinese Android TVs: no recommendation feed, no ad slots, just your apps, wallpapers and aerial screensavers.

After reading its README and device table (checked 2026-12-22), the part worth writing about isn't how the launcher looks. It's how Aerial keeps that launcher alive on a Chinese TV.

## The hard part is holding the Home key, not installing an app

Chinese TVs have a habit: install a third-party launcher, press Home, and you're back on the manufacturer's. Leave the TV on standby overnight and the launcher is cleared by morning.

Aerial runs an accessibility service watching which window is in the foreground. When the stock launcher appears, it switches back — it looks at the foreground window only, without reading screen content. If the system kills it, a notification listener brings it back (also without reading notifications). On older Xiaomi sets whose launcher doesn't report window changes, it watches usage stats instead. Some Coocaa and Skyworth firmwares don't start launchers the standard way; Aerial recognizes those too. Stock Android TV needs none of this — just set the default launcher.

That rescue mechanism is why setup asks for more than a normal app install: accessibility access, notification access, and ADB left on.

## What the launcher looks like, and what comes with it

The layout follows Apple TV. Frequently used apps sit on a glass shelf at the bottom of the screen; scroll down for the full grid, including system apps Xiaomi hides such as the app store and smart-home controls.长按 OK opens a menu to move an app, make a folder, hide it, or set it as the boot app — HDMI included, with an icon for the device plugged in, whether that's an Apple TV or a PlayStation.

Leave the screen idle for ten seconds and aerial footage plays behind the tiles. The screensaver uses Apple TV's 114 aerial videos, in 4K or 4K Dolby Vision where the TV supports it. Photos, a clock, or video pushed from your phone can replace them.

You don't have to arrange icons with the remote. Scan a QR code on the TV and the same grid appears on your phone: drag to reorder, tap to rename, swap icons, make folders. Press up from the first row to open the control center, where source, network, settings, volume and brightness live.

## Two things to check before installing

First, ADB. The entry point differs by brand, and the README lists them: on Xiaomi, tap Product model repeatedly in Settings → About to enable developer mode, then turn on ADB debugging under Account & Security. On TCL and Raybird, quickly press directional keys on the About page. On a stock Android TV, tap Build number seven times. Hisense is the involved case — the factory menu needs To Fac changed from U to M followed by a reboot, with an explicit warning that a wrong change can break USB and force a factory reset. Old LeTV, Honor smart screens and older Konka sets with no visible version number generally can't enable ADB, so they can't run it.

On Android 11+ TVs with wireless debugging only, such as the Sony BRAVIA on Android 14, pairing comes first: enable Wireless debugging → Pair device with pairing code on the TV, run `adb pair TV-IP:port` on the computer and enter the six-digit code, then `adb connect` to the separate address shown on the wireless debugging page.

Second, the version. Android 5.0 and up gets the full build. Android 4.0–4.4 needs a separate Aerial Lite, still a first release in beta, tested in emulators and on a few newer TVs, without the accessibility rescue, aerial wallpapers or source tiles. The software is at v2.34 as of the check.

## Handing the install to an Agent that can run commands

The README suggests a shortcut: send a message to an Agent that can run commands on your computer (WorkBuddy, Trae, Claude Code, Codex), point it at https://aerial.qust.me/agent.md, and let it work. It will tell you when you need to press something on the TV.

Ask it to paste the raw output of three verification commands. One is `dumpsys window | grep mCurrentFocus` — if the output contains `app.orchard.tv`, the Home key is really under Aerial's control. A chatbot on your phone will only give you steps; you need a desktop version that can run commands.

A USB stick works without a computer: copy the APK over and open it in the TV's file manager. But with an APK-only install, Home, boot and standby-wake still lead to the stock launcher. A command or Agent pass is needed for the second half.

## Two boundaries worth stating up front

The boot ads stay. They're played by the firmware. Aerial only replaces the launcher; the original launcher, membership, voice assistant, account and cable TV all remain, with the stock launcher still in the app list.

Holding the Home key depends on gaps in each firmware, and the device table marks three states: working, limited, and not working. Most Xiaomi, TCL and Sony models work. There are exceptions: some Raybird firmwares clear the accessibility service every minute, and the JMGO S621 refuses accessibility writes so the Home key can't be taken over. Check your model in that table before reading feature lists. The repo was created in October 2026 and had 15,197 stars, 1,311 forks and 390 open issues at the time of checking, most of them device-specific. Older or low-memory TVs slow down; since 1.48 the app switches to a lighter effect automatically. LG webOS, Samsung Tizen and HarmonyOS screens without Android compatibility aren't supported.

## Links

- Website and downloads: [aerial.qust.me](https://aerial.qust.me)
- Repo: [github.com/pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv) / [Releases](https://github.com/pengchujin/aerial-tv/releases/latest)
- Supported devices: [README device table](https://github.com/pengchujin/aerial-tv#支持的机型)
- Enabling ADB by brand: [adb-by-brand.md](https://github.com/pengchujin/aerial-tv/blob/main/docs/devices/adb-by-brand.md)
- Agent install guide: [aerial.qust.me/agent.md](https://aerial.qust.me/agent.md)
- Restore: [install.sh restore](https://github.com/pengchujin/aerial-tv#还原)

Checked on 2026-12-22, from the official README and GitHub repository.
