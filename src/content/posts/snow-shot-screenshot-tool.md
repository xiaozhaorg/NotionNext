---
title: Snow Shot：框一下取字不联网，把图钉在屏幕上对照着写代码
pubDatetime: "2026-12-22T00:00:00.000Z"
description: 截图之后要取字、要贴图对照、要录屏，Snow Shot 把这几件事放进一个软件。本地 OCR 和贴图置顶是我真正会用的两个功能，顺带记下完整版与 Mini 的差别和 macOS 的限制。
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

从聊天记录里截一段报价，想把字抠出来。对着一份文档敲代码，想把参考图钉在旁边。操作错了，想录一遍发给同事。以前这三件事得开三个软件，其中最别扭的是取字——图里带客户名字、带后台数据，交给在线识别心里没底。

Snow Shot 把这几件塞进了一个软件。我真正会反复用的就两个：本地 OCR，和贴图置顶。

## 取字不联网，贴图钉在最上层

框一块区域直接识别，文字不出本机。翻译、表格识别、AI 转换会走在线服务，不开就不联网，界线很清楚。

贴图是把图片或剪贴板里的东西钉在屏幕最上层，边看边写，还能整理、恢复。对着文档敲代码的时候，比来回切窗口省事。

滚动长截图、箭头高亮马赛克标注、录屏出 GIF / APNG / WebP、按需开 MCP 给兼容的 AI 客户端调工具，这些也都有。功能清单比这还长，不一条条念了。

## 装完先绑一个截图键

WinGet 一行：

```powershell
winget install --exact --id mg-chao.snow-shot --source winget
```

Scoop 走 `scoop bucket add extras` 再 `scoop install extras/snowshot`。Mac 要 macOS 15 及以上，用 `brew install --cask mg-chao/tap/snow-shot`，或者直接去 [Releases](https://github.com/mg-chao/snow-shot/releases) 下 DMG / 安装包。

装完第一件事不是截，是进「全局快捷键」给截图绑个键。之后就是按键 ↓ 框选 ↓ 取字或钉住。

## 完整版和 Mini 别下错

官方发两个包，差别不只是体积。

完整版自带默认 OCR 资源，装完框一下就能取字。Mini 砍掉了二维码、表格、Markdown / HTML / LaTeX、翻译和 API 配置，OCR 模型要自己按需下，取字按钮默认藏起来，贴图自动识别默认关着。Mini 只支持 Windows 和 Apple Silicon Mac。

拿不准就下完整版。少装一个模型换来的那点清爽，抵不过第一次用的时候找不到按钮。

## 几个边界

macOS 要 15 及以上，老系统装不了。在线翻译走的是哔哩哔哩的免费翻译 API，当添头使，别拿它当核心流程。仓库 9,088 星（2026-12-22 查的），最近一次提交 2026-12-21，还剩 5 个未关闭 Issue，维护算勤快。

和之前免费软件合集里提过的 ShareX 比，Snow Shot 多的是 macOS 支持、本地 OCR 和贴图置顶。

## FAQ

### OCR 真在本地跑吗？

是。README 写明「本地 OCR 提取文本」，完整版离线安装包自带默认 OCR 资源。翻译、表格识别、AI 转换才走在线服务。

### 免费吗？

免费开源，GPL-3.0-or-later，官网和 Releases 直接下，没有会员版。

## 入口

- 官网：https://snowshot.top
- 中文官网：https://snowshot.top/zh
- 仓库：https://github.com/mg-chao/snow-shot
- 下载：https://github.com/mg-chao/snow-shot/releases
- 版本差异：https://github.com/mg-chao/snow-shot/blob/main/docs/snow-shot-releases.md
- 问题反馈：https://github.com/mg-chao/snow-shot/issues
