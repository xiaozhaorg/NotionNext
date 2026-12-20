---
title: 短链接服务要花钱？Sink 用 Cloudflare 免费额度自建，还带点击统计
pubDatetime: "2026-12-20T17:00:00.000Z"
description: "Sink 是一个完全跑在 Cloudflare 上的开源短链接服务，支持点击统计、自定义 slug、密码、过期、按设备/国家跳转、二维码和 MCP。这篇按官方 README 讲清它是什么、怎么部署、适合谁，以及要注意的点。"
author: 小吒
tags:
  - 工具
  - 开源
  - 短链接
draft: false
ogImage: "/images/sink-link-shortener-real.webp"
coverAlt: "Cloudflare 短链接服务界面示意图，展示链接列表与点击统计面板"
enSlug: "sink-link-shortener"
---

分享个链接，一串参数长得像乱码，发出去又臭又长。
用别人的短链服务，数据经过第三方，哪天跑路了链接全变 404。
想自己搭一个，又不想为这点功能养台服务器、花钱买域名解析。

这篇一次讲透。用 **Sink**，一个完全跑在 Cloudflare 免费额度上的开源短链接服务——不用服务器，自带点击统计，还能按设备和国家跳转。

整条链路：**Fork 仓库 → 部署到 Cloudflare Workers → 设 Site Token 登录 → 开始缩短链接**。官方推荐 Workers 部署，Pages 部署已标记为弃用。

## Sink 是什么

一句话：**一个简单、快速、安全、无服务器的短链接服务，带统计，完全跑在 Cloudflare 上。**

项目在 GitHub 的 `miantiao-me/Sink`。截至 2026-12-20 是 7,348 星、5,515 fork，TypeScript 写的（Nuxt 4），AGPL-3.0 协议，最近一次提交 2026-12-20——非常活跃。[仓库地址](https://github.com/miantiao-me/Sink) · [官网](https://sink.cool) · [文档](https://docs.sink.cool)

它上过 Hacker News，官方定位是给**个人和小团队**用的自托管短链。企业的多用户、SLA 需求，官方让你用它自家的商业版 S.EE。

## 能干什么

官方 README 列的能力：

- 🔗 **网址缩短**：压到最短
- 📈 **点击统计**：看链接数据、访客统计
- 🎨 **自定义 slug**：支持个性化短码、UTM 参数、可选大小写敏感
- 🪄 **AI 辅助**：可选 Workers AI 根据目标网址生成 slug 和社交预览元信息
- ⏰ **链接控制**：过期时间、密码、危险链接警告页
- 📱 **智能路由**：按设备或国家跳转不同地址
- 🖼️ **社交预览**：自定义标题、描述、图片
- 📊 **近实时统计**：3D 地球 + 事件日志，10 秒轮询（不是 SSE/WebSocket）
- 🔲 **二维码**：给短链生成二维码
- 📦 **导入导出**：JSON 传链接，CSV 导统计
- 🌍 **多语言**：后台和跳转页完整 i18n

还有个**内置 MCP 端点** `POST /api/mcp`，能让 AI 客户端直接管理链接和读统计。

## 怎么部署

官方推荐 Cloudflare Workers（Pages 已弃用）。步骤和地址来自[官方文档](https://docs.sink.cool/deployment/workers)，核对 2026-12-20。

**图形化部署**：Fork 仓库 → 在 Cloudflare 控制台导入 → 按文档配置 D1 数据库和环境变量 → 部署。

**最快的体验方式**：直接用官方演示站 [sink.cool/dashboard](https://sink.cool/dashboard)，Site Token 填 `SinkCool` 登录看看界面。

技术架构（来自 README）：

- **框架**：Nuxt 4
- **数据库**：Cloudflare D1 作权威存储，Workers KV 作写入穿透的读缓存
- **统计**：Cloudflare Workers Analytics Engine
- **对象存储**：R2（可选的 JSON 快照）
- **AI**：可选的 Workers AI
- **ORM**：Drizzle ORM

完整的环境变量和 wrangler 配置在[配置文档](https://docs.sink.cool/configuration/)，我就不凭空编命令了——按官方这页走最稳。

## 接进 AI 工具（MCP）

Sink 内置 MCP 端点，官方给了配置示例：

```sh
claude mcp add --transport http sink https://sink.cool/api/mcp \
  --header "Authorization: Bearer SinkCool"
```

把你自己的域名和 `NUXT_SITE_TOKEN` 换进去。支持 HTTP transport + 自定义 header 的客户端都能连。暴露的工具包括链接的增删改查、标签、计数，以及统计读取（计数、时间序列、各维度 top 值）。

## 和 Slite 的关系

README 特别说明：Sink 和 [Slite](https://github.com/miantiao-me/Slite) 是同一项目的兄弟版本。Sink 跑在 Cloudflare 无服务器平台，Slite 跑在本地 Node.js 24+ / Docker 进程。两者功能、API 契约、文件组织尽量保持一致，都不是对方的旧版或替代。

想要 Docker 本地跑的，选 Slite；想要零运维的，选 Sink。

## 几个要注意的地方

1. **Pages 部署已弃用**。官方只推荐 Workers，别照着老教程走 Pages。
2. **AGPL-3.0 协议**。个人自用到处都行；对外提供网络服务要注意开源义务。
3. **免费额度有上限**。D1、KV、Analytics Engine 都有免费额度，个人用够，但别拿它做高流量的公共短链。
4. **Site Token 要保管好**。它是后台登录凭证，泄露了别人能改你的链接。
5. **商业需求官方有 S.EE**。多用户、SLA 这些别指望免费版。

## 资源汇总

- 官网：https://sink.cool
- 在线演示：https://sink.cool/dashboard （Token: `SinkCool`）
- 文档：https://docs.sink.cool
- API 参考：https://sink.cool/_docs/scalar
- GitHub 仓库：https://github.com/miantiao-me/Sink
- Workers 部署文档：https://docs.sink.cool/deployment/workers
- 本地版 Slite：https://github.com/miantiao-me/Slite
- 视频教程：https://www.youtube.com/watch?v=MkU23U2VE9E

## 常见问题

### Sink 免费吗？

开源免费（AGPL-3.0）。部署在 Cloudflare 免费额度内基本零成本。官方演示站可以直接体验，商业版 S.EE 是另一回事。

### 和付费短链比差在哪？

个人和小团队场景功能足够，还多了统计和自托管。差在多用户权限、SLA、技术支持这些企业需求——这些官方让你用 S.EE。

### 数据能迁移吗？

能。链接通过 JSON 导入导出，访问统计能导 CSV。都在你自己账号里，不存在被锁死。

### 一定要 Cloudflare 吗？

Sink 本身是 Cloudflare 版。想本地/自建服务器跑，用兄弟版 Slite（Node.js 24+ / Docker），功能基本一致。

---

短链接不想再依赖第三方？用 Sink 在 Cloudflare 上自己搭一个，免费还带点击统计。觉得有用点个赞，评论区说说你的短链方案。
