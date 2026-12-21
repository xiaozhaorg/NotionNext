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

I had a HEIC photo to turn into a JPG. My first instinct was to search for an online converter, upload it, wait, download it back.

Then I thought about a contract or an internal spreadsheet. That's where the workflow stops — I'm not uploading those anywhere.

So I went looking for something local. LibreOffice felt heavy for this, and most dedicated converters only handle one family of files: one for images, one for PDFs, one for video.

Filee is the one I've actually kept around. Free and open source under MIT, 38,210 stars on GitHub when I checked on 2026-12-22 ([repo](https://github.com/KnifeLemon/Filee)). The killer feature isn't the format count. It's that **nothing gets uploaded**, and you don't need Office installed to convert a Word doc.

## One gesture, no window

It doesn't open an app window. Hold `Ctrl` (`Option` on macOS), start dragging a file, and a ring of formats appears at your cursor with only the ones that fit. Drag a photo and you won't be offered "convert to Word."

Drop it on PNG and conversion starts right there, saving the result next to the original.

The first time I used it I actually paused — there was no "open the app" step. You can also drag straight out of a browser: an image, a file link, a download. Links are fetched without your browser's sign-in.

That's the whole thing to remember: **hold Ctrl ↓ drag ↓ drop on a format**.

## Install

On Windows, one line:

```powershell
winget install KnifeLemon.Filee
```

Otherwise grab a package from [Releases](https://github.com/KnifeLemon/Filee/releases/latest) or find it in the Microsoft Store. On Linux (Ubuntu 22.04+), unpack and run `./install.sh` — no root, Python 3 required.

There's a macOS 13+ build too, but it's a preview and isn't notarized, so the first launch needs an "Open Anyway" click in System Settings → Privacy & Security. I'd wait on that one if you're on a Mac.

The README says 270 formats while the repo description says 300+; the two disagree, so I'd go with the README. Honestly, the ones you'll use day to day are images, PDF, Office files and archives — the rest is nice to have. Images, PDF, Word, Excel, PowerPoint, HWP and e-books work without Office or LibreOffice. A few marked formats pull in optional engines like Ghostscript, Pandoc or FFmpeg, downloaded only when you use them.

## The parts I keep coming back to

**Clean for redaction.** Cover email addresses, phone numbers and card numbers on a screenshot, strip its metadata, and do the text recognition locally. I get more use out of this than the format conversion itself.

**Presets and the CLI.** Quality, size, DPI and PDF compression can be saved as presets, and there's a [preset gallery](https://filee.sh/presets) of community ones. For batches, use the bundled `filee` command:

```powershell
filee convert *.png --to webp --quality 80 -o converted
filee watch D:\Inbox --to pdf --move-originals
```

That second one watches a folder and converts anything you drop in.

There's also RAW development, image-based PDF signing, flipping the ring with Tab, and watch folders. All real features — I'm just not going to list every one of them at you.

## On privacy, specifically

The README's privacy policy is fairly plain: conversion runs locally, with no usage data and no telemetry.

The only network calls are checking GitHub for a new release on startup (turn it off in Settings → About), downloading an update when you ask, fetching optional engines, loading the preset gallery, and downloading a link you dragged out of a browser. The conversion itself is completely offline.

## A few rough edges

On older Windows 10 builds, if the CPU supports CET and the system hasn't been patched in a long time, double-clicking Filee may do nothing at all. Installing the latest cumulative update usually fixes it; if you can't, the README has two PowerShell commands to disable UserShadowStack for `Filee.exe`.

On Linux with Wayland, drag gestures don't work — use the drop zone or your file manager's context menu instead. Gestures need X11.

The repo was only created in 2026-09 and still has 165 open issues, so don't be surprised if an obscure format fails.

## FAQ

### Does it really not upload anything?

The README says "Filee converts files on your own computer and never uploads them." Conversion makes no network calls; the exceptions above are things you trigger yourself.

### No Office install needed?

Common images, PDF, Word, Excel, PowerPoint, HWP, e-books and archives need nothing extra. A few formats marked in the list require an optional open-source engine downloaded on demand.

### Does it work on Mac?

Yes, macOS 13+ — but as an unnotarized preview that needs manual approval on first launch.

## Links

- Website: https://filee.sh
- Repository: https://github.com/KnifeLemon/Filee
- Downloads: https://github.com/KnifeLemon/Filee/releases/latest
- CLI docs: https://filee.sh/cli/
- Preset gallery: https://filee.sh/presets
- Engines: https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md

Not uploading your files is reason enough to give it a spot on the desktop.
