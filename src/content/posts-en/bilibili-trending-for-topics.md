---
title: "Can Bilibili Trending Seed Your Next Article? I Tested 3 Endpoints — Only 1 Works"
pubDatetime: "2026-12-07T00:00:00.000Z"
description: "Can you actually scrape video-platform trends for article ideas? On December 7, 2026 I tested three endpoints: Bilibili trending works, the ranking API is rate-limited, and YouTube's trending page is blocked. Here are the working endpoint, field paths, and the veto checklist to run after you scrape."
author: "Xiaozha"
tags: ["AI", "Tutorial"]
draft: false
ogImage: "/images/bilibili-trending-for-topics-en-real.webp"
coverAlt: "A computer screen showing a video platform trending list alongside programming code"
zhSlug: "bilibili-trending-for-topics"
---

Squeezed every keyword out of your site search and still staring at the same three topics?

Tried scrolling video platforms to see what people care about — and lost an evening without finding a single idea?

Is there an API you can just call to pull trending topics and automate the "find an idea" step?

This guide answers one question: **can video-platform trending data actually seed article ideas?** I tested three Bilibili endpoints and YouTube. Here's what works, what doesn't, with verdicts from a live test.

## 1. The Short Answer

Tested on December 7, 2026:

| Source | Result | Usable for topic ideas? |
| --- | --- | --- |
| Bilibili trending | ✅ `code:0`, returns 10 items reliably | Yes — but only as a trigger |
| Bilibili category ranking | ❌ `code:-352`, rate-limited | No |
| YouTube Trending page | ❌ Scraping blocked | No |

Only one of the three is directly callable. **And even that one mostly returns stuff you can't use** — more on that below.

## 2. The One That Works: Bilibili Trending

Endpoint:

```
https://api.bilibili.com/x/web-interface/search/square?limit=10
```

Live test returned `code:0`, with 10 keywords at `data.trending.list[].keyword`. One command to pull them:

```bash
curl -s 'https://api.bilibili.com/x/web-interface/search/square?limit=10' \
  | python -c "import json,sys; d=json.load(sys.stdin); [print(x['keyword']) for x in d['data']['trending']['list']]"
```

✅ No login, no cookie, and `limit` can go above 10. This is the only stable source of the three.

## 3. The Ranking Endpoint: Blocked by Rate Limiting

The category ranking was meant to pull data closer to this blog's niche — digital and tech:

```
https://api.bilibili.com/x/web-interface/ranking/v2?rid=188&type=all
```

`rid=188` is Digital, `rid=95` is Technology.

Live test: both returned `code:-352`. I retried with a browser User-Agent and Referer — still `-352`.

❌ Verdict: **this route doesn't work right now.** Older tutorials say it does, but an API's rate-limit policy can change — treating an old result as today's working method is exactly how you waste an afternoon. Trending data has to be verified live.

## 4. YouTube: Can't Scrape the Official Page

YouTube's Trending page can't be fetched directly, so there's no structured data.

The only option is third-party aggregators — some daily digests summarize a few trending videos — but they're **unstable, not guaranteed timely, and can't filter by category.** For a blog focused on AI and self-hosting, that's marginal value.

## 5. The Real Question: What Do You Do After Scraping?

This is the important part. Even if the trending endpoint works, what's actually in those 10 items?

Of the 10 trending keywords in the live test, **only one was even loosely tech-related** (a discussion about anonymous code). The rest were game trailers, an airshow, sports, and general news.

That ratio tells you something: **site-wide trending barely matches your niche.**

So run a veto checklist after scraping — with "do you have real source material?" as the first item:

- **Can it be written as a question?** If not, reject it.
- **Do you have real verification material?** If not, reject it. A trending keyword isn't material — it's a signal.
- **More than three posts on the same topic already?** If so, reject it.

✅ The right use: trending answers "what's the world talking about," not "what should I write." It's a trigger, nothing more. Whether you can write it depends on the material in your hands.

## 6. How I Actually Use It

I treat these sources as **idea triggers, not a topic list**:

**See a trend ↓ check if it fits the blog's niche ↓ if relevant, look for real material ↓ only then commit to writing**

Take that one tech-adjacent anonymous-code topic. Even if I'm curious, I still have to answer: have I actually used it in a project? Do I have concrete data? If not, I still don't write it.

A trending topic is irrelevant to you if you have no material for it.

## Summary

Video-platform trends are worth watching, but they can't be your topic list. Bilibili's trending endpoint works (`code:0`), the ranking API is rate-limited, and YouTube's official page can't be scraped — **one of three usable, and just one of ten trending items even tech-adjacent**.

Treat it as a window onto what the world is discussing, not a writing backlog. What decides whether you can write it is always the real material in your hands.

How do you find your article ideas? Tell me in the comments.

## Resources

- [Bilibili trending endpoint](https://api.bilibili.com/x/web-interface/search/square?limit=10)
- [Bilibili ranking endpoint](https://api.bilibili.com/x/web-interface/ranking/v2?rid=188&type=all)
- [Bilibili Open Platform](https://open.bilibili.com/)
