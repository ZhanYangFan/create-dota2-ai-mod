---
name: dota2-create-ai-mod
description: >-
  Scaffold new Dota 2 TypeScript addons via the create-dota2-ai-mod git/npm
  package (TSTL + Cursor AI workflow). Use only for Dota 2 Workshop / custom game
  / addon / ModDota / TSTL / Hammer / panorama vscripts work — not for unrelated
  projects. Triggers: new Dota 2 mod, create-dota2-ai-mod, TS+AI workflow init.
---

# Create Dota 2 AI Mod

全局 Skill：任意工作区可见；**仅在 Dota 2 自定义游戏相关任务时使用**。

## Package（源仓库）

| 项 | 值 |
|----|-----|
| Git | https://github.com/ZhanYangFan/create-dota2-ai-mod |
| Clone | `git clone https://github.com/ZhanYangFan/create-dota2-ai-mod.git` |
| npx (GitHub) | `npx --yes github:ZhanYangFan/create-dota2-ai-mod <addon_name> [dir]` |

本 Skill 源文件也在该仓库的 `cursor-skill/`；安装到本机：

```bash
git clone https://github.com/ZhanYangFan/create-dota2-ai-mod.git
cd create-dota2-ai-mod
npm run install-skill
```

## 何时使用 / 何时不用

**使用**：新建 Dota 2 addon、初始化 TS+AI 工作流、Workshop Tools / TSTL / Panorama / KV。  
**不用**：非 Dota 2 项目、纯文档站、无关 Node 业务。

## 新建项目（完整操作 — Agent 必须按序执行）

向用户确认（若未知）：
1. `addon_name`（snake_case，将作为 `dota_addons/<name>`）
2. `target_dir`（必须在 **Steam 目录外**，推荐 `D:/Mods/<name>`）

然后执行：

```text
Task Progress:
- [ ] 1. 确认 Node ≥ 18、Git、Dota 2 Workshop Tools 已装
- [ ] 2. 确认 target_dir 不存在或为空；Steam 下无同名 dota_addons 冲突
- [ ] 3. 用 GitHub 包脚手架（优先 npx）
- [ ] 4. 验证生成物
- [ ] 5. （如未自动 install）npm install
- [ ] 6. 提示 npm run dev / launch，并打开 GDD.md
```

### 步骤 3 — 推荐命令（Windows / PowerShell）

```powershell
npx --yes github:ZhanYangFan/create-dota2-ai-mod <addon_name> <target_dir>
```

等价备用（先 clone CLI 再跑）：

```powershell
git clone --depth 1 https://github.com/ZhanYangFan/create-dota2-ai-mod.git $env:TEMP\create-dota2-ai-mod
node "$env:TEMP\create-dota2-ai-mod\bin\cli.js" <addon_name> <target_dir>
```

只要脚手架、暂不 junction Steam：

```powershell
npx --yes github:ZhanYangFan/create-dota2-ai-mod <addon_name> <target_dir> --skip-install
```

### 步骤 4 — 验证清单

生成目录中应存在：

- `src/vscripts/`、`src/panorama/`、`src/common/`
- `game/scripts/npc/`、`content/`
- `.cursor/rules/`、`.cursor/skills/dota2-workshop-modding/`
- `GDD.md`、`TODO.md`、`docs/AI_WORKFLOW.md`
- `package.json` 的 `"name"` === `<addon_name>`

### 步骤 5–6 — 开发启动

```powershell
cd <target_dir>
npm install          # 若创建时已成功可跳过
npm run dev
npm run launch
```

告知用户：在 Cursor 打开 `<target_dir>`；先填 `GDD.md` 再写系统代码。

## 已有 TypeScript 模板项目 — 只叠加 AI 工作流

```powershell
cd <existing-ts-addon>
npx --yes github:ZhanYangFan/create-dota2-ai-mod init
```

## 失败处理

| 现象 | 处理 |
|------|------|
| npx/git 网络失败 | 改用 clone + `node bin/cli.js`；检查代理 |
| Steam junction 失败 | 删除冲突的 `dota_addons/<name>` 或换名后 `npm install` |
| 目标目录非空 | 换路径 |
| Skill 未全局生效 | 在本机跑仓库内 `npm run install-skill` |

## 相关 Skill

- `dota2-typescript-mod` — 日常 TSTL / 能力修饰器
- `dota2-workshop-tools` — Hammer / 资源编辑器

## 维护

更新脚手架或本 Skill 后：

1. 推送到 https://github.com/ZhanYangFan/create-dota2-ai-mod
2. 本机执行 `npm run install-skill` 刷新全局 Skill
