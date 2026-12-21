# xAutoManage

Windows 本机用 **Playwright + Microsoft Edge** 做 X（Twitter）浏览器自动化的起步项目。

当前里程碑（仅此）：**启动 Edge → 打开 X → 手动登录 / 复用登录会话**。  
尚未实现：自动回复、评论监控、豆包（Doubao）AI、互关增长。

---

## 产品约定

| 项 | 选择 |
| --- | --- |
| 运行环境 | 用户本机 Windows（非云端 24×7） |
| 访问方式 | 本地浏览器登录态，**不用** X API |
| 浏览器 | 优先 Microsoft Edge |
| 登录 | 人工登录一次，之后复用持久化用户配置目录 |
| 凭证 | **永不**写入代码或 `.env`；只存在于本机 Edge 配置目录 |

后续路线图（扩展点见 `src/extensions/`）：

1. Edge 登录与会话复用 ← **当前**
2. 评论监控 + 豆包 AI 回复
3. 互关 / 回评互动
4. 增长相关动作

---

## 环境要求（Windows）

- [Node.js](https://nodejs.org/) **≥ 20**
- 已安装 **Microsoft Edge**（稳定版即可）
- Git（可选，用于拉取本仓库）

---

## 安装

在项目根目录打开 PowerShell 或「命令提示符」：

```bat
cd path\to\xAutoManage
npm install
npx playwright install
```

说明：

- `channel: "msedge"` 会调用本机已安装的 Edge，**不必**单独下载 Chromium 才能登录。
- `npx playwright install` 安装 Playwright 运行所需组件；若提示缺少系统依赖，按终端提示处理即可。

---

## 持久化 Edge 配置目录

默认路径（相对项目根目录）：

```text
.xautomanage/edge-profile
```

该目录包含 Cookie 与登录态，已写入 `.gitignore`，**请勿提交到 Git**。

可通过环境变量覆盖（建议用绝对路径）：

```bat
set XAUTOMANAGE_PROFILE_DIR=C:\Users\%USERNAME%\.xautomanage\edge-profile
```

PowerShell：

```powershell
$env:XAUTOMANAGE_PROFILE_DIR = "$env:USERPROFILE\.xautomanage\edge-profile"
```

可选：复制 `.env.example` 为 `.env` 仅作本地备注；脚本当前主要读取上述环境变量。

---

## 使用方法

### 1. 首次登录（手动）

```bat
npm run login
```

1. 脚本会用上述配置目录启动 Edge，并打开 X 登录页。
2. **在浏览器窗口里**完成登录（密码 / 2FA / 邮箱验证等）。
3. 看到首页时间线后，回到终端按 **Enter**。
4. 脚本检测 `auth_token` 等会话标记；成功后登录态保存在本机配置目录。

脚本**不会**读取你的账号密码。

### 2. 复用登录 / 冒烟检查

```bat
npm run open
```

用同一配置目录重新打开 Edge，访问 `https://x.com/home`，并在终端打印是否仍处于登录状态：

- `loggedIn: true` → 会话复用成功  
- `loggedIn: false` → 再执行一次 `npm run login`

### 其他脚本

```bat
npm run typecheck
```

---

## 项目结构

```text
src/
  config.ts              # 路径与 X URL 等配置
  browser/
    edge.ts              # 启动带持久化配置的 Edge
    session.ts           # 登录态检测（Cookie / URL）
  scripts/
    login.ts             # npm run login
    open.ts              # npm run open
  extensions/
    index.ts             # 后续功能接口占位（未实现）
```

---

## 安全说明

- 登录 Cookie 只存在于本机 `.xautomanage/edge-profile`（或你设置的目录）。
- 不要把该目录、截图里的 Cookie、或任何密钥提交到远程仓库。
- 本阶段不做发帖 / 回复自动化，降低误操作风险。

---

## English (short)

Windows-local **Playwright + Microsoft Edge** scaffold for X. Milestone 1 only: launch Edge, open X, manual login, reuse the persistent profile. No auto-reply / Doubao / growth yet.

```bat
npm install
npx playwright install
npm run login
npm run open
```

Profile default: `.xautomanage/edge-profile` (gitignored). Override with `XAUTOMANAGE_PROFILE_DIR`. Credentials stay local; never hardcoded.
