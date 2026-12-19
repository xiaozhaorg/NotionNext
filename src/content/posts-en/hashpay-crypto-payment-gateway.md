---
title: Want USDT Payments on Your Site? This Open-Source Gateway Needs No Server
pubDatetime: "2026-12-20T09:00:00.000Z"
description: "HashPay is an open-source crypto payment gateway by TGDash that runs on Cloudflare Workers. It supports 9 chains, 3 exchange/wallet channels, Telegram Inline payments, and a REST API. This guide covers what it does, how to integrate it, and the real limits of free deployment, based on the official README."
author: 小吒
tags:
  - Tool
  - Open Source
  - Cloudflare
draft: false
ogImage: "/images/hashpay-crypto-payment-gateway-en-real.webp"
coverAlt: "Crypto payment gateway interface with multi-chain payments and payment orders"
zhSlug: "hashpay-crypto-payment-gateway"
---

Adding USDT payments to your own site—how hard is it really?

Sign up with a payment provider, submit documents, wait for approval. Or go the on-chain route and figure out transfers, confirmations, and callback verification for every chain. By the time you're done, you're worn down by servers and config long before any money arrives.

I recently came across **HashPay**, an open-source project with a different approach: a crypto payment gateway that runs on Cloudflare Workers. Self-hosted, no server to buy, supports multiple chains, exchanges and wallets, plus a REST API and Telegram Inline payments. I went through the official README to see what it actually does. Here's the breakdown.

## What is it?

HashPay is an open-source crypto payment gateway developed by TGDash, running on Cloudflare Workers.

In one line: **a self-controlled crypto payment service for your website or bot**.

The usual route is hunting down payment providers and studying each one's API, order states, and callbacks. HashPay bundles it all—create payment orders, generate checkout links, query order status, and notify merchants on completion.

Repo: https://github.com/TGDash/HashPay (Apache-2.0, TypeScript, 214 stars at verification, checked 2026-12-20)

## Which coins and networks?

This is its strongest point. Per the official README, support spans on-chain networks, exchanges, and wallets:

**On-chain networks**

| Network | Assets |
| --- | --- |
| TRON / TRC20 | USDT, TRX |
| Ethereum / ERC20 | USDT, USDC, ETH |
| Base | USDT, USDC, ETH |
| BNB Smart Chain / BEP20 | USDT, USDC, BNB |
| Polygon | USDT, USDC, MATIC |
| X Layer | USDT, USDC |
| TON | USDT, GRAM |
| Aptos | USDT, USDC |
| Solana | USDT, USDC |

**Exchanges and wallets**

| Type | Channel | Assets |
| --- | --- | --- |
| Exchange | Binance | USDT, USDC |
| Exchange | OKX | USDT, USDC |
| Wallet | OKPay | USDT, TRX |

Assets differ per network. Payer and payee must use the same chain—send on the wrong one and the funds are gone. Actual availability depends on the current version and your backend config.

## Features that actually matter

**Multi-chain**: one gateway, pick a network per use case. USDT can run on TRC20, ERC20, BEP20, Solana and more—no separate stack for each chain.

**Telegram Inline payments**: initiate payments through the Telegram Bot API, so beyond websites you can wire payments into Telegram bots.

**REST API**: existing shops or sites can create orders, fetch checkout URLs, and query status over the API, without rebuilding all payment logic into your app. Built for integration work.

**Payment callbacks**: when a payment completes, HashPay notifies your callback URL so you can update order status, confirm the payment, and trigger fulfillment. ⚠️ Never treat a browser redirect as proof of payment—verify callback signatures, timestamps, amounts, and duplicate notifications. That's payment-system basics.

**Merchant management and separate keys**: creating a merchant generates an RSA keypair. The public key stays in HashPay for signature verification and callback encryption; the private key is shown once at creation or rotation and is yours to store. Leaking it means someone else controls your payment channel—never commit it to GitHub.

**E-pay compatibility**: an e-pay compatible mode with `/submit.php`, `/mapi.php` and other endpoints documented. Shops already on e-pay can avoid rewriting their payment module, though direct compatibility needs testing against your original program.

**Encrypted notifications and retries**: callbacks use RSA-OAEP-256 + AES-256-GCM envelopes decrypted with your private key; failed deliveries retry up to 8 times with increasing intervals to ride out network blips and temporary downtime.

## Why Cloudflare?

A payment gateway normally means buying a VPS, installing a database, and configuring an environment. HashPay is built directly on Cloudflare services:

| Module | Technology |
| --- | --- |
| Runtime | Cloudflare Workers |
| Database | Cloudflare D1 |
| Static assets | Cloudflare Worker Assets |
| Queues | Cloudflare Queues |
| Scheduled jobs | Cloudflare Cron Triggers |
| API framework | Hono |
| Frontend | Vue 3, Vue Router, Naive UI, Vite, SCSS |

The README has a one-click deploy button; set `TGBOT_TOKEN` (Telegram bot token) and `APP_SECRET` (random 32-character encryption secret) to get started.

⚠️ **"Free" has conditions**: it means staying within Cloudflare's free-plan quotas, not unlimited free usage. Workers, D1, and Queues each have limits; exceeding them costs money. Check current quotas before deploying.

## Who should look at it?

- **Site owners with an existing shop**: add a crypto payment channel via the API with minimal work.
- **Digital goods platforms**: keys, redemption codes, digital files—link payments to automated fulfillment.
- **Cloudflare enthusiasts**: a full real-world project across Workers + D1 + Queues + Cron, worth more than scattered tutorial snippets.
- **Bot developers**: Telegram Inline payments are built in, no need to build it from scratch.

## Final thoughts

HashPay turns "build your own crypto payment channel" from buying a server, configuring an environment, and studying each provider's API into deploying an open-source project on Cloudflare and filling in two config values. Multi-chain, exchanges, Telegram, REST API, encrypted callbacks—all covered.

It pairs with the open-source storefront **CFFK** (credited in HashPay's README): one handles products, orders and automated fulfillment, the other handles crypto payments—together a full digital-goods transaction flow.

⚠️ Payments involve real money: do your security testing, key management, and order verification before going live, and confirm that crypto payments are permitted under your local regulations and business scenario. Chain fees, confirmation times, and risks should all be understood up front.

## Resources

- HashPay repo: https://github.com/TGDash/HashPay
- One-click deploy (from README): https://deploy.workers.cloudflare.com/?url=https://github.com/TGDash/HashPay
- CFFK storefront (pairs well): https://github.com/34892002/cffk
- Cloudflare Workers docs: https://developers.cloudflare.com/workers/
- Cloudflare D1 docs: https://developers.cloudflare.com/d1/

Features and data come from HashPay's official README; the star count was verified via GitHub API, checked 2026-12-20. Free quotas and fees change—check Cloudflare's current terms before deploying.

## FAQ

### Is HashPay free?

The project is open source (Apache-2.0) and self-hosted. "Zero cost" means running within Cloudflare's free-plan quotas; exceeding Workers, D1, or Queues limits incurs charges, and payment channels may have their own fees.

### Which cryptocurrencies does it support?

Per the official README, nine chains—TRON, Ethereum, Base, BNB Smart Chain, Polygon, X Layer, TON, Aptos, Solana—plus three exchange/wallet channels (Binance, OKX, OKPay), covering USDT, USDC, ETH and more.

### Can I deploy without a server?

Yes. HashPay is designed for Cloudflare Workers; the README includes a one-click deploy button, and you only need a Telegram bot token and an encryption secret to start. No traditional VPS required.

### How do I confirm a payment went through?

Trust the merchant callback, and verify the signature, timestamp, amount, and duplicate notifications. A browser redirect is not proof of payment. Official encrypted callbacks and retry logic are provided.
