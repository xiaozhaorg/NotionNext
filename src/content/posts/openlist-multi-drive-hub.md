---
title: 网盘会员买了好几个，文件还是东一块西一块？用 OpenList 聚到一起
pubDatetime: "2026-12-20T11:00:00.000Z"
description: "OpenList 是 AList 的社区分叉，把 45 种网盘和存储聚成一个页面，支持在线预览、WebDAV、离线下载、多线程加速。这篇按官方 README 和文档讲清它是什么、和 AList 的关系、怎么部署、当前版本的坑在哪。"
author: 小吒
tags:
  - 工具
  - 开源
  - 网盘
draft: false
ogImage: "/images/openlist-multi-drive-hub-real.webp"
coverAlt: "多网盘聚合工具界面示意图，展示统一文件列表与多种网盘来源"
enSlug: "openlist-multi-drive-hub"
---

阿里云盘、百度网盘、OneDrive、夸克……你是不是也这样：会员开了好几个，文件还是东一份西一份。想找一部剧，得先想清楚它存在哪个盘里，再挨个打开 App 翻。

以前这类问题有个流行解法——用 AList 把各家网盘聚成一个页面。但 2025 年原项目出了信任危机，代码归属和商业化方向闹得人心惶惶，不少人开始找替代品。

最近有个项目叫 **OpenList**，就是那次危机里分出来的社区分支。我按官方 README 和文档把它的能力、部署方式和当前版本的坑过了一遍，这篇说清楚它到底能干什么、值不值得现在上。

## OpenList 是什么

一句话：**把 45 种网盘和存储服务聚成一个文件列表，在一个页面里浏览、预览、下载。**

项目在 GitHub 的 `OpenListTeam/OpenList`，是 AList 原作者之外的社区团队维护的分叉，官方定位是"社区驱动、长期治理、防御基于信任的开源攻击"。截至 2026-12-20 是 26,301 星、2,561 fork，AGPL-3.0 协议，Go 写的，最近一次提交就是 2026-12-20——非常活跃。[仓库地址](https://github.com/OpenListTeam/OpenList)

它和 AList 的关系：原项目 `AlistGo/alist` 在 2025 年经历信任危机后，社区另起炉灶做了这个分支，README 里专门感谢了原作者 Xhofe 和所有贡献者。所以它不是从零重写，是接着原项目的路往下走，功能基本对齐 AList，治理方式换成社区共治。

## 它能接哪些盘

官方 README 列了 45 个存储驱动（核对 2026-12-20），覆盖国内外主流：

- **国内网盘**：阿里云盘、百度网盘、夸克、UC、迅雷、123 盘、天翼云盘（189）、移动云盘（139）、115、蓝奏云、微信文件、钉钉文档、淘豆包等
- **海外网盘**：OneDrive / SharePoint（国际版、中国版、德美区）、Google Drive、Google Photos、Dropbox、Mega、MediaFire、Proton Drive、Yandex Disk、Terabox 等
- **通用协议**：本地存储、FTP / SFTP、SMB、WebDAV、S3、Azure Blob、阿里云 OSS、又拍云、Cloudreve
- **其他**：GitHub、Teambition、CNB、Telegram 驱动（Teldrive）等

完整清单见 [README 的 Features 段](https://github.com/OpenListTeam/OpenList#features)。注意：接盘靠的是各家官方 SDK/API，不破解、不抓取，项目免责声明里明确只做 HTTP 302 跳转和流量转发，不碰用户数据。

## 实际能做什么

不只是"列个文件"，官方列的能力挺全：

- **在线预览**：PDF、Markdown、代码、纯文本、图片画廊模式、音视频（带字幕和歌词）、Office 文档（docx/pptx/xlsx）、README 渲染
- **下载加速**：单线程下载/播放可多线程加速；支持离线下载（aria2）；支持文件/文件夹打包下载
- **文件管理**：网页上传（可开放给访客）、删除、建文件夹、重命名、移动、复制；两个存储之间直接复制文件
- **分享与访问**：文件直链、永久链接复制、密码保护和路由鉴权、暗色模式、多语言
- **部署灵活**：Docker、一键脚本、手动二进制、Cloudflare Workers 反代、WebDAV 挂载

对家里有 NAS、或者手里有好几个网盘会员的人来说，它解决的就是"入口统一"这一件事——不用再记哪个文件在哪个盘。

## 怎么部署

官方给了几种方式，挑常用的说（命令来自官方文档，核对 2026-12-20）。

**Docker 部署**（默认端口 5244）：

```bash
docker run -d --restart=unless-stopped -v /etc/openlist:/opt/openlist/data -p 5244:5244 -e PUID=0 -e PGID=0 -e UMASK=022 --name="openlist" openlistteam/openlist:latest
```

**Linux 一键脚本**（仅 amd64/arm64）：

```bash
curl -fsSL "https://docs.openlist.team/v3.sh" -o v3.sh && bash v3.sh
```

跑起来后访问 `http://你的IP:5244`，管理员信息用命令查（版本不同命令不一样，见下方坑点）。

完整安装文档（Docker Compose、手动部署、1Panel、反向代理）在 [官方文档站](https://doc.oplist.org/guide/installation)，中文镜像是 [doc.oplist.org.cn](https://doc.oplist.org.cn)。

## 当前版本的几个坑

这部分官方文档自己标了，写清楚免得你踩：

1. **官方 Docker 镜像尚未正式发布**。文档原文写着"OpenList 官方 Docker 镜像尚未发布，`latest` 标签暂未上线"——上面那条 `latest` 命令是按文档给的，实际能不能拉到，以 [Docker Hub tags](https://hub.docker.com/r/openlistteam/openlist/tags) 当前状态为准。
2. **管理员密码查看方式分版本**。低于 v3.25.0 用 `docker exec -it openlist ./openlist admin`；v3.25.0 以上密码改成 hash 存储，无法反算，只能用 `admin random` 随机生成或 `admin set 密码` 手动设置。
3. **AGPL-3.0 协议**。个人和家庭自用作弊不了——AGPL 要求对外提供网络服务时开源源码。自己家里用没问题，别拿它直接做闭源商用服务。
4. **接盘有账号风险**。项目免责声明明说：账号被封、下载限速等风险由使用者自负。聚合的是正规 API，但各家平台对第三方客户端的态度不一样，自己掂量。

## 资源汇总

- OpenList 官网文档：https://doc.oplist.org
- 中文文档镜像：https://doc.oplist.org.cn
- GitHub 仓库：https://github.com/OpenListTeam/OpenList
- Docker Hub：https://hub.docker.com/r/openlistteam/openlist/tags
- 在线演示：https://demo.oplist.org （国内 https://demo.oplist.org.cn）
- 社区讨论：https://github.com/OpenListTeam/OpenList/discussions
- 原项目 AList：https://github.com/AlistGo/alist

## 常见问题

### OpenList 和 AList 有什么区别？

OpenList 是 AList 在 2025 年信任危机后分出的社区分支，功能基本对齐，区别在治理方式——社区共治、代码和决策透明。它沿用并感谢原项目，不是完全独立的重写。

### OpenList 免费吗？

免费且开源（AGPL-3.0）。官方声明文档和 API 服务依赖 Cloudflare 的公益资源，目前没有付费计划或商业部署，现有功能不收费。

### 接网盘会不会被封号？

项目只调用各家官方 SDK/API、只做跳转和转发，不破解不抓取。但各平台对第三方客户端的政策不同，账号被封或限速的风险由使用者自负，这点官方免责声明里写得很清楚。

---

还在几个网盘之间来回翻？用 OpenList 把 45 种存储聚成一个入口，找文件不用再猜在哪个盘。觉得有用点个赞，评论区说说你最想接哪个盘。
