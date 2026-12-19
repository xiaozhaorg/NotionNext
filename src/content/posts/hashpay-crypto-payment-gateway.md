---
title: 想给网站加 USDT 收款？这个开源网关不用买服务器
pubDatetime: "2026-12-20T09:00:00.000Z"
description: "HashPay 是 TGDash 开源的加密货币收款网关，跑在 Cloudflare Workers 上，支持 9 条链、3 个交易所/钱包渠道、Telegram Inline 收款和 REST API。这篇按官方 README 讲清它支持什么、怎么接入、免费部署的边界在哪。"
author: 小吒
tags:
  - 工具
  - 开源
  - Cloudflare
draft: false
ogImage: "/images/hashpay-crypto-payment-gateway-real.webp"
coverAlt: "加密货币收款网关界面示意图，展示多链支付与收款订单"
enSlug: "hashpay-crypto-payment-gateway"
---

给自己的网站加个 USDT 收款，到底有多麻烦？

找第三方支付平台，要注册账号、提交资料、等审核；想自己接链上支付，又得研究每条链的转账、确认数、回调验签。折腾一圈，最后发现收款这笔钱还没到账，先被服务器和接口配置劝退了。

最近翻到一个开源项目 **HashPay**，思路不太一样：它是跑在 Cloudflare Workers 上的加密货币收款网关，自己部署，不买服务器，支持多条链、交易所和钱包收款，还给了 REST API 和 Telegram Inline 收款。我按官方 README 把它的能力和边界过了一遍，这篇说清楚它到底能干什么。

## 它是干什么的？

HashPay 是 TGDash 开发的开源加密货币收款网关，运行在 Cloudflare Workers 上。

一句话理解：**给网站或机器人套一套自己可控的数字货币收款服务**。

传统做法是找支付服务商，一个个研究接口、订单状态、支付回调；HashPay 把这些整合进一个项目里——创建收款订单、生成收银台链接、查订单状态、支付完成回调商户，都在里面。

仓库地址：https://github.com/TGDash/HashPay （Apache-2.0，TypeScript，核实 214 星，核对日期 2026-12-20）

## 支持哪些币和收款网络？

这是它最能打的地方。按官方 README，支持范围覆盖链上网络、交易所和钱包三类：

**链上网络**

| 网络 | 支持资产 |
| --- | --- |
| TRON / TRC20 | USDT、TRX |
| Ethereum / ERC20 | USDT、USDC、ETH |
| Base | USDT、USDC、ETH |
| BNB Smart Chain / BEP20 | USDT、USDC、BNB |
| Polygon | USDT、USDC、MATIC |
| X Layer | USDT、USDC |
| TON | USDT、GRAM |
| Aptos | USDT、USDC |
| Solana | USDT、USDC |

**交易所与钱包**

| 类型 | 渠道 | 支持资产 |
| --- | --- | --- |
| 交易所 | Binance 币安 | USDT、USDC |
| 交易所 | 欧易 OKX | USDT、USDC |
| 钱包 | OKPay | USDT、TRX |

不同网络支持的资产不一样，付款方和收款方必须用同一条网络，转错链就找不回来了。实际可用范围以项目当前版本和后台配置为准。

## 几个真能用的功能

**多链接入**：同一个网关下能按业务选网络，USDT 可以走 TRC20、ERC20、BEP20、Solana 等，不用为每条链单独搭一套。

**Telegram Inline 收款**：通过 Telegram Bot API 发起收款，除了网站，还能接进 Telegram 机器人场景，适合做机器人付费功能。

**REST API**：已有商城或网站可以走 API 下单——创建订单、拿收银台地址、查支付状态，支付逻辑不用全写进自己商城里。适合二次开发。

**支付完成回调**：用户付完，HashPay 往商户回调地址推通知，商户据此更新订单状态、确认支付结果、触发交付。⚠️ 别只看浏览器跳转就认账——回调签名、时间戳、订单金额、重复通知都要校验，这是支付系统的常识。

**商户管理与独立密钥**：创建商户后生成 RSA 密钥对，公钥留在 HashPay 验签和加密回调，私钥只在创建或轮换时显示一次、自己保存。私钥泄露等于收款通道被人接管，别提交到 GitHub。

**易支付接口兼容**：提供易支付兼容模式，文档列了 `/submit.php`、`/mapi.php` 等接口，已经用易支付的商城能少改不少代码，具体能否直连要按原程序实测。

**加密通知与失败重试**：回调用 RSA-OAEP-256 + AES-256-GCM 加密信封，商户私钥解密；回调处理失败最多重试 8 次、间隔递增，应对网络抖动和服务器临时不可用。

## 为什么能部署在 Cloudflare？

支付网关通常要买 VPS、装数据库、配环境。HashPay 的架构直接建在 Cloudflare 的服务上：

| 模块 | 用的技术 |
| --- | --- |
| 运行环境 | Cloudflare Workers |
| 数据库 | Cloudflare D1 |
| 静态资源 | Cloudflare Worker Assets |
| 队列 | Cloudflare Queues |
| 定时任务 | Cloudflare Cron Triggers |
| API 框架 | Hono |
| 前端 | Vue 3、Vue Router、Naive UI、Vite、SCSS |

README 提供一键部署按钮，配置 `TGBOT_TOKEN`（Telegram 机器人 Token）和 `APP_SECRET`（随机 32 位加密密钥）就能起步。

⚠️ **"免费"是有前提的**：指的是在 Cloudflare 免费计划额度内使用，不是无限量免费。Workers、D1、Queues 各有配额，超了要付费，部署前先看一眼当前额度。

## 谁适合研究这个项目？

- **已经有自己商城的人**：想加一条数字货币支付渠道，走 API 接入最省事。
- **做数字商品平台的人**：卡密、兑换码、数字资料这类，可以把收款和自动发货串起来。
- **Cloudflare 玩家**：Workers + D1 + Queues + Cron 的完整实战项目，比教程里零碎的例子值钱。
- **要做机器人收款的人**：Telegram Inline 收款是现成能力，不用自己从零写。

## 写在最后

HashPay 把"自己搭一条数字货币收款通道"这件事，从买服务器、配环境、研究各家接口，压缩成在 Cloudflare 上部署一个开源项目 + 填两个配置项。多链、交易所、Telegram、REST API、加密回调都齐了。

它和开源发卡系统 **CFFK** 是官方致谢里提到的搭配——一个管商品订单和自动发货，一个管加密货币收款，凑一起就是一套完整的数字商品交易链路。

⚠️ 支付涉及真实资金：正式使用前把安全测试、密钥管理、订单核验做扎实，并确认所在地区法规和业务场景是否允许数字货币收款，不同链的手续费、确认时间和风险也要提前算清。

## 资源汇总

- HashPay 仓库：https://github.com/TGDash/HashPay
- 一键部署（README 提供）：https://deploy.workers.cloudflare.com/?url=https://github.com/TGDash/HashPay
- CFFK 发卡系统（可搭配）：https://github.com/34892002/cffk
- Cloudflare Workers 文档：https://developers.cloudflare.com/workers/
- Cloudflare D1 文档：https://developers.cloudflare.com/d1/

功能与数据来自 HashPay 官方 README，Star 数经 GitHub API 核对，核对日期 2026-12-20。免费额度与费率会变，部署前以 Cloudflare 当前说明为准。

## 常见问题

### HashPay 是免费的吗？

项目本身开源（Apache-2.0），可以自己部署；"零成本"指在 Cloudflare 免费计划额度内运行，超出 Workers、D1、Queues 配额会产生费用，支付渠道本身也可能有手续费。

### 支持哪些数字货币收款？

按官方 README，支持 TRON、Ethereum、Base、BNB Smart Chain、Polygon、X Layer、TON、Aptos、Solana 九条链，以及币安、欧易、OKPay 三个交易所/钱包渠道，覆盖 USDT、USDC、ETH 等资产。

### 没有服务器能部署吗？

能。HashPay 专为 Cloudflare Workers 设计，README 提供一键部署按钮，配置 Telegram Bot Token 和加密密钥即可起步，不需要传统 VPS。

### 用户付完钱，怎么确认订单成功？

以商户收到的回调通知为准，并校验签名、时间戳、订单金额和重复通知；浏览器跳转页面只能当参考，不能当付款成功的依据。官方提供加密回调与失败重试机制。
