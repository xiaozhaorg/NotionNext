---
title: "XinBlog Review: A Free Blog on Cloudflare With No Server to Manage"
pubDatetime: "2026-12-03T10:30:00.000Z"
description: "XinBlog packs articles, comments, a chatroom and AI writing into Cloudflare's free tier, with a one-click deployer. Here is what you actually get, what deploying costs, and three things to know first."
author: 小吒
tags:
  - Cloudflare
  - Blogging
  - Open Source
draft: false
ogImage: "/images/xinblog-en-real.webp"
coverAlt: "Cloud nodes and a blog page connected by a free delivery route"
zhSlug: "xinblog"
---

You buy a domain, and then you hit the first real hurdle: which server, how much per month, and how do you set up a database. XinBlog's answer is that you skip all of it. It runs the frontend, backend, database and AI on Cloudflare's free tier and ships a one-click deployer that promises a live site in a few clicks.

I went through its repository, docs site and deployment tool, and checked all three links. Here is the unvarnished take.

## What is XinBlog?

In one line: a personal site with everything bundled.

Building a blog normally means stitching pieces together — a static generator for posts, a third-party service for comments, something else for search and analytics. XinBlog makes it one system: posts, comments, a message wall, link exchanges, a chatroom and AI writing, plus a music player and an animated mascot, all configurable from a visual admin panel.

It runs on Cloudflare's free plan. The frontend is React hosted on Pages, APIs run as Pages Functions, data lives in D1 (Cloudflare's edge SQLite), and AI uses Workers AI. The project is open source under MIT.

## Where does the zero server cost come from?

It is real savings. The fixed monthly cost of a normal site is a server plus a database; XinBlog replaces both with Cloudflare's free quota, which comfortably covers a personal blog's traffic.

The tradeoff is that your ceiling is set by Cloudflare's plan. Free quota is plenty for normal use, but do not expect it to absorb a sudden traffic spike. The upside is speed: content is served from edge nodes close to visitors.

## Does one-click deployment really mean no code?

According to the project, yes. You sign up for Cloudflare, open the deployer, click a few times, and the build, database creation and AI binding happen automatically.

I inspected the deployer's frontend code, though, and it asks you to submit your Cloudflare account information. That deserves a pause:

- It is a third-party site with no public source code, so you cannot verify what it does with your account.
- The credentials requested are account-level, not scoped to a single site.
- The safer route is to deploy manually from the README or follow Cloudflare's own docs, keeping credentials in your hands.

The ten minutes saved by "one click" are not worth handing over control of your account.

## Which features are actually useful?

The ones that matter for writing:

- **Markdown posts**: syntax highlighting, LaTeX, automatic table of contents, reading time, page views, tags and covers.
- **Comments and message wall**: nested replies, admin moderation and email alerts on new comments.
- **AI writing and agent**: drafts, rewriting, summaries and direct site operations, with a confirmation card before any write and support for rollback.
- **Visual admin panel**: themes, navigation, links, media and analytics are all changed in the panel, without touching code.
- **PWA support**: install it on your desktop like a native app.

The chatroom with voice and video is the heaviest feature, but its companion edge Worker is marked "coming soon" in the repository and the source is not available. Self-host from the open repository and that part simply will not work.

## What should you know before starting?

Three practical points.

First, the deployer asks for account credentials. That is the big one, covered above.

Second, the chat service is not open source. The headline feature currently only comes with the official one-click deployment; self-hosters cannot get the source.

Third, it is weak on Baidu search. It is a single-page application, so the article text is rendered in the browser. Google indexes that fine, but Baidu's crawling of client-rendered content is noticeably weaker. If you blog for search traffic, this matters more than the feature count — readers arrive through search, not through features. I covered why static output wins here in [Vercel vs Cloudflare Pages](./vercel-vs-cloudflare/) and [Astro bilingual SEO pitfalls](./astro-seo-pitfalls/).

Cloudflare's free tier is still more than enough for a static site — [this zero-cost deployment walkthrough](./cloudflare-pages-calculator-tool/) uses the same platform. The difference is only whether the content is generated at build time.

## Who is it for?

**Good fit**: you want a full-featured personal site quickly, do not depend on search traffic, and treat the blog as a portfolio or a hobby community; or you dislike configuration and would trade some control for convenience.

**Poor fit**: a content site that lives on search traffic, where SPA architecture is a real problem; anyone uncomfortable handing credentials to a third-party deployer; and anyone who needs long-term maintenance guarantees, since development is currently driven mainly by one author with an irregular pace.

## Links

Everything you need, without another search:

- GitHub repository: https://github.com/xiao-xin8/XinBlog
- Project site and illustrated docs: https://xinblog.zhyhome.top/
- One-click deployer: https://deploy.xiaoxinhub.com/ (read the risks above before using it)

## Bottom line

XinBlog is a feature-packed blog system, and the zero server cost is genuine. But two tradeoffs — an account-level credential request from the deployer, and an SPA architecture that Baidu indexes poorly — make it better as a portfolio or a hobby community than as a traffic asset. If you want to be found in search, static output is still the safer foundation.
