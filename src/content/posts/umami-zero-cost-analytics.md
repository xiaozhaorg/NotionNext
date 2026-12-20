---
title: 网站访问统计想自己掌控，又不想每月花钱？Umami 用免费额度就能跑起来
pubDatetime: "2026-12-20T21:00:00.000Z"
description: "Umami 是开源、无 Cookie 的网站统计工具（40,907★/MIT）。这篇讲清它和 Google Analytics 的区别、怎么用 Docker 自建、怎么靠 Cloudflare/Vercel + Neon 免费 Postgres 零成本部署，以及免费额度的真实边界。数据核对 2026-12-20。"
author: 小吒
tags:
  - 工具
  - 开源
  - 网站统计
  - 白嫖
draft: false
ogImage: "/images/umami-zero-cost-analytics-real.webp"
coverAlt: "网站访问统计面板示意图，展示访客数、来源与页面浏览趋势"
enSlug: "umami-zero-cost-analytics"
---

网站做起来了，想知道每天到底有没有人看、访客从哪来、点了哪些页面。

挂 Google Analytics 吧，代码一大坨，还满屏 Cookie 弹窗，隐私合规要操心；用国内的统计吧，数据存在别人服务器上，广告味越来越重。

想自己掌控数据，又不想为了个统计工具每月掏钱。

这篇一次讲透。用 **Umami**——开源、无 Cookie、数据自己存，既能 Docker 自建，也能靠免费额度零成本跑在 Cloudflare/Vercel 上。

> 本文所有政策、额度、Star 数核对于 **2026-12-20**，免费政策随时可能变，文末给了官方入口，用之前点进去确认当前状态。

## Umami 能干什么？

Umami 是一个开源的 Web 与产品统计平台，主打**隐私优先**——不用 Cookie、不追踪个人，只给你要看的聚合数据。

核心能力：

- ✅ **访客 / 浏览量 / 停留时长**：流量趋势、回访率、访问时长一屏看清
- ✅ **来源分析**：访客从哪个搜索引擎、哪个外链、哪次 UTM 活动来
- ✅ **行为分析**：热门页面、实时事件、用户路径
- ✅ **转化与留存**：把某页或某事件设为目标，看完成率；漏斗、留存分组
- ✅ **无 Cookie 合规**：不收集个人信息，多数地区不用弹 Cookie 同意框

它的定位很清楚：**够用的统计，不给用户添堵**。不像 GA 那样把产品分析、广告归因、受众画像全塞给你，你要的是"有多少人看、从哪来"，它就直接给这些。

仓库数据（核对 2026-12-20）：`umami-software/umami`，**40,907★** / 8,887 fork / MIT 许可 / TypeScript / 最近提交 2026-12-19，项目活跃。

## 两条路：自建 vs 白嫖

Umami 本身开源免费，成本只在你放哪、数据库用哪。有两条路，按你的情况选：

| 路线 | 适合谁 | 成本 | 要操心的事 |
|---|---|---|---|
| **Docker 自建** | 有自己的服务器 / NAS | 服务器已有则 0 元 | 装 Docker、配数据库、做反代 |
| **Vercel + Neon 免费层** | 没服务器，只想免费跑 | 0 元（在免费额度内） | 注册几个账号、按文档配环境变量 |

两条路的数据都归你自己，区别只是"机器是谁的"。下面分开讲。

## 路线 A：Docker 自建

有服务器的话这是最省心的——官方提供了 compose 文件，一条命令起 Umami + PostgreSQL。

```bash
# 1. 拉官方仓库（里面有 docker-compose.yml）
git clone https://github.com/umami-software/umami.git
cd umami

# 2. 一行起服务（Umami + PostgreSQL 数据库）
docker compose up -d
```

起来后访问 `http://你的服务器IP:3000`，默认账号 `admin`、密码 `umami`，登录后强制改密码。

官方也提供独立镜像，不想拉整个仓库可以直接：

```bash
docker pull docker.umami.is/umami-software/umami:latest
```

**要注意的**：

- 生产环境务必套一层反向代理 + HTTPS（Nginx / Caddy 都行），别裸奔 3000 端口
- 默认密码 `umami` 一定要改
- 数据库默认在 compose 里一起起了，记得给 Postgres 数据卷做备份

## 路线 B：零成本白嫖（Vercel + Neon）

没服务器也能跑。思路是：**代码放 Vercel 免费托管，数据库用 Neon 免费 Postgres**。两家免费层叠起来，个人站点的访问量基本够用。

### 第一步：建免费 Postgres 数据库

去 [Neon](https://neon.com/pricing) 注册（无需信用卡），建一个项目，拿到数据库连接串，形如：

```
postgresql://用户名:密码@ep-xxx.region.aws.neon.tech/neondb
```

Neon 免费层额度（核对 2026-12-20）：

- ✅ 每个项目 **1 GB 存储**
- ✅ 每月 **100 CU 小时** 计算额度
- ✅ 空闲 5 分钟后**自动暂停**（scale to zero，不耗额度）
- ✅ 无需信用卡、无时间限制

对 Umami 这种统计库来说，1 GB 能存很久的访问记录，空闲自动暂停又几乎不耗计算额度——个人博客完全够。

### 第二步：部署到 Vercel

1. Fork `umami-software/umami` 到自己的 GitHub
2. 在 [Vercel](https://vercel.com) 导入这个仓库
3. 配两个环境变量：
   - `DATABASE_URL`：第一步拿到的 Neon 连接串
   - `APP_SECRET`：随机字符串，用 `openssl rand -hex 32` 生成
4. 点 Deploy，等构建完成

部署好后打开 Vercel 给你的域名，同样的默认账号 `admin` / 密码 `umami`，登录后改密码，然后在设置里添加你的网站、把统计脚本贴到站点里就能收数据了。

**免费额度的真实边界**（这几条别忽略）：

- Neon 免费层是"每项目 1 GB"，访问量极大的站点会撑爆，那时该升级而不是硬薅
- Vercel 免费层有带宽和函数调用限制，个人站点够用，流量大了会收到超限提醒
- 免费政策是动态的——**今天这个组合能跑，不代表一年后还免费**，正式业务建议预留升级预算

## 和 Google Analytics 比，差在哪？

说实话几句：

- ✅ **隐私**：无 Cookie、不追踪个人，是 Umami 最大的优势，GA 做不到
- ✅ **数据自主**：自建时数据在自己库里，不用给第三方
- ✅ **轻量**：脚本小、页面干净
- ⚠️ **深度有限**：GA 的广告归因、受众画像、和 Google Ads 的联动，Umami 没有也不打算做
- ⚠️ **要自己维护**：自建路线得你自己管数据库、备份、升级

如果你要的是"有多少人看、从哪来、看了什么"，Umami 完全够；如果你要做投放归因和精细的用户画像，那不是它的活。

## 常见问题

**Umami 真的完全免费吗？**
软件本身 MIT 开源、免费。成本只在于你把它放哪——Docker 自建用现有服务器就是 0 元；Vercel + Neon 白嫖在免费额度内也是 0 元。超出免费额度或买付费托管才会花钱。

**需要备案吗？**
部署在境外（Vercel/Cloudflare）不需要国内备案；自建在国内服务器上则按服务器所在要求走。

**没有技术基础能搞吗？**
路线 B 全程网页点点点，按文档填两个环境变量即可，不用敲命令（除了生成 `APP_SECRET` 那一条）。路线 A 需要一点 Docker 基础。

**访客数据准确吗？**
任何统计工具都有广告拦截带来的漏计，Umami 也一样。它的价值在"趋势和来源"，不是精确到个位的绝对数字。

## 资源汇总

- Umami 官网：https://umami.is
- GitHub 仓库：https://github.com/umami-software/umami
- 官方安装文档：https://umami.is/docs
- Neon 免费额度：https://neon.com/pricing
- Vercel：https://vercel.com

## 总结

想自己掌握网站访问数据、又不想每月花钱，Umami 是当下最省心的选择：Docker 自建数据完全自主，Vercel + Neon 白嫖零成本起步。开始用它之前，记得免费政策会变，把上面几个官方入口收藏好，隔段时间回去确认一次。

有更好的零成本统计组合，欢迎留言告诉我。
