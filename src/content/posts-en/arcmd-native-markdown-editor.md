---
title: "A 1-Million-Character Markdown File, 100 Operations, and the Caveats Included"
pubDatetime: "2026-12-24T09:00:00.000Z"
description: "Once a Markdown document gets long enough, the cursor starts lagging behind your fingers. ArcMD is a local Markdown editor built in pure Go and MyGo with no Electron or WebView, plus Arc-style sidebars, image annotation, knowledge cards and a CLI. Its performance table is the interesting part: it publishes the hardware and the measurement caveats alongside the numbers."
author: 小吒
tags:
  - open source
  - Markdown
  - editor
  - Go
  - productivity
draft: false
sourceUrl: "https://xiaozha.org/en/article/arcmd-native-markdown-editor"
ogImage: "/images/arcmd-native-markdown-editor-en-real.webp"
coverAlt: "ArcMD local Markdown editor interface diagram"
zhSlug: "arcmd-native-markdown-editor"
---

Somewhere past a few tens of thousands of words, the cursor falls half a beat behind. You've already moved on to the next line, and the screen catches up a moment later. It's a small irritation that lands right when you're in the middle of a thought.

ArcMD is built for that. It's a local Markdown editor written in pure Go with MyGo, with no Electron and no WebView, and an interface borrowing Arc's vertical sidebar and coloured Spaces. Its site is [arcmd.wl.do](https://arcmd.wl.do/) and the code is on [GitHub](https://github.com/Ciao1019/ArcMD). Checked on 2026-12-24, the repo had 2,130 stars, 151 forks and 59 open issues at v0.9.5, created on 2026-11-09 under MIT. The 4.4k figure on HelloGitHub is an older snapshot.

## It publishes how the numbers were measured

The README includes a performance table built on a mixed document of 1 million characters, 549 chapters, 500 tables and 9,912 cells, with 100 consecutive operations measured as the median across three fresh processes. Text input takes 0.107 ms P50 for scene construction, or 0.114 ms including event handling, with 0.030 MB allocated per operation. Continuous IME candidate updates come in at 0.117 ms. Scrolling is 0.340 ms P50 and 2.143 ms P95. A 120 Hz display has roughly 8.3 ms per frame.

The numbers look good. What I rate higher is the paragraph underneath. The test ran on an Apple M5 with 24 GiB, macOS 26.5.1, Go 1.27.3, MyGo v1.0.0-beta.4 and `CGO_ENABLED=0`. It drove the full frame-construction pipeline through a windowless host and measured CPU scene construction only, excluding system event dispatch, GPU rasterization and display latency. So the result isn't end-to-end screen latency.

That sentence carries more weight than a "120 Hz smooth" badge. Most editor marketing pages give you one flattering number. ArcMD gives you the hardware, the methodology and what the result cannot tell you, so at least you know what the 0.107 ms is comparable to. Whether it feels fast on your own machine is still worth testing with your own long document. Don't take an M5 measurement as a promise.

## Editing an image is handled with care

The annoying part of changing an image in a document is quietly breaking another reference to it. ArcMD's viewer supports hand-drawn lines, arrows, rectangles, ellipses and text annotations. Cropping, rotating or annotating a shared local PNG or JPEG and choosing "save a copy" keeps the original file and existing references.

Choosing to overwrite adds a step. It lists the references first. "Overwrite only this reference" writes a new file and updates just the one place you're editing. "Overwrite all references" replaces the original file, with the old image backed up in Recently Deleted. It checks the reference list again before confirming, and warns you if the list changed in the meantime. If a card was edited elsewhere, ArcMD stops writing back and preserves that external change.

Small detail, real thought behind it. It tells me the author considered what happens when one image is used in several places. That's what I look for in an editor. Lots of features are easy; pausing to ask before touching a shared file is rarer.

## Cards and the CLI, when you need them

Knowledge cards live in a `卡片/` directory inside a space, each as its own Markdown file. Inserting one as an embedded reference makes it follow updates to the card. Inserting it as plain content lets you edit that copy independently. Dragging two small cards together in the body puts them side by side, and cover crop settings travel with the card to all its references.

The CLI is aimed at people who live in scripts. With the desktop app open, `arcmd` talks to open documents over local IPC and keeps the ⌘Z undo stack. With the desktop closed, it falls back to pure Go offline writes, so cron jobs and scripts keep working. The syntax is Obsidian-style key=value, for example `arcmd daily:append content="完成架构评审" open`, and the docs list 76 commands.

I'd leave both alone at first. Get your long document writing smoothly first, then reach for cards or the CLI when there's an actual reason. Version 0.9.5 is still early, the roadmap lives in [issue #80](https://github.com/Ciao1019/ArcMD/issues/80), and 59 issues are open. Don't migrate your entire vault on day one.

## Pick your install by system

[Releases](https://github.com/Ciao1019/ArcMD/releases) carries builds for macOS, Windows and Linux, and the README's support badges also list Android. The macOS desktop build needs macOS 13 or newer. Installing it through Homebrew also links the `arcmd` CLI.

```sh
brew install --cask ciao1019/tap/arcmd
```

If you only want the standalone CLI, macOS 13+ and Linux can install it separately. Desktop users don't need to install it twice.

```sh
brew install ciao1019/tap/arcmd-cli
```

The project is at [github.com/Ciao1019/ArcMD](https://github.com/Ciao1019/ArcMD), the site at [arcmd.wl.do](https://arcmd.wl.do/), CLI docs at [arcmd.wl.do/cli](https://arcmd.wl.do/cli/), and builds at [Releases](https://github.com/Ciao1019/ArcMD/releases). Figures checked on 2026-12-24.
