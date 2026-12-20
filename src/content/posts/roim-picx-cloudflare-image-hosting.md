---
title: 图床又要钱又要流量费？用 Cloudflare 免费额度自己搭一个
pubDatetime: "2026-12-20T18:00:00.000Z"
description: "roim-picx 是一个基于 Cloudflare Worker、R2、Pages、D1 的免费图床，支持批量上传、相册管理、访问统计、过期删除、多平台登录。这篇按官方 README 讲清它能干什么、怎么部署、免费额度边界和要注意的点。"
author: 小吒
tags:
  - 工具
  - 开源
  - 图床
draft: false
ogImage: "/images/roim-picx-cloudflare-image-hosting-real.webp"
coverAlt: "Cloudflare 自建图床界面示意图，展示图片列表、相册与上传功能"
enSlug: "roim-picx-cloudflare-image-hosting"
---

写文章配个图，传到公共图床，哪天图床挂了文章里全变成裂图。
用对象存储吧，流量费又是一笔，图片一多心疼。
想要个免费、稳定、数据在自己手里的图床，还得能批量传、能管理？

这篇一次讲透。用 **roim-picx**，一个基于 Cloudflare 全家桶（Worker + R2 + Pages + D1）的免费图床——10GB 存储、每月 300 万次不计流量的访问，零服务器成本。

整条链路：**Fork 仓库 → 开 Cloudflare R2 → 建 Pages 项目连仓库 → 绑定 R2/KV、配环境变量 → 导 D1 表结构 → 完成**。

## roim-picx 是什么

一句话：**一个跑在 Cloudflare 上的免费图床，图片存 R2，元数据存 D1，前端 Vue 3，零成本自建。**

项目在 GitHub 的 `roimdev/roim-picx`。截至 2026-12-20 是 300 星，TypeScript / Vue 3 写的，最近一次提交 2026-03-16。[仓库地址](https://github.com/roimdev/roim-picx) · [在线预览](https://roim.page)

免费额度（来自 README，核对 2026-12-20）：

- 💾 **10GB 免费存储**
- 🚀 **每月 300 万次不计流量的图片访问**（每天 10 万次限制）
- 📤 **每月 100 万次上传**
- 🆓 **零成本部署**，不用买服务器

⚠️ 在线预览站只是演示，每天有限额、数据定期清理，**别拿它当生产环境**。

## 能干什么

官方功能列表很全：

- 📦 批量上传、按目录上传、保留原名、自定义过期时间
- 📋 图片列表、分页加载、按目录查询、前缀搜索
- 📁 建目录、图片重命名、删除
- 🔗 链接点击复制、删除链接
- 🔐 简单身份认证、多平台登录（GitHub / Google / Steam）
- ⏰ 文件过期自动删除
- 👤 上传关联登录用户
- 📊 访问统计与热度分析
- 🖼️ 相册管理（创建、编辑、公开/加密分享）
- 📱 移动端自适应
- 🛡️ NSFW 内容检测、文本水印
- 💾 D1 持久化元数据、历史 R2 数据一键同步到 D1
- 🌐 可选 Hugging Face 存储

对写博客、做笔记的人，它解决的就是"图片有稳定免费的地方放、还能自己管"这一件事。

## 怎么部署

步骤来自[官方 README](https://github.com/roimdev/roim-picx)，核对 2026-12-20。

**1. Fork 项目** 到你自己的 GitHub。

**2. 开通 Cloudflare R2**（要绑卡，但免费额度内不扣钱）。

**3. 创建 Pages 项目**，连接你 fork 的仓库。

**4. 配环境变量**（Settings → Variables and Secrets），必填的：

| 变量名 | 示例 | 说明 |
|---|---|---|
| `BASE_URL` | `https://picx.你的域名.com` | 应用根域名，生成完整链接用 |
| `PICX_AUTH_TOKEN` | `your-secret-token` | 管理员 Token |

可选的还有 GitHub / Google / Steam OAuth 登录、Hugging Face 存储等一堆变量，按 README 表格填。

**5. 绑定 R2 和 KV**：在项目函数的设置里绑定 R2 桶和 KV 命名空间，名字要和代码里的 Env 对上。

**6. 导入 D1 表结构**：

```bash
npx wrangler d1 execute --remote --file=./migrations/0001_init.sql
```

首次升级用：

```bash
wrangler d1 migrations apply --remote
```

构建成功就能访问了。

## 历史数据同步

之前 R2 里有图、但没同步到 D1 的，用内置 API：

```bash
curl -X POST -H "Authorization: " \
  -H "Content-Type: application/json" \
  -d '{"limit": 100}' \
  "https://你的域名.com/rest/admin/sync-r2-to-d1"
```

返回里 `hasMore` 是 `true` 就把 `nextCursor` 放进下一次调用的 `cursor` 参数继续。

## 几个要注意的地方

1. **R2 要绑信用卡**。免费额度不扣钱，但没卡开不了 R2。没卡可考虑用 Hugging Face 存储模式（`STORAGE_TYPE=HF`）。
2. **每天 10 万次访问上限**。每月 300 万次看着多，但单日封顶 10 万，别拿它做高流量图床。
3. **预览站别当生产**。官方明说预览站数据定期清理、每天限额。
4. **技术栈要认**。Vue 3 + Element Plus + Hono + Cloudflare Pages Functions，改代码得懂这套。
5. **800 星量级**。项目 300 星、最近提交 2026-03-16，热度一般，用之前看看 issues 有没有坑。

## 资源汇总

- 在线预览：https://roim.page
- GitHub 仓库：https://github.com/roimdev/roim-picx
- 参考项目 cfworker-kv-image-hosting：https://github.com/realByg/cfworker-kv-image-hosting
- Cloudflare R2：https://developers.cloudflare.com/r2/
- Cloudflare D1：https://developers.cloudflare.com/d1/

## 常见问题

### 真的免费吗？

Cloudflare 免费额度内：10GB 存储、每月 300 万次不计流量访问、每月 100 万次上传。R2 要绑卡但不扣钱。超出额度按 Cloudflare 标准计费。

### 图片会被清理吗？

你自己部署的实例不会（除非你设了过期时间）。官方预览站会定期清理，所以别用它存重要图片。

### 支持 PicGo 之类的客户端吗？

README 没写 PicGo 集成，它主打网页端批量上传。需要客户端上传的话，得看它有没有对外上传 API（README 提到有 REST 接口 `/rest/upload`，但没给 PicGo 配置）。

### 和 R2 直接存图有什么区别？

直接用 R2 是纯存储，没有管理界面、相册、统计、登录。roim-picx 是在 R2 之上加了一整套图床管理界面，适合不想自己写前端的人。

---

图床想免费又想自己掌控？用 roim-picx 在 Cloudflare 上搭一个，10GB 存储、流量不花钱。觉得有用点个赞，评论区说说你的图床方案。
