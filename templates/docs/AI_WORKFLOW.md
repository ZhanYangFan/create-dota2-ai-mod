# AI 工作流说明（{{ADDON_NAME}}）

本项目由 **create-dota2-ai-mod** 脚手架生成，默认具备：

1. **ModDota TypeScript 模板**（TSTL + Panorama TS）
2. **Cursor AI 工作流**（`.cursor/rules` + 项目 Skill）
3. **GDD / TODO** 设计驱动开发

## Agent 应遵守的顺序

1. 读 `GDD.md` / `TODO.md`（做什么）
2. 读 `.cursor/skills/dota2-workshop-modding/pitfalls.md`（别踩坑）
3. 用个人 Skill `dota2-typescript-mod` 写 TS（怎么写）
4. 地图/资源问题用 `dota2-workshop-tools`

## 日常命令

```bash
npm run dev
npm run launch
npm run build
```

## 扩展本工作流

- 新陷阱 → 更新 `pitfalls.md`
- 新玩法规格 → 增加 `.cursor/rules/your-game-*.mdc`
- 升级脚手架 → 更新 `create-dota2-ai-mod` 后对旧项目可再跑 `npx create-dota2-ai-mod init`（注意覆盖）
