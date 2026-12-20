---
title: 想给小圈子搭个私密聊天室，又不想养服务器？EdgeChat 跑在 Cloudflare 上
pubDatetime: "2026-12-20T19:00:00.000Z"
description: "EdgeChat 是一个完全跑在 Cloudflare 上的开源聊天系统，支持实时群聊私信、Telegram 双向桥接、语音文件、消息加密存储。这篇按官方 README 讲清它是什么、和 XinBlog 聊天室的区别、怎么部署，以及要注意的点。"
author: 小吒
tags:
  - 工具
  - 开源
  - 聊天
draft: false
ogImage: "/images/edgechat-cloudflare-chat-real.webp"
coverAlt: "Cloudflare 自建聊天室界面示意图，展示群聊、私信与 Telegram 桥接"
enSlug: "edgechat-cloudflare-chat"
---

团队想有个自己的聊天空间，用微信吧消息乱、用 Telegram 吧又想有个独立网页入口。
自己搭聊天室？一想到要维护服务器、搞数据库、配 WebSocket 就头大。
还想要消息加密存、能和现有 Telegram 群打通、手机电脑都能用？

这篇一次讲透。用 **EdgeChat**，一个完全跑在 Cloudflare 上的开源聊天系统——不用维护常驻服务器，部署在你自己的 Cloudflare 账号里，消息和附件加密存储。

整条链路：**Fork 仓库 → 配 Cloudflare 资源 → GitHub Actions 自动部署 → 设管理员账号 → 拉人进群**。

## EdgeChat 是什么

一句话：**一个跑在 Cloudflare 上的开源团队聊天系统，实时群聊私信、Telegram 桥接、语音文件、加密存储全都有。**

项目在 GitHub 的 `aozorae/Edgechat`。截至 2026-12-20 是 1,531 星、668 fork，JavaScript 写的，GPL-3.0 协议，最近一次提交 2026-12-13。[仓库地址](https://github.com/aozorae/Edgechat) · [在线演示](https://edgechat-demo.wcjxxgaq.workers.dev) · [文档](https://echat.azora.top/)

## 和 XinBlog 聊天室的区别

站点里之前写过 XinBlog 自带的聊天室，这里说清楚差别，免得重复：

- **XinBlog 聊天室**：博客配套的轻量聊天功能，跟着博客走，功能简单
- **EdgeChat**：独立的完整团队聊天系统——群组、私信、语音、文件、Telegram 桥接、管理后台、加密存储，正经 IM 该有的都有

一个是博客附加功能，一个是专门的聊天平台，定位不同。

## 能干什么

官方 README 功能列得很全：

- 💬 **实时群聊与私信**：Durable Objects + WebSocket 实时通信
- ✈️ **Telegram 双向桥接**：群组绑定 Telegram 群，文字图片视频语音文件双向同步，Telegram 成员不用注册
- 🌐 **跨实例群组互联**：两个独立部署的 EdgeChat 站点可绑同一个群，双向同步
- 🤖 **WebMCP 站点工具**：兼容的 AI 客户端能登录、查会话、读写消息
- 🎙️ **语音**：语音消息带波形和倍速，私信支持一对一语音通话（P2P 直连，失败回落 TURN）
- 🔐 **加密存储**：新消息和附件用 AES-256-GCM 加密，密钥按版本管理、可增量轮换
- 🛡️ **邀请制**：不开放自助注册，管理员建号或发邀请；永久封禁 + 临时封禁
- 🔔 **Telegram 离线提醒**：绑定 Bot 收私信和 @ 提醒
- 🪟 **全端**：Liquid Glass 界面、PWA、Android 客户端

技术栈：Vue 3 + Cloudflare Workers + Hono + Durable Objects + D1 + KV + R2。

## 加密这块要说清楚

官方写得很诚实，我照实转述：

- 新消息正文和附件用 **AES-256-GCM 加密存储**，密钥存在你自己的 Worker Secrets 里
- **这是应用层的存储加密，不是端到端加密**。账号、会话关系、时间、文件名这些元数据不在加密范围内
- 历史明文不会自动补加密
- 有服务端权限的部署者能审计数据，默认管理后台没有消息正文查看入口
- Telegram 桥接会把完整消息同步到 Telegram；私人通知只发正文前 8 个字符 + 站内链接

别把它当成 Signal 那种端到端加密，它是"数据存在自己账号里、落盘加密"。

## 怎么部署

官方推荐 GitHub Actions 自动部署，步骤来自[文档](https://echat.azora.top/guide/getting-started.html)，核对 2026-12-20。

**图形化部署**：

1. Fork 仓库，进自己仓库的 Actions 页启用工作流
2. 按文档配 Cloudflare 授权和仓库 Secrets
3. 运行 `00 Deploy Worker`（或推送代码触发）

**首次登录**：没有默认管理员密码，建表 SQL 不创建账号，也不开放公开注册。要配 `EDGECHAT_ADMIN_USERNAME` / `EDGECHAT_ADMIN_PASSWORD` 两个 Repository Secrets，管理员登录后再建号或发邀请。

**本地看演示**（不用部署云端）：

```bash
git clone https://github.com/aozorae/Edgechat.git
cd Edgechat
npm install
npm run dev:demo
```

演示站是纯前端模拟，不连真实后端，刷新或点「重置演示数据」恢复初始状态。

**手动部署 / Docker**：见官方 [DOCKER.md](https://github.com/aozorae/Edgechat/blob/master/DOCKER.md) 和部署文档。

## 几个要注意的地方

1. **消息默认保留 30 天**，每天定时任务分批删除，可用 `MESSAGE_RETENTION_DAYS` 自定义。删了找不回来。
2. **首次管理员要自己配**。忘记密码就更新 `EDGECHAT_ADMIN_PASSWORD` Secret 重跑 `00 Deploy Worker`。
3. **Cloudflare 日志计费**。默认关了持久化日志和 Logpush，别自己开了不看账单。
4. **GPL-3.0 协议**。个人自建随便用；对外提供服务要开源改写。
5. **Android 客户端不带后台即时通知**。README 明说没有 FCM，应用不运行时不保证即时推送。

## 资源汇总

- 在线演示：https://edgechat-demo.wcjxxgaq.workers.dev
- 项目文档：https://echat.azora.top
- GitHub 仓库：https://github.com/aozorae/Edgechat
- 快速开始：https://echat.azora.top/guide/getting-started.html
- Actions 部署教程：https://echat.azora.top/guide/actions-deploy.html
- Telegram 社区：https://t.me/EdgeChatlounge
- Android 客户端说明：https://echat.azora.top/guide/android.html

## 常见问题

### EdgeChat 免费吗？

开源免费（GPL-3.0）。跑在 Cloudflare 免费额度内基本零成本。高流量要看 Cloudflare 各项资源的免费上限。

### 比 Telegram 群好在哪？

数据和密钥在你自己的 Cloudflare 账号里，不依赖第三方平台；有独立网页入口、可定制、能和管理后台集成。缺点是得自己部署维护。

### 真能替代微信/Telegram 吗？

小圈子、团队内部够用。但它是自部署工具，没有现成的好友关系链，拉人得发邀请；Android 端也没后台即时通知。当"独立聊天空间"比当"日常主力 IM"更合适。

### 和 XinBlog 聊天室选哪个？

博客想加个聊天功能，用 XinBlog 自带的；想要独立的、功能完整的团队聊天室，用 EdgeChat。

---

想给小圈子搭个自己的聊天室？用 EdgeChat 跑在 Cloudflare 上，零服务器运维，消息加密存。觉得有用点个赞，评论区说说你的聊天方案。
