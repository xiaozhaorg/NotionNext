---
title: "Mineradio Tutorial (2026): The Open-Source 3D Lyrics Player With NetEase and QQ Music Sync"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Want your NetEase and QQ Music playlists in one good-looking player? Mineradio is a free, open-source music player with 3D lyrics and dynamic visuals. Here's how to install it and add custom lyrics."
author: "Xiaozha"
tags: ["Open Source", "Music", "Tutorial"]
draft: false
ogImage: "/images/mineradio-tutorial-en-real.webp"
coverAlt: "Headphones and music visualization on a dark background"
zhSlug: "mineradio-tutorial"
---

Want to listen to both NetEase Cloud and QQ Music playlists without jumping between apps? Tired of ugly players plastered with ads, and the good-looking ones charging money?

**Mineradio** solves all of that: a free, open-source music player with nearly 9K GitHub stars. Log in with NetEase or QQ Music, sync your playlists directly, and enjoy 3D stereo lyrics with dynamic visuals — far better looking than a normal player.

There are two builds: an **online version** (streaming) and a **local version** (local files only). This guide covers what it is, how to install it, how to add custom lyrics, and how it held up in my testing.

## What Is Mineradio

Mineradio is an open-source, cross-platform music player built on Electron, for Windows and macOS. It focuses on three things:

- A great-looking interface with 3D stereo lyrics and dynamic visuals
- Login with NetEase Cloud Music and QQ Music, with automatic playlist sync
- Completely free, open source, and ad-free

## Why Pick It Over Other Players

There are plenty of free open-source players, but Mineradio stands out in a few ways:

| Player | 3D interface | NetEase/QQ login | Local music | Free & open source |
| --- | --- | --- | --- | --- |
| Mineradio | ✅ Stereo lyrics + 3D visuals | ✅ Yes | ✅ Yes | ✅ |
| Ordinary player | ❌ Flat lyrics | ❌ No | ✅ Yes | Varies |
| NetEase client | ❌ Flat UI | ✅ Official | ❌ Online only | ❌ Has ads |

Its edge: it keeps the NetEase and QQ Music playlist ecosystem while giving you a completely different playback experience. As music plays, the 3D lyrics and visuals switch automatically — a lot more ceremony than a regular player.

## What Do You Need First

- A Windows or macOS computer
- Access to GitHub
- A NetEase Cloud Music or QQ Music account (online version only)

Time: about 5 minutes. Difficulty: easy.

## How Do You Install It

**Step 1: Download the installer.** Open Mineradio's GitHub page, click Releases on the right, find the latest version, and download the build for your OS.

👉 [github.com/XxHuberrr/Mineradio](https://github.com/XxHuberrr/Mineradio)

**Step 2: Install.** Double-click the installer and follow the prompts, then launch it.

**Step 3: Log in (online version).** The interface is polished. Click login in the top right — NetEase Cloud Music and QQ Music are both supported. It jumps to the official login page; the player is just a window, so your credentials stay safe. Once logged in, your playlists sync automatically and you can stream directly.

**Step 4: Navigate the interface.** The 3D interface can be rotated by dragging with the mouse. During playback, lyrics show in 3D and visuals change with the beat. The bottom-right corner has layout, appearance, lyrics, and visual-effect settings.

**Local version (no login).** There's also a modified build on GitHub with no login screen — just import local music files and play.

👉 [github.com/oirge/Mineradio](https://github.com/oirge/Mineradio)

Install it the same way. Once open, you can drag in local music folders or files.

## How Do You Add Custom Lyrics

For local music, the player can't search lyrics online — you add them manually.

- Open the lyrics option in settings
- Find custom lyrics and click in
- Paste either time-synced lyrics (exact match) or plain text (spread across the song's duration)

Note: AI-generated time-synced lyrics may not match the rhythm perfectly — expect some manual tweaking.

## How Did It Hold Up in Testing

Test setup: Windows 10 / latest Mineradio + modified v1.2.40.

**What's good:**

- The interface really is striking — 3D lyrics and dynamic visuals are impressive
- NetEase and QQ Music login works, playlists sync reliably
- Solid local music analysis features (MR analysis / low-level analysis)
- Completely free, no ads

**What's not:**

- Custom lyric timing isn't precise — needs manual adjustment
- The modified build can't search songs online, local files only
- The 3D interface may be a bit heavy on low-end machines

## Common Questions

**Is Mineradio free?** Yes. Open source, downloadable from GitHub, no paid features.

**Which music platforms does it support?** The official build supports logging in with NetEase Cloud Music and QQ Music; playlists sync after login.

**What's the difference between local and online versions?** Online requires a NetEase or QQ Music login for streaming and sync. The local build is modified — no login, local files only.

**Can I add custom lyrics?** Yes. Settings → Lyrics → Custom, paste lyrics with or without timestamps. Timed ones are more precise, but AI-generated timing isn't always perfect in practice.

**Does it use a lot of resources?** The 3D interface uses more GPU than a normal player, so low-end machines may stutter slightly. Everyday use on a normal machine is fine.

## Is It Worth Trying

Mineradio is an open-source music player worth a look: standout 3D lyrics and dynamic visuals, NetEase and QQ Music login with direct playlist sync, and a choice of online or local builds for different needs.

If you want a good-looking, free player that supports the mainstream platforms, Mineradio is a solid pick.

## Resources

- Official build: https://github.com/XxHuberrr/Mineradio
- Local build: https://github.com/oirge/Mineradio
