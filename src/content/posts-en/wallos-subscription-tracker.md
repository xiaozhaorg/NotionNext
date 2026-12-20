---
title: Auto-Renewals Draining Your Wallet? Self-Host Wallos and See Every Subscription
pubDatetime: "2026-12-20T20:00:00.000Z"
description: "Wallos is an open-source self-hosted subscription tracker with renewal reminders, multi-currency stats, and email/Telegram/Gotify notifications. This post covers what it does, how to deploy it with Docker, how it differs from budgeting apps, and what to watch, all from the official README."
author: 小吒
tags:
  - tool
  - open-source
  - subscriptions
draft: false
ogImage: "/images/wallos-subscription-tracker-en-real.webp"
coverAlt: "Subscription tracker interface with renewal list, calendar and spending stats"
zhSlug: "wallos-subscription-tracker"
---

Video memberships, cloud storage, every SaaS you signed up for — money is silently deducted each month and you can't say how much.
A subscription renewed before you could cancel it.
A budgeting app doesn't track recurring subscriptions; a spreadsheet is too much trouble to maintain.

This one's for you. With **Wallos**, an open-source self-hosted subscription tracker — log every auto-renewal, get reminded before it charges, and see exactly where the money goes.

The whole path: **one Docker command → sign up → add subscriptions → configure notification channels.** It all runs on your own server or NAS; your financial data stays yours.

## What is Wallos

In one line: **a self-hosted subscription tracker that keeps auto-renewals in check, reminds you before they charge, and shows your spending.**

The project is `ellite/Wallos` on GitHub. As of 2026-12-20 it has 9,024 stars, is written in PHP, licensed GPL-3.0, and its latest commit was 2026-12-16. [Repository](https://github.com/ellite/Wallos) · [Live demo](https://demo.wallosapp.com) (username and password both `demo`, resets every 2 hours)

## What it can do

From the official README:

- 📅 **Subscription management**: track recurring subscriptions and payments, never miss a due date
- 🗂️ **Categories**: customize categories to see where your money goes
- 💱 **Multi-currency + conversion**: connect the Fixer API to view everything in your main currency
- 🔔 **Notifications**: email, Discord, Pushover, Telegram, **Gotify**, and webhooks — reminders before a payment (pairing nicely with the Gotify setup covered earlier)
- 📊 **Statistics**: multiple views of your spending
- 🖼️ **Logo search**: automatically finds logos online
- 📱 **Mobile + Android app**: responsive web and an official app on Google Play
- 👥 **Multi-user / household**: manage a family's subscriptions in one instance
- 🔐 **OIDC / OAuth**: plug into unified login
- 🤖 **AI recommendations**: ChatGPT / Gemini / OpenRouter / local Ollama, suggesting based on your subscriptions
- 🌍 **Multi-language**

For "too many subscriptions to track," it solves one thing: keeping auto-renewals under control.

## How it differs from a budgeting app

- **Budgeting app**: records every transaction, grain = "spending event" — it doesn't care what you subscribed to or when it renews
- **Wallos**: tracks only the "recurring subscription" category, grain = "subscription item" — due date, amount, cycle, reminders; exactly what budgeting apps don't do

They're complementary, not competing. Wallos is a subscription-specific ledger.

## How to deploy

Docker is the recommended route. Command and image from the [README](https://github.com/ellite/Wallos), checked 2026-12-20.

**Docker**:

```bash
docker run -d --name wallos \
  -p 8282:80 \
  -v wallos-db:/var/www/html/db \
  -v wallos-logos:/var/www/html/images/uploads/logos \
  bellamy/wallos:latest
```

(Check the [official README's Docker section](https://github.com/ellite/Wallos#docker) for the exact mount paths and port.)

Open `http://YOUR_IP:8282`, register on first run, then personalize, add household members, categories, and currencies.

**Docker Compose**: a compose file is in the repo — follow the README.

**Bare metal**: NGINX/Apache + PHP 8.3 (with curl/dom/gd/intl/openssl/sqlite3/zip/mbstring/fpm) + SQLite 3.16+. Drop the files in the web root, rename `/db/wallos.empty.db` to `/db/wallos.db`, and open the browser to auto-migrate.

**Exchange rates**: grab a free API key from Fixer and put it in settings to convert all subscriptions to your main currency. Toggle the main currency away and back to trigger a rate refresh.

## Setting up notifications

In settings, pick your channels — email, Telegram, Discord, Pushover, Webhook, or Gotify. To get renewal reminders through the Gotify built earlier, choose Gotify and enter your server address and app token — your renewal alerts land alongside your other server alerts on the phone.

## A few things to watch

1. **GPL-3.0 license.** Fine for self-hosting; a public service requires open-sourcing your changes.
2. **Rates need an API key.** Fixer's free key has a call limit — fine for personal use.
3. **Your data, your backup.** The database is SQLite; back up the `/db` directory regularly.
4. **The Android app is separate.** It can be used standalone or connected to your server.
5. **The demo resets every 2 hours.** Don't enter real data there.

## Resources

- GitHub repo: https://github.com/ellite/Wallos
- Live demo: https://demo.wallosapp.com
- Docker Hub: https://hub.docker.com/r/bellamy/wallos
- API docs: https://api.wallosapp.com
- Android app: https://play.google.com/store/apps/details?id=com.wallosapp.android
- Discord community: https://discord.gg/anex9GUrPW
- Fixer API: https://fixer.io/#pricing_plan

## FAQ

### Is Wallos free?

Open-source and free (GPL-3.0). No subscription fee when you self-host. The Fixer rate API has a free-tier call limit.

### Can it stop an auto-renewal?

No. Wallos is a reminder tool, not a payment manager — it tells you "this is about to renew," and you still cancel at each platform.

### Is my data uploaded?

On a self-hosted instance, no — it stays on your server/NAS. Only the integrations you enable (rates API, logo search, AI recommendations) make network calls.

### How does it work with Gotify?

Wallos supports Gotify as a notification channel. Enter your Gotify server address and app token, and renewal reminders push to your Gotify client alongside your other alerts.

---

Tired of silent auto-renewals? Self-host Wallos and see every subscription, with reminders you can route to Gotify. Found it useful? Tell me which subscription caught you off guard in the comments.
