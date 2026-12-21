---
title: 转个格式还要上传到网站、装一堆软件？Filee 拖一下就完事
pubDatetime: "2026-12-22T00:00:00.000Z"
description: Filee 是免费开源的离线文件转换器，按住 Ctrl 拖动文件到光标处弹出的格式环上松手就转完，支持图片、PDF、Office、HWP、电子书、压缩包、视频音频等 270 种格式，不用装 Office，也不上传文件。这篇讲清怎么装、怎么拖、哪些格式要额外引擎。
author: 小吒
tags:
  - 开源工具
  - 格式转换
  - 效率工具
  - Windows
  - Linux
draft: false
sourceUrl: "https://xiaozha.org/article/filee-drag-drop-converter"
ogImage: "/images/filee-drag-drop-converter-real.webp"
coverAlt: "Filee 拖拽文件格式转换示意图"
enSlug: "filee-drag-drop-converter"
---

转个 HEIC 图片，还得找个在线网站，先上传、再下载？

合同和内部文档不敢往第三方网站传，只好像求人一样装个 Office 或 LibreOffice？

PDF 压缩、视频转 GIF、电子书换格式，一个需求装一个软件，桌面都放不下了？

而且每次都得：打开软件 ↓ 点「添加文件」↓ 找格式 ↓ 选输出目录 ↓ 点开始。

**Filee 把这套动作压成了一步：按住 Ctrl，把文件拖到光标边弹出的圆环上，松在目标格式上，完事。**

## 一、它到底怎么干活

Filee 是免费开源的文件转换器，MIT 协议，GitHub 上 38,210 星（核对 2026-12-22，[仓库](https://github.com/KnifeLemon/Filee)）。

它不开窗口。按住 `Ctrl`（macOS 上是 `Option`），拖动任意文件，光标旁边会弹出一个「甜甜圈」格式环，只显示**适合这类文件的格式**。把文件丢到 PNG、PDF 或 WebP 上，转换直接开始，结果默认存在原文件旁边。

✅ **不上传**：转换全在你电脑上跑，文件不离开本机。

✅ **不用装 Office**：README 写明图片、PDF、Word、Excel、PowerPoint、HWP、电子书、压缩包、字体、CAD、3D 模型和地理数据都能直接转，不需要 Microsoft Office、Hancom Office 或 LibreOffice。

✅ **格式数量**：README 写 270 种格式，仓库简介写 300+ 种（两处口径略有差异，以 README 为准）。

✅ **只显示能用的格式**：拖图片不会出现「转 Word」，免去在一长串格式里翻找。

## 二、怎么装

最直接的是去 [GitHub Releases](https://github.com/KnifeLemon/Filee/releases/latest) 下对应系统的包。Windows 用 WinGet 一行命令最省事：

```powershell
winget install KnifeLemon.Filee
```

- ✅ **Windows 10/11**：跑 `Filee-<version>-win-Setup.exe`，或者解压 `win-Portable.zip` 直接运行 `Filee.exe`。ARM 处理器要选 `win-arm64` 包，原生运行不走模拟。安装程序还能顺手加资源管理器右键菜单、开机自启和 `filee` 命令。
- ✅ **Linux x64/ARM64**（Ubuntu 22.04+）：解压后运行 `./install.sh`，不需要 root，需要 Python 3。
- ✅ **macOS 13+（预览版）**：解压后跑 `./install.sh`，或打开 `.dmg` 拖进「应用程序」。

装完记一下顺序：

**按住 Ctrl ↓ 拖动文件 ↓ 在圆环上选格式 ↓ 松手，结果落在原文件旁边**

## 三、除了拖拽，还有这些爽点

✅ **直接从浏览器拖**：Chrome、Edge、Firefox、Safari 里的图片、文件链接、下载项，照样按住键拖出来转。链接会直接下载，不带浏览器登录态。

✅ **按文件类型配工具栏**：质量、尺寸、DPI、PDF 页码与压缩、视频音频参数、输出目录和文件名，都能做成预设，还能装别人分享的预设库（[filee.sh/presets](https://filee.sh/presets)）。

✅ **圆环翻面**：格式环打开时按 `Tab` 或滚鼠标滚轮，翻到不常用的格式和工具。

✅ **转之前先修**：裁切图片、冲洗相机 RAW（白平衡、曝光、阴影，前后对比），Clean 功能能给邮箱、电话、卡号打码并清除元数据，文字识别也在本地跑。

✅ **PDF 签名**：画一个、打一行或拍一张签名，盖到 PDF 副本上（这是图片签名，不是带证书的数字签名）。

✅ **批量和自动化**：多文件并行转换，多步路线自动找（比如 HWP → HWPX → DOCX）；还支持监控文件夹，丢进去就自动转。

✅ **命令行**：安装时附带 `filee` 命令，和软件共用同一套引擎与预设：

```powershell
filee convert photo.heic --to jpg
filee convert *.png --to webp --quality 80 -o converted
filee watch D:\Inbox --to pdf --move-originals
```

## 四、不上传，具体不联网做什么

README 的隐私政策写得挺坦白：转换在本地，不收集使用数据，也不发遥测。

它会联网的情况只有几种：启动后问 GitHub 有没有新版本（可在「设置 → 关于」里关掉自动检查）、你点更新时下载安装包、按需下载你选的转换引擎和 OCR 语言、打开预设库时加载列表、以及下载你从浏览器拖进来的链接。

换句话说，**日常转换这件事，本身完全离线**。

## 五、几个要先知道的限制

- **部分格式要额外引擎**：带标记的格式需要按需下载 Ghostscript、LibreOffice、Pandoc、calibre 或 FFmpeg，不点不下载，详见[引擎说明](https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md)。
- **macOS 还是预览版**：包未公证，首次启动要去「系统设置 → 隐私与安全性 → 仍要打开」放行；功能完整度也以 Windows/Linux 为主。
- **Wayland 下不能用拖拽手势**：Linux 拖拽手势需要 X11，Wayland 下改用拖放区和文件管理器右键菜单。
- **老版 Win10 可能点了没反应**：处理器支持 CET 且系统久未更新时，Filee 和安装程序会直接退出。装最新 Windows 累积更新可解；实在不能更新，README 给了针对 `Filee.exe` / `filee-cli.exe` 的两条 PowerShell 命令。
- **还比较年轻**：仓库 2026-09-29 创建，目前 165 个未关闭 Issue，遇到边缘格式失败不奇怪。

## FAQ

### Filee 真的完全免费吗？

免费开源，MIT 协议，没有会员或次数限制。作者接受赞助，但不影响功能。

### 转换时文件会上传吗？

不会。README 明确写「Filee converts files on your own computer and never uploads them」，也不发遥测。联网只用于更新检查、按需下载引擎和预设库等明确场景。

### 不用装 Office 是真的吗？

README 写明常见图片、PDF、Word、Excel、PowerPoint、HWP、电子书、压缩包等无需 Office / Hancom Office / LibreOffice。少数标注了引擎标记的格式，需要额外下载对应开源引擎。

### 支持 Mac 吗？

支持 macOS 13+，但仍是预览版、未公证，首次启动需手动放行；`filee` 命令由 `install.sh` 安装。

### WebP、HEIC、GIF 这些常见格式呢？

图片转换是它的强项，README 里 HEIC → JPG、PNG → WebP 都是官方示例命令；视频转 GIF 内置预设为 12 fps、宽度上限 480 px，可在预设编辑器里改播放速度。

## 资源汇总

- ✅ 官方网站：https://filee.sh
- ✅ GitHub 仓库：https://github.com/KnifeLemon/Filee
- ✅ 下载安装：https://github.com/KnifeLemon/Filee/releases/latest
- ✅ 命令行用法：https://filee.sh/cli/
- ✅ 预设库：https://filee.sh/presets
- ✅ 引擎说明：https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md
- ✅ 隐私政策：https://github.com/KnifeLemon/Filee#privacy-policy

*本文数据核对于 2026-12-22，来自 Filee 官方 README、仓库页面与 GitHub API。*

一个不上传、不用装 Office、拖一下就转完的转换器，值得占个桌面图标。你现在转格式用哪套工具，评论区聊聊；也欢迎关注频道，后面继续拆好用的开源软件。
