---
title: 笔记想自建又不想养台服务器？Inkstone 把 Markdown 笔记塞进 Cloudflare
pubDatetime: "2026-12-20T16:00:00.000Z"
description: "Inkstone 是一个跑在 Cloudflare Workers 上的自托管 Markdown 笔记，支持双链、全文搜索、离线编辑、多端同步、私有 AI 和 MCP。这篇按官方 README 讲清它是什么、怎么部署、和其他笔记的区别，以及要注意的点。"
author: 小吒
tags:
  - 工具
  - 开源
  - 笔记
draft: false
ogImage: "/images/inkstone-markdown-notebook-real.webp"
coverAlt: "自托管 Markdown 笔记应用界面示意图，展示双链、预览与多端同步"
enSlug: "inkstone-markdown-notebook"
---

笔记放第三方，怕哪天服务关了数据拿不回来。
自己搭个笔记服务，又得养台服务器、备案、维护，想想就算了。
想要 Obsidian 那种双链和本地 Markdown，又想手机电脑上随时能写、还不花钱？

这篇一次讲透。用 **Inkstone**，一个直接跑在 Cloudflare Workers 上的自托管 Markdown 笔记——不用服务器，数据在 Cloudflare 你自己的账号里，笔记本体永远是纯 Markdown 文本。

整条链路：**Fork 仓库 → 连 Cloudflare 一键部署 → 打开 Workers 地址注册 → 开始写**。全程在 Cloudflare 后台点几下，不用碰命令行也能搭起来。

## Inkstone 是什么

一句话：**一个跑在 Cloudflare Workers 上的自托管 Markdown 笔记，写作、双链、搜索、同步、备份、AI 全都有。**

项目在 GitHub 的 `shuaiplus/inkstone`。截至 2026-12-20 是 1,244 星，TypeScript 写的，LGPL-3.0 协议，最近一次提交 2026-10-07。[仓库地址](https://github.com/shuaiplus/inkstone)

它的核心思路：**笔记永远是纯 Markdown 文本**，在这层之上叠加写作、组织和同步能力。部署者自己掌握数据库、附件和运行环境——数据在你自己的 Cloudflare 账号里，不在作者服务器上。

和 Obsidian、Notion 这类比，它的差别是：

- **Obsidian**：本地强，但多端同步要另配（iCloud / Git / 官方同步收费）
- **Notion**：同步省心，但数据在人家云上，笔记不是 Markdown
- **Inkstone**：Markdown 本体 + 自托管 + 多端同步 + 免费额度内零成本

## 能干什么

官方 README 功能列得很细，挑实用的说：

**写作**
- CodeMirror 6 编辑器，双栏编辑组，分栏/预览布局，同步滚动
- 大纲、专注模式、打字机模式、自动保存、版本历史
- 标题可独立编辑

**Markdown**
- GFM 表格、任务列表、脚注、Obsidian 风格批注、WikiLinks、嵌入、块引用、callout、数学公式、Mermaid 图、代码高亮、Front Matter

**组织**
- 嵌套文件夹、拖拽排序、行内标签、收藏、置顶、归档、回收站
- 双链、反向链接、块引用、笔记嵌入、关系图谱

**搜索**
- D1 全文搜索（FTS5，带中文索引）、筛选、最近笔记、命令面板
- 可选的私有语义/混合搜索（用 Workers AI）

**同步与可靠**
- 可安装 PWA、离线启动、离线写入队列、冲突副本、实时通知
- 多端同步

**分享与备份**
- 公开笔记链接，可设访问密码和有效期
- JSON / ZIP 导出，Markdown 直接可读
- 定时或手动 WebDAV / S3 异地备份

**AI 与 MCP**
- 私有 AI 接入
- 私有远程 MCP，OAuth 2.1 + PKCE，可撤销的 `ink_...` API key

够全了。一句话概括：**把 Obsidian 的本地 Markdown 体验 + Notion 的多端同步，塞进免费的 Cloudflare 里。**

## 怎么部署

命令和步骤来自[官方 README](https://github.com/shuaiplus/inkstone)，核对 2026-12-20。

**图形化部署（推荐，不用命令行）**：

1. Fork Inkstone 仓库到你自己的 GitHub
2. 打开 [Cloudflare Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create)
3. 选 **Continue with GitHub**，选中你 fork 的仓库
4. R2 模式：构建命令填 `npm run build`，部署命令填 `npm run deploy`
   - 想用 KV 模式：部署命令改成 `npm run deploy:kv`
5. 部署完成后打开生成的 Workers 地址，注册账号就能用

数据库会自动升级（版本化迁移），不用手动导 SQL。每个新账号自动送两条示例笔记（一中一英）。

**命令行部署**：

```bash
git clone https://github.com/shuaiplus/inkstone.git
cd inkstone
npm install
npx wrangler login
npm run deploy        # 默认 R2 模式
# 或 npm run deploy:kv  # KV 模式
```

本地开发跑 `npm run dev`，打开 `http://localhost:7712`。

## 数据存在哪

这块官方写得很清楚，列出来让你心里有数：

- **Cloudflare D1**：账号、笔记、文件夹、标签、设置、版本、分享、全文索引、AI 向量
- **Cloudflare R2 或 Workers KV**：附件和头像（通过 `FILES` / `FILES_KV` 绑定）
- **Workers KV**：OAuth 注册、令牌、授权（不存笔记正文）
- **Workers AI**：可选的语义搜索（没配就退回到全文搜索）
- **浏览器 IndexedDB**：本地缓存和离线写入队列

R2 要绑定信用卡才能开（免费 10GB），KV 免信用卡但单文件上限 25MiB。按你有没有卡选模式。

## 几个要注意的地方

1. **更新前先备份**。官方明确提醒：自托管部署更新前先做一份当前备份。自动迁移虽好，但兜底不能少。
2. **R2 要信用卡**。没卡就走 KV 模式（`deploy:kv`），附件单文件 25MiB 封顶。
3. **默认 Workers 域名在某些网络不通**。像 NodeWarden 一样，建议绑自定义域名。
4. **LGPL-3.0 协议**。个人随便用；二次分发改动要遵守 LGPL。
5. **AI 是可选的**。没配 Workers AI 就只有全文搜索，不影响核心记笔记。

## 资源汇总

- GitHub 仓库：https://github.com/shuaiplus/inkstone
- Cloudflare Workers 控制台：https://dash.cloudflare.com/?to=/:account/workers-and-pages/create
- 在线演示（浏览器版）：打开仓库 README 里的 demo 链接
- 贡献指南：https://github.com/shuaiplus/inkstone/blob/main/CONTRIBUTING.md
- 安全说明：https://github.com/shuaiplus/inkstone/blob/main/SECURITY.md

## 常见问题

### 真的免费吗？

Cloudflare Workers / D1 / KV 都有免费额度，个人记笔记的量基本用不完。R2 免费 10GB 但要绑卡。零成本的前提是不超免费额度。

### 和 Obsidian 比怎么样？

Obsidian 本地体验更成熟、插件生态更大；Inkstone 胜在自托管 + 多端同步开箱即用 + 不用养服务器。很多人是两者配合：Obsidian 本地写，Inkstone 当同步和分享端。

### 数据能导出吗？

能。JSON（保留结构化数据）、ZIP（含可读 Markdown、归档、回收站、附件），还能定时备份到 WebDAV 或 S3。笔记本体是纯 Markdown，直接读也行。

### 支持手机吗？

支持。桌面和移动布局都有，可装成 PWA，离线也能写，联网后自动同步。

---

笔记想自建又不想养服务器？用 Inkstone 把 Markdown 笔记塞进 Cloudflare，双链、搜索、多端同步全都有。觉得有用点个赞，评论区说说你现在用什么记笔记。
