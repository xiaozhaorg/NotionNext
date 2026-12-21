---
title: "Filee: 270 Formats, No Office Install, No Upload — Just Drag and Drop"
pubDatetime: "2026-12-22T00:00:00.000Z"
description: "A HEIC photo to JPG is easy with an online converter. A contract or internal spreadsheet isn't. Filee handles 270 formats on your own machine — hold Ctrl, drag to the format ring at your cursor, release. Install steps, the two features worth keeping, and the Windows 10 / Wayland caveats."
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

So I went looking for something local. LibreOffice felt heavy for this, and most dedicated converters only handle one family: one for images, one for PDFs, one for video.

Filee doesn't open a window. Hold `Ctrl` (`Option` on macOS), start dragging a file, and a ring of formats appears at your cursor with only the ones that fit. Drag a photo and you won't be offered "convert to Word." Drop it on PNG and conversion starts right there, saving the result next to the original.

The first time I used it I paused — there was no "open the app" step. You can also drag straight out of a browser: an image, a file link, a download, fetched without your browser's sign-in.

## Install

On Windows, one line:

```powershell
winget install KnifeLemon.Filee
```

Otherwise grab a package from [Releases](https://github.com/KnifeLemon/Filee/releases/latest) or find it in the Microsoft Store. On Linux (Ubuntu 22.04+), unpack and run `./install.sh` — no root, Python 3 required.

There's a macOS 13+ build too, but it's an unnotarized preview, so the first launch needs an "Open Anyway" click in System Settings → Privacy & Security. I'd wait on that one if you're on a Mac.

## The two parts I keep coming back to

**Clean for redaction.** Cover email addresses, phone numbers and card numbers on a screenshot, strip its metadata, and do the text recognition locally. I get more use out of this than the format conversion itself.

**Presets and the CLI.** Quality, size, DPI and PDF compression can be saved as presets, and there's a [preset gallery](https://filee.sh/presets) of community ones. For batches, use the bundled `filee` command:

```powershell
filee convert *.png --to webp --quality 80 -o converted
filee watch D:\Inbox --to pdf --move-originals
```

That second one watches a folder and converts anything you drop in. RAW development, image-based PDF signing and flipping the ring with Tab are in there as well — useful to some people, not the reason I keep it installed.

## Offline, and where it isn't

The README's privacy policy is fairly plain: conversion runs locally, with no usage data and no telemetry. The only network calls are checking GitHub for a new release on startup (turn it off in Settings), downloading an update when you ask, fetching optional engines, loading the preset gallery, and downloading a link you dragged out of a browser. The conversion itself makes no network calls.

The README says 270 formats while the repo description says 300+; the two disagree, so I'd go with the README. Images, PDF, Word, Excel, PowerPoint, HWP, e-books and archives need no Office or LibreOffice install. A few marked formats pull in optional engines like Ghostscript, Pandoc or FFmpeg, downloaded only when you use them.

On older Windows 10 builds, if the CPU supports CET and the system hasn't been patched in a long time, double-clicking Filee may do nothing at all. Installing the latest cumulative update usually fixes it; if you can't, the README has two PowerShell commands to disable protection for `Filee.exe`. On Linux with Wayland, drag gestures don't work — use the drop zone or your file manager's context menu instead; gestures need X11.

The repo was created in 2026-09, has 38,210 stars (checked 2026-12-22) and still 165 open issues, so don't be surprised if an obscure format fails.

## FAQ

### Does it really not upload anything?

The README says "Filee converts files on your own computer and never uploads them." Conversion makes no network calls; the exceptions above are things you trigger yourself.

### No Office install needed?

Common images, PDF, Word, Excel, PowerPoint, HWP, e-books and archives need nothing extra. A few formats marked in the list require an optional open-source engine downloaded on demand.

## Links

- Website: https://filee.sh
- Repository: https://github.com/KnifeLemon/Filee
- Downloads: https://github.com/KnifeLemon/Filee/releases/latest
- CLI docs: https://filee.sh/cli/
- Preset gallery: https://filee.sh/presets
- Engines: https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md
