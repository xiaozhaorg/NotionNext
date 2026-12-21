---
title: 截个图还要开 OCR、贴图、录屏好几个软件？Snow Shot 一个搞定
pubDatetime: "2026-12-22T00:00:00.000Z"
description: Snow Shot 是免费开源的截图录屏工具，适用于 Windows 和 macOS，把滚动长截图、标注、本地 OCR 取字、贴图置顶、录屏和 MCP 集成塞进一个软件。这篇讲清它能替掉哪些工具、Windows 和 Mac 怎么装、完整版和 Mini 怎么选。
author: 小吒
tags:
  - 开源工具
  - 截图
  - 效率工具
  - Windows
  - macOS
draft: false
sourceUrl: "https://xiaozha.org/article/snow-shot-screenshot-tool"
ogImage: "/images/snow-shot-screenshot-tool-real.webp"
coverAlt: "Snow Shot 截图与标注工具界面示意图"
enSlug: "snow-shot-screenshot-tool"
---

截图本身不麻烦，麻烦的是截完之后。

想取里面的字，开一个 OCR 工具。想把参考资料钉在屏幕边上对照着写，再开个贴图工具。想录一遍操作给人看，又得开录屏。

最别扭的是有些图不方便传云端——带聊天记录、带后台数据，交给在线识别心里没底。

Snow Shot 把这些塞进了一个免费开源软件里，Windows 和 macOS 都能用，GitHub 上 9,088 星（2026-12-22 查的，[仓库](https://github.com/mg-chao/snow-shot)），GPL-3.0-or-later。我用下来最看重的就两件事：**OCR 在本地跑**，以及**能把图钉在别的窗口上面**。其他花活不少，但这两件已经值回票价。

## 取字和贴图，是我真正会用上的

框一块区域，直接识别文字，不用过任何服务器。翻译、表格识别、AI 转换这些也算在线服务，不开就不联网，心里有数。

贴图更顺手。把图片或者剪贴板里的东西钉在屏幕最上层，边看边写，完了还能整理、恢复。对着一份文档敲代码的时候，比来回切窗口省事太多。

剩下的也都做进去了：区域、窗口、整屏、延时、滚动长截图；箭头、高亮、模糊、序号标注；录屏带系统音或麦克风，能直接出 GIF、APNG、WebP；还能按需开 MCP，让兼容的 AI 客户端调它的工具。功能清单挺长，不一条条念了。

## 装完先设一个键

WinGet 一行：

```powershell
winget install --exact --id mg-chao.snow-shot --source winget
```

Scoop 用户走 `scoop bucket add extras` 再 `scoop install extras/snowshot`；Mac（macOS 15+）用 `brew install --cask mg-chao/tap/snow-shot`，或者直接去 [Releases](https://github.com/mg-chao/snow-shot/releases) 下 DMG / 安装包。

装完第一件事不是截，是进「全局快捷键」给截图绑个键。之后就是：**按键 ↓ 框选 ↓ 标注或取字 ↓ 复制、保存、钉住**。

## 完整版还是 Mini

官方发两个包，别下错。

完整版功能全，离线安装包自带默认 OCR 资源，装完就能用。Mini 只留截图、标注、贴图、录屏和手动文字识别，OCR 模型按需下，砍掉了二维码、表格、Markdown/HTML/LaTeX、翻译和 API 配置；而且文字识别按钮默认藏起来，贴图自动识别默认关着。Mini 只支持 Windows 和 Apple Silicon Mac。

拿不准就下完整版，省得回头再换。

## 几个说实话的地方

macOS 要 15 及以上，老系统装不了。在线翻译走的是哔哩哔哩的免费翻译 API，算添头，别当核心功能依赖。仓库最近一次提交是 2026-12-21，目前 5 个未关闭 Issue，维护算勤快。

至于和 ShareX 怎么选：我们之前的免费软件合集里提过 ShareX，Snow Shot 多的是 macOS 支持、本地 OCR 和贴图置顶，界面也有简体、繁體和 English。

## FAQ

### OCR 真在本地跑吗？

是。README 写明「本地 OCR 提取文本」，完整版离线安装包自带默认 OCR 资源。只有翻译、表格识别、AI 转换会用在线服务。

### 免费吗？

免费开源，GPL-3.0-or-later，官网和 Releases 直接下，没有会员版。

### 支持 Mac 吗？

Windows 支持 x64 和 ARM64；macOS 要 15 及以上，具体架构看对应 Release。Mini 版只支持 Windows 和 Apple Silicon Mac。

## 入口

- 官网：https://snowshot.top
- 中文官网：https://snowshot.top/zh
- 仓库：https://github.com/mg-chao/snow-shot
- 下载：https://github.com/mg-chao/snow-shot/releases
- 版本差异：https://github.com/mg-chao/snow-shot/blob/main/docs/snow-shot-releases.md
- 问题反馈：https://github.com/mg-chao/snow-shot/issues

不用把截图交给云端，这一条就够换掉我原来那套组合了。
