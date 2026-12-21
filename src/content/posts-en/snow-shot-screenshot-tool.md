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

Taking the screenshot is the easy part. It's everything after that gets messy.

Want the text inside it — open an OCR app. Want to keep a reference pinned beside your code — install a pinning tool. Want to record a walkthrough — launch a screen recorder.

And some screenshots you just don't want to send to a cloud OCR service: chat logs, internal dashboards, that kind of thing.

Snow Shot puts all of this into one free, open-source app for Windows and macOS, with 9,088 stars on GitHub as of 2026-12-22 ([repo](https://github.com/mg-chao/snow-shot)) under GPL-3.0-or-later. Two things sold me on it: **OCR runs locally**, and **you can pin images above other windows**. There's a lot else in there, but those two alone are worth the install.

## The two features I actually use

Select a region and extract the text without anything leaving your machine. Translation, table recognition and AI conversion are optional online services — leave them off and nothing goes online.

Pinning is even better. Keep an image or a clipboard item on top of your other windows, work next to it, then organize or restore your pins later. Much less window-juggling when you're coding against a spec.

The rest is in there too: region, window, full monitor, delayed and scrolling captures; arrows, highlights, blur and numbered steps; screen recording with system or microphone audio, exporting video or GIF, APNG and WebP; and optional MCP so a compatible AI client can call supported Snow Shot tools. Long feature list, but I'm not going to read it all out to you.

## Set a shortcut first

One line on Windows with WinGet:

```powershell
winget install --exact --id mg-chao.snow-shot --source winget
```

Scoop users: `scoop bucket add extras` then `scoop install extras/snowshot`. On macOS 15+, `brew install --cask mg-chao/tap/snow-shot`, or grab a DMG / installer from [Releases](https://github.com/mg-chao/snow-shot/releases).

Don't start capturing right away — go to Global Shortcuts and bind a key first. Then it's **press the key ↓ select ↓ annotate or read text ↓ copy, save or pin**.

## Full edition or Mini

Two packages are published, so don't grab the wrong one.

The full edition has everything, and its offline installer bundles the default OCR resources so it works out of the box. Mini keeps capture, annotation, pinning, recording and manual text recognition, downloading OCR models on demand — but drops QR, tables, Markdown/HTML/LaTeX, translation and API configuration. Its text-recognition button is hidden by default and automatic recognition of pinned content is off. Mini is Windows and Apple Silicon Macs only.

When in doubt, take the full edition. No reason to switch later.

## The honest bits

macOS needs version 15 or newer. Online translation uses Bilibili's free translation API, so treat that as a bonus, not something to build a workflow on. The last commit was 2026-12-21 with 5 open issues — maintenance looks healthy.

Wondering about ShareX? We mentioned it in our free software collection. Snow Shot adds macOS support, local OCR and pinned images, plus English and Chinese interfaces.

## FAQ

### Does OCR really run locally?

Yes. The README specifies local OCR for text extraction, and the full offline installer includes the default OCR resources. Only translation, table recognition and AI conversion use online services.

### Is it free?

Yes, GPL-3.0-or-later, available straight from the website and Releases with no paid tier.

### Does it work on Windows and Mac?

Windows x64 and ARM64; macOS 15 or newer, with exact architectures listed in each release. Mini supports Windows and Apple Silicon Macs only.

## Links

- Website: https://snowshot.top
- Chinese site: https://snowshot.top/zh
- Repository: https://github.com/mg-chao/snow-shot
- Downloads: https://github.com/mg-chao/snow-shot/releases
- Edition differences: https://github.com/mg-chao/snow-shot/blob/main/docs/snow-shot-releases.md
- Issue tracker: https://github.com/mg-chao/snow-shot/issues

Not having to hand my screenshots to a cloud service was enough to replace my old setup.
