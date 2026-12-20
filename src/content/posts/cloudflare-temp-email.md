---
title: 注册个网站就要验证邮箱，主邮箱快被垃圾邮件淹了？用 Cloudflare 自建临时邮箱
pubDatetime: "2026-12-20T22:00:00.000Z"
description: "cloudflare_temp_email 是一个基于 Cloudflare 免费服务的自建临时邮箱，支持收发邮件、附件、SMTP/IMAP、Telegram、AI 提取验证码。这篇按官方 README 讲清它能干什么、怎么部署、和域名邮箱的区别，以及要注意的点。"
author: 小吒
tags:
  - 工具
  - 开源
  - 邮箱
draft: false
ogImage: "/images/cloudflare-temp-email-real.webp"
coverAlt: "自建临时邮箱界面示意图，展示收件箱、验证码提取与管理后台"
enSlug: "cloudflare-temp-email"
---

注册个不知名网站就要填邮箱，填主邮箱吧，之后垃圾邮件收不完。
用公共临时邮箱吧，域名被各大网站拉黑，验证码收不到，还担心隐私。
想用自己的域名搞个临时邮箱，又不想养邮件服务器？

这篇一次讲透。用 **cloudflare_temp_email**，一个完全基于 Cloudflare 免费服务的自建临时邮箱——用你自己的域名收发邮件，零成本，还能提取验证码、接 Telegram、连 AI。

整条链路：**准备域名 → 部署 Worker 和前端 → 配 Email Routing → 拿地址收信**。官方提供了 CLI、Cloudflare 控制台、GitHub Actions 三种部署方式。

## cloudflare_temp_email 是什么

一句话：**一个跑在 Cloudflare 上的功能完整临时邮箱服务，用自己的域名，零成本自建。**

项目在 GitHub 的 `dreamhunter2333/cloudflare_temp_email`。截至 2026-12-20 是 12,267 星，TypeScript 写的，MIT 协议，最近一次提交 2026-12-20——非常活跃。[仓库地址](https://github.com/dreamhunter2333/cloudflare_temp_email) · [文档](https://temp-mail-docs.awsl.uk/en/) · [在线演示](https://mail.awsl.uk/)

官方免责：仅用于学习和个人用途，别拿去干违法的事。

## 能干什么

官方 README 核心功能：

- 📧 **收发邮件**：读、搜、转发、发信，带附件
- 🤖 **AI 能力**：提取验证码、摘要、翻译邮件
- 🏠 **地址与账户**：在自己的域名上建邮箱、设独立密码、OAuth2 或通行密钥登录
- 🔐 **管理**：角色、发送权限、反垃圾、定时清理
- 🔌 **集成**：SMTP、IMAP、Telegram、Webhook、S3 兼容存储、AI agent
- 🌐 **多语言**：11 种语言
- ⚡ **高性能**：Rust WASM 解析邮件，响应快
- 📱 **移动管理**：社区客户端 CloudMail 管后台和邮箱
- 🪶 **Agent 友好**：内置邮箱 skill，AI agent 能用

## 和域名邮箱系列的区别

站点里写过用 Cloudflare 搭域名邮箱（cloudflare-cloud-mail），这里说清楚差别：

- **域名邮箱**：正经的、长期的、你自己的常用邮箱，收发私人信件
- **临时邮箱**：一次性的、用完即弃的，专门用来应付注册验证、避免主邮箱被垃圾邮件淹没

一个管长期身份，一个管一次性场景。这个临时邮箱虽然也用你的域名，但定位是"阅后即焚"那类用途。

## 怎么部署

部署方式来自[官方文档](https://temp-mail-docs.awsl.uk/en/guide/quick-start)，核对 2026-12-20。

**三种方式**：CLI 命令行、Cloudflare 控制台、GitHub Actions。官方推荐看快速开始文档逐步来。

**AI agent 部署**（官方给了 prompt，挺有意思）：

```text
Help me deploy Cloudflare Temp Email using this guide: list what I need first, then share the frontend and API URLs and the verification results after deployment.
https://temp-mail-docs.awsl.uk/en/guide/quick-start
```

技术架构（来自 README）：

- **前端**：Vue 3 + Vite + TypeScript，部署在 Cloudflare Pages
- **邮件与 API**：Cloudflare Email Routing 把来信投递到 TypeScript Worker
- **存储**：D1 存邮件和邮箱记录，KV 存设置，附件可选 R2 等 S3 兼容存储
- **解析**：Rust WebAssembly 解析 MIME
- **邮件客户端**：可选的 Python 代理把标准 SMTP/IMAP 客户端接到 Worker API

直接用官方演示 [mail.awsl.uk](https://mail.awsl.uk/) 体验。

## 几个要注意的地方

1. **仅学习/个人用途**。官方免责声明明确，别用于违法活动，后果自负。
2. **免费额度有上限**。Cloudflare 免费服务的额度内零成本，超大用量另说。
3. **域名要能收邮件**。得把自己的域名接到 Cloudflare Email Routing，DNS 配置按文档来。
4. **公共临时邮箱 IP 被拉黑的问题，自建能缓解但不能根治**——你的域名是新的，但有些网站按域名黑名单拦截，这跟域名历史有关。
5. **别拿它收重要邮件**。临时邮箱的定位就是一次性，重要账号还是用主邮箱。

## 资源汇总

- 部署文档：https://temp-mail-docs.awsl.uk/en/guide/quick-start
- 功能指南：https://temp-mail-docs.awsl.uk/en/guide/features/overview
- GitHub 仓库：https://github.com/dreamhunter2333/cloudflare_temp_email
- 在线演示：https://mail.awsl.uk/
- Telegram 社区：https://t.me/cloudflare_temp_email
- 中文 README：https://github.com/dreamhunter2333/cloudflare_temp_email/blob/main/README.ZH-CN.md

## 常见问题

### 真的免费吗？

基于 Cloudflare 免费服务（Workers / D1 / KV / Pages / Email Routing）搭建，免费额度内零成本。域名自己准备。

### 验证码能收到吗？

自建域名比公共临时邮箱的收信率高，取决于你的域名信誉和网站策略。它还有 AI 提取验证码功能，收件箱里直接读出来。

### 和一次性邮箱网站（如 10minutemail）有什么不同？

那些是公共邮箱，域名被用烂了、很多网站拒收。这个是你自己的域名，可控、可设密码、能长期用也能随时清理。

### 能发邮件吗？

能。README 明确支持发送带附件的邮件，还能配 SMTP/IMAP 用标准客户端。

---

注册验证不想再污染主邮箱？用 cloudflare_temp_email 在 Cloudflare 上自建临时邮箱，免费、用自己的域名。觉得有用点个赞，评论区说说你的防垃圾邮件招数。
