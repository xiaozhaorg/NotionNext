---
title: 刷热榜要开八个 App？用 NewsNow 自己搭一个干净的聚合页
pubDatetime: "2026-12-20T14:00:00.000Z"
description: "NewsNow 是一个能把多个平台热榜聚到一个页面的开源项目，界面干净，能部署到 Cloudflare Pages/Vercel，也能 Docker 自建，还支持 MCP。这篇按官方 README 讲清它是什么、怎么部署、怎么配，以及当前版本要注意的过渡状态。"
author: 小吒
tags:
  - 工具
  - 开源
  - 资讯
draft: false
ogImage: "/images/newsnow-hot-news-aggregator-real.webp"
coverAlt: "热点新闻聚合站界面示意图，多个平台热榜汇集到一个干净页面"
enSlug: "newsnow-hot-news-aggregator"
---

微博热搜、知乎热榜、B站热门、豆瓣、GitHub Trending……想看看今天都在聊什么，得挨个开 App、挨个点开。
开完一圈，正事没干，广告倒看了十几条。
想找个干净的页面一次刷完，还不想把浏览习惯交给别人？

这篇一次讲透。用 **NewsNow** 自己搭一个热榜聚合页，多个平台的热点聚在一个干净界面里，部署到 Cloudflare Pages 免费跑，数据自己掌握。

整条链路：**Fork 仓库 → 导入平台 → 配缓存 → 打开就能刷**。登录同步和数据库是进阶项，放后面说。先跑起来再说。

## NewsNow 是什么

一句话：**把多个平台的热榜聚到一个页面，界面干净，实时更新，能自己部署。**

项目在 GitHub 的 `newsnext/newsnow`。截至 2026-12-20 是 22,766 星、6,221 fork，TypeScript 写的，MIT 协议，最近一次提交 2026-11-27。[仓库地址](https://github.com/newsnext/newsnow) · [在线演示](https://newsnow.busiyi.world)

官方 README 列的能力：

- ✅ **界面干净**：为阅读体验设计，没有一堆干扰
- ✅ **实时更新**：热点榜单自动刷新
- ✅ **GitHub OAuth 登录**：登录后数据可同步
- ✅ **30 分钟缓存**：默认缓存半小时，登录用户可强制刷新
- ✅ **自适应抓取**：按来源更新频率调整抓取间隔（最低 2 分钟），省资源、不容易被封 IP
- ✅ **支持 MCP**：可以作为 MCP 服务接进 AI 工具

对只想"一页看完今天热榜"的人，它解决的就是"入口干净、一次刷完"这一件事。

## 怎么部署

命令和配置都来自[官方 README](https://github.com/newsnext/newsnow)，核对 2026-12-20。

**最简：Fork + 平台导入**（不要登录和缓存时走这条）

1. Fork 这个仓库到你自己的 GitHub
2. 导入到 Cloudflare Pages 或 Vercel

Cloudflare Pages 的构建配置：

- 构建命令：`pnpm run build`
- 输出目录：`dist/output/public`

导入完等它构建，给个域名就能刷了。这是成本最低的方式——Cloudflare Pages 免费额度足够个人用。

**Docker 自建**

在项目根目录执行：

```bash
docker compose up
```

环境变量可以在 `docker-compose.yml` 里设。

**本地开发**（需要 Node.js ≥ 20）：

```bash
corepack enable
pnpm i
pnpm dev
```

## 进阶：登录同步和数据库

想要 GitHub 登录 + 数据同步，按这几步配：

**第一步，建 GitHub App**：打开 [GitHub App 创建页](https://github.com/settings/applications/new)，权限不用勾特殊的，回调地址填 `https://你的域名.com/api/oauth/github`，拿到 Client ID 和 Client Secret。

**第二步，填环境变量**：把仓库里的 `example.env.server` 改名为 `.env.server`，按需填：

```env
G_CLIENT_ID=你的ClientID
G_CLIENT_SECRET=你的ClientSecret
JWT_SECRET=通常填同一个ClientSecret
INIT_TABLE=true
ENABLE_CACHE=true
```

`INIT_TABLE=true` 只在首次运行建表时打开，之后可以关掉。`ENABLE_CACHE` 控制缓存开关。

**第三步，配数据库**：推荐 Cloudflare D1。在 Cloudflare 控制台建一个 D1 数据库，把 `database_id` 和 `database_name` 填进 `wrangler.toml`（没有就把 `example.wrangler.toml` 改名）。下次部署生效。支持的数据库连接器见 [unjs/db0 列表](https://db0.unjs.io/connectors)。

## 接进 AI 工具（MCP）

README 给了 MCP 配置，可以直接接进支持 MCP 的 AI 工具：

```json
{
  "mcpServers": {
    "newsnow": {
      "command": "npx",
      "args": ["-y", "newsnow-mcp-server"],
      "env": {
        "BASE_URL": "https://newsnow.busiyi.world"
      }
    }
  }
}
```

`BASE_URL` 换成你自己的域名即可，让 AI 直接读你自己那套热榜数据。

## 当前要注意的过渡状态

这部分官方 README 自己写了，必须说清楚：

1. **项目进入过渡期**。README 置顶公告写明"新一代 NewsNext 即将到来，加入 waitlist"，贡献指南被划掉、"不再接受贡献"，最近提交停在 2026-11-27。现在 fork 自建完全能用，但长期维护节奏要留意，新版本动向看仓库公告和 [waitlist](https://tally.so/r/yPBBYg)。
2. **数据源数量 README 没写死**。网上有些介绍会给出具体"支持 XX 个来源"的数字，但官方 README 没有给，我就不编——以仓库 `shared/sources` 和 `server/sources` 目录的实际内容为准。
3. **抓取依赖来源站**。热榜来自各平台页面，来源改版或反爬会导致某个榜失效，这是这类聚合工具的通病。
4. **MIT 协议**，随便用。

## 资源汇总

- GitHub 仓库：https://github.com/newsnext/newsnow
- 在线演示：https://newsnow.busiyi.world
- 中文 README：https://github.com/newsnext/newsnow/blob/main/README.zh-CN.md
- 数据库连接器列表：https://db0.unjs.io/connectors
- MCP 服务包：https://www.npmjs.com/package/newsnow-mcp-server
- 新一代 NewsNext waitlist：https://tally.so/r/yPBBYg

## 常见问题

### NewsNow 免费吗？

开源免费（MIT）。部署到 Cloudflare Pages 或 Vercel 用免费额度就能跑；自建服务器的成本自己出。README 里作者放了赞助入口，属于自愿。

### 数据源会失效吗？

可能。热榜靠抓取各平台页面，来源站改版或加反爬时某个榜会失效。项目有自适应抓取间隔来降低被封风险，但不保证每个源长期稳定。

### 和 RSS 阅读器有什么区别？

RSS 订阅的是你主动关注的内容源，NewsNow 聚合的是各平台"大家正在看"的热榜——一个按你的兴趣，一个按平台热度，用途不同。

### 现在还值得自建吗？

能用，但要接受它处于交接期：当前版本功能完整、可正常部署，只是新一代 NewsNext 在路上、官方暂停接收贡献。介意长期维护的话，可以先关注新版本再决定投入。

---

想一页刷完今天的热榜？用 NewsNow 自己搭一个干净的聚合页，Cloudflare Pages 免费就能跑。觉得有用点个赞，评论区说说你最想聚合哪个平台。
