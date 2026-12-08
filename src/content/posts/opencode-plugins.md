---
title: "OpenCode 插件装哪些？长期在用的 7 个，别乱装"
pubDatetime: "2026-12-08T06:00:00.000Z"
description: "OpenCode 的插件越装越多，会话断了不自动续、上下文越跑越臃肿、看不到 token 速度——其实都有现成插件。这篇列 7 个长期在用的：自动续会话、裁剪旧工具输出、可编辑记忆块、会话侧栏、TPS 仪表、SSH 会话、懒人模式。每个都附 npm 包名、真实描述和用途，安装一条命令。包名已逐个在 npm 核实，核对日期 2026-12-08。"
author: 小吒
tags:
  - 工具
  - AI
  - 效率
draft: false
ogImage: "/images/opencode-plugins-real.webp"
coverAlt: "OpenCode 终端界面与插件清单，展示 7 个常用插件的用途"
enSlug: "opencode-plugins"
---

OpenCode 用久了，会碰上几个固定毛病。

会话跑着跑着停了，得手动回去续。上下文越滚越大，token 烧得快又慢不下来。想看当前每秒吐多少 token，没地方看。开了好几个会话，切来切去找不到。SSH 连远程机器改代码，每次都要重连。

这些都有插件，但插件多了也踩坑——装一堆用不上的，反而拖慢启动、抢占上下文。

下面这 7 个是我长期留着的。**包名、版本号和官方描述都逐个在 npm registry 核实过**（核对日期 2026-12-08），装之前你可以自己再查一遍。

## 一条命令安装

```
opencode plugin add <包名>
```

## 7 个插件，按痛点挑

**1. 会话断了自动续 —— `opencode-auto-resume`** v1.2.13

官方描述：automatically resumes stalled LLM sessions。会话卡住/中断后自动恢复，不用你盯着屏幕手动重启。跑长任务时最省心的一个。

**2. 上下文瘦身 —— `@tarquinen/opencode-dcp`** v3.2.2

官方描述：optimizes token usage by pruning obsolete tool outputs。把已经过期的工具输出裁掉，上下文不无限膨胀。任务越长、工具调用越多，省得越明显。

**3. 可编辑记忆块 —— `opencode-agent-memory`** v0.3.1

官方描述：Letta-style editable memory blocks for OpenCode。给 Agent 加一层能直接编辑的记忆，而不是每次开新会话都从零讲背景。适合有稳定项目约定的仓库。

**4. 会话侧栏 —— `opencode-sessions-sidebar`** v0.2.0

官方描述：OpenCode TUI plugin displaying active sessions list in the sidebar。在 TUI 侧栏显示所有活跃会话，多会话并行时不用靠记忆切编号。

**5. Token 速度表 —— `opencode-tps-meter`** v0.4.2

官方描述：Live tokens-per-second meter for OpenCode (v1 and v2)。实时显示每秒 token 数。判断模型是不是在磨洋工、对比不同接口快慢，有个直观数字。

**6. SSH 会话 —— `opencode-plugin-ssh`** v0.3.0

官方描述：Persistent interactive SSH sessions, profiles, remote SFTP/SCP transfers。持久 SSH 会话、配置档案、远程文件传输。要连服务器改代码的，省掉反复连的工夫。

**7. 懒人模式 —— `@dietrichgebert/ponytail`** v5.3.3

官方描述：Lazy senior dev mode for AI agents. The best code is the code you never wrote。核心思路是"最好的代码是没写的代码"——让 Agent 少动手、多复用。名字有点皮，理念挺正。

## 为什么我不建议全装

这 7 个解决的是 7 个不同痛点，你未必都有。

- ✅ **只跑短任务**：先装 1 和 5，续会话 + 看速度，够用
- ✅ **上下文经常爆**：加 2，裁剪旧工具输出
- ✅ **多会话并行**：加 4，侧栏管理
- ✅ **连服务器干活**：加 6
- ✅ **有固定项目约定**：加 3
- ✅ **想少写点代码**：加 7

按痛点一个一个加，出问题也好定位是哪个插件干的。**别一口气全装**——那是排查问题最费时间的做法。

## 边界说清楚

- 这些包都是社区插件，**版本会变**，API 也可能跟着 OpenCode 主程序调整。装之前用 `npm view <包名>` 自己核一下最新版。
- 插件不是官方内置功能，出问题先看插件自己的仓库，别提给 OpenCode 主项目。
- 上下文裁剪这类插件会改变 Agent 看到的内容，行为有变化很正常——发现答非所问，先想是不是裁剪过头了。

## 资源

- OpenCode 官网：https://opencode.ai/
- OpenCode 插件文档：https://opencode.ai/docs/plugins/
- npm 包检索：https://www.npmjs.com/

版本号和描述来自 npm registry，核对日期 2026-12-08。发现哪个用着不对劲，去对应包的仓库提 Issue——别闷头忍着。
