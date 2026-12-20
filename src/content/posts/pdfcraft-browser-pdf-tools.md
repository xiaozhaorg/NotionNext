---
title: PDF 要压缩要合并，却不敢传到陌生网站？PDFCraft 在你浏览器里全干完
pubDatetime: "2026-12-20T15:00:00.000Z"
description: "PDFCraft 是一个纯浏览器运行的 PDF 工具箱，用 WebAssembly 在本地处理文件，文档不上传服务器。这篇按官方 README 讲清它能干什么、怎么在线用、怎么 Docker 自建或部署到静态托管，以及协议和工具数量的真实口径。"
author: 小吒
tags:
  - 工具
  - 开源
  - PDF
draft: false
ogImage: "/images/pdfcraft-browser-pdf-tools-real.webp"
coverAlt: "浏览器端 PDF 工具箱界面示意图，展示本地处理文件不上传服务器"
enSlug: "pdfcraft-browser-pdf-tools"
---

合同、身份证扫描件、财务报表要压缩一下，你敢传到网上那些免费 PDF 站吗？
传上去之前有没有想过——文件存在人家服务器多久？会不会被拿去训练？
想找个能信的，要么收费，要么功能七零八落？

这篇一次讲透。用 **PDFCraft**，一个纯浏览器跑的 PDF 工具箱，文件全程在你自己的电脑里处理，一个字节都不上传。合并、拆分、压缩、转换、加密，几十种操作一个页面搞定。

整条链路：**打开网页 → 选工具 → 拖进文件 → 本地处理完下载**。不用注册，不用装软件，不用传服务器。想自己搭一份，后面也有 Docker 和静态托管的方案。

## PDFCraft 是什么

一句话：**一个在浏览器里用 WebAssembly 处理 PDF 的开源工具箱，文件不离开你的设备。**

项目在 GitHub 的 `PDFCraftTool/pdfcraft`。截至 2026-12-20 是 10,024 星、2,165 fork，TypeScript 写的，AGPL-3.0 协议，最近一次提交 2026-12-16。[仓库地址](https://github.com/PDFCraftTool/pdfcraft) · [在线使用](https://pdfcraft.devtoolcafe.com)

它的核心卖点是**隐私**：所有处理都在浏览器端用 WebAssembly 完成，官方明确写"文件永不离开你的设备"。和那些要把文档传到服务器再返回的在线工具，根本区别就在这。

技术栈是 Next.js 15 + React 19 + TypeScript + Tailwind 4，PDF 处理靠 PDF.js、pdf-lib 和 PyMuPDF（WASM 版），界面做得像本地 App 一样顺。

## 能干什么

工具很多，按官方 README 的分类挑常用的说：

- **整理与编辑**：合并、拆分、旋转、裁剪、插入/删除/重排页面、添加书签、加水印
- **格式转换**：PDF 转 Word / Excel / PPT / 图片，图片转 PDF，PDF 转 PDF/A，提取图片和表格
- **优化与修复**：压缩、修复损坏文件、线性化、栅格化、统一页面尺寸
- **安全**：加密、解密、去密码、清除元数据、去除隐藏数据、改权限
- **其他**：去水印、加页码、页面编号、工作流编辑器（Workflow Editor）

还有个贴心细节：标准角度旋转会保留表单字段、书签、内部链接、附件和元数据——很多工具一旋转就把这些弄丢了。

**关于工具数量**，两个官方口径不一致，如实说：仓库描述写"90+ tools"，README 正文写"80+ tools"。具体多少，以仓库和网站当前实际页面为准，我就不替它选一个数字了。

## 怎么用

**最快：直接用在线版**

打开[官网](https://pdfcraft.devtoolcafe.com)，选工具、拖文件、处理、下载。支持中文、英文、日文、韩文等 8 种语言，进 `/zh` 就是中文界面。因为全在浏览器本地处理，官方站用着也不涉及上传。

**自己搭：Docker**（镜像来自 GHCR，命令来自官方 README，核对 2026-12-20）：

```bash
docker pull ghcr.io/pdfcrafttool/pdfcraft:latest
docker run -d -p 8080:80 --name pdfcraft ghcr.io/pdfcrafttool/pdfcraft:latest
```

打开 `http://localhost:8080` 就能用。镜像有 `latest`、版本号（`v1.0.0`）、commit（`sha-abc1234`）几种标签。

**从源码搭 Docker Compose**：

```bash
git clone https://github.com/PDFCraftTool/pdfcraft.git
cd pdfcraft
docker compose --profile prod up --build
```

生产模式是静态构建 + Nginx，跑在 `http://localhost:8080`。

**部署到静态托管**：项目是静态导出（`output: 'export'`），构建产物在 `out` 目录，能丢给任何静态托管：

```bash
npm run build
```

然后按平台选：Vercel（`vercel --prod`）、Netlify（`netlify deploy --prod --dir=out`）、Cloudflare Pages（`wrangler pages deploy out`）、GitHub Pages（推 main 分支走 Actions）。本地开发跑 `npm run dev`，访问 `http://localhost:3000`。

要部署在子路径（比如 `https://你的域名/pdfcraft/`），构建时加 `BASE_PATH=/pdfcraft` 参数——静态导出必须构建期指定，运行时改不了。

## 几个要注意的地方

1. **AGPL-3.0 协议**。个人用、内部用没问题，但如果你把它改了之后对外提供网络服务，AGPL 要求你开源改动后的源码。商用前想清楚。
2. **大文件吃浏览器内存**。全在浏览器里处理，超大 PDF 会很吃内存，浏览器标签页可能卡甚至崩。几十 MB 的日常文档没问题，几百 MB 的扫描件量力而行。
3. **WASM 文件要正确配置**。自己部署时，服务器必须给 `.wasm` 文件返回正确的 MIME 类型（`application/wasm`），否则功能跑不起来。官方的各平台部署文件已经配好了，照抄就行。
4. **别和另一个 PDFCraft 搞混**。GitHub 上还有个 `storytold/pdfcraft`，是 Rust 写的 PDF 阅读器，完全不是一回事。这篇讲的是 `PDFCraftTool/pdfcraft` 这个浏览器工具箱。
5. **姊妹项目 LibrePDF**：想要桌面版、离线 AI、工作流，可以看 [PDFCraftTool/LibrePDF](https://github.com/PDFCraftTool/LibrePDF)，Apache-2.0 协议。

## 资源汇总

- 在线使用：https://pdfcraft.devtoolcafe.com
- GitHub 仓库：https://github.com/PDFCraftTool/pdfcraft
- Docker 镜像：https://github.com/PDFCraftTool/pdfcraft/pkgs/container/pdfcraft
- 部署文档：https://github.com/PDFCraftTool/pdfcraft/blob/main/DEPLOYMENT.md
- 桌面版 LibrePDF：https://github.com/PDFCraftTool/LibrePDF
- 灵感来源 BentoPDF：https://github.com/alam00000/bentopdf

## 常见问题

### 真的不上传文件吗？

官方 README 明确写所有处理在浏览器端用 WebAssembly 完成，不上传服务器。自己部署一份的话，代码在你自己的托管上，更可控。敏感文档建议还是自己搭一份用。

### 免费吗？

开源免费（AGPL-3.0）。在线版免费用，自建server 的成本自己出。

### 支持中文吗？

支持。官方列了英、西、法、德、葡、日、韩、中 8 种语言，进 `/zh` 路径就是中文界面。

### 手机能用吗？

网页版响应式设计，手机浏览器能打开。但 PDF 处理吃性能，复杂操作还是电脑端更稳。

---

PDF 处理不想再传到陌生网站？用 PDFCraft 在自己浏览器里全干完，文件一个字节都不出门。觉得有用点个赞，评论区说说你最常用哪个 PDF 工具。
