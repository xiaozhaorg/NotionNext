---
title: "Oink: One Keyboard for Two Desks, With the Clipboard Following Along"
pubDatetime: "2026-12-22T00:00:00.000Z"
description: "Control several nearby Macs and PCs with one keyboard and mouse. The clipboard syncs, files drag across, and audio lands in one pair of headphones. Oink is a free, open-source software KVM — here's what it replaces, how to install it, and when to skip it."
author: 小吒
tags:
  - open source
  - productivity
  - KVM
  - Windows
  - macOS
draft: false
sourceUrl: "https://xiaozha.org/en/article/oink-keyboard-mouse-sharing"
ogImage: "/images/oink-keyboard-mouse-sharing-en-real.webp"
coverAlt: "Oink multi-device keyboard and mouse sharing diagram"
zhSlug: "oink-keyboard-mouse-sharing"
---

Two computers on one desk is normal — a Mac for work, a Windows machine for a game or one specific app. The trouble starts at the switch. The cursor stops dead at the screen edge, so you reach for the second keyboard. Text you copied on one side won't paste on the other, so it goes through a chat app as a detour. Getting audio from both systems into one pair of headphones means another cable.

Hardware KVM boxes aren't cheap, and they don't handle the clipboard or dragging. The older software option, Synergy and friends, covers part of it but wants a designated host and tends to act up between macOS and Windows.

Oink is a newer take that folds all of this into one free app. The repo was started in October 2026 and still had commits on December 21 — very new.

## One keyboard and mouse for everything, no host machine

Oink stands for "Oink Is Not only a KVM". It builds a peer-to-peer network across nearby Windows and Mac machines. The keyboard, mouse, or trackpad attached to any one device can control the others, with the same native feel as on the local machine.

The design is peer-to-peer, not client-server. There's no machine you must mark as the host: whichever device has the keyboard controls the others and can be controlled in turn. The author states it was written from scratch on a custom protocol and isn't compatible with other software KVMs — so don't expect to import an old Deskflow or Synergy config.

## The clipboard and dragging are what actually save time

Keyboard sharing is the baseline. The two parts worth having are elsewhere.

The clipboard syncs between devices automatically. Copy text on the Mac, paste it on Windows, no middle step. Text, images and files can all be dragged across machines, and the docs say you can drop them straight into apps like Chrome. Those two together are what make two computers feel like one.

Audio can be pooled too: play sound from several devices through the speakers or headphones attached to one of them. Useful when one machine holds the reference material and the other takes the call, without swapping audio outputs.

Traffic is encrypted by default, and devices are discovered on the local network automatically — no manual IP entry.

## Installing it: check the OS version first

Grab the installer from [GitHub Releases](https://github.com/oinkvm/oink/releases); the source is on the same page.

The supported versions are narrow, so check before downloading:

- **Mac**: Apple silicon (arm64) needs macOS 14.2 or later. Intel (x64) also needs 14.2+, but is marked **untested** by the project.
- **Windows**: x64, Windows 10 version 1809 (build 17763) or later, or Windows 11. Windows 10 versions before 22H2 are untested.
- **Windows 10 LTSC** (2019/2021 and similar) ships without WebView2 Runtime. Install [Microsoft Edge WebView2 Runtime (Evergreen)](https://developer.microsoft.com/microsoft-edge/webview2/) first or the app may not start.

The installer isn't signed, so SmartScreen will say "Windows protected your PC" and UAC may show an unknown publisher. The project's instruction is to use **More info → Run anyway**, only when that option appears. Worth weighing if that kind of thing matters to you.

## When to hold off

The project's age is the main caveat. The repo was created in October 2026 and had 138 open issues at the time of checking (2026-12-22), with a Rust core and a Tauri interface. Stars are climbing fast (4,679, 419 forks), but the stack is young and coverage is thin — the docs themselves flag several untested cases: Intel Macs, Windows 10 before 22H2, and trackpad gestures on Windows.

The protocol gap is a hard boundary. If Synergy or Deskflow already works well for you, Oink isn't a drop-in upgrade; you'll be setting it up again.

Licensing is GPL-3.0-only with additional terms. Personal and commercial use are both free, but distributing or modifying it means shipping the source under the same license, keeping attribution, and not using the Oink name to promote a derivative. Modifying it purely for yourself carries none of those obligations.

## Links

- Repo and downloads: [github.com/oinkvm/oink](https://github.com/oinkvm/oink) / [Releases](https://github.com/oinkvm/oink/releases)
- Chinese README: [README.zh-CN.md](https://github.com/oinkvm/oink/blob/main/README.zh-CN.md)
- WebView2 Runtime (required on LTSC): [developer.microsoft.com/microsoft-edge/webview2](https://developer.microsoft.com/microsoft-edge/webview2/)
- Bug reports: [GitHub Issues](https://github.com/oinkvm/oink/issues)

Checked on 2026-12-22, from the official README and GitHub repository.
