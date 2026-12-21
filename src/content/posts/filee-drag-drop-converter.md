---
title: Filee：不用装 Office，也不用上传文件，拖一下转完 270 种格式
pubDatetime: "2026-12-22T00:00:00.000Z"
description: 一张 HEIC 想转 JPG，传在线站心里没底，装 LibreOffice 又太重。Filee 按住 Ctrl 拖到光标旁的圆环上松手就转完，全在本机。记下怎么装、哪几个功能值得反复用、以及 Win10 和 Wayland 上会碰到的坑。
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

有张 HEIC 照片要转 JPG，我第一反应是搜个在线转换站。传上去，等，再下回来。

换成合同或者内部表格，这步就卡住了——不敢传。

想找本地工具吧，装 LibreOffice 太重，专门的转换器又往往只管一类：图片一套，PDF 一套，视频一套。

Filee 解决的是这个。它不开窗口。按住 `Ctrl`（Mac 上是 `Option`），拖着文件走，光标旁边弹一个圆环，上面只列这类文件能转的格式。拖图片不会给你塞个「转 Word」。松在 PNG 上就开始转，结果默认放在原文件旁边。

我第一次用愣了一下，因为整个过程里没有「打开软件」这一步。从浏览器里也能直接拖——看到一张图、一个下载链接，按住键拖出来就转，链接连浏览器登录态都不带。

## 装

Windows 一行命令：

```powershell
winget install KnifeLemon.Filee
```

不想敲命令就去 [Releases](https://github.com/KnifeLemon/Filee/releases/latest) 下安装包，或者 Microsoft Store 搜 Filee。Linux（Ubuntu 22.04+）解压跑 `./install.sh`，不用 root，得有 Python 3。

macOS 13+ 也有包，但还是预览版，没做公证，第一次开要去「系统设置 → 隐私与安全性 → 仍要打开」点一下。Mac 用户我建议先观望。

## 我会反复用的两处

**Clean 打码。** 截图里带邮箱、电话、卡号，发之前用它涂掉，顺手清元数据，文字识别也是本地跑的。这个比格式转换本身还实用。

**预设和命令行。** 质量、尺寸、DPI、PDF 压缩这些能存成预设，也有别人分享的[预设库](https://filee.sh/presets)。要批量就直接用附带的 `filee` 命令：

```powershell
filee convert *.png --to webp --quality 80 -o converted
filee watch D:\Inbox --to pdf --move-originals
```

后面那条是盯着文件夹，丢进去自动转。

RAW 冲洗、给 PDF 盖手写签名、圆环按 Tab 翻面这些也都有，各有所长，用得上的自己翻文档就行。

## 不联网的边界，和几个坑

README 的隐私政策写得算坦白：转换全在本机，不收集使用数据，不发遥测。会联网的只有几件事——开机问 GitHub 有没有新版（设置里能关）、你点更新时下安装包、按需下引擎、打开预设库、以及下载你从浏览器拖进来的链接。日常转换这一下是彻底离线的。

格式数 README 写 270 种，仓库简介写 300+，两处对不上，以 README 为准。图片、PDF、Word、Excel、PPT、HWP、电子书、压缩包这些都不用额外装 Office 或 LibreOffice；少数带引擎标记的格式会按需下 Ghostscript、Pandoc、FFmpeg 之类的开源引擎，不点不下载。

老版 Win10 上，如果 CPU 支持 CET 又长期没打补丁，装完双击可能毫无反应。装最新的 Windows 累积更新基本就解决了；实在不能更，README 给了关掉 `Filee.exe` 填充保护的两条 PowerShell 命令。Linux 用 Wayland 的话拖拽手势不工作，得走拖放区或右键菜单，手势要 X11。

项目 2026-09 才建，38,210 星（2026-12-22 查的），还有 165 个未关闭 Issue，冷门格式翻车不奇怪。

## FAQ

### 真的不上传吗？

README 原话是「Filee converts files on your own computer and never uploads them」。转换不联网，上面列的那些是主动触发的动作。

### 不用装 Office？

图片、PDF、Word、Excel、PPT、HWP、电子书、压缩包都不用。个别标了引擎标记的格式需要额外下载对应开源引擎。

## 入口

- 官网：https://filee.sh
- 仓库：https://github.com/KnifeLemon/Filee
- 下载：https://github.com/KnifeLemon/Filee/releases/latest
- 命令行：https://filee.sh/cli/
- 预设库：https://filee.sh/presets
- 引擎清单：https://github.com/KnifeLemon/Filee/blob/main/docs/ENGINES.md
