---
title: "NectarLink: Phone Notifications, Files and Clipboard on Your PC, Without Three Apps"
pubDatetime: "2026-12-22T03:00:00.000Z"
description: "Phone Link for notifications, LocalSend for files, KDE Connect for the clipboard — three apps, three setups. NectarLink folds them into one: local-first, end-to-end encrypted, no account. Here's what it replaces, how to install it, and where it still falls short."
author: 小吒
tags:
  - open source
  - productivity
  - Android
  - file transfer
  - cross-device
draft: false
sourceUrl: "https://xiaozha.org/en/article/nectarlink-phone-pc-link"
ogImage: "/images/nectarlink-phone-pc-link-en-real.webp"
coverAlt: "NectarLink Android and PC connection diagram"
zhSlug: "nectarlink-phone-pc-link"
---

A verification code lands on your phone while you're mid-edit on the PC. You pick up the phone, unlock it, read the code, then type it in by hand.

A colleague sends a file to your phone. To get it onto the computer, you open LocalSend or a chat app as a detour.

You copy an address on your phone, hit Ctrl+V on the PC, and nothing happens. So you send it to yourself again.

Notifications, files, clipboard, texts — one app for each. Three installs, three setups, and a fresh round when you switch computers.

## One app covering what three used to do

NectarLink came from its author Bee running exactly that setup: Phone Link for notifications and messages, KDE Connect for the clipboard, LocalSend for files. He merged them into one app on each side of the connection. Devices talk directly — no server in the middle, no account to create.

The repo was started in October 2026. At the time of checking (2026-12-22) it had 10,526 stars, 826 forks and 136 open issues. The core is Rust, the desktop app uses Qt Quick, and the Android app is Kotlin with Jetpack Compose.

| What you used before | What you do now |
|---|---|
| Phone Link: notifications, texts | Notifications and texts land on the PC; reply there |
| KDE Connect: clipboard sync | Copy on one device, paste on the other |
| LocalSend: file transfer | Files and folders both ways, with resume |

## Codes and messages, handled on the PC

Notifications appear on the desktop as they arrive, with reply and action buttons. Live updates — delivery progress, timers — update in place.

Each notification has a Copy code button for one-time codes. You don't unlock the phone to retype a code. Clear a notification on one side and it clears on the other.

SMS and MMS conversations sit in one inbox alongside chats from RCS, WhatsApp, Telegram, Signal and other apps. Reply, send pictures, start new conversations. Incoming calls show on the PC with answer, decline and hang-up controls; you can also place calls through the phone and browse recent calls.

## Files and clipboard, without the chat-app detour

The clipboard syncs both ways for text and images, with optional encrypted history. Passwords copied from a password manager aren't sent unless you enable Sync copied passwords, and one-time codes never enter the history.

Files transfer both ways at Wi-Fi speed and resume after a dropped connection. Right-click Send to in File Explorer, or mount the phone's storage there. It also works with LocalSend devices without pairing, and shares files by QR code with nearby devices.

Photos have two entry points: browsing the phone's camera roll and screenshots on the PC, and Photo backup, which copies new photos into a folder on the PC by year and month without deleting anything.

## Phone apps in windows, and the phone as a webcam

Screen mirroring runs at up to 120 frames a second with the phone's sound, plus screenshots and recording. Phone apps can open in their own windows with their own taskbar icons, running independently of what the phone shows.

If you only want to type, the PC keyboard can input into the phone without mirroring.

The other direction works too: touchpad, air mouse, keyboard, voice typing and a presentation remote from the phone, plus a Stream Deck-style Deck of buttons for media, shortcuts, apps and OBS commands. Lock, sleep and wake the PC from the phone.

The camera and audio options are broader than expected. The phone works as a webcam in Zoom, Teams, Meet, OBS and the Camera app. Continuity Camera takes a photo or scans a document with the phone and drops it on the PC clipboard. The phone can be the PC's speaker, or its microphone through a virtual audio cable such as VB-CABLE.

## Before installing, check the OS version

Downloads are on [GitHub Releases](https://github.com/thtbee/nectarlink/releases/latest); the current version is v0.1.7.

- **Windows x64**: Windows 10 version 2004 or later, or Windows 11, 64-bit Intel/AMD. The ARM64 build targets Snapdragon Windows 11.
- **Android**: 8.0 or later, installed from an APK.
- **Linux**: x86_64 and ARM64 builds as .deb, .rpm, AppImage or tar.gz; Ubuntu 24.04+, Debian 13 or Fedora 40+. A one-line install command is available — append `sh -s -- --uninstall` to remove it.
- **macOS**: 14.4 or later, Intel or Apple silicon, but still a preview and not signed by Apple.

The Windows installer isn't code-signed, so SmartScreen will warn on first run: choose More info, then Run anyway. On Android, allow your browser or file manager to install apps when prompted. In India and several other countries, Google Play Protect blocks the APK with no Install anyway button — pause Play Protect scanning, install, then turn it back on, or use `adb install` from a PC.

## Pair with a QR code; sensitive features stay off

After installing on both sides, the PC shows a QR code in the setup walkthrough. Scan it with the phone, or pick the PC from the nearby-device list and compare a 6-digit code. A USB cable works too, with Android `adb` running on the PC.

Every feature has its own switch, and sensitive ones are off until you enable them: remote control of the PC, shell commands, phone storage access. Phone apps in windows, real touch input and background clipboard sync need Wireless debugging set up once on the phone, with no root required.

Traffic stays on your network, over USB, or through Tailscale. Connections use QUIC with TLS 1.3 and device keys exchanged at pairing. Internet traffic is limited to the update check against GitHub (which you can turn off), an optional daily count, problem reports you choose to send, and mobile-data relay only if you enable it. The daily count is on by default for PC and GitHub builds, off for F-Droid, and asked once on Google Play; turning it off in Settings > Storage and privacy deletes the random ID.

## It's still young

The Mac build is a preview, unsigned, and needs manual approval on first open; the phone-as-webcam feature isn't available there yet because it needs a Developer ID signed build. On Linux, the phone webcam needs v4l2loopback.

The project is only about two months old, and 136 open issues show it's still being worked through. Licensing is split: the apps are GPL-3.0-or-later, the core libraries MPL-2.0.

If your current three-app setup is working, the choice comes down to whether you value fewer apps over the maturity of any single feature.

## Links

- Website: [nectarlink.org](https://nectarlink.org)
- Repo and downloads: [github.com/thtbee/nectarlink](https://github.com/thtbee/nectarlink) / [Releases](https://github.com/thtbee/nectarlink/releases/latest)
- Chinese README: [README.zh-CN.md](https://github.com/thtbee/nectarlink/blob/main/README.zh-CN.md)
- User guide: [docs/guide](https://github.com/thtbee/nectarlink/tree/main/docs/guide)
- Troubleshooting: [troubleshooting.md](https://github.com/thtbee/nectarlink/blob/main/docs/guide/troubleshooting.md)
- Community: [Discord](https://nectarlink.org/discord)

Checked on 2026-12-22, from the official README and GitHub repository.
