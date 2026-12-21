---
title: Still Uploading Files to Convert Them? Drag and Drop with Filee
pubDatetime: "2026-12-22T00:00:00.000Z"
description: Filee is a free, open-source offline file converter. Hold Ctrl, drag a file onto the format ring at your cursor, and it's done. 270 formats including images, PDF, Office, HWP, e-books, archives, video and audio — no Office install, no uploads. Here's how to set it up.
author: 小吒
tags:
  - Open Source
  - File Conversion
  - Productivity
  - Windows
  - Linux
draft: false
sourceUrl: "https://xiaozha.org/en/article/filee-drag-drop-converter"
ogImage: "/images/filee-drag-drop-converter-en-real.webp"
coverAlt: "Filee drag-and-drop file conversion diagram"
zhSlug: "filee-drag-drop-converter"
---

Need to convert a HEIC photo — so you find an online site, upload it, then download it again?

Afraid to upload contracts or internal docs to a third-party server, so you install Office or LibreOffice instead?

One tool for PDF compression, another for video-to-GIF, another for e-books — until your desktop is full of icons?

And every single time: open app ↓ click "Add file" ↓ hunt for the format ↓ choose an output folder ↓ hit start.

**Filee collapses all of that into one gesture: hold Ctrl, drag the file onto the format ring that pops up at your cursor, and let go.**

## 1. How It Works

Filee is a free, open-source file converter under the MIT license, with 38,210 stars on GitHub (verified 2026-12-22, [repository](https://github.com/KnifeLemon/Filee)).

No app window. Hold `Ctrl` (`Option` on macOS), drag any file, and a "donut" of formats opens next to your cursor — showing **only formats that make sense for that file**. Drop it on PNG, PDF or WebP and conversion starts immediately, saving the result beside the original.

✅ **No uploads**: everything runs on your computer; files never leave it.

✅ **No Office required**: the README lists images, PDF, Word, Excel, PowerPoint, HWP, e-books, archives, fonts, CAD, 3D models and geospatial data — all without Microsoft Office, Hancom Office or LibreOffice.

✅ **Format count**: the README says 270 formats, while the repository description says 300+ (the two sources differ slightly; the README is the reference here).

✅ **Only relevant formats shown**: drag a photo and you won't be offered "convert to Word".

## 2. Install

Grab the package for your OS from [GitHub Releases](https://github.com/KnifeLemon/Filee/releases/latest). On Windows, WinGet is one line:

```powershell
winget install KnifeLemon.Filee
```

- ✅ **Windows 10/11**: run `Filee-<version>-win-Setup.exe`, or unzip `win-Portable.zip` and run `Filee.exe`. On ARM PCs, pick the `win-arm64` package for native execution. Setup can also add the Explorer context menu, start-at-sign-in and the `filee` command.
- ✅ **Linux x64/ARM64** (Ubuntu 22.04+): unpack and run `./install.sh` — no root needed, Python 3 required.
- ✅ **macOS 13+ (preview)**: unpack and run `./install.sh`, or open the `.dmg` and drag Filee to Applications.

Then remember the sequence:

**Hold Ctrl ↓ drag the file ↓ pick a format on the ring ↓ release, and the result lands beside the original**

## 3. Beyond Drag and Drop

✅ **Drag straight from the browser**: images, file links and downloads in Chrome, Edge, Firefox or Safari work the same way. Links are downloaded without your browser's sign-in state.

✅ **One toolbar per file type**: quality, size, DPI, PDF pages and compression, video/audio settings, output folder and filenames — all as customizable presets. There's also a [preset gallery](https://filee.sh/presets) of community-shared presets.

✅ **Flip the ring**: press `Tab` or scroll the mouse wheel while the ring is open to reach less common formats and tools.

✅ **Fix before converting**: crop images, develop camera RAW (white balance, exposure, shadows, side-by-side preview), and use Clean to cover email addresses, phone and card numbers and strip metadata — with text recognition running locally.

✅ **Sign PDFs**: draw, type or photograph a signature and stamp it onto a copy of a PDF (an image signature, not a certificate-based digital signature).

✅ **Batch and automation**: parallel conversion of many files, automatic multi-step routes (e.g. HWP → HWPX → DOCX), and watch folders that convert whatever lands in them.

✅ **Command line**: the installer adds the `filee` command, sharing the same engines and presets as the app:

```powershell
filee convert photo.heic --to jpg
filee convert *.png --to webp --quality 80 -o converted
filee watch D:\Inbox --to pdf --move-originals
```

## 4. What "No Uploads" Means in Practice

The README's privacy policy is refreshingly direct: conversion happens locally, with no usage data and no telemetry.

It connects to the internet only for specific things: checking GitHub for a new release shortly after startup (disable in Settings → About), downloading an update when you ask, downloading optional conversion engines and OCR languages on demand, loading the preset gallery while its window is open, and downloading a link you drag in from a browser.

In other words, **the conversion itself is completely offline**.

## 5. Caveats to Know First

- **Some formats need optional engines**: marked formats download Ghostscript, LibreOffice, Pandoc, calibre or FFmpeg only when needed — see [engines](https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md).
- **macOS is still a preview**: packages aren't notarized, so allow the first launch in System Settings → Privacy & Security → Open Anyway. Windows and Linux are the primary targets.
- **No drag gestures on Wayland**: Linux drag gestures require X11; on Wayland use the drop zone and your file manager's right-click menu.
- **Old Windows 10 builds may not start**: on PCs with CET support and a long-overdue update cycle, Filee and Setup can exit immediately. Installing the latest cumulative update fixes it; otherwise the README gives two PowerShell commands to disable UserShadowStack for `Filee.exe` and `filee-cli.exe`.
- **Still young**: the repo was created on 2026-09-29 and currently has 165 open issues, so edge-case format failures are possible.

## FAQ

### Is Filee really free?

Yes. It's MIT-licensed open source with no paid tier or conversion limits. The author accepts sponsorships, but they don't gate features.

### Are my files uploaded during conversion?

No. The README states "Filee converts files on your own computer and never uploads them" and sends no telemetry. Network access is limited to the explicit cases listed above.

### Do I really not need Office?

The README states common images, PDF, Word, Excel, PowerPoint, HWP, e-books and archives work without Office, Hancom Office or LibreOffice. A few formats marked in the format list require an optional open-source engine downloaded on demand.

### Does it work on Mac?

Yes, macOS 13+ is supported as a preview build — not notarized, so the first launch needs manual approval. `install.sh` adds the `filee` command.

### What about WebP, HEIC and GIF?

Image conversion is a core strength: HEIC → JPG and PNG → WebP are official CLI examples. The built-in video-to-GIF preset targets 12 fps and caps width at 480 px, with playback speed adjustable in the preset editor.

## Resources

- ✅ Official website: https://filee.sh
- ✅ GitHub repository: https://github.com/KnifeLemon/Filee
- ✅ Downloads: https://github.com/KnifeLemon/Filee/releases/latest
- ✅ Command line docs: https://filee.sh/cli/
- ✅ Preset gallery: https://filee.sh/presets
- ✅ Engines: https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md
- ✅ Privacy policy: https://github.com/KnifeLemon/Filee#privacy-policy

*Data verified on 2026-12-22 from Filee's official README, repository page and GitHub API.*

A converter that never uploads, needs no Office and finishes in one drag deserves a spot on your desktop. What do you use today — tell us in the comments, and follow the channel for more open-source breakdowns.
