---
title: AtomCode：终端里的 AI 编码代理，开源免费且强大
pubDatetime: "2026-07-12T00:00:00.000Z"
description: 一个运行在终端的 AI 编码代理，支持任意 LLM，100% AI 生成代码库，开源免费，值得一试。
author: 小吒
tags:
  - AI
  - 开发工具
  - 开源
  - 免费工具
draft: false
sourceUrl: "https://xiaozha.org/article/atomcode-intro"
ogImage: "/images/atomcode-intro-real.webp"
coverAlt: "深色主题代码编辑器中色彩高亮的程序源码"
enSlug: "atomcode-intro"
---

## 它解决什么问题？

多数 AI 编码工具是 IDE 插件或网页应用，想在终端里原生用，选择很少。

**AtomCode** 是一款用 Rust 构建的开源 AI 编码代理，直接在终端运行，支持连接任意 OpenAI 兼容的 LLM。如果你习惯待在命令行里，它是个值得看的选择。

## 安装体验：一行命令搞定

AtomCode 的安装体验堪称完美。对于 macOS/Linux 用户，只需要一行命令：

```bash
curl -fsSL https://atomcode.atomgit.com/install.sh | bash
```

Windows 用户也有对应的 PowerShell 脚本：

```powershell
irm https://atomcode.atomgit.com/install.ps1 | iex
```

安装完成后，直接在项目目录下运行 `atomcode` 即可启动。首次运行时，AtomCode 会引导你完成三步配置：**选择语言、设置 LLM 提供商、配置 API 密钥**。整个过程非常流畅，不需要手动编辑任何配置文件。

## 核心功能有哪些？

### 智能代理循环

AtomCode 的核心是一个智能代理循环：**读取 → 编辑 → 运行 → 验证**。你只需要给出一个任务描述，它就会自动完成整个流程。

比如让它修复一个登录 Bug：AtomCode 会读取相关文件、分析问题、修改代码、运行测试，直到任务完成。每一步独立可撤销，中途能介入。

### 多 LLM 提供商支持

这是 AtomCode 最吸引我的地方。它支持几乎所有主流的 LLM：

- Claude（Sonnet 4.5/4.6、Opus 4.6）
- OpenAI（GPT-4o/4.1）
- DeepSeek（V3/R1）
- GLM（4/5）
- Qwen（Plus/Max）
- SiliconFlow
- Ollama（本地模型）

而且它支持任何 OpenAI 兼容的 API，意味着你可以接入自己部署的模型或者其他服务商。

### 代码图谱工具

AtomCode 内置了 **8 个代码图谱工具**，让 AI 能够真正理解大型代码库：

- `list_symbols`：列出符号
- `read_symbol`：读取符号定义
- `find_references`：查找引用
- `trace_callers`：追踪调用者
- `trace_callees`：追踪被调用者
- `trace_chain`：追踪调用链
- `file_deps`：文件依赖
- `blast_radius`：影响分析

这些工具让 AI 不再是「盲人摸象」，而是能够看清整个代码库的结构和依赖关系。

### 截图/图片支持

AtomCode 支持通过 `Ctrl+V` 粘贴截图，或者直接拖拽图片。当主模型不支持视觉时，它会自动使用 VL 预处理器进行 OCR 和描述。这个功能对于调试 UI 问题特别有用。

### 命令系统

AtomCode 支持丰富的命令系统：

- `/review`：代码审查
- `/test`：运行测试
- `/security`：安全审计
- `/issue create`：创建 GitHub Issue
- `/plugin install`：安装插件

你还可以编写自己的 Skills，扩展 AtomCode 的功能。

### IDE 插件支持

虽然 AtomCode 主要是一个终端工具，但它也提供了 VS Code 和 JetBrains 的插件，让你可以在 IDE 中使用它：

- **侧边栏聊天**：在编辑器侧边栏打开 AI 聊天
- **右键菜单**：选中代码后右键解释/修复/优化
- **Diff 预览**：所有代码变更以原生 IDE Diff 形式展示，确认后才写入
- **会话管理**：按时间分组的会话历史，支持搜索、重命名、删除

## 和 Claude Code 比怎么样？

两者定位很像，都是终端里的 AI 编码代理，核心差别在策略：

- **AtomCode**：小步快跑 + 自我验证——每步操作独立可撤销，上下文更细，中途容易干预；代价是步骤更多
- **Claude Code**：更偏向一次性把任务跑完，步骤少、速度快，但中途介入的空间相对小

快多少没有统一测法，换个任务就不成立。选型看你在意什么：看重可控和可回退，AtomCode 更合适；追求速度、任务边界清晰，Claude Code 更省事。真正要选，拿你自己的任务各跑一遍。

## 开源免费，社区驱动

AtomCode 是完全开源的（MIT 许可证），而且代码库本身是 **100% AI 生成的**。这意味着：

- **免费使用**：没有订阅费用，只需要自己的 API 密钥
- **透明可审计**：所有代码都在 GitHub 上，你可以看到它的工作原理
- **社区驱动**：任何人都可以贡献代码，添加功能
- **定制化**：你可以根据自己的需求修改源代码

## 适合谁用？

1. **终端爱好者**：喜欢在命令行中工作、不想切换 IDE、追求极简体验
2. **多模型用户**：同时使用多个 LLM、想要按任务选模型、用本地 Ollama
3. **开源贡献者**：参与开源、喜欢 AI 生成代码的理念、想定制工具
4. **追求高效的开发者**：需要快速完成编码、AI 辅助审查测试

## 安装方式

**macOS / Linux / HarmonyOS PC：**

```bash
curl -fsSL https://atomcode.atomgit.com/install.sh | bash
```

**Windows（PowerShell）：**

```powershell
irm https://atomcode.atomgit.com/install.ps1 | iex
```

**VS Code 插件：**

在扩展市场搜索 `AtomCode` 安装即可。

## 总结

AtomCode 补上了终端里缺少 AI 编码助手的空白，多模型支持、代码图谱工具、开源免费都是实打实的卖点。

如果你是终端重度用户，或者想用一个开源、可自己掌控的 AI 编码工具，它值得一试——安装一行命令，试错成本很低。

**资源汇总**
- AtomCode 官网：https://atomcode.atomgit.com/
- GitHub 仓库：https://github.com/atomcode-ai/atomcode
- 安装脚本：https://atomcode.atomgit.com/install.sh
