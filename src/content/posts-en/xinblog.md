---
title: "A Free Blog With Comments, Chat and AI — All on Cloudflare's Free Tier"
pubDatetime: "2026-12-03T10:30:00.000Z"
description: "No server to buy, no code to write. A Cloudflare account and a few clicks get you a personal site with comments, a message wall, voice chat, AI writing and full theme control. This is XinBlog."
author: "Xiaozha"
tags: ["Cloudflare", "Blogging", "Open Source"]
draft: false
ogImage: "/images/xinblog-en-real.webp"
coverAlt: "Cloud nodes and a feature-packed blog page connected by a free delivery route"
zhSlug: "xinblog"
---

I came across an open-source project recently that genuinely got me excited: **XinBlog**.

Its pitch fits in one sentence — **no server, no code, just a Cloudflare account and a few clicks, and a fully featured personal site is live.**

I went through its repository, docs site and deployment tool, and all three links work. Here is what makes it fun first, and a couple of things to know at the end.

## What makes it a "complete" blog?

Most people's blogging setup is a patchwork: a static generator for posts, a third-party service for comments, another for the message wall, a separate AI subscription, and themes you tweak yourself. It is a lot of stitching, and each piece can add a monthly bill.

XinBlog takes a different approach — **it puts all of that into one system**:

- **Writing**: Markdown, syntax highlighting, LaTeX, automatic table of contents, reading time, page views, tags and covers.
- **Interaction**: nested comments, a message wall, link exchanges, and email alerts on new comments.
- **Chatroom**: public and private rooms, with emoji, images, and even voice and video calls.
- **AI**: drafting, rewriting, summaries, plus an agent that searches the web, reads your site data and **directly manages posts, tags, comments and links**, all in a visible workflow.
- **Looks**: themes, article cards, chat bubbles, a drag-and-drop hero, an animated mascot and a music player.
- **The rest**: a full account system, three permission levels and PWA install.

Yes — voice and video calls, a mascot, click effects. It is all built in. This is less a blog and more a hobby community with articles attached.

## Can the AI actually do the work?

Most AI writing assistants leave you to copy, paste and publish by hand. XinBlog's agent goes further: it searches the web, reads site data and then **executes site operations directly** — posts, tags, comments, links — with the whole process visible.

The clever bit is the safety design. Before the AI performs any write, it shows a confirmation card in the conversation; nothing happens until you approve it. And anything it did can be rolled back with one click within 24 hours. That is a sensible balance if you do not want an AI quietly rewriting your site.

It also exposes an OpenAI-compatible endpoint, so you can plug it into Cursor, Obsidian and similar tools.

## How much can you actually save?

A normal site has two fixed costs: a server and a database. XinBlog replaces both with Cloudflare's free quota — Pages for the frontend, Pages Functions for APIs, D1 for data and Workers AI for inference. A personal blog's traffic fits comfortably inside the free tier.

Deployment is the pleasant part too. The project's tool takes a Cloudflare account, a few clicks, and handles the build, database creation and AI binding automatically — "no code required", as they put it. If you want a nice home page quickly without learning operations, it delivers.

The admin panel is visual as well, with twenty-plus pages covering themes, navigation, links, media and analytics. No code needed there either.

## Where do you start?

Start here, no extra searching:

- GitHub repository: https://github.com/xiao-xin8/XinBlog
- Project site and illustrated docs: https://xinblog.zhyhome.top/
- One-click deployer: https://deploy.xiaoxinhub.com/

It is MIT licensed and the code is public, so you are free to fork and modify it.

## What should you watch out for?

Now that the good parts are out of the way, a few things worth knowing:

- The one-click deployer is a third-party site that asks for your Cloudflare account information and has no public source. If that makes you uneasy, deploy manually from the README and keep the credentials yourself.
- Voice and video chat depend on a Worker that is not open source yet. Self-hosting from the repository means that part will not work for now.
- It is a single-page application. Google indexes that fine; Baidu is noticeably weaker on client-rendered content. If your traffic depends on Baidu search, keep that in mind. I wrote about why static output is steadier in [Vercel vs Cloudflare Pages](./vercel-vs-cloudflare/) and [Astro bilingual SEO pitfalls](./astro-seo-pitfalls/).

Otherwise, it is a project worth playing with. [This zero-cost deployment walkthrough](./cloudflare-pages-calculator-tool/) uses the same Cloudflare free tier and is a useful comparison.

## Bottom line

If you want a feature-packed personal site without a monthly server bill, XinBlog is worth opening. The "AI manages your site, with a confirmation card and one-click rollback" design alone is enough to keep you busy for an afternoon.
