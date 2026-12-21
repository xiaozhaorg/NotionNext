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

截完图想取字，又得打开一个 OCR 软件？

想把参考资料钉在屏幕边上，还得再装个贴图工具？

录个操作演示，开屏录软件；导出动图，再找转换工具？

最烦的是，**图片里有点隐私，传去云端识别总不踏实**。

这些事其实一个免费开源软件就能全包。这篇一次讲透 Snow Shot 怎么装、怎么用、该下哪个版本。

## 一、它能替掉哪几个软件

Snow Shot 是适用于 Windows 和 macOS 的免费开源截图与录屏工具，GitHub 上 9,088 星（核对 2026-12-22），基于 GPL-3.0-or-later 开源。

✅ **截图**：区域、焦点窗口、当前显示器、延时截图、滚动长截图，该有的都有。

✅ **标注**：箭头、形状、文字、序号、高亮、模糊。已经存好的图也能直接拿来画。

✅ **取字**：本地 OCR 提取文本，还能扫二维码。翻译、表格识别、AI 转换是可选的在线服务，不开就不联网。

✅ **贴图**：把图片和剪贴板内容钉在其他窗口上方，随时整理、恢复。对照着文档写代码时特别顺手。

✅ **录屏**：录画面，按需收系统音频或麦克风，导出视频，也能直接出 GIF、APNG、WebP 动图。

✅ **顺手小工具**：多图拼接、切分、全屏画布随手讲解。

✅ **自己定制**：快捷键、工具栏、主题、导出选项都能改，支持简体中文、繁體中文和 English。

✅ **接 AI 工作流**：可以按需开启 MCP，让兼容的 AI 客户端调用 Snow Shot 支持的工具。

一个软件管完「截 → 画 → 取字 → 钉住 → 录」，桌面不用再堆四五个图标。

## 二、怎么装，三条命令任选

去 [GitHub Releases](https://github.com/mg-chao/snow-shot/releases) 选对应系统和处理器的安装包最直接。Windows 给安装程序和便携 ZIP，完整版离线安装包自带默认 OCR 资源；macOS 15+ 给 DMG 和 Homebrew。

爱用包管理器的，直接抄下面：

**Windows · WinGet**（包含默认 OCR 资源）：

```powershell
winget install --exact --id mg-chao.snow-shot --source winget
```

**Windows · Scoop**（x64 便携版）：

```powershell
scoop bucket add extras
scoop install extras/snowshot
```

**macOS · Homebrew**：

```sh
brew update
brew install --cask mg-chao/tap/snow-shot
```

装完先别急着截，进去设个快捷键：

**打开全局快捷键设置 ↓ 给截图动作绑一个键 ↓ 框选并加工 ↓ 复制、保存或钉在屏幕上**

## 三、完整版和 Mini 怎么选

官方同时发两个版本，别下错：

| 对比项 | Snow Shot（完整版） | Snow Shot Mini |
|---|---|---|
| 截图 / 标注 / 贴图 / 录屏 | ✅ | ✅ |
| 文字识别 | ✅ 含默认 OCR 资源 | ✅ 手动识别，OCR 模型按需下载 |
| 二维码、表格、Markdown、HTML、LaTeX、翻译 | ✅ | ❌ |
| 扩展功能与 API 配置 | ✅ | ❌ |
| 支持平台 | Windows x64/ARM64、macOS 15+ | Windows、Apple Silicon Mac |

- **完整版优点**：功能一次给齐，离线安装包直接带 OCR 资源，装完就能用。缺点：体积大一点。
- **Mini 优点**：轻，只留最常用的几样，OCR 模型要用再下。缺点：砍掉了二维码、翻译、表格和 API 等扩展，文字识别按钮默认隐藏、贴图自动识别默认关闭。

拿不准就下完整版。只有 WinGet 和 Scoop 装的是 Windows 版，Mac 用 Homebrew 或 DMG。

## 四、几个你会关心的点

- ✅ **本地识别**：OCR 在本地跑，敏感截图不用往云端传。翻译、表格识别、AI 转换才算在线服务，按需开。
- ✅ **真开源**：代码基于 C++ / Qt 和 Rust 构建，GPL-3.0-or-later 许可证，免费使用。
- ✅ **更新勤**：仓库最近一次提交在 2026-12-21，Issue 只有 5 个未关闭（核对 2026-12-22）。
- ✅ **中文界面**：简体中文、繁體中文、English 三套都在。

说句实在的：macOS 要求 15 及以上，老系统装不了；Mini 版功能砍得比较狠；在线翻译依赖哔哩哔哩的免费翻译 API，属于附加能力，别当核心功能依赖。

## FAQ

### Snow Shot 免费吗？

免费开源，GPL-3.0-or-later。官网和 GitHub Releases 都能直接下，没有会员版门槛。

### OCR 真的在本地跑吗？

是。README 写明「本地 OCR 提取文本」，完整版离线安装包自带默认 OCR 资源。只有翻译、表格识别、AI 转换会用到可选在线服务。

### Windows 和 Mac 都能用吗？

Windows 支持 x64 和 ARM64，macOS 要 15 及以上（Apple Silicon / Intel，具体架构看对应 Release）。Mini 版只支持 Windows 和 Apple Silicon Mac。

### 和 ShareX 比呢？

我们之前的免费软件合集里提过 ShareX。Snow Shot 的差异在于同时支持 macOS、主打本地 OCR 和贴图置顶，还能按需开 MCP 接 AI 客户端，界面也是中英繁三语。

### 想自己编译可以吗？

可以。仓库用 C++ / Qt 和 Rust，开发指南在 [docs/development.md](https://github.com/mg-chao/snow-shot/blob/main/docs/development.md)，主仓库是 [snow-apps](https://github.com/mg-chao/snow-apps)。

## 资源汇总

- ✅ 官方网站：https://snowshot.top
- ✅ 中文官网：https://snowshot.top/zh
- ✅ GitHub 仓库：https://github.com/mg-chao/snow-shot
- ✅ 下载安装：https://github.com/mg-chao/snow-shot/releases
- ✅ 版本差异说明：https://github.com/mg-chao/snow-shot/blob/main/docs/snow-shot-releases.md
- ✅ 问题反馈：https://github.com/mg-chao/snow-shot/issues

*本文数据核对于 2026-12-22，来自 Snow Shot 官方 README（中英版）与 GitHub 仓库页面。*

截图这件小事，值得一个顺手又不用联网的工具。你现在的截图方案是什么，评论区聊聊；也欢迎关注频道，后面继续拆好用的开源软件。
