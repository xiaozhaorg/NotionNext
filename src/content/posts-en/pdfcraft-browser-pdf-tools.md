---
title: Need to Compress or Merge a PDF, But Dare Not Upload It? PDFCraft Does It All in Your Browser
pubDatetime: "2026-12-20T15:00:00.000Z"
description: "PDFCraft is a browser-based PDF toolkit that processes files locally with WebAssembly — your documents never leave the device. This post covers what it does, how to use it online, how to self-host with Docker or static hosting, and the real details on license and tool count, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - pdf
draft: false
ogImage: "/images/pdfcraft-browser-pdf-tools-en-real.webp"
coverAlt: "Browser-based PDF toolkit interface with local file processing, no server upload"
zhSlug: "pdfcraft-browser-pdf-tools"
---

A contract, an ID scan, a financial report need compressing — would you upload them to one of those free PDF sites?
Did you stop to think how long the file sits on their server, or whether it gets used for training?
You want something you can trust, but the good tools are paid and the free ones are half-broken?

This one's for you. With **PDFCraft**, a browser-based PDF toolkit, files are processed entirely on your own computer — not a single byte is uploaded. Merge, split, compress, convert, encrypt — dozens of operations in one page.

The whole path: **open the page → pick a tool → drop in a file → process locally and download.** No signup, no install, no server upload. Want your own copy? Docker and static-hosting options are below.

## What is PDFCraft

In one line: **an open-source PDF toolkit that runs in the browser with WebAssembly — files never leave your device.**

The project is `PDFCraftTool/pdfcraft` on GitHub. As of 2026-12-20 it has 10,024 stars and 2,165 forks, is written in TypeScript, licensed AGPL-3.0, and its latest commit was 2026-12-16. [Repository](https://github.com/PDFCraftTool/pdfcraft) · [Use it online](https://pdfcraft.devtoolcafe.com)

Its core selling point is **privacy**: all processing happens client-side with WebAssembly, and the docs state outright that "your documents never leave your device." That's the fundamental difference from online tools that ship your file to a server and send it back.

The stack is Next.js 15 + React 19 + TypeScript + Tailwind 4, with PDF work done by PDF.js, pdf-lib, and PyMuPDF (WASM build). The UI feels like a native app.

## What it can do

Lots of tools. Here are the common ones by the README's categories:

- **Organize & edit**: merge, split, rotate, crop, insert/delete/reorder pages, bookmarks, watermarks
- **Convert**: PDF to Word / Excel / PPT / images, images to PDF, PDF to PDF/A, extract images and tables
- **Optimize & repair**: compress, fix corrupted files, linearize, rasterize, standardize page sizes
- **Secure**: encrypt, decrypt, remove passwords, strip metadata, remove hidden data, change permissions
- **Other**: remove watermarks, add page numbers, and a Workflow Editor

A nice detail: standard-angle rotation preserves form fields, bookmarks, internal links, attachments, and metadata — things many tools destroy on rotation.

**On the tool count**, the two official sources disagree, so here's the honest version: the repo description says "90+ tools," the README body says "80+ tools." Check the repo and live site for the actual current number — I won't pick one for them.

## How to use it

**Fastest: the online version**

Open the [site](https://pdfcraft.devtoolcafe.com), pick a tool, drop a file, process, download. It supports eight languages including Chinese, English, Japanese, and Korean — go to `/zh` for the Chinese UI. Since everything runs locally in the browser, using the official site doesn't involve any upload.

**Self-host: Docker** (image from GHCR, command from the official README, checked 2026-12-20):

```bash
docker pull ghcr.io/pdfcrafttool/pdfcraft:latest
docker run -d -p 8080:80 --name pdfcraft ghcr.io/pdfcrafttool/pdfcraft:latest
```

Open `http://localhost:8080`. The image has `latest`, version (`v1.0.0`), and commit (`sha-abc1234`) tags.

**Docker Compose from source**:

```bash
git clone https://github.com/PDFCraftTool/pdfcraft.git
cd pdfcraft
docker compose --profile prod up --build
```

Production mode is a static build + Nginx on `http://localhost:8080`.

**Deploy to static hosting**: the project is a static export (`output: 'export'`) with output in `out`, so it works on any static host:

```bash
npm run build
```

Then pick your platform: Vercel (`vercel --prod`), Netlify (`netlify deploy --prod --dir=out`), Cloudflare Pages (`wrangler pages deploy out`), or GitHub Pages (push to `main` for the Actions workflow). For local dev, run `npm run dev` and open `http://localhost:3000`.

To serve under a subpath (e.g. `https://your-domain.com/pdfcraft/`), pass `BASE_PATH=/pdfcraft` at build time — with a static export it must be set during the build, not at runtime.

## A few things to watch

1. **AGPL-3.0 license.** Fine for personal and internal use, but if you modify it and offer a network service to the public, AGPL requires you to open-source your changes. Think it through before commercial use.
2. **Large files eat browser memory.** Everything runs in the browser, so huge PDFs are memory-heavy and the tab may freeze or crash. Everyday documents of tens of MB are fine; be realistic with hundreds-of-MB scans.
3. **WASM needs correct MIME types.** Your server must return `application/wasm` for `.wasm` files or the features won't run. The official deployment configs already handle this — copy them.
4. **Don't confuse it with the other PDFCraft.** There's also `storytold/pdfcraft` on GitHub, a Rust PDF reader — completely unrelated. This post is about the browser toolkit `PDFCraftTool/pdfcraft`.
5. **Sister project LibrePDF**: for a desktop app, offline AI, and workflows, see [PDFCraftTool/LibrePDF](https://github.com/PDFCraftTool/LibrePDF), Apache-2.0 licensed.

## Resources

- Use online: https://pdfcraft.devtoolcafe.com
- GitHub repo: https://github.com/PDFCraftTool/pdfcraft
- Docker image: https://github.com/PDFCraftTool/pdfcraft/pkgs/container/pdfcraft
- Deployment docs: https://github.com/PDFCraftTool/pdfcraft/blob/main/DEPLOYMENT.md
- Desktop LibrePDF: https://github.com/PDFCraftTool/LibrePDF
- Inspiration BentoPDF: https://github.com/alam00000/bentopdf

## FAQ

### Does it really not upload files?

The README states all processing happens client-side with WebAssembly, with no server upload. If you self-host, the code sits on your own hosting — even more control. For sensitive documents, hosting your own copy is the safe bet.

### Is it free?

Open-source and free (AGPL-3.0). The online version is free; self-hosting costs whatever your server does.

### Does it support Chinese?

Yes. It lists eight languages — English, Spanish, French, German, Portuguese, Japanese, Korean, and Chinese — with a `/zh` path for the Chinese UI.

### Does it work on mobile?

The responsive web UI opens on a phone browser. But PDF processing is resource-heavy, so complex operations are more reliable on a desktop.

---

Dare to process your next PDF without uploading it? Use PDFCraft in your own browser — not a byte leaves the device. Found it useful? Tell me which PDF tool you use most in the comments.
