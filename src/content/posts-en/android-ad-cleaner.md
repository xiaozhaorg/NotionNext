---
title: "Can't Turn Off Ads on Your Chinese Android Phone? You Don't Need Root"
pubDatetime: "2026-12-08T01:00:00.000Z"
description: "Your search dropdown shows a trending list, your negative-one screen is full of news feeds, and the app store homepage is all promotions. You want them gone but don't dare root, afraid a system update will undo it all. Android Ad Cleaner takes another path: it only flips switches the system already provides, no root, no bootloader unlock, no flashing, and one command to roll back. Here's what it removes, how to use it, and which phones were actually tested."
author: "Xiaozha"
tags: ["Tool", "Open Source", "Android"]
draft: false
ogImage: "/images/android-ad-cleaner-en-real.webp"
coverAlt: "Android Ad Cleaner interface showing system ad cleanup and tested device list"
zhSlug: "android-ad-cleaner"
---

You tap the search dropdown and a trending list hits you in the face.

Swipe left to the negative-one screen and it's nothing but news feeds and promotions. The app store homepage has carousels, splash ads, and floating events, none of which you asked for. You go looking for switches and find almost none.

Rooting would solve it, but there goes your warranty — and a system update might wipe everything back to square one.

This tool takes a different route: **no root, no bootloader unlock, no flashing**. It only flips switches the system and apps already provide, survives system updates, and can be rolled back with one command. Here's the whole story.

## What Does It Actually Remove?

It's not a vague "ad blocker." It breaks ads into six categories and handles them one by one:

- ✅ **System ads:** personalized ads, ad tracking (OAID), smart recommendation services
- ✅ **Trending and news:** search dropdown hot lists, negative-one screen feeds, browser news streams
- ✅ **Store promotions:** carousels, splash screens, floating events, check-in rewards
- ✅ **Marketing notifications:** "content and marketing" / "offers" channels — while keeping order, delivery, and update notifications
- ✅ **Ad components:** packages like `com.opos.ads` and `com.miui.systemAdSolution`, suspended with your approval
- ✅ **Quick apps:** those "install-free mini programs" that ads jump into, detected and turned off

Just as important, it explicitly **leaves alone**: search, negative-one cards, app install and update, weather alerts, and delivery reminders. It also never uninstalls or disables system apps, never touches the system partition, and installs no modules.

## Five Ways to Use It

The README lists five paths. Pick by what you have:

| Method | Best for | What you need |
|---|---|---|
| AI agent runs it | Have a computer, want it easy | Computer + cable + an agent that can run commands |
| Chat AI walks you through | Phone only | DeepSeek, Doubao, or ChatGPT |
| Manual checklist | Want control over every step | Just your phone |
| Desktop client | Don't want to type commands | Mac or Windows 10/11 + cable |
| Phone app | Don't want a computer at all | Android 11+ and Wi-Fi |

**The desktop client is the easiest**: plug in your phone, it detects the model, OS version, and whether a device script exists, you tick the categories, hit run, and watch a progress bar with live logs. It reminds you to turn off developer mode at the end. Builds for Mac (Apple and Intel silicon) and Windows 10/11.

**Phone-only? Install the app.** Android 11+, same v0.4.5 `android-arm64.apk`, confirmation happens in the system popup.

## Has It Been Tested on My Phone?

This is where the project puts in real work. The README lists per-device records by brand, with dates, segment counts, and timings — not a hand-wavy "supports major phones." A few examples (data from the official README, checked 2026-12-08):

- ✅ **Xiaomi Redmi Note 14 5G:** 8 segments, 20 new items closed, 291s re-run
- ✅ **vivo X300 Ultra:** 7 segments, 124s
- ✅ **OPPO Find X9 Pro:** 9 segments, 165 items verified, 60 marketing channels closed
- ✅ **Honor PNM-AN10:** 4-minute re-run
- ✅ **Xiaomi 18 Pro Max:** 9 segments, 97s after optimization

✅ means verified on a real device, ⚠️ means partially verified and awaiting re-test, ❌ means unsupported. Even within one brand, a minor OS update changes menu names and nesting, so scripts are stored per model and OS version. **If your phone isn't listed**, you can write a script following `docs/04-给新机型写脚本.md` and open a PR.

## What If You Want It Back?

You can roll back — that's the fundamental difference from "one-click root and rewrite the system."

Suspended packages and closed marketing channels each have a restore command (see `docs/05-还原.md`); the in-app switches are reopened by following the checklist paths. Before and after, it takes snapshots: `backup` captures the pre-change state, `finish` wraps up and reminds you to disable developer mode.

Run from the command line, the full flow is:

```
devices → check → backup → suspend (optional) → recipe → chan-scan → chan-off → quickapp → finish → dev-off
```

`check` is read-only. The "look before you touch" principle holds throughout — see exactly what will change before changing it.

## Known Limits

- **Vendor menus change.** After an OS update, a switch may move. When the script can't find an entry it skips it rather than clicking blindly — meaning that run closes fewer items.
- **Not every channel can be closed.** Some vivo pages get skipped, and some system-level marketing channels are locked.
- **The pure-HarmonyOS path hasn't been re-tested on a real device.** The README flags this itself.
- **Suspending ad components needs owner approval.** You confirm in a system popup.

The official disclaimer is equally direct: it only calls public settings, results depend on your phone, and you should back up first.

## Resources

- Repository: https://github.com/rddmwmddr/android-ad-cleaner
- Intro page: https://rddmwmddr.github.io/android-ad-cleaner/
- Releases: https://github.com/rddmwmddr/android-ad-cleaner/releases
- Gitee mirror (China): https://gitee.com/rddmw/android-ad-cleaner/releases
- Restore docs: https://github.com/rddmwmddr/android-ad-cleaner/blob/main/docs/05-%E8%BF%98%E5%8E%9F.md

MIT licensed, current version v0.4.5 (2026-11-18). Have a computer? Grab the desktop client. Phone only? Install the APK. Kill the marketing notifications first — the difference is immediate.

Hit an issue? Open an Issue on the repo. Find it useful? A Star tells the author someone's actually using it.
