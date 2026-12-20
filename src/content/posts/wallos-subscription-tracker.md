---
title: 会员自动续费扣到你麻木？Wallos 自建一个续费提醒，钱花在哪一目了然
pubDatetime: "2026-12-20T20:00:00.000Z"
description: "Wallos 是一个开源自托管的订阅管理工具，追踪所有自动续费、到期提醒、多币种统计，支持邮件/Telegram/Gotify 等通知。这篇按官方 README 讲清它能干什么、怎么 Docker 部署、和记账 App 的区别，以及要注意的点。"
author: 小吒
tags:
  - 工具
  - 开源
  - 订阅管理
draft: false
ogImage: "/images/wallos-subscription-tracker-real.webp"
coverAlt: "订阅管理应用界面示意图，展示续费列表、日历与花费统计"
enSlug: "wallos-subscription-tracker"
---

视频会员、网盘会员、云存储、各种 SaaS……每个月自动扣了一堆，具体多少自己都说不清。
某个订阅到期前没提醒，想取消的时候已经续了一年。
用记账 App 吧，它不管自动续费这件事；用表格记吧，懒得维护。

这篇一次讲透。用 **Wallos**，一个开源自托管的订阅管理工具——把所有自动续费记进去，到期前提醒你，花了多少钱、花在哪，一屏看清。

整条链路：**Docker 一条命令起服务 → 注册账号 → 录订阅 → 配通知渠道**。全程在自己服务器或 NAS 上，财务数据不外泄。

## Wallos 是什么

一句话：**一个自己部署的订阅追踪器，管住所有自动续费，到期提醒你，还能统计花费。**

项目在 GitHub 的 `ellite/Wallos`。截至 2026-12-20 是 9,024 星，PHP 写的，GPL-3.0 协议，最近一次提交 2026-12-16。[仓库地址](https://github.com/ellite/Wallos) · [在线演示](https://demo.wallosapp.com)（账号密码都填 `demo`，每 2 小时重置）

## 能干什么

官方 README 功能列表：

- 📅 **订阅管理**：记录所有周期性订阅和付款，不错过到期日
- 🗂️ **分类管理**：自定义分类，看清钱花在哪
- 💱 **多币种 + 汇率转换**：接 Fixer API 自动换算成你的主币种
- 🔔 **通知**：邮件、Discord、Pushover、Telegram、**Gotify**、Webhook——到期前提醒你（正好接上前面写的 Gotify）
- 📊 **统计**：多视角看支出
- 🖼️ **Logo 搜索**：自动联网找订阅服务的 logo
- 📱 **移动端 + Android App**：手机能用，Google Play 有官方 App
- 👥 **多用户 / 家庭成员**：一个实例管一家人的订阅
- 🔐 **OIDC / OAuth**：接统一登录
- 🤖 **AI 推荐**：接 ChatGPT / Gemini / OpenRouter / 本地 Ollama，基于现有订阅给建议
- 🌍 **多语言**

对"订阅太多管不清"的人，它解决的就是"自动续费不失控"这一件事。

## 和记账 App 的区别

- **记账 App**：记每一笔流水，粒度是"消费行为"，不管你订了什么、什么时候续费
- **Wallos**：只管"周期性订阅"这一类，粒度是"订阅项"——到期日、续费金额、周期、提醒，全是记账 App 不做的事

两者互补，不冲突。Wallos 是"订阅专属账本"。

## 怎么部署

官方推荐 Docker，命令和镜像来自[README](https://github.com/ellite/Wallos)，核对 2026-12-20。

**Docker**：

```bash
docker run -d --name wallos \
  -p 8282:80 \
  -v wallos-db:/var/www/html/db \
  -v wallos-logos:/var/www/html/images/uploads/logos \
  bellamy/wallos:latest
```

（具体挂载路径和端口以[官方 README 的 Docker 段](https://github.com/ellite/Wallos#docker)为准。）

打开 `http://你的IP:8282`，首次运行注册账号，然后去设置里个性化、加家庭成员、加分类和币种。

**Docker Compose**：仓库里有 compose 文件，按 README 的指引用。

**裸机部署**：要 NGINX/Apache + PHP 8.3（带 curl/dom/gd/intl/openssl/sqlite3/zip/mbstring/fpm 模块）+ SQLite 3.16+。把文件丢进 web 根目录，把 `/db/wallos.empty.db` 改名成 `/db/wallos.db`，浏览器打开自动迁移建表。

**汇率**：去 Fixer 申请免费 API Key 填进设置，所有订阅就能换算成主币种。换一下主币种再换回来，能触发汇率更新。

## 通知怎么配

在设置里选通知渠道，Wallos 支持邮件、Telegram、Discord、Pushover、Webhook 和 Gotify。想用前面搭的 Gotify 收续费提醒：选 Gotify，填服务器地址和 app token 就行——这样续费提醒跟你其他服务器告警一起推到手机。

## 几个要注意的地方

1. **GPL-3.0 协议**。个人自建没问题；对外提供服务要开源改写。
2. **汇率要 API Key**。Fixer 免费 Key 有调用次数限制，个人用够。
3. **数据在自己手上，也得自己备份**。数据库是 SQLite，记得定期备份 `/db` 目录。
4. **移动端 App 是单独的**。Android App 可独立用或连自己的服务器。
5. **演示站每 2 小时重置**。别在演示站填真实数据。

## 资源汇总

- GitHub 仓库：https://github.com/ellite/Wallos
- 在线演示：https://demo.wallosapp.com
- Docker Hub：https://hub.docker.com/r/bellamy/wallos
- API 文档：https://api.wallosapp.com
- Android App：https://play.google.com/store/apps/details?id=com.wallosapp.android
- Discord 社区：https://discord.gg/anex9GUrPW
- Fixer API：https://fixer.io/#pricing_plan

## 常见问题

### Wallos 免费吗？

开源免费（GPL-3.0）。自己部署零订阅费。Fixer 汇率 API 免费版有额度限制。

### 自动扣款能拦住吗？

不能。Wallos 是提醒工具，不是支付管理工具——它提前告诉你"某订阅要续费了"，取消操作还得你自己去各平台做。

### 数据会被上传吗？

自建实例的数据在你自己的服务器/NAS 上，不上传。只有你主动配的汇率 API、logo 搜索、AI 推荐会联网。

### 和 Gotify 怎么配合？

Wallos 支持 Gotify 作为通知渠道，填 Gotify 服务器地址和 app token，续费提醒就能推到你的 Gotify 客户端，和其他告警统一收口。

---

订阅扣费扣到麻木？用 Wallos 自建一个续费提醒，钱花在哪一目了然，还能接 Gotify 推送。觉得有用点个赞，评论区说说你被哪个自动续费坑过。
