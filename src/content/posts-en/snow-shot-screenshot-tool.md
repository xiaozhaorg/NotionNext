---
title: "Snow Shot: Local OCR on a Selection, and Pinned Images Above Other Windows"
pubDatetime: "2026-12-22T00:00:00.000Z"
description: Taking a screenshot is easy; the text extraction, side-by-side reference and recording afterward are the messy part. Snow Shot puts those in one app. Local OCR and pinned images are the two features I keep using, plus the real differences between the Full and Mini editions.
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

A quote from a chat log you want as text. A reference image you want pinned next to your editor while you code. A short walkthrough to record for a colleague. That used to mean three apps, and the text extraction was the awkward one — screenshots with customer names or internal dashboards don't belong on a cloud OCR service.

Snow Shot puts those jobs in one app. The two I keep coming back to are local OCR and pinned images.

## Text that stays on the machine, images that stay on top

Select a region and extract the text without anything leaving your computer. Translation, table recognition and AI conversion do call online services, but they're opt-in — leave them off and nothing goes online.

Pinning keeps an image or a clipboard item above your other windows while you work next to it, and lets you organize or restore pins later. When you're coding against a spec, that beats switching windows every thirty seconds.

Scrolling captures, arrows, highlights, blur, numbered steps, recording to GIF / APNG / WebP and optional MCP for compatible AI clients are all in there too. The feature list is longer than this; I'm not going to read it out.

## Bind a shortcut first

One line on Windows with WinGet:

```powershell
winget install --exact --id mg-chao.snow-shot --source winget
```

Scoop users: `scoop bucket add extras` then `scoop install extras/snowshot`. On macOS 15+, `brew install --cask mg-chao/tap/snow-shot`, or grab a DMG / installer from [Releases](https://github.com/mg-chao/snow-shot/releases).

The first thing to do after installing isn't capturing — it's binding a key in Global Shortcuts. After that it's press the key ↓ select ↓ extract text or pin.

## Full edition or Mini

Two packages are published, and the difference isn't just size.

The full edition bundles the default OCR resources in its offline installer, so text extraction works right after install. Mini drops QR codes, tables, Markdown / HTML / LaTeX, translation and API configuration, downloads OCR models on demand, hides the text-recognition button by default and leaves automatic recognition of pinned images off. Mini only ships for Windows and Apple Silicon Macs.

When in doubt, take the full edition. Saving one model download isn't worth hunting for a hidden button the first time you need it.

## A few boundaries

macOS needs version 15 or newer. Online translation uses Bilibili's free translation API — a bonus, not something to build a workflow on. The repo has 9,088 stars (checked 2026-12-22), its last commit was 2026-12-21, and 5 issues remain open, so maintenance looks active.

Compared with ShareX, which we mentioned in our free software collection, Snow Shot adds macOS support, local OCR and pinned images.

## FAQ

### Does OCR really run locally?

Yes. The README specifies local OCR for text extraction, and the full offline installer includes the default OCR resources. Translation, table recognition and AI conversion are the online parts.

### Is it free?

Yes, GPL-3.0-or-later, available straight from the website and Releases with no paid tier.

## Links

- Website: https://snowshot.top
- Chinese site: https://snowshot.top/zh
- Repository: https://github.com/mg-chao/snow-shot
- Downloads: https://github.com/mg-chao/snow-shot/releases
- Edition differences: https://github.com/mg-chao/snow-shot/blob/main/docs/snow-shot-releases.md
- Issue tracker: https://github.com/mg-chao/snow-shot/issues
