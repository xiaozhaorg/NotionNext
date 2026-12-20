---
title: 转个格式、算个哈希还要开网站找？这个开源工具箱一次装齐
pubDatetime: "2026-12-20T10:00:00.000Z"
description: "IT-Tools 是 CorentinTh 开源的在线工具箱，86 个工具分 10 类，编码转换、加密哈希、正则测试、JSON 处理、网络计算都有，官网直接能用的是 it-tools.tech，也能 Docker 一行自建。这篇按官方仓库讲清它有哪些工具、怎么部署、免费自建的边界在哪。"
author: 小吒
tags:
  - 工具
  - 开源
  - 效率
draft: false
ogImage: "/images/it-tools-dev-toolbox-real.webp"
coverAlt: "在线开发者工具箱界面示意图，展示分类导航与多种实用工具"
enSlug: "it-tools-dev-toolbox"
---

转个 Base64、算个 MD5、格式化一下 JSON，你是不是也这样：先搜"在线工具"，点进一个满是广告的站，找个输入框还要先关掉三个弹窗？

更烦的是这类工具站，你永远记不住上次用的是哪个域名。下次要用，重新搜一遍，又是一堆陌生网站。有的还偷偷把你的数据传到服务器——一段密钥、一个 token，你敢往里贴吗？

最近整理到一个开源项目 **IT-Tools**，把 86 个常用小工具装进一个页面，分类清楚、纯前端运行、数据不出浏览器。官网直接能用，也能自己一行 Docker 部署。我按官方仓库把它的工具和部署方式过了一遍，这篇说清楚它到底装了什么、怎么自建、边界在哪。

## IT-Tools 是什么

一句话：**一个给开发者和 IT 从业者的在线工具箱，86 个工具按 10 类分组，全部在浏览器本地运行。**

项目在 GitHub 的 `CorentinTh/it-tools`，截至 2026-12-20 是 41,532 星、5,651 fork，GPL-3.0 协议，用 Vue 写的，最近一次提交是 2026-12-19——是个持续在更新的活跃项目。[仓库地址](https://github.com/CorentinTh/it-tools)

官网是 [it-tools.tech](https://it-tools.tech)，打开就能用，不用注册、不用登录。它用 Vercel 持续部署，页面干净，没有那些烦人的广告位。

关键是**纯前端**：绝大多数工具在本地浏览器里算，你贴进去的文本、密码、密钥不会上传到服务器。这点对处理敏感数据很重要。

## 它装了哪些工具

按官方源码 `src/tools/index.ts` 的分类（核对 2026-12-20，当前 main 分支 86 个工具、10 类），挑几类常用的说：

- **Crypto 加密（11 个）**：文本哈希（MD5/SHA 系列）、HMAC 生成、bcrypt、RSA 密钥对、JWT 解析、BIP39 助记词、OTP 验证码生成校验
- **Converter 转换（20 个）**：Base64 文件/字符串互转、各进制转换、大小写转换、颜色转换、时间戳转换、罗马数字、温度单位、JSON/YAML/TOML/CSV 互转
- **Web 网页（16 个）**：HTML 实体转义、User-Agent 解析、HTTP 状态码速查、meta 标签生成、MIME 类型查询、Slug 生成、Markdown 转 HTML
- **Development 开发（14 个）**：JSON 查看/压缩/转 CSV、SQL 美化、正则测试与备忘、Git 命令备忘、crontab 生成、Docker run 转 Compose、chmod 权限计算
- **Network 网络（6 个）**：IPv4 子网计算、IPv4 地址转换与范围展开、IPv6 ULA 生成、MAC 地址生成与查询
- **Text 文本（7 个）**：Lorem Ipsum 生成、文本统计、文本对比、Emoji 选择、字符串混淆、ASCII 字符画
- **Images and videos 图像（4 个）**：二维码生成、WiFi 二维码、SVG 占位图、摄像头录制
- **Math / Measurement / Data**：数学表达式计算、百分比/ETA 计算、秒表、基准测试、手机号与 IBAN 解析

完整清单在 [项目仓库](https://github.com/CorentinTh/it-tools) 的 `src/tools/index.ts`。工具数量随版本增加，以仓库当前源码为准。

## 为什么值得自己部署一个

官网能用，为什么还要自建？三个理由：

1. **数据完全不出内网**。虽然官网是纯前端，但自己部署你能彻底掌控——处理公司内部的密钥、客户数据、token，不用信任任何第三方站点。
2. **断网也能用**。装在 NAS 或内网服务器上，局域网里随时访问，不依赖外网和 Vercel 的可用性。
3. **可以自己加工具**。项目提供了 `pnpm run script:create:tool` 脚本，生成新工具的骨架，把自己的常用操作也塞进去。

对有 NAS、有 homelab 的人来说，这就是那种"装上以后再也不用搜在线工具"的基础设施。

## 怎么部署

官方 README 给了几种方式，最简单的是 Docker 一行命令（核对 2026-12-20）：

**从 Docker Hub 拉取**：

```bash
docker run -d --name it-tools --restart unless-stopped -p 8080:80 corentinth/it-tools:latest
```

**从 GitHub Packages 拉取**：

```bash
docker run -d --name it-tools --restart unless-stopped -p 8080:80 ghcr.io/corentinth/it-tools:latest
```

跑起来后访问 `http://你的IP:8080` 就能用。想换端口，改 `-p` 前面的数字（比如 `-p 9000:80`）。

其他部署方式官方也列了：[Cloudron](https://www.cloudron.io/store/tech.ittools.cloudron.html)、[Tipi](https://www.runtipi.io/docs/apps-available)、[Unraid](https://unraid.net/community/apps?q=it-tools)，有对应平台的可直接用应用商店装。

想从源码自己编译，仓库里的步骤是 `pnpm install` → `pnpm dev`（开发）/ `pnpm build`（生产），需要 Node 环境和 pnpm。

## 几点说明

- **工具数量会变**：本文写的 86 个是 2026-12-20 源码 main 分支的统计，官网宣传的"100+"包含规划中的工具，实际以你看到的为准。
- **GPL-3.0 协议**：个人和企业内部用没问题；如果你把它改造后对外提供服务，注意协议要求开源衍生代码。
- **不是所有工具都纯本地**：绝大多数在浏览器算，但少数涉及第三方查询的（如 MAC 地址查询）可能联网，处理敏感数据前留意一下。

## 资源汇总

- IT-Tools 官网：https://it-tools.tech
- GitHub 仓库：https://github.com/CorentinTh/it-tools
- Docker Hub 镜像：https://hub.docker.com/r/corentinth/it-tools
- 功能需求与反馈：https://github.com/CorentinTh/it-tools/issues
- 作者个人站：https://corentin.tech

## 常见问题

### IT-Tools 的数据会上传到服务器吗？

绝大多数工具在浏览器本地运行，你输入的文本、密码不会上传。少数涉及在线查询的工具（如 MAC 地址查询）会联网，敏感数据建议用自建版本并确认具体工具的行为。

### IT-Tools 免费吗？

免费且开源（GPL-3.0）。官网直接用不收费，自己 Docker 部署也不收费，只是消耗你自己的机器资源。

### 和在线工具站比，自建的优势在哪？

主要是数据掌控和可用性。自建版本部署在内网，数据不出网，断网照样用，也不用担心第三方站点关停或加广告。

---

还在为每个小操作搜网站、关弹窗？把 IT-Tools 装进 NAS，86 个工具一次配齐，用完再也不用找。觉得有用点个赞，评论区说说你最常用哪个工具。
