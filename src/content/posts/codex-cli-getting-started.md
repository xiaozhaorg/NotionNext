---
title: "Codex CLI 从零到第一次对话：装好、登录、跑通（2026 官方流程）"
pubDatetime: "2026-12-13T12:00:00.000Z"
description: "Codex CLI 是 OpenAI 开源的本地编程助手。这篇按官方 current 流程走一遍：macOS/Linux、Windows、npm、Homebrew 四种安装方式怎么选，ChatGPT 登录与 API key 登录各适合谁，codex 首次运行到第一次对话，六个必会斜杠命令，以及装不上、登不进、没额度怎么办。"
author: 小吒
tags:
  - AI
  - 工具
  - 教程
draft: false
ogImage: "/images/codex-cli-getting-started-real.webp"
coverAlt: "终端窗口显示 codex 命令与对话界面，展示本地 AI 编程助手"
enSlug: "codex-cli-getting-started"
---

想在终端里直接用 Codex，第一步就卡住：官网四个安装方式标签（macOS/Linux、Windows、npm、Homebrew），到底点哪个？登录时「Sign in with ChatGPT」和 API key 又选哪个？

这篇按 OpenAI 官方当前的 Quickstart 走一遍，全程三步：**装 → 登录 → 跑通**。全程在你自己的终端里做，不用配服务器。每一步会告诉你「做什么、在哪种系统做、什么情况才需要做」。

> 本文命令与说法核对的是 OpenAI 官方仓库 README 与官方文档，核对日期 2026-12-13。软件更新快，以你运行时官方页面显示的为准。

## 先看全流程，心里有数

记住这条链路就不会迷路：

**选一种方式装** → **首次运行 `codex` 并登录** → **问一句话确认通了**

- ✅ 安装四选一，装完都是同一个 `codex` 命令
- ✅ 登录二选一：有 ChatGPT 账号就登账号，没有就用 API key
- ✅ 三步全在终端做，第 3 步才算真正跑通

## 第一步：安装（四选一，别全装）

### 先搞清楚四种方式怎么选

| 你的情况 | 用哪种 | 一句话理由 |
|---|---|---|
| macOS 或 Linux，想最省事 | 独立安装器 | 官方推荐，一条命令搞定 |
| Windows | PowerShell 安装器 | 官方给 Windows 的专用命令 |
| 已经装了 Node.js，想要版本好管理 | npm | 升级卸载都用 npm |
| macOS，习惯 Homebrew 管软件 | Homebrew | 一条 `brew install` |

四者装的是同一个 Codex CLI，装完都靠 `codex` 启动。**挑一个就行。**

### macOS / Linux：独立安装器

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

> **提示**：这条命令下载后会自动从 `releases.openai.com` 取安装包；官方说明里提到，如果那边的元数据或文件取不到，会自动回退到 GitHub Releases。

**国内下载卡住时**：官方支持强制走 GitHub Releases，在命令前面加一个环境变量：

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | CODEX_INSTALLER_USE_RELEASES_OPENAI_COM=false sh
```

> **条件**：只有默认源下载失败才需要这条。网络正常时用上面那条原版即可。

### Windows：PowerShell 安装器

在 PowerShell 里运行（不是 CMD，也不是 Git Bash）：

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

> **条件**：`-ExecutionPolicy ByPass` 是为了让当前这一次能跑脚本，不会永久改你机器的执行策略。国内卡住同样可以强制走 GitHub Releases：
> ```powershell
> $env:CODEX_INSTALLER_USE_RELEASES_OPENAI_COM='false'; irm https://chatgpt.com/codex/install.ps1 | iex
> ```

### npm（已有 Node.js）

```bash
npm install -g @openai/codex
```

> **提示**：这条来自官方 README 的安装小节。没有 Node.js 就别选这条，先用上面的独立安装器。

### Homebrew（macOS）

```bash
brew install --cask codex
```

### 装完确认一下

不管用哪种方式，跑一句：

```bash
codex --version
```

能打印出版本号就装上；提示「command not found」就跳到文末排错表。

## 第二步：登录（二选一）

装好后进到你的项目文件夹，运行：

```bash
codex
```

第一次运行会让你选登录方式。这里有两种，选错了后面额度算法完全不同：

### 方式一：用 ChatGPT 账号登录（多数人选这个）

在登录提示里选 **Sign in with ChatGPT**，按提示在浏览器完成登录。

- 适合：已经有 ChatGPT Plus / Pro / Business / Edu / Enterprise 账号的人
- 额度：按你的 ChatGPT 套餐走，不用另外按量付费
- 官方推荐这种方式，登录页会直接给出这个选项

### 方式二：用 API key 登录（按量计费的人用）

在登录入口选 API key 方式，密钥去 OpenAI 控制台 `platform.openai.com/api-keys` 生成。

两种方式的区别不只是付款方式，还决定了数据策略——官方说明写得很清楚：ChatGPT 登录走你所在 ChatGPT 工作区的权限与数据保留设置；API key 登录走 API 组织的保留与数据共享设置。公司电脑上有合规要求的，选之前先问管理员。

> **提示**：网上常说「设个 `OPENAI_API_KEY` 环境变量就行」，这不是交互式 Codex CLI 的当前做法。交互式登录走 `codex` 里的登录入口；`CODEX_API_KEY` 是给非交互进程（脚本、自动化）用的，出现在官方环境变量文档里。别把两套场景混着配。

> **危险**：API key 是付费凭证，别提交到代码仓库、别发群里。泄露了去控制台吊销重建。

## 第三步：第一次对话与常用命令

登录后进到项目目录（第一次进某个目录，Codex 可能问你是否信任这个目录，按提示选），直接问一句：

```bash
codex
```

然后输入「用一句话介绍你自己」。有正常回复就说明整条链路通了。

会用下面六个斜杠命令，日常基本够用——都来自官方 CLI 文档：

| 命令 | 做什么 |
|---|---|
| `/init` | 生成 `AGENTS.md`，把项目约定写进去，让 Codex 每次都遵守 |
| `/status` | 看当前会话用的模型、配置 |
| `/model` | 换模型和推理强度 |
| `/permissions` | 控制哪些操作可以免确认直接做，并能查看当前沙箱和可写目录 |
| `/review` | 审查刚才的改动、找问题 |
| `/help` | 查看全部命令 |

> **提示**：`/init` 值得第一次进项目就跑一遍。生成的 `AGENTS.md` 会作为项目约定被 Codex 读取，省得每次重新交代背景。

## 出问题先查这里

| 看到的现象 | 常见原因 | 怎么处理 |
|---|---|---|
| `command not found: codex` | 装完没重开终端；npm 全局 bin 不在 PATH | 关掉终端重开再试；还不行用独立安装器重装一遍 |
| Windows 提示脚本被禁止运行 | 执行策略拦了 | 用官方那条带 `-ExecutionPolicy ByPass` 的 PowerShell 命令，别在 CMD 里跑 |
| 下载一直卡住或超时 | 默认下载源连不上 | 按第一步的条件分支，强制走 GitHub Releases（macOS/Linux 或 Windows 对应那条） |
| 登录页没有 Sign in with ChatGPT | 账号或地区不支持该方式 | 改用 API key 登录，去 `platform.openai.com/api-keys` 生成 |
| 提示额度不足 / quota exceeded | ChatGPT 套餐额度用尽，或 API key 账户没余额 | 用 ChatGPT 登录的查套餐用量；用 API key 的去控制台查账单与额度 |
| Codex 不读项目约定 | 没建 `AGENTS.md` | 进项目先跑 `/init` |
| 想换模型但不知道有哪些 | 模型名没记全 | 会话里用 `/model` 查看和切换 |

## 常见问题

### Codex CLI 是免费的吗？

软件本身开源（Apache-2.0），但调用模型要钱或要额度。用 ChatGPT 账号登录走你已有套餐；用 API key 走按量计费。没有「完全免费调用」这回事。

### Codex CLI、Codex IDE 扩展、Codex App 是一回事吗？

都是 Codex，入口不同。这篇讲的是终端里的 CLI；VS Code / Cursor / Windsurf 里用的是 IDE 扩展；桌面应用是 Codex App。三者登录方式通用，配置也会互相读取。

### 我该用 ChatGPT 登录还是 API key？

有 ChatGPT 付费账号就登账号，额度和套餐绑在一起，最省事。要按量计费、或者要在脚本里无人值守跑，用 API key。公司环境先问管理员，两种登录对应的数据保留策略不同。

## 资源汇总

- Codex CLI 官方仓库：https://github.com/openai/codex
- 官方 CLI 快速开始：https://developers.openai.com/codex/cli/
- 登录与认证说明：https://developers.openai.com/codex/auth
- API key 管理后台：https://platform.openai.com/api-keys
- 官方环境变量文档：https://learn.chatgpt.com/docs/config-file/environment-variables

安装命令、登录方式与斜杠命令对照官方仓库 README 与官方文档整理，核对日期 2026-12-13。官方更新页面后命令可能变化，以运行时官方页面为准。

卡在哪一步，先看上面的排错表。觉得有用就转给同样刚上手 Codex 的朋友；还有没覆盖到的报错，欢迎留言，我补进排错表。
