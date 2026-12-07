---
title: VS Code 怎么装 Codex？从安装到第一个任务，一次讲清
pubDatetime: "2026-07-21T00:00:00.000Z"
description: 在 VS Code 里用 OpenAI Codex，让 AI 理解整个项目、跨文件改代码。这篇讲清官方扩展怎么装、两种登录方式怎么选、第一个任务怎么跑，以及必须懂的模式和审批机制。
author: 小吒
tags:
  - AI
  - 效率工具
draft: false
sourceUrl: "https://xiaozha.org/article/vscode-codex-integration"
ogImage: "/images/vscode-codex-integration-real.webp"
coverAlt: "发光的 AI 芯片与电路板特写，象征大模型算力"
enSlug: "vscode-codex-integration"
---

Copilot 只会补全单行，改个跨文件的需求还得自己一个个打开贴？

想在 VS Code 里说一句话，让 AI 读懂整个项目、自己动手改多个文件？

**VS Code + Codex** 就是干这个的。这篇只解决一个问题：怎么把它装起来、跑通第一个任务。顺带说清两个容易踩坑的地方——登录方式和审批机制。

## 一、先搞清楚：Codex 是什么？

Codex 是 OpenAI 的编程智能体，有桌面 App、CLI 和 IDE 扩展几种形态。VS Code 里用的是 **IDE 扩展**，它能读你的项目、改文件、跑命令，然后把改动以 diff 形式给你审。

和传统补全工具的核心区别：

- **整库上下文**：能感知项目结构，不只是当前文件
- **Agent 模式**：能自主跑多步骤任务，比如"把某个模块的错误处理重构一遍"
- **改动可审**：每一步变更你都能看到、批准或拒绝

## 二、扩展怎么装？

只装 **OpenAI 官方发布**的那个扩展，避免装到名字相近的第三方插件。

1. 打开 VS Code，按 `Ctrl+Shift+X`（macOS 是 `Cmd+Shift+X`）进入扩展市场
2. 搜索 `Codex`
3. 核对发布者是 **OpenAI**，点击安装
4. 装好后左侧活动栏出现 Codex 入口，点开它

⚠️ 扩展的标识可能随版本调整，别只凭名字判断——**认发布者是 OpenAI 最稳**。入口以 [Codex 官方文档](https://developers.openai.com/codex) 为准。

如果你更习惯终端，也可以装 CLI：

```bash
npm install -g @openai/codex
codex --version
```

CLI 和 IDE 扩展会共享登录状态，在一个入口退出，另一个下次可能也要重新登录。

## 三、两种登录方式怎么选？

Codex 支持两种 OpenAI 登录，选哪个取决于你怎么付费：

| 方式 | 适合谁 | 计费 |
|---|---|---|
| **ChatGPT 账号** | 已有 Plus / Pro / Business / Edu / Enterprise 订阅 | 用订阅内的 Codex 额度 |
| **API Key** | 团队统一计费、或企业网络走不了账号授权 | 按 [API 用量](https://platform.openai.com/api-keys) 付费 |

✅ 大多数人直接用 ChatGPT 账号登录最快：点 `Sign in with ChatGPT`，浏览器完成授权后回到编辑器即可。

⚠️ 两种凭证不通用：API Key、第三方兼容 API 和 ChatGPT 登录不是一回事。用第三方模型服务要另外配置 Provider 和 Base URL，不要把 Key 写进项目源码。

**登录卡住怎么办**：命令面板执行 `Developer: Reload Window`；浏览器授权成功但编辑器还没登录，退出重登一次，检查有没有弹窗拦截。

## 四、跑通第一个任务

按这个顺序来，别一上来就丢大任务：

**步骤 A：打开完整项目文件夹** → 别只开单个文件，Codex 需要项目上下文

↓

**步骤 B：先问，不改** → 打开 Codex 面板，输入"帮我分析一下这个项目的结构"或"登录功能在哪实现的"。先确认它能读懂你的项目

↓

**步骤 C：给一个明确的小任务** → 比如"检查当前选中的分页代码：第一页正常、第二页重复，先找出排序和分页条件，说明原因，再做最小范围修复"

↓

**步骤 D：看 diff、看验证** → 改动会以 diff 展示，写清楚哪些验证成功、哪些没跑。**别把一句"已完成"当成测试全过**

↓

**步骤 E：确认保留还是回退** → 任务前后各做一次 Git checkpoint，出问题能直接退回去

## 五、必须懂的三件事：模式、沙箱、审批

Codex 好不好用，关键在把它变得可控：

- **模式**：`Chat` 只讨论规划、不动文件；`Agent`（默认）在工作目录内读改写、跑命令；`Agent (Full Access)` 权限更大，慎用
- **沙箱**：命令在隔离环境里执行，降低误操作影响
- **审批**：访问工作区外的路径或网络通常需要你确认。**它列出要改的文件时，逐个 review 再批准**

⚠️ 如果 Agent 改了不该改的文件，先别急着重来——看它的文件列表，在工作区设置里限制访问范围。

## 六、和同类工具比怎么样？

| 工具 | 优势 | 劣势 |
|---|---|---|
| **VS Code + Codex** | 不换编辑器、Agent 能力强、改动可审 | 国内登录需网络条件 |
| GitHub Copilot | 生态成熟、稳定 | Agent 能力相对弱 |
| Cursor | 多模型支持好 | 要换编辑器、订阅贵 |

如果你已经在用 VS Code，Codex 扩展的切换成本最低。

## 总结

Codex 的价值不在写几行代码，而在**接管跨文件、多步骤的繁琐任务，把改动交给你审**。装官方扩展 → 选一种登录 → 先问后改 → 看 diff 确认，这套流程跑通就够了。

模型选哪个、快捷键怎么设，以你当前版本的面板和 [官方文档](https://developers.openai.com/codex) 为准——这些细节更新很快，记具体命令不如看实时文档。

你在用 Codex 跑什么任务？评论区聊聊。

## 资源汇总

- [Codex 官方文档](https://developers.openai.com/codex)
- [VS Code 官网](https://code.visualstudio.com/)
- [OpenAI API Keys](https://platform.openai.com/api-keys)
