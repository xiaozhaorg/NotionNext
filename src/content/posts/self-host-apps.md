---
title: 自托管 22 个必备开源应用：告别订阅，拿回自己的数据
pubDatetime: "2026-07-21T00:00:00.000Z"
modDatetime: "2026-12-11T00:00:00.000Z"
description: 精选 22 个最值得自托管的开源应用，按笔记、网盘、影音、密码、自动化、监控、同步、协作、书签九大类，每个都给官网，讲清替代谁、解决什么问题。
author: 小吒
tags:
  - 免费工具
  - 开源
  - 教程
draft: false
sourceUrl: "https://xiaozha.org/article/self-host-apps"
ogImage: "/images/self-host-apps-real.webp"
coverAlt: "办公桌上笔记本电脑与数据图表的工作场景"
enSlug: "self-host-apps"
---

Netflix、Spotify、iCloud、Dropbox、1Password、Notion——随便挑几个加起来，一年就是上千块，数据还不在自己手里。

想省钱、又想把照片和密码攥在自己手上？自托管是另一条路：在自己机器上跑这些服务的开源替代品。

这篇按类别整理 22 个最值得装的，每个都给官网，说清它替代谁、适合什么场景。想找装在自己电脑上就能用的桌面软件，看姊妹篇《[那些免费又好用的软件](/article/free-software-collection/)》。

## 为什么要自托管？

- ✅ **省钱**：一台 2 核 8G 的小主机或 5 美元/月的 VPS，就能跑完这篇里所有应用
- ✅ **数据自主**：照片、笔记、密码在自己硬盘上，不用猜服务商有没有扫一眼
- ✅ **不会被下架**：服务说关就关，自托管的软件只要你自己维护就能一直跑
- ✅ 代价是时间：更新、备份、排错都得自己来；轻量用的话，每月花一两个小时维护就够

部署前建议先看《[Docker Compose 入门到实战](/article/docker-compose-tutorial/)》，下面的应用基本都能用它跑起来。

## 一、笔记 & 文档（替代 Evernote、OneNote、Notion）

### Joplin — 替代 Evernote / OneNote

- ✅ Markdown 笔记，端到端加密同步，桌面、手机、终端全平台都有
- ✅ 数据存在你自己定的位置（WebDAV、S3、本地），厂商倒闭笔记还在
- ✅ 官网：https://joplinapp.org

### Trilium — 替代 Notion / Obsidian

- ✅ 层级笔记，笔记之间能嵌入关系图，适合把大量资料结构化整理
- ✅ 现在由社区接手维护，叫 TriliumNext，本地优先、单文件部署
- ✅ 官网：https://triliumnext.org

### AppFlowy — 替代 Notion（团队 workspace）

- ✅ Notion 的开源平替，数据库 + 文档 + 看板，界面现代
- ✅ 本地优先，单人用桌面端就够；要团队同步再搭服务端
- ✅ 官网：https://www.appflowy.io

## 二、网盘 & 文件（替代 Dropbox、Google Drive）

### Nextcloud — 替代 Google Drive / iCloud

- ✅ 功能最全的自托管网盘：文件同步、共享链接、日历、联系人、在线文档，插件生态庞大
- ✅ 缺点是资源占用偏高，小机器上要注意
- ✅ 官网：https://nextcloud.com

### Seafile — 替代 Dropbox（性能优先）

- ✅ 同步速度快、历史版本做得干净，专注把文件同步这一件事做好
- ✅ 比 Nextcloud 轻，功能也少一些
- ✅ 官网：https://www.seafile.com

### FileBrowser — 轻量文件管理

- ✅ 一个 Web 界面管理服务器上的文件，上传下载、分享链接都有
- ✅ 极轻量，适合只想「用浏览器访问服务器文件」的场景
- ✅ 仓库：https://github.com/filebrowser/filebrowser

## 三、影音 & 媒体（替代 Netflix、Spotify、Google Photos）

### Jellyfin — 替代 Plex / Netflix

- ✅ 完全免费的家庭影音库，无账号要求，硬件转码开箱即用（Intel Quick Sync、NVIDIA NVENC）
- ✅ Plex 收费之后大部分人流都到这儿了；详细配置见《[Jellyfin 影音库搭建指南](/article/jellyfin-media-server/)》
- ✅ 官网：https://jellyfin.org

### Navidrome — 替代 Spotify

- ✅ Subsonic 兼容的音乐服务器，资源占用极小，界面清爽
- ✅ 把本地音乐库用手机随时听，客户端选择很多
- ✅ 官网：https://www.navidrome.org

### Immich — 替代 Google Photos

- ✅ AI 相册，人脸识别 + 自然语言搜图 + 手机自动备份，目前最像 Google Photos 的自托管方案
- ✅ 详细配置见《[Immich 自建相册](/article/immich-photo-backup/)》
- ✅ 官网：https://immich.app

### PhotoPrism — 相册管理（另一选择）

- ✅ AI 标签 + EXIF 元数据支持好，适合有大量 RAW 照片要归档的人
- ✅ 比 Immich 轻，但没有官方手机 App，主打「管理」而非「备份」
- ✅ 官网：https://photoprism.app

## 四、密码 & 安全（替代 1Password、LastPass）

### Vaultwarden — 替代 1Password / Bitwarden 云

- ✅ Bitwarden 服务端的 Rust 实现，兼容官方所有客户端，资源占用只有原版的几分之一
- ✅ 自托管里回报最快的一个：一台机器跑起来，全家的密码都归自己管；详细配置见《[Vaultwarden 自托管密码管理器](/article/bitwarden-self-host/)》
- ✅ 仓库：https://github.com/dani-garcia/vaultwarden

### Passbolt — 团队密码共享

- ✅ 面向团队的密码管理，带权限审计，用 OpenPGP 加密，每个人只解自己能看的那条
- ✅ 想要细粒度共享和权限控制时用它，个人用 Vaultwarden 更省事
- ✅ 官网：https://www.passbolt.com

## 五、自动化（替代 Zapier、IFTTT）

### n8n — 替代 Zapier

- ✅ 可视化工作流自动化，集成数百种服务，拖拖拽拽就能把任务串起来
- ✅ 没有按执行次数收费的天花板，瓶颈只是你自己的服务器
- ✅ 官网：https://n8n.io

### Node-RED — 替代 IFTTT（IoT / 硬件）

- ✅ 图形化流式编排，最初就是为连接物联网设备做的，MQTT、HTTP、GPIO 都能拉进来
- ✅ 比 IFTTT 更技术，但能力没有上限，做家庭自动化很趁手
- ✅ 官网：https://nodered.org

### Huginn — 替代 IFTTT（网页监测）

- ✅ 用「agent」盯住网页：监控 RSS、抓网站变化、查价格，然后发通知或触发请求
- ✅ 像是有编程脑子的 IFTTT，能把多个 agent 串成复杂的看门狗
- ✅ 仓库：https://github.com/huginn/huginn

## 六、监控 & 面板（替代 UptimeRobot、Datadog）

### Uptime Kuma — 替代 UptimeRobot

- ✅ 自托管可用性监控，界面漂亮，还能生成公开状态页
- ✅ 支持 HTTP、TCP、Ping、DNS 检测，通知渠道几十种，监控数量不限
- ✅ 仓库：https://github.com/louislam/uptime-kuma

### Grafana + Prometheus — 替代 Datadog 面板

- ✅ Prometheus 采集服务器、容器、应用的指标，Grafana 把它们画成面板并设置告警
- ✅ 两者搭配能替掉 Datadog 相当大一块功能；小机器可以先只装 Grafana
- ✅ Grafana 官网：https://grafana.com ／ Prometheus 官网：https://prometheus.io

## 七、文件同步（替代 Dropbox、群晖 Drive）

### Syncthing — 点到点同步

- ✅ 设备之间直接同步文件，没有中心服务器，传输全程加密
- ✅ 「让几个文件夹在我的几台机器上保持一致」这件事，它做得最纯粹
- ✅ 官网：https://syncthing.net

## 八、团队协作（替代 Slack、Notion、Confluence）

### Mattermost — 替代 Slack / Teams

- ✅ 自托管团队聊天，频道、私聊、话题、文件-sharing、插件生态齐全
- ✅ 团队版免费且不限人数，适合在意聊天记录存在哪里的团队
- ✅ 官网：https://mattermost.com

### Outline — 替代 Notion / Confluence（团队维基）

- ✅ 好看的团队知识库，支持实时协作编辑、嵌套集合、全文搜索
- ✅ 需要 PostgreSQL、Redis 和 S3 兼容存储，搭建比单机应用复杂
- ✅ 官网：https://www.getoutline.com

## 九、书签 & 稍后读（替代 Pocket）

### Linkwarden — 替代 Pocket / Raindrop.io

- ✅ 协作式书签管理，存链接时自动截图并保存全文快照，原网页挂了内容还在
- ✅ 有浏览器扩展和手机版网页端，集合分类、搜索、公开分享都支持
- ✅ 官网：https://linkwarden.app

### Wallabag — 稍后阅读

- ✅ 把文章存下来离线读，去除广告和干扰，支持标注、归档、打标签
- ✅ 自己托管一份，就不用把读过的东西交给稍后阅读服务
- ✅ 官网：https://wallabag.org

## 先装哪几个？

清单太长不知道从哪下手，按这个顺序来：

- ✅ **第一步**：Uptime Kuma（监控）+ Vaultwarden（密码）——单容器，装完立刻能用
- ✅ **第二步**：影音三件套 Jellyfin + Navidrome + Immich，替掉最贵的那几笔订阅
- ✅ **第三步**：换掉工作区——Nextcloud 管文件，Joplin 或 Trilium 管笔记
- ✅ 最后再上 n8n，等有数据流起来了，让它把一切串起来

一台 2 核 8G 的小主机或 5 美元/月的 VPS，跑完这份清单没问题。真正要投入的是你的时间，换回来的是 cancel 掉的订阅、留在自己硬件上的数据，和谁也拿不走的服务。

## 常见问题

### 自托管真的能省钱吗？

能，但省的是订阅费，花的是自己的时间。一台小主机或便宜 VPS 就能跑完这份清单，替掉好几笔按月付的服务；代价是更新、备份、排错都得自己来。

### 我没有公网 IP，还能自托管吗？

能。没有公网 IP 可以用内网穿透把服务暴露出去，不用在路由器上开放端口。具体做法见《[Cloudflare Tunnel 免费内网穿透](/article/cloudflare-tunnel/)》和《[Cloudflare 国内加速实战](/article/cloudflare-ip-optimization/)》。

### 需要很高配置的机器吗？

大多数应用 2 核 8G 足够，像 Navidrome、Uptime Kuma、Vaultwarden 这类占用很小。Nextcloud、Immich 这种功能全的会更吃资源，小机器上先挑一两个装，别一口气全上。

## 资源汇总

- Joplin：https://joplinapp.org
- Trilium（TriliumNext）：https://triliumnext.org
- AppFlowy：https://www.appflowy.io
- Nextcloud：https://nextcloud.com
- Seafile：https://www.seafile.com
- FileBrowser：https://github.com/filebrowser/filebrowser
- Jellyfin：https://jellyfin.org
- Navidrome：https://www.navidrome.org
- Immich：https://immich.app
- PhotoPrism：https://photoprism.app
- Vaultwarden：https://github.com/dani-garcia/vaultwarden
- Passbolt：https://www.passbolt.com
- n8n：https://n8n.io
- Node-RED：https://nodered.org
- Huginn：https://github.com/huginn/huginn
- Uptime Kuma：https://github.com/louislam/uptime-kuma
- Grafana：https://grafana.com
- Prometheus：https://prometheus.io
- Syncthing：https://syncthing.net
- Mattermost：https://mattermost.com
- Outline：https://www.getoutline.com
- Linkwarden：https://linkwarden.app
- Wallabag：https://wallabag.org

官网地址核对日期 2026-12-11。功能和更新会变，部署前以官网当前说明为准。

不用一次全装。先挑最想替掉的那笔订阅——比如每月都在交的网盘或密码管理器——装一个对应应用，用一周。顺手了，再上下一个。

觉得有用就转给同样在为订阅费纠结的朋友；你自己在用的好工具，欢迎留言补进这份清单。
