---
title: Tired of Installing Separate Apps for Screenshots, OCR, Pins and Recording?
pubDatetime: "2026-12-22T00:00:00.000Z"
description: Snow Shot is a free, open-source screenshot and screen recording tool for Windows and macOS. Scrolling captures, annotation, local OCR, pinned images, GIF recording and MCP integration in one app. Here's how to install it and which edition to pick.
author: 小吒
tags:
  - Open Source
  - Screenshot
  - Productivity
  - Windows
  - macOS
draft: false
sourceUrl: "https://xiaozha.org/en/article/snow-shot-screenshot-tool"
ogImage: "/images/snow-shot-screenshot-tool-en-real.webp"
coverAlt: "Snow Shot screenshot and annotation tool interface"
zhSlug: "snow-shot-screenshot-tool"
---

Take a screenshot, then need to read the text inside it — so you open an OCR app?

Want to keep a reference visible next to your code — so you install a pinning tool?

Need to record a quick walkthrough — so you launch a screen recorder, then another converter for GIF?

And the part that really gets to you: **some of those screenshots contain private information, and sending them to a cloud OCR service feels wrong**.

One free, open-source app handles all of it. Here's how to install Snow Shot, what it replaces, and which edition to download.

## 1. What Does It Replace

Snow Shot is a free, open-source screenshot and screen recording tool for Windows and macOS, with 9,088 stars on GitHub (verified 2026-12-22) under GPL-3.0-or-later.

✅ **Capture**: region, focused window, current monitor, delayed capture and scrolling screenshots.

✅ **Annotate**: arrows, shapes, text, numbered steps, highlights and blur — also works on images you already have.

✅ **Extract text**: local OCR plus QR code reading. Translation, table recognition and AI conversion are optional online services; leave them off and nothing goes online.

✅ **Pin**: keep images and clipboard content above other windows, organize and restore your pins. Handy when you're coding against a spec.

✅ **Record**: capture your screen with optional system or microphone audio, and export video or GIF, APNG and WebP animations.

✅ **Extras**: stitch images, split them, or sketch on a full-screen canvas.

✅ **Make it yours**: custom shortcuts, toolbars, themes and export settings, with English, Simplified Chinese and Traditional Chinese interfaces.

✅ **Connect to your workflow**: optionally enable MCP so a compatible AI client can call supported Snow Shot tools.

One app for capture → annotate → read → pin → record. Four or five desktop icons fewer.

## 2. Install It in One Command

The simplest route is [GitHub Releases](https://github.com/mg-chao/snow-shot/releases) — pick the package for your OS and processor. Windows gets an installer or portable ZIP; the full offline installer includes the default OCR resources. macOS 15+ gets DMG and Homebrew builds.

If you prefer a package manager:

**Windows · WinGet** (includes default OCR resources):

```powershell
winget install --exact --id mg-chao.snow-shot --source winget
```

**Windows · Scoop** (x64 portable edition):

```powershell
scoop bucket add extras
scoop install extras/snowshot
```

**macOS · Homebrew**:

```sh
brew update
brew install --cask mg-chao/tap/snow-shot
```

Then set a shortcut before you start:

**Open Global Shortcuts ↓ bind a key to a capture action ↓ select and annotate ↓ copy, save or pin the result**

## 3. Full Edition or Mini

Two builds are published — don't grab the wrong one:

| Item | Snow Shot (Full) | Snow Shot Mini |
|---|---|---|
| Capture / annotate / pin / record | ✅ | ✅ |
| Text recognition | ✅ with default OCR resources | ✅ manual only, OCR models downloaded on demand |
| QR, table, Markdown, HTML, LaTeX, translation | ✅ | ❌ |
| Extended features and API configuration | ✅ | ❌ |
| Platforms | Windows x64/ARM64, macOS 15+ | Windows, Apple Silicon Macs |

- **Full edition**: everything at once, and the offline installer bundles OCR resources so it works right away. Downside: a larger download.
- **Mini**: lighter, keeps only the everyday tools and downloads OCR models when needed. Downside: drops QR, translation, tables and API configuration; its text-recognition toolbar button is hidden by default and automatic recognition of pinned content is off.

When in doubt, take the full edition. WinGet and Scoop cover Windows; Mac users go with Homebrew or a DMG.

## 4. Details Worth Knowing

- ✅ **Local OCR**: text extraction runs locally, so private screenshots don't leave your machine. Translation, table recognition and AI conversion are the optional online parts.
- ✅ **Actually open source**: built with C++ / Qt and Rust under GPL-3.0-or-later.
- ✅ **Actively maintained**: last commit 2026-12-21, with 5 open issues (verified 2026-12-22).
- ✅ **Chinese UI**: Simplified Chinese, Traditional Chinese and English.

The honest caveats: macOS requires version 15 or newer; Mini cuts a lot of features; and online translation relies on Bilibili's free translation API, so treat it as a bonus rather than a core dependency.

## FAQ

### Is Snow Shot really free?

Yes. It's open source under GPL-3.0-or-later, available directly from the website and GitHub Releases with no paid tier.

### Does OCR really run locally?

Yes. The README specifies local OCR for text extraction, and the full offline installer includes the default OCR resources. Only translation, table recognition and AI conversion use optional online services.

### Does it work on Windows and Mac?

Windows supports x64 and ARM64; macOS requires 15 or newer (Apple Silicon / Intel — check the specific release for available architectures). Mini supports Windows and Apple Silicon Macs only.

### How is it different from ShareX?

We mentioned ShareX in our free software collection. Snow Shot stands out by supporting macOS as well, focusing on local OCR and pinned images, and offering optional MCP integration for AI clients, with English and Chinese interfaces.

### Can I build it myself?

Yes. It's built with C++ / Qt and Rust; the [development guide](https://github.com/mg-chao/snow-shot/blob/main/docs/development.md) covers setup, and the source lives in [snow-apps](https://github.com/mg-chao/snow-apps).

## Resources

- ✅ Official website: https://snowshot.top
- ✅ Chinese website: https://snowshot.top/zh
- ✅ GitHub repository: https://github.com/mg-chao/snow-shot
- ✅ Downloads: https://github.com/mg-chao/snow-shot/releases
- ✅ Edition differences: https://github.com/mg-chao/snow-shot/blob/main/docs/snow-shot-releases.md
- ✅ Issue tracker: https://github.com/mg-chao/snow-shot/issues

*Data verified on 2026-12-22 from Snow Shot's official README (English and Chinese) and GitHub repository page.*

Screenshots deserve a tool that's capable and doesn't need the cloud. What are you using right now — drop it in the comments, and follow the channel for more open-source breakdowns.
