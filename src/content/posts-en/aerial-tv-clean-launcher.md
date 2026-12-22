---
title: "Aerial: You Can Replace a Chinese TV's Launcher, But Not Its Boot Ads"
pubDatetime: "2026-12-22T08:00:00.000Z"
description: "Your TV makes you sit through boot ads, then dumps you on a home screen full of recommendations. Aerial swaps that launcher for something that looks like an Apple TV. It can't kill the boot ads, and setting it up means ADB, permissions, and on Hisense, the factory menu."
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

Ever get annoyed at your own TV?

You sit through fifteen seconds of boot ads. Then you land on a home screen packed with recommendations, membership upsells, and shopping entries, and finding an app you actually installed takes forever. Worst part: you paid for the thing, and even the Home button sends you back to their screen.

Aerial fixes that second part. It replaces the launcher on a Chinese Android TV with something that looks a lot like an Apple TV.

Let's get the bad news out of the way first. It can't touch the boot ads. Those come from the firmware; Aerial only owns the screen after the TV boots. If you're installing it to kill ads, you're going to be disappointed.

## Once it's on, the screen feels good

Your frequent apps sit on a glass shelf along the bottom. Scroll down for the full list, including the system apps Xiaomi likes to hide, like the app store and smart-home controls. No more digging through settings.

The bit I like most: you arrange icons from your phone. Pushing icons around with a TV remote is miserable. Scan a QR code on the TV, and the same grid shows up on your phone. Drag, rename, swap icons, done.

There's also a nice touch — boot straight into HDMI, with an icon for whatever's plugged in, Apple TV or Switch. Handy if you use the TV as a big monitor. The 114 Apple TV aerial clips look great in 4K or Dolby Vision where supported, though I'd guess you stop noticing them after a couple of days.

## Installing it is the easy part

Chinese TVs have a nasty habit. Install a third-party launcher, press Home, and back you go to the stock one. Leave it on standby overnight and your launcher is wiped by morning.

To fight that, Aerial keeps an accessibility service watching the foreground window. The moment the stock launcher shows up, it switches back. If the system kills it, a notification listener brings it up again. It doesn't read screen content or notifications, which is at least reassuring.

The price: far more permissions than a normal app. Accessibility, notification access, and ADB left on all the time. Xiaomi turns ADB off on standby, so the README shows you how to keep a switch for it.

Here's my honest advice at this point. Don't install this casually. If you like tinkering, go ahead. If you're thinking of setting it up on your parents' TV, do yourself a favor and skip it.

## The Hisense step made me wince

ADB entry differs by brand. On Xiaomi, tap Product model repeatedly in Settings → About. On TCL and Raybird, quickly press the directional keys on the About page. On a stock Android TV, tap Build number seven times. Those are reasonable.

Hisense is not. You open the factory menu, change To Fac from U to M, and reboot. The official docs warn that a wrong change can break USB and force a factory reset — and to do it only once.

I read that twice. Replacing a launcher shouldn't mean opening the factory menu. That's a risk I wouldn't take on for anyone else.

On Android 11+ TVs with wireless debugging only, like the Sony BRAVIA on Android 14, you pair first: turn on Pair device with pairing code on the TV, run `adb pair` on the computer and enter the code, then `adb connect` to the separate address.

Old TVs, hold off. Android 4.0–4.4 needs a separate Aerial Lite, still in beta with no launcher rescue or aerial wallpapers. Android 5.0 and up gets the full build, currently v2.34.

## One thing that genuinely surprised me

The README tells you to paste a message into an Agent that can run commands on your computer (WorkBuddy, Trae, Claude Code, Codex), point it at the install guide, and let it work. It'll tell you when to press a button on the remote.

Then it asks the Agent to paste back the raw output of three verification commands. One is `dumpsys window | grep mCurrentFocus`. If the output contains `app.orchard.tv`, the Home key is really under Aerial's control. Most READMEs stop at "you're done, hope it works." This one wants proof. I respect that.

A chatbot on your phone can't do this; it'll just list steps. You can install the APK from a USB stick without a computer, but an APK-only install won't hold Home, boot, or standby — you'll still have to do the second half afterward.

## When to skip it

- You're after the boot ads: they stay. Save yourself the trouble.
- LG webOS, Samsung Tizen, or a HarmonyOS screen without Android compatibility: it won't install at all.
- Some Raybird firmwares clear the accessibility service every minute, and the JMGO S621 refuses accessibility writes so Home can't be taken over. Check the device table before downloading anything.
- Old or low-memory TVs will lag. Since 1.48 the app switches to a lighter effect automatically, but you can't polish a potato.

Most Xiaomi, TCL, and Sony models are fine. As of 2026-12-22 the repo has 15,197 stars, 1,311 forks, and 390 open issues. It only started in October, so it's grown fast — and there's still plenty of device-specific work left.

One thing that helps: your original launcher, membership, voice assistant, account, and cable TV all stay put. If you want to go back, the stock launcher is still in the app list. It's not a one-way street.

## Links

- Website and downloads: [aerial.qust.me](https://aerial.qust.me)
- Repo: [github.com/pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv) / [Releases](https://github.com/pengchujin/aerial-tv/releases/latest)
- Supported devices: [README device table](https://github.com/pengchujin/aerial-tv#支持的机型)
- Enabling ADB by brand: [adb-by-brand.md](https://github.com/pengchujin/aerial-tv/blob/main/docs/devices/adb-by-brand.md)
- Agent install guide: [aerial.qust.me/agent.md](https://aerial.qust.me/agent.md)
- Restore: [install.sh restore](https://github.com/pengchujin/aerial-tv#还原)
