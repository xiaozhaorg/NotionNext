---
title: "GPT-5.6: Sol, Terra, or Luna? How to Pick the Right Tier"
pubDatetime: "2026-07-20T00:00:00.000Z"
description: "GPT-5.6 isn't one model but three tiers — Sol, Terra, and Luna. Here's what each is for, the official benchmark numbers, API pricing, and how to choose."
author: "Xiaozha"
tags: ["AI", "LLM"]
draft: false
ogImage: "/images/gpt56-release-en-real.webp"
coverAlt: "Conceptual image of an AI neural network glowing in blue light"
zhSlug: "gpt56-release"
---

GPT-5.6 is out — and it isn't one model. It's three: Sol, Terra, and Luna.

The names are confusing, and the prices differ. Should you switch from the model you're using now? How do you wire up the API? Which tier actually fits you?

This guide answers one question: how to pick the right tier.

## 1. How Many Models Are in GPT-5.6?

One family, three tiers, split by task difficulty:

| Model | Positioning | Best for |
| --- | --- | --- |
| Sol | Flagship | Complex coding, scientific analysis, cybersecurity |
| Terra | Balanced | Everyday chat, content creation — benchmarked against GPT-5.5 |
| Luna | Value | High-frequency simple tasks, cost-sensitive use cases |

In short: **Sol for heavy work, Terra for daily work, Luna for cheap and fast work.**

## 2. Where Do They Differ?

OpenAI published several official benchmarks. For Sol:

- Agents' Last Exam (long-horizon professional workflows across 55 domains): 53.6, which OpenAI says leads Claude Fable 5 by 13.1 points
- Terminal-Bench 2.1 coding test: 88.8% in standard mode, 91.9% in Ultra mode

These are the vendor's own numbers — your mileage will vary. **The reliable way to judge fit is to run your own tasks through each tier** rather than trust a scoreboard.

Sol also adds two reasoning modes: Max thinks for longer, while Ultra spins up multiple sub-agents to work in parallel on complex tasks. You won't need either day to day — save them for the hard jobs.

## 3. What Do They Cost?

Official launch pricing (per 1M tokens, input / output):

| Model | Input | Output |
| --- | --- | --- |
| Sol | $5 | $30 |
| Terra | $2.5 | $15 |
| Luna | $1 | $6 |

✅ Prices change — check the [official OpenAI pricing page](https://openai.com/api/pricing/) for current rates.

Worth noting: OpenAI says Terra matches the previous-generation GPT-5.5 on general performance at half the price. It's the tier most worth trying first.

## 4. How to Choose?

- Complex coding, long reasoning chains, research → **Sol**
- Daily writing, chat, no need to pay for unused capability → **Terra**
- High-volume calls, tight budget, simple tasks → **Luna**

Start in the middle tier and step up only if you need to. Don't reach for the flagship by default — most tasks won't use its extra capability.

## 5. Should You Switch from a Chinese Model?

Domestic models kept pace in 2026 — DeepSeek, GLM, and Qwen are all available via API.

- Tight budget, mostly Chinese-language tasks → try a domestic model first
- Complex coding and long reasoning chains → then look at Sol / Terra

Capability and pricing shift fast across all vendors. Check official sites rather than relying on an old comparison chart.

## 6. How Do You Wire Up the API?

Integration is consistent with earlier versions, so migration is low-effort. See the [OpenAI API docs](https://platform.openai.com/docs) for parameters and examples.

## Summary

Sol handles heavy work, Terra handles daily work, Luna handles cheap and fast work. Start in the middle and step up if needed — that's more useful than chasing "the strongest model."

Which tier are you using? Share your real-world experience in the comments.

## Resources

- [OpenAI](https://openai.com)
- [Official pricing](https://openai.com/api/pricing/)
- [API documentation](https://platform.openai.com/docs)
