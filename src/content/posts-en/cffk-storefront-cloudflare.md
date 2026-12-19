---
title: Build a Self-Hosted Storefront With Auto Delivery on Cloudflare, No Server
pubDatetime: "2026-12-20T10:00:00.000Z"
description: "CFFK is an open-source digital goods storefront on Cloudflare Workers with license-key auto delivery, multiple payment channels, member orders, notifications, and one-click deploy. This guide covers its features, deploy variables, and the real limits of free hosting, based on the official README."
author: 小吒
tags:
  - Tool
  - Open Source
  - Cloudflare
draft: false
ogImage: "/images/cffk-storefront-cloudflare-en-real.webp"
coverAlt: "Digital goods storefront admin interface with product management and auto delivery"
zhSlug: "cffk-storefront-cloudflare"
---

Want to set up a small shop selling license keys and redemption codes—and get stopped at the first step by server costs?

Buy a VPS, install the environment, configure a database, deploy the app—then handle inventory, orders, payments and delivery. If you're not comfortable with servers, that list alone is enough to make you give up.

I came across **CFFK**, an open-source project that bundles all of this into one system with one-click deploy to Cloudflare Workers. I went through the official README to check its features, deploy config, and limits. Here's what it actually does.

## What is CFFK?

CFFK is a digital goods storefront running on Cloudflare Workers. It integrates product listings, order payments, automatic license-key delivery, manual and physical shipping, user accounts, notifications, and an operations backend, storing data in Cloudflare D1.

It targets personal shops and lightweight digital-goods sales. Setting up a key-selling site used to mean preparing a server, installing an environment, configuring a database, deploying the program, then handling inventory, orders, payments and shipping yourself. CFFK puts it in one system: manage products, prices and payment channels in the backend; buyers order and pay on the frontend; the system delivers based on each product's delivery method.

Repo: https://github.com/34892002/cffk (Apache-2.0, TypeScript, 199 stars at verification, checked 2026-12-20)

It's the upgraded version of EdgeKey, inheriting the full-stack storefront, edge deployment, and product/key management while rebuilding and extending authentication, order fulfillment, payments, notifications, media, and backend operations.

## The big draw: deploys to Cloudflare, no server needed

A traditional shop means buying a VPS or cloud server, setting up a web environment, database, and services. CFFK runs directly on Cloudflare Workers, stores data in D1, and uses Cron Triggers for scheduled jobs.

Click the one-click deploy button in the README, follow the prompts to create a D1 database and set a few variables, and you're running—personal testing and low-traffic shops can run without a traditional server within free-tier limits.

⚠️ **"Zero cost" has conditions**:
- It uses Cloudflare's free plan, within resource quotas;
- payment channels may charge their own fees;
- custom domains, object storage and other external services may cost extra;
- if traffic exceeds free quotas, you'll need a paid plan.

## More than one payment channel

Payments make or break a storefront. CFFK integrates:

- **Alipay**: configure merchant info per its interface
- **E-pay**: connect to services compatible with that protocol
- **BEpusdt**: crypto transaction support
- **Stripe**: for international payments, subject to region, account and business rules
- **HashPay**: a crypto payment gateway that runs on Cloudflare Workers
- **PerPay**: another channel listed in the README

Note: supporting an interface doesn't mean it works right after signup. Real payments need your own merchant accounts and API keys, and must follow each provider's review and usage rules.

HashPay is covered in a companion article—both run on Cloudflare and pair well: CFFK handles products, orders and fulfillment; HashPay handles crypto payments.

## Four delivery methods: keys, fixed content, manual, physical

For license keys, redemption codes and similar digital goods, auto delivery is essential. A buyer picks a product, pays, and the system delivers automatically—no need to watch orders around the clock.

CFFK supports four methods:

- **License-key auto delivery**: import keys in bulk, auto-assign on payment—good for codes, licenses, serial numbers
- **Fixed-content delivery**: set fixed content for a product, auto-deliver when the order completes
- **Manual delivery**: handle orders by hand in the backend when needed
- **Physical shipping**: not limited to digital goods; supports physical orders and courier shipping

Pick the method that fits what you sell, rather than being stuck with key-based delivery.

## Products, inventory and orders, all covered

**Products**: categories, create/edit/delete, list/unlist, cover images, rich-text details, price, purchase limits, inventory, coupons, bulk key import.

**Multi-currency**: switch the site between CNY/USD/TWD/JPY/EUR/GBP with single-rate conversion; orders snapshot the historical exchange rate.

**Upstream suppliers**: connect to Dujiaoka Next and ACG/second-dimension suppliers, with product import, supplier binding, inventory and cost sync, and automated fulfillment.

**Orders**: email/password signup, two-factor auth, order history for registered users, guest order lookup and recovery, payment logs, callback verification, automatic closing of timed-out orders, and inventory/coupon release.

## Notifications, media library and SEO

**Notifications**: email, Telegram and WeChat third-party channels, with templates, channel tests, retries and send logs. New-order alerts without logging into the backend daily.

**Media library**: S3-compatible object storage, image and PDF uploads, on-site proxy access and caching.

**SEO**: beyond site title and description, product-level Title/Description, dynamic canonical, Open Graph, Twitter Card, and social share images—useful if you plan to run the shop long-term.

**Backend**: frontend and admin rebuilt with shadcn components, unified UI, dark mode, and Simplified Chinese / Traditional Chinese / English. Admin path is customizable, not fixed to the usual URL.

## What to fill in during deployment

The README has a one-click deploy button to Cloudflare Workers. Follow the prompts to create D1 and set these variables:

| Variable | Type | Description |
| --- | --- | --- |
| `ADMIN_PATH` | Plain | Admin path. Use an unguessable random string, no `/`, e.g. `admin-3q9527ko8` |
| `BETTER_AUTH_SECRET` | Secret | Session signing key; use a strong random value (e.g. `openssl rand -base64 32`) |
| `TURNSTILE_SITE_KEY` | Optional plain | Cloudflare Turnstile site key; must be set with the Secret when enabling CAPTCHA |
| `TURNSTILE_SECRET_KEY` | Optional Secret | Turnstile secret; same condition as above |

After deploy:

**Step A** ↓ Open `https://your-workers-domain/setup` and create the first root admin (this page can't create admins again after initialization)

**Step B** ↓ Visit `https://your-workers-domain/${ADMIN_PATH}` and log in with that account

**Step C** ↓ Go to `/${ADMIN_PATH}/dash`, then **System Config → Site Config** to set site name, public URL, announcements, support contacts and footer

**Step D** ↓ Configure payment channels, create products, import keys or set delivery methods, and start selling

For updates: one-click deploy creates a repo under your account, but due to GitHub security limits it **doesn't include the Actions workflow**. Manually create `.github/workflows/update-cffk.yml` in your repo and copy the upstream content; then in Actions click Run workflow and Cloudflare redeploys automatically. If you've modified the source: apart from `wrangler.jsonc`, upstream sync overwrites unmerged local changes—back up first or merge via a branch/PR.

## Who is it for?

- **Personal digital goods shops**: sell legal digital files, e-content, redemption codes
- **License-key auto-delivery sites**: cut manual fulfillment
- **Personal online stores**: manual and physical orders supported too
- **Cloudflare full-stack learners**: a complete sample of Workers, D1, payment APIs and storefront organization

## Final thoughts

CFFK bundles storefront, products, orders, payments, delivery, members, notifications and backend, with one-click deploy to Cloudflare Workers. For anyone wanting their own shop without building one from scratch, it's a low-cost route.

It pairs with HashPay (credited in CFFK's README)—one handles the transaction frontend, the other crypto payments—together a complete flow.

⚠️ The project is only for legal, compliant goods and services. Before going live, confirm local regulations, selling permits and payment-provider rules; payment channels may charge fees and Cloudflare's free resources have limits.

## Resources

- CFFK repo: https://github.com/34892002/cffk
- One-click deploy (from README): https://deploy.workers.cloudflare.com/?url=https://github.com/34892002/cffk
- EdgeKey (predecessor): https://github.com/34892002/edgeKey
- HashPay (pairs well): https://github.com/TGDash/HashPay
- Cloudflare Workers docs: https://developers.cloudflare.com/workers/
- Cloudflare D1 docs: https://developers.cloudflare.com/d1/

Features and deploy config come from CFFK's official README; the star count was verified via GitHub API, checked 2026-12-20. Free quotas and fees change—check Cloudflare and payment providers' current terms before deploying.

## FAQ

### What is CFFK?

An open-source digital goods storefront on Cloudflare Workers with product management, order payments, license-key auto delivery, manual and physical shipping, user accounts, notifications, and an ops backend. Data lives in Cloudflare D1.

### Can I run it without a server?

Yes. It supports one-click deploy to Cloudflare Workers with D1 for data; personal low-traffic use can run within free-tier quotas. Over-quota usage and payment fees are separate.

### Which payment methods does it support?

Alipay, e-pay, BEpusdt, Stripe, HashPay and PerPay. Supporting an interface doesn't mean it works out of the box—real payments need your own merchant accounts and API keys.

### How do I change the admin path?

Set `ADMIN_PATH` during deployment to an unguessable random string (no `/`). Your admin URL becomes `https://your-workers-domain/${ADMIN_PATH}`. After the first deploy, visit `/setup` to create the admin.
