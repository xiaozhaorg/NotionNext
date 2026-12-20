---
title: Want Self-Hosted Notes Without a Server? Inkstone Runs Markdown on Cloudflare
pubDatetime: "2026-12-20T16:00:00.000Z"
description: "Inkstone is a self-hosted Markdown notebook running on Cloudflare Workers, with backlinks, full-text search, offline editing, multi-device sync, private AI, and MCP. This post covers what it is, how to deploy it, how it compares, and what to watch, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - notes
draft: false
ogImage: "/images/inkstone-markdown-notebook-en-real.webp"
coverAlt: "Self-hosted Markdown notebook interface with backlinks, preview and multi-device sync"
zhSlug: "inkstone-markdown-notebook"
---

Notes on a third-party service, and one day it shuts down and you can't get your data back.
Self-host a note app, but that means a server,备案, maintenance — so you never start.
You want Obsidian-style local Markdown plus writing from your phone and computer, for free?

This one's for you. With **Inkstone**, a self-hosted Markdown notebook running directly on Cloudflare Workers — no server, data in your own Cloudflare account, and notes that stay plain Markdown text.

The whole path: **fork the repo → connect Cloudflare and deploy → open the Workers URL and sign up → start writing.** A few clicks in the Cloudflare dashboard; you don't even need the command line.

## What is Inkstone

In one line: **a self-hosted Markdown notebook on Cloudflare Workers with writing, backlinks, search, sync, backup, and AI built in.**

The project is `shuaiplus/inkstone` on GitHub. As of 2026-12-20 it has 1,244 stars, is written in TypeScript, licensed LGPL-3.0, and its latest commit was 2026-10-07. [Repository](https://github.com/shuaiplus/inkstone)

Its core idea: **notes are always plain Markdown text**, with writing, organization, and sync layered on top. The deployer controls the database, attachments, and runtime — data lives in your own Cloudflare account, not on the author's server.

Compared with Obsidian and Notion:

- **Obsidian**: strong locally, but multi-device sync needs extra setup (iCloud / Git / paid official sync)
- **Notion**: effortless sync, but your data is on their cloud and notes aren't Markdown
- **Inkstone**: Markdown core + self-hosted + multi-device sync + free within the free tier

## What it can do

The README is detailed. Here are the practical bits:

**Writing**
- CodeMirror 6 editor, two-note editor groups, split/preview layouts, synchronized scrolling
- Outline, focus mode, typewriter mode, autosave, version history
- Independently editable titles

**Markdown**
- GFM tables and task lists, footnotes, Obsidian-style comments, WikiLinks, embeds, block IDs, callouts, math, Mermaid diagrams, syntax highlighting, Front Matter

**Organization**
- Nested folders with drag-and-drop, inline tags, favorites, pinning, archive, trash
- Wiki links, backlinks, block references, note embeds, a relationship graph

**Search**
- D1 full-text search (FTS5 with Chinese indexing), filters, recent notes, command palette
- Optional private semantic/hybrid search via Workers AI

**Sync & reliability**
- Installable PWA, offline launch, offline write queue, conflict copies, realtime notifications
- Multi-device sync

**Sharing & backup**
- Public note links with optional passwords and expiry
- JSON / ZIP exports, directly readable Markdown
- Manual or scheduled WebDAV / S3 off-site backups

**AI & MCP**
- Private AI access
- Private remote MCP, OAuth 2.1 with PKCE, revocable `ink_...` API keys

That's comprehensive. In short: **Obsidian's local Markdown feel + Notion's multi-device sync, inside Cloudflare's free tier.**

## How to deploy

Steps and commands from the [official README](https://github.com/shuaiplus/inkstone), checked 2026-12-20.

**Graphical deployment (recommended, no command line)**:

1. Fork the Inkstone repo to your GitHub
2. Open [Cloudflare Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create)
3. Choose **Continue with GitHub** and select your fork
4. R2 mode: build command `npm run build`, deploy command `npm run deploy`
   - For KV mode: change deploy command to `npm run deploy:kv`
5. Once deployed, open the generated Workers URL and sign up

The database upgrades automatically via versioned migrations — no manual SQL. Every new account gets two starter notes (one Chinese, one English).

**CLI deployment**:

```bash
git clone https://github.com/shuaiplus/inkstone.git
cd inkstone
npm install
npx wrangler login
npm run deploy        # default R2 mode
# or npm run deploy:kv  # KV mode
```

For local dev, run `npm run dev` and open `http://localhost:7712`.

## Where the data lives

The docs spell this out, so you know what's what:

- **Cloudflare D1**: accounts, notes, folders, tags, settings, versions, shares, full-text index, AI embeddings
- **Cloudflare R2 or Workers KV**: attachments and avatars (via `FILES` / `FILES_KV` bindings)
- **Workers KV**: OAuth registrations, tokens, grants (note bodies are not stored here)
- **Workers AI**: optional semantic search (falls back to full-text if unconfigured)
- **Browser IndexedDB**: local cache and pending offline writes

R2 needs a credit card (free 10GB); KV needs no card but caps single files at 25MiB. Pick the mode based on whether you have a card.

## A few things to watch

1. **Back up before updating.** The docs explicitly advise taking a current backup before updating a self-hosted deployment. Auto-migrations are nice, but a fallback is a must.
2. **R2 needs a credit card.** No card? Use KV mode (`deploy:kv`), with a 25MiB cap per attachment.
3. **The default Workers hostname may be unreachable on some networks.** As with NodeWarden, bind a custom domain.
4. **LGPL-3.0 license.** Fine for personal use; redistributing modified builds must follow LGPL.
5. **AI is optional.** Without Workers AI you just get full-text search — core note-taking is unaffected.

## Resources

- GitHub repo: https://github.com/shuaiplus/inkstone
- Cloudflare Workers dashboard: https://dash.cloudflare.com/?to=/:account/workers-and-pages/create
- Live demo (browser-only): see the demo link in the repo README
- Contributing: https://github.com/shuaiplus/inkstone/blob/main/CONTRIBUTING.md
- Security: https://github.com/shuaiplus/inkstone/blob/main/SECURITY.md

## FAQ

### Is it really free?

Cloudflare Workers / D1 / KV all have free tiers that easily cover personal note-taking. R2's free 10GB needs a card. Zero cost assumes you stay within the free tier.

### How does it compare to Obsidian?

Obsidian has a more mature local experience and a bigger plugin ecosystem. Inkstone wins on self-hosting + out-of-the-box multi-device sync + no server to maintain. Many people use both: Obsidian locally, Inkstone for sync and sharing.

### Can I export my data?

Yes. JSON (preserves structured data), ZIP (includes readable Markdown, archives, trash, attachments), plus scheduled backups to WebDAV or S3. Notes are plain Markdown, so they're readable directly too.

### Does it work on mobile?

Yes. There are desktop and mobile layouts, it installs as a PWA, works offline, and syncs automatically when back online.

---

Want self-hosted notes without a server? Put Inkstone on Cloudflare — backlinks, search, and multi-device sync included. Found it useful? Tell me what you use to take notes in the comments.
