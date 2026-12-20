---
title: 密码管理器自己搭，又不想开服务器？NodeWarden 把 Bitwarden 塞进 Cloudflare
pubDatetime: "2026-12-20T21:00:00.000Z"
description: "NodeWarden 是一个跑在 Cloudflare Workers 上的 Bitwarden 兼容服务端，支持 TOTP、PWA 离线、通行密钥、多用户、云备份，免费额度内零成本。这篇按官方 README 讲清它和 Vaultwarden 的区别、怎么部署、功能差异和注意事项。"
author: 小吒
tags:
  - 工具
  - 开源
  - 密码管理
draft: false
ogImage: "/images/nodewarden-cloudflare-password-manager-real.webp"
coverAlt: "Cloudflare 自建密码管理器示意图，展示密码库与各端客户端同步"
enSlug: "nodewarden-cloudflare-password-manager"
---

密码管理器用官方云服，数据在别人那，心里不踏实。
自己搭 Vaultwarden 吧，又得有台常驻服务器、搞反代、备案。
还想要 TOTP、离线访问、多端同步、免费——这几个凑一块好像很难？

这篇一次讲透。用 **NodeWarden**，一个跑在 Cloudflare Workers 上的 Bitwarden 兼容服务端——不用服务器，免费额度内零成本，Bitwarden 官方客户端直接连。

整条链路：**Fork 仓库 → 连 Cloudflare 部署 → 设 JWT_SECRET → 打开地址注册 → 用 Bitwarden 客户端连接**。

## NodeWarden 是什么

一句话：**一个跑在 Cloudflare Workers 上的 Bitwarden 兼容密码管理服务，不用服务器，免费额度内零成本。**

项目在 GitHub 的 `shuaiplus/nodewarden`。截至 2026-12-20 是 4,638 星，TypeScript 写的，LGPL-3.0 协议，最近一次提交 2026-12-13。[仓库地址](https://github.com/shuaiplus/nodewarden)

免责声明（官方原文）：仅用于学习和讨论，请定期备份密码库；与 Bitwarden 官方无关，别把 NodeWarden 的问题报给 Bitwarden 团队。

## 和 Vaultwarden 的区别

站点里写过 Vaultwarden（bitwarden-self-host），这里说清楚差别：

- **Vaultwarden**：Rust 写的 Bitwarden 兼容服务端，要跑在一台常驻服务器 / NAS 上，自己维护
- **NodeWarden**：TypeScript 写的，跑在 Cloudflare Workers 无服务器平台上，不用服务器、不用运维

两者都是 Bitwarden 兼容服务端，核心差别在**部署形态**：一个有服务器，一个没服务器。功能和协议上有些差异，见下面的对比。

## 功能对比（官方数据）

来自官方 README 的对比表（核对 2026-12-20）：

| 功能 | Bitwarden 免费版 | NodeWarden |
|---|---|---|
| Web 密码库 | ✅ | ✅ 原版 Web Vault UI |
| TOTP 动态码 | ❌ | ✅ 含 `steam://` |
| PWA / 离线 | ❌ | ✅ 可安装、离线 |
| 通行密钥登录 | ✅ | ✅ 无密码认证 |
| API keys | ✅ | ✅ CLI 密钥，可轮换 |
| 登录 2FA | ✅ | ✅ TOTP / YubiKey / Passkey |
| 2FA 恢复码 | ✅ | ✅ |
| 实时推送同步 | ✅ | ✅ 全设备同步 |
| 附件 / Send | ✅ | ✅ R2 或 KV |
| 导入导出 | ✅ | ✅ JSON / CSV / ZIP |
| 云备份中心 | ❌ | ✅ 定时 WebDAV / S3 增量备份 |
| 设备管理 | ✅ | ✅ 移除设备、信任控制 |
| 跨设备登录审批 | ✅ | ✅ |
| 多用户 | ✅ | ✅ 邀请码注册 |
| 组织 / 集合 / 角色 | ✅ | ❌ 未实现 |
| SSO / SCIM | ✅ | ❌ 未实现 |

注意最后两项：**组织/集合/角色、SSO/SCIM 还没实现**。个人和家庭用没问题，企业场景不够。

已测试的客户端：Windows 桌面、移动端、浏览器扩展、Linux 桌面都 ✅；macOS 桌面还没完全验证。

## 怎么部署

官方推荐图形化部署，步骤来自[README](https://github.com/shuaiplus/nodewarden)，核对 2026-12-20。

**图形化部署**：

1. Fork 仓库，建议**改名**（比如 `2233warden`）并改描述——官方说和上游太像的 fork 名容易触发 Cloudflare 授权/同步问题
2. 打开 [Cloudflare Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create)
3. 选 **Continue with GitHub**，选中你的 fork
4. 构建命令 `npm run build`，部署命令 `npm run deploy`（KV 模式改成 `npm run deploy:kv`）
5. 部署完打开 Workers 地址

**关键配置**：

- **`JWT_SECRET`**：在 Workers → Settings → Variables and Secrets 里加成 **Secret**（不是 Build 变量），至少 32 位随机字符串。配错位置会一直报"missing JWT_SECRET"
- **默认 Workers 域名某些网络不通**：在 Workers settings 绑自定义域名
- **`HIDE_WEB_VAULT=1`**：想隐藏 Web 密码库、只留客户端 API 时设这个文本变量

**命令行部署**：

```bash
git clone https://github.com/shuaiplus/NodeWarden.git
cd NodeWarden
npm install
npx wrangler login
npm run deploy        # 默认 R2 模式
# npm run deploy:kv   # KV 模式
```

## R2 还是 KV

官方给了对比：

| 存储 | 要信用卡 | 单附件上限 | 免费额度 |
|---|---|---|---|
| R2 | 要 | 100MB（软限制，可调） | 10GB |
| KV | 不要 | 25MiB（Cloudflare 上限） | 1GB |

有卡选 R2（附件大、空间多），没卡选 KV（单文件 25MiB 封顶）。

## 几个要注意的地方

1. **删 Worker 不等于删数据**。重新部署后邀请码还在，因为 D1 和 KV 里的数据没删。想从零开始，得连 D1 数据库和 KV 命名空间一起删。
2. **JWT_SECRET 要当 Secret 存**，别用明文变量，别提交到仓库。
3. **仅学习用途 + 定期备份**。官方免责声明说得很清楚，密码库务必定期备份。
4. **LGPL-3.0 协议**。
5. **组织/SSO 没实现**。多人企业场景别指望。

## 资源汇总

- GitHub 仓库：https://github.com/shuaiplus/nodewarden
- 文档 wiki：https://github.com/shuaiplus/nodewarden-wiki
- Cloudflare Workers 控制台：https://dash.cloudflare.com/?to=/:account/workers-and-pages/create
- Bitwarden 官网：https://bitwarden.com/
- Vaultwarden 仓库：https://github.com/dani-garcia/vaultwarden

## 常见问题

### NodeWarden 安全吗？

它只是 Bitwarden 兼容服务端，安全性取决于你的部署：JWT_SECRET 够随机、绑自定义域名、定期备份。官方明确说仅用于学习讨论，重要密码库建议配合官方客户端和 2FA 使用。

### 官方 Bitwarden 客户端能用吗？

能。Windows、移动、浏览器扩展、Linux 桌面都测试过。macOS 桌面还没完全验证。

### 和 Vaultwarden 选哪个？

有服务器/NAS、想要功能全（组织、SSO 完整）：Vaultwarden。
没服务器、想零运维零成本：NodeWarden。
注意 NodeWarden 缺组织/集合/角色和 SSO/SCIM。

### 免费吗？

开源免费（LGPL-3.0）。Cloudflare 免费额度内零成本。R2 要绑信用卡但免费额度内不扣钱。

---

密码管理器想自己搭又不想开服务器？用 NodeWarden 把 Bitwarden 塞进 Cloudflare，免费还带 TOTP 和离线同步。觉得有用点个赞，评论区说说你在用什么管密码。
