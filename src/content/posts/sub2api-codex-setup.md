---
title: "Codex 怎么接入 sub2api？7 步走完，附逐条排错"
pubDatetime: "2026-12-13T10:00:00.000Z"
description: "sub2api 接入 Codex 完整流程：注册、登录看余额、建密钥、复制配置 4 步在网站做；装 Codex、写 config.toml、运行验证 3 步在自己电脑做。条件分支显式标注，每步界面示意，结尾逐条排错。"
author: 小吒
tags:
  - 工具
  - 教程
  - AI
draft: false
ogImage: "/images/sub2api-codex-setup-real.webp"
coverAlt: "浏览器配置页面与终端并排，展示 sub2api 密钥配置到 Codex 的流程"
enSlug: "sub2api-codex-setup"
---

想把 Codex 接到 sub2api，卡在哪一步？

注册完不知道要不要邮箱验证？建密钥时「厂商」「分组」选哪个？配置复制了，粘贴到哪个文件、放在哪个文件夹？运行时报 401 又该回头改哪里？

这篇一次讲透。全程 7 步：**前 4 步在 sub2api 网站点，后 3 步在自己电脑上做**。跟着走，中间每一步会告诉你「这步在做什么、在哪做、什么情况才需要做」。

## 先看全流程，心里有数

先记住这条链路，走的时候就不会迷路：

**网站端**：注册账号 → 登录看余额 → 建 API 密钥 → 复制 Codex 配置
↓ 带着复制好的配置，回到自己电脑
**本地端**：安装 Codex → 写入 config.toml → 运行验证

- ✅ 网站端 4 步：打开浏览器就能做
- ✅ 本地端 3 步：在终端里做
- ✅ 只有第 4 步复制的配置，要带到第 6 步用；其他步骤互不依赖

## 第一部分：在 sub2api 网站上做

### 第 1 步：注册账号（新用户做一次）

**做什么**：建一个账号，以后直接登录。

1. 打开站点给你的注册地址（通常是网站域名后面加 `/register`）。也可以在首页点「注册」，或在登录页底部点「还没有账户？」后面的「注册」。
2. 填**邮箱**、**密码**（至少 6 个字符）、**确认密码**。
3. 下面几项只有站点开启了才会出现，出现了就按提示填：
   - **邀请码**：出现就必填，向管理员要。
   - **优惠码**：可不填，填了有效的码注册后会送余额。
   - **人机验证**：点一下完成。
   - **用户协议**：勾选同意。
4. 点「继续」。
5. **只有跳到「验证您的邮箱」这一页时才做**：点「发送验证码」→ 去邮箱找 6 位验证码（收件箱没有就看垃圾邮件）→ 填进去 → 点「验证并创建账户」。没跳这一页，说明站点没开邮箱验证，直接跳过。
6. 提示「账户创建成功」后会自动登录，进入仪表盘。

> **注册页大致长这样**（虚线字段 = 站点开启才有）
> - 邮箱：请输入邮箱
> - 密码：创建一个安全的密码
> - 确认密码：再次输入新密码
> - 邀请码（站点开启才有）：请输入邀请码
> - 优惠码（可选）：输入优惠码
> - 【 继续 】
>
> **验证页（开了邮箱验证才有）**
> - 【 发送验证码 】
> - 验证码：请输入发送到邮箱的 6 位验证码
> - 【 验证并创建账户 】

> **提示**：页面显示「注册功能暂时关闭，请联系管理员。」时，自己注册不了，只能找管理员开账号。页面上有「使用 Linux.do 登录」这类按钮的话，也可以直接用第三方账号登录。

### 第 2 步：登录，确认有余额（每次都用）

**做什么**：登录账号，看一眼有没有钱——这决定密钥能不能真调通。

1. 以后再来时打开登录页（域名后面加 `/login`），填邮箱、密码，点「登录」。账号开了两步验证的，会再要一个动态验证码。
2. 进入仪表盘后，先看余额。
3. **余额是 0、也没有订阅时**：
   - 左侧菜单点「兑换」，输入管理员给的兑换码，余额会到账。
   - 站点开了在线支付的话，左侧还有「充值/订阅」，可以自己充。

> **左侧菜单大致长这样**
> - 仪表盘
> - API 密钥
> - 使用记录
> - 兑换　← 余额为 0 时来这里
> - 充值/订阅（开通支付才有）

> **提示**：没余额也能建密钥、也能配好 Codex，但一发请求就会报余额不足。先把这步弄好，后面排错少一半。

### 第 3 步：创建 API 密钥（每种客户端建一把）

**做什么**：生成一把给 Codex 用的钥匙。Codex 走 OpenAI 接口，所以要建在 OpenAI 分组下。

1. 左侧菜单点「API 密钥」。
2. 右上角点「创建密钥」。
3. **名称**：自己认得就行，比如 `codex`。
4. **厂商**：选「OpenAI」。旧版本站点没有这一栏，直接看分组。
5. **分组**：选一个 OpenAI 分组。有好几个时问管理员用哪个——不同分组价格和可用模型可能不一样。
6. 自定义密钥、IP 限制、额度限制、速率限制、密钥有效期**都不用动**，保持默认。
7. 点「创建」，看到「API 密钥创建成功」即可。

> **「创建密钥」弹窗大致长这样**
> - 名称：codex
> - 厂商：【 Anthropic 】【 OpenAI ✓ 】【 国产模型 】【 其他 】← 选 OpenAI
> - 分组：选一个 OpenAI 分组
> - 自定义密钥 / IP 限制 / 额度限制 / 速率限制 / 密钥有效期：保持默认
> - 【 取消 】 【 创建 】

> **危险**：密钥就是你的付费凭证，谁拿到谁就能花你的余额。别发群里、别截图外传、别提交到代码仓库。泄露了就在列表里禁用或删除它，再建一把新的。

### 第 4 步：复制 Codex 配置（这步的输出要带到电脑端）

**做什么**：让网站按你的密钥生成一份现成配置，直接复制。

1. 在密钥列表里找到刚建的那一行，点右侧「使用密钥」。
2. 弹出「使用 API 密钥」窗口，依次选：
   - **客户端标签**：Codex CLI。不要选「Codex CLI (WebSocket)」。
   - **Codex 认证模式**：API Key 模式（推荐）。只有 Codex 版本太旧、升级不了时才选「兼容模式」。
   - **系统标签**：Windows 或 macOS / Linux，跟你自己的电脑一致。
   - **Codex 模型目录**：保持默认的「远程目录」。
3. 点代码块右上角「复制」：
   - API Key 模式：只有一个 `config.toml`，复制它。
   - 兼容模式：还有一个 `auth.json`，两个都要复制。
4. **先别关这个窗口**，第 6 步要粘贴。

> **「使用 API 密钥」窗口大致长这样**
> - 标签页：【 Codex CLI 】 【 Codex CLI (WebSocket) 】 【 OpenCode 】← 选第一个
> - Codex 认证模式：【 兼容模式 】【 API Key 模式（推荐）】← 选第二个
> - 系统：【 macOS / Linux 】 【 Windows 】← 按你的电脑选
> - 代码块：`config.toml`　【 复制 】

> **提示**：窗口提示「请先分配分组」时，关掉窗口，在密钥列表里点这一行的「分组」列，选好分组后再点「使用密钥」。

> **提示**：网站生成的配置已经带好了地址、模型和密钥，优先用它。第 6 步的手写模板只在你拿不到这份配置时备用。

## 第二部分：在自己电脑上做

### 第 5 步：安装 Codex（装过的升级到最新版即可）

**做什么**：把 Codex CLI 装到本机。先确认有 Node.js，再装 Codex。

1. 打开终端：Windows 在开始菜单搜「PowerShell」；macOS 打开「终端」App；Linux 打开任意终端。
2. 确认装了 Node.js：运行 `node -v`，能打印出版本号就行。打印不出来就去 nodejs.org 下载 LTS 版安装，装完重开终端。
3. 安装或升级 Codex：

   **Windows / macOS / Linux（npm，通用）**
   ```bash
   npm install -g @openai/codex@latest
   ```

   **macOS / Linux（官方独立安装器）**
   ```bash
   curl -fsSL https://chatgpt.com/codex/install.sh | sh
   ```

   **国内下载慢或卡住**：
   ```bash
   npm install -g @openai/codex@latest --registry=https://registry.npmmirror.com
   ```

4. 检查是否装好：`codex --version`，能看到版本号就成功。

> **终端里大致长这样**（版本号以实际为准）
> ```
> node -v
> v22.x.x
> npm install -g @openai/codex@latest
> ……（安装输出，没有红色 ERR 就是成功）
> codex --version
> codex-cli 0.x.x
> ```

> **提示**：API Key 模式用到的是较新版本的功能，已经装过的也建议跑一遍升级命令。

### 第 6 步：写入 config.toml（Codex 每次启动都读这个文件）

**做什么**：把第 4 步复制的配置，存到 Codex 会读取的位置。

1. 先建文件夹、备份旧配置、打开配置文件。按你的系统选一组命令跑：

   **Windows（PowerShell）**
   ```powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\.codex" | Out-Null
   if (Test-Path "$env:USERPROFILE\.codex\config.toml") { Copy-Item "$env:USERPROFILE\.codex\config.toml" "$env:USERPROFILE\.codex\config.toml.bak" }
   notepad "$env:USERPROFILE\.codex\config.toml"
   ```

   **macOS / Linux（终端）**
   ```bash
   mkdir -p ~/.codex
   [ -f ~/.codex/config.toml ] && cp ~/.codex/config.toml ~/.codex/config.toml.bak
   nano ~/.codex/config.toml
   ```

2. 记事本问「是否创建新文件」时点「是」。把第 4 步复制的内容粘贴进去，**替换掉原有全部内容**。Windows 按 `Ctrl`+`S` 保存后关掉；macOS/Linux 按 `Ctrl`+`O` 再回车保存，`Ctrl`+`X` 退出。
3. **只有选了「兼容模式」才做**：用同样的方法建 `auth.json`，粘贴第二段内容。以前用 ChatGPT 账号登录过 Codex 的，`auth.json` 里存的是那份登录信息，覆盖后就退出了——上面的命令已经先备份成 `auth.json.bak`。

   **Windows（PowerShell）**
   ```powershell
   if (Test-Path "$env:USERPROFILE\.codex\auth.json") { Copy-Item "$env:USERPROFILE\.codex\auth.json" "$env:USERPROFILE\.codex\auth.json.bak" }
   notepad "$env:USERPROFILE\.codex\auth.json"
   ```

   **macOS / Linux（终端）**
   ```bash
   [ -f ~/.codex/auth.json ] && cp ~/.codex/auth.json ~/.codex/auth.json.bak
   nano ~/.codex/auth.json
   ```

> **写成后的文件大致长这样**
> ```
> C:\Users\你的用户名\
> └─ .codex\
>    ├─ config.toml       ← 刚才粘贴的内容
>    ├─ config.toml.bak   ← 旧配置备份（有才会有）
>    └─ auth.json         ← 只有兼容模式才有
> ```

> **提示**：旧配置里有自己加的东西（比如 MCP 服务）、不想整份替换的，把网站给的配置放在文件**最前面**，再删掉旧内容里同名的项（`model`、`model_provider`、`[model_providers.OpenAI]`、`[features]` 等）。重复的项会让 Codex 报配置错误。

> **提示（Windows）**：保存后按 `Win`+`R` 输入 `%userprofile%\.codex` 打开文件夹看一眼，文件名要是 `config.toml`，不能是 `config.toml.txt`——Windows 记事本最爱偷偷加 `.txt` 后缀。

#### 备用：拿不到网站生成的配置时，手写模板

**只有第 4 步没能复制配置时才用**。下面按 sub2api 开源版「使用密钥」窗口的默认输出整理（Codex CLI 标签、远程模型目录）。把 `站点地址` 换成你的实际地址（不用带 `/v1`，程序会补），`密钥` 换成你建的那把，`模型` 以你站点窗口里显示的为准。

**Windows**：`%USERPROFILE%\.codex\config.toml`　**macOS / Linux**：`~/.codex/config.toml`

```toml
model_provider = "OpenAI"
model = "站点显示的实际模型名"
review_model = "站点显示的实际模型名"
web_search = "live"
disable_response_storage = true
network_access = "enabled"
windows_wsl_setup_acknowledged = true

[model_providers.OpenAI]
name = "OpenAI"
base_url = "https://你的站点地址/v1"
model_catalog_url = "https://你的站点地址/v1/models"
wire_api = "responses"
requires_openai_auth = false
experimental_bearer_token = "sk-换成你的密钥"
http_headers = { "x-openai-actor-authorization" = "local-image-extension" }

[features]
api_key_model_discovery = true
image_generation = true
goals = true
```

> **兼容模式的话**：把上面 `requires_openai_auth = false` 改成 `true`，删掉 `experimental_bearer_token` 和 `http_headers` 两行，再另外建一个 `auth.json`，内容填 `{"OPENAI_API_KEY": "sk-换成你的密钥"}`。

### 第 7 步：运行验证（能回话 + 网站有记录，才算通）

**做什么**：确认 Codex 真的走了 sub2api、扣的是你的余额。

1. **关掉旧终端，重新开一个**。用 VS Code 里 Codex 插件的话，它读同一份配置，改完把 VS Code 重启。
2. 进到你要干活的项目文件夹，运行 `codex`。第一次进某个文件夹时，Codex 可能问是否信任这个目录，按提示选。
3. 随便问一句，比如「你好，用一句话介绍你自己」。有正常回复就说明通了。
4. 在 Codex 里输入 `/status` 回车，可以看当前用的模型等信息。
5. 回到 sub2api 网站，左侧菜单点「使用记录」。能看到刚才那次请求（时间、密钥名、模型、费用），就确认是走 sub2api 了。

> **终端里大致长这样**
> ```
> codex
> › 你好，用一句话介绍你自己
> • 我是运行在你终端里的编程助手……
> ```

> **提示**：配置改了但 Codex 好像没生效，先新开一个会话试；还不行就完全退出 Codex 再启动。

## 出问题先查这里

按顺序对，多数问题一查一个准：

| 看到的现象 | 常见原因 | 怎么处理 |
|---|---|---|
| 401、Unauthorized、invalid api key | 密钥没复制全；密钥被禁用或过期；配置文件没生效 | 回第 4 步重新复制整段配置，在「API 密钥」页看这把密钥是不是「活跃」 |
| 提示余额不足、额度不足、quota | 账户余额为 0，或订阅到期；也可能这把密钥自己设了额度上限 | 回第 2 步「兑换」或充值；建密钥时额度限制填 0 表示不限 |
| model not found、不支持该模型 | 这个分组没有配置里写的模型 | 以网站「使用密钥」窗口生成的模型名为准，或问管理员这个分组能用哪些模型 |
| Codex 还让你登录 ChatGPT，或网站「使用记录」里没有请求 | 配置文件放错位置；文件名变成 `config.toml.txt`；`model_provider` 那几行没放在文件最前面 | 按第 6 步核对路径和文件名，把配置放到文件开头，新开终端再试 |
| 启动时报配置错误（TOML、duplicate key） | 新旧配置里有重复的项 | 用 `config.toml.bak` 对照，删掉重复的项，或整份替换成网站给的配置 |
| 连不上、超时 | 站点地址写错；网络访问不到站点 | 浏览器能打开站点首页说明网络是通的；配置里 `base_url` 应是「站点地址 `/v1`」；「API 密钥」页顶部若显示单独的「API 端点」，以那个为准 |
| Codex 里生图失败 | 分组没有生图权限、余额不够，或上游不支持 | 问管理员这个分组能不能生图；用的是兼容模式就换成 API Key 模式 |
| 「使用密钥」窗口提示「请先分配分组」 | 这把密钥没选分组 | 在密钥列表里点这一行的「分组」列，选一个 OpenAI 分组 |
| 密钥发到群里了、被别人看到 | — | 立刻在「API 密钥」页禁用或删除它，再建一把新的，重做第 4、6 步 |

## 常见问题

### sub2api 是什么，为什么要接它？

sub2api 是一个开源的中转服务，把多家模型的接口统一成一种格式，让 Codex 这类只认官方接口的客户端也能用。它是 Go 写的，LGPL-3.0 许可证，GitHub 仓库 47,333 星（核对日期 2026-12-13）。接它的目的通常是统一入口、集中管理密钥和用量。

### 一定要用 sub2api 才能跑 Codex 吗？

不用。Codex 本身可以直接用官方账号登录，这套流程只针对「想通过中转服务调用」的场景。如果你没有自己的 sub2api 站点，也没有管理员给你地址和邀请码，走官方登录更省事。

### API Key 模式和兼容模式选哪个？

优先选 API Key 模式，配置更简单——只生成一个 `config.toml`。兼容模式是给版本太旧、升级不了的 Codex 用的，要多配一个 `auth.json`，而且会覆盖本机已有的 ChatGPT 登录信息。

## 资源汇总

- sub2api 仓库：https://github.com/Wei-Shaw/sub2api
- Codex CLI 官方文档：https://developers.openai.com/codex/cli/
- Node.js 官网：https://nodejs.org
- 国内 npm 镜像：https://registry.npmmirror.com

界面按钮名、字段名和配置格式，对照的是 sub2api 开源仓库 main 分支的前端源码（核对日期 2026-12-13）。各家站点版本不同，按钮文字可能略有差别，以你看到的为准。配置内容一律优先用站点「使用密钥」窗口生成的那份。

卡在哪一步，先看上面的排错表，按现象对号入座。觉得有用就转给同样在配 Codex 的朋友；还有没覆盖到的报错，欢迎留言，我补进排错表。
