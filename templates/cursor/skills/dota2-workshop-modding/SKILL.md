---
name: dota2-workshop-modding
description: >-
  Project-local Dota 2 Workshop knowledge for this addon: pitfalls, KV,
  Panorama, wiki links. Use when editing this custom game. Prefer TypeScript
  sources under src/ (TSTL) over hand-written Lua. Always check pitfalls.md first.
---

# Dota 2 Workshop Modding（项目 Skill）

本 Skill 随 `create-dota2-ai-mod` 安装到每个新项目。

## 开发工作流（必读）

1. **查陷阱** → [pitfalls.md](pitfalls.md)
2. **查设计** → 仓库根目录 `GDD.md` / `TODO.md`
3. **查资料** → [wiki-links.md](wiki-links.md)
4. **写 TS** → `src/vscripts`（游戏逻辑）、`src/panorama`（UI）
5. **写 KV** → `game/scripts/npc/`
6. **编码** → UTF-8 无 BOM
7. **运行** → `npm run dev` + `npm run launch`

个人 Skill（若已安装）可配合使用：

- `dota2-typescript-mod` — TSTL / 模板 / 注册技能修饰器
- `dota2-workshop-tools` — Hammer / 粒子 / 音效 / 编辑器

## 本仓库技术栈

| 路径 | 作用 |
|---|---|
| `src/vscripts/**/*.ts` | TSTL → `game/scripts/vscripts/**/*.lua` |
| `src/panorama/**/*.ts` | tsc → `content/panorama/scripts/custom_game/**/*.js` |
| `src/common/*.d.ts` | 服务端与 UI 共享类型 |
| `game/scripts/npc/` | KV（单位/技能/物品/英雄） |
| `content/` | 地图、Panorama XML/CSS、源资源 |

**禁止**手改 tstl/tsc 生成的 lua/js。

## 参考文件

- [pitfalls.md](pitfalls.md) — 已知引擎陷阱
- [kv-reference.md](kv-reference.md) — KV 速查
- [panorama-reference.md](panorama-reference.md) — Panorama 速查
- [wiki-links.md](wiki-links.md) — 外链

## 入口约定（TS）

模板已提供 `src/vscripts/addon_game_mode.ts` + `GameMode.ts`。  
新系统请按模块放在 `src/vscripts/systems/`（可自建），在 `GameMode` 中初始化。
