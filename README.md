# create-dota2-ai-mod

一键创建 **Dota 2 TypeScript 自定义游戏 + Cursor AI 工作流**。

仓库：https://github.com/ZhanYangFan/create-dota2-ai-mod

基于 [ModDota TypeScriptAddonTemplate](https://github.com/ModDota/TypeScriptAddonTemplate)，并叠加 Cursor rules/skills、GDD/TODO。

## 新建项目

```bash
npx --yes github:ZhanYangFan/create-dota2-ai-mod my_addon D:/Mods/my_addon
```

```bash
cd D:/Mods/my_addon
npm run dev
npm run launch
```

## 安装 / 刷新全局 Cursor Skill

Skill 对**所有** Cursor 工作区可见，但描述里限制为 **仅 Dota 2 Mod 任务**使用。

```bash
git clone https://github.com/ZhanYangFan/create-dota2-ai-mod.git
cd create-dota2-ai-mod
npm run install-skill
```

`npm install` / `npx` 本包时也会通过 `postinstall` 尝试安装 Skill。

Skill 源文件：`cursor-skill/SKILL.md` → 安装到 `~/.cursor/skills/dota2-create-ai-mod/`

## 已有 TS 项目只加 AI 工作流

```bash
cd your-ts-addon
npx --yes github:ZhanYangFan/create-dota2-ai-mod init
```

## 选项

| 选项 | 含义 |
|------|------|
| `--skip-install` | 不跑项目的 `npm install`（不 junction 到 Steam） |
| `--skip-git` | 保留模板 `.git`（默认删除） |

## 仓库结构

```text
create-dota2-ai-mod/
├── bin/cli.js              # CLI
├── lib/                    # scaffold / overlay
├── templates/              # .cursor + GDD 模板
├── cursor-skill/SKILL.md   # 全局 Cursor Skill（进 git）
├── scripts/install-skill.js
└── package.json
```

## License

MIT
