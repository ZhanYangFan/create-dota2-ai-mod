# Dota 2 Workshop 官方 / 社区资源索引

开发时遇到不确定的问题，按以下优先级查阅：
1. 本项目 `pitfalls.md`（已知踩坑）
2. 下方 Wiki / ModDota 链接
3. GitHub 开源项目源码

---

## 官方 Valve Developer Wiki

### 总览
- [Workshop Tools 总览](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools)
- [Addon 文件结构](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Addon_Overview/File_Structure)
- [Custom Game Setup](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Custom_Game_Setup)

### Panorama UI
- [Panorama 总述](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama)
- [Panorama Panels](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama/Panels)
- [Panorama CSS 属性](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama/CSS_Properties)
- [Panorama JavaScript](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama/JavaScript)
- [Panorama JS API](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama/Javascript/API)
- [Custom UI Manifest](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama/Custom_UI_Manifest)
- [Panorama Debugger](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama/Panorama_Debugger)
- [Panorama 本地化](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama/Localization)

### VScript / Lua
- [Scripting 总览](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Scripting)
- [Scripting API](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Scripting/API)
- [Script Functions 列表](https://developer.valvesoftware.com/wiki/List_of_Dota_2_Script_Functions)
- [Game Events 监听](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Scripting/Listening_to_game_events)
- [Script Filters](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Script_Filters)
- [DataDriven Abilities](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Scripting/Abilities_Data_Driven)
- [Lua 调试](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Scripting/Debugging_Lua_scripts)

### KeyValues
- [KeyValues (KV1)](https://developer.valvesoftware.com/wiki/KeyValues)
- [KeyValues3 (KV3)](https://developer.valvesoftware.com/wiki/KeyValues3)
- [Custom Net Tables](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Custom_Nettables)

---

## ModDota 社区

### 文档与 API
- [ModDota Lua API 文档](https://docs.moddota.com/) — 自动生成，最全的 API 参考
- [服务端 Lua API](https://docs.moddota.com/lua_server/)
- [服务端枚举常量](https://docs.moddota.com/lua_server_enums/)
- [ModDota API GitHub](https://github.com/ModDota/API) — TypeScript 声明文件

### 入门教程
- [Getting Started](https://moddota.com/getting-started)
- [Scripting Introduction](https://moddota.com/scripting-introduction)

### KV 与 DataDriven
- [Ability KeyValues](https://moddota.com/abilities/ability-keyvalues/)
- [Unit KeyValues](https://moddota.com/units/unit-keyvalues/)
- [DataDriven Events & Modifiers](https://moddota.com/abilities/datadriven/datadriven-ability-events-modifiers)

### 进阶
- [Dota Filters](https://moddota.com/scripting/using-dota-filters)
- [Panorama + TypeScript](https://moddota.com/panorama/introduction-to-panorama-ui-with-typescript/)
- [Panorama Webpack](https://moddota.com/panorama/webpack/)

---

## GitHub 开源项目参考

### 起步模板
| 项目 | 说明 |
|------|------|
| [DarkoniusXNG/barebones](https://github.com/DarkoniusXNG/barebones) | 最常用的 Lua 骨架模板，含事件系统、Timers |
| [ModDota/TypeScriptAddonTemplate](https://github.com/ModDota/TypeScriptAddonTemplate) | TypeScript 模板（编译到 Lua + Panorama） |
| [bmddota/barebones](https://github.com/bmddota/barebones) | 经典 barebones（较老但仍有参考价值） |

### 塔防 / PVE 项目（与遗迹守卫最相关）
| 项目 | 说明 |
|------|------|
| [MNoya/Element-TD](https://github.com/MNoya/Element-TD) | Element TD 完整源码 — 塔防波次系统、Boss、物品 |
| [n-gao/LegionTD-Reborn](https://github.com/n-gao/LegionTD-Reborn) | Legion TD 重制 — 单位生成、经济系统 |
| [windy10v10ai/game](https://github.com/windy10v10ai/game) | 10v10 AI 现代项目 — TypeScript 架构 |

### 实用库
| 项目 | 说明 |
|------|------|
| [MNoya/BuildingHelper](https://github.com/MNoya/BuildingHelper) | 建筑放置系统 |
| [Perryvw/CustomHeroSelection](https://github.com/Perryvw/CustomHeroSelection) | 自定义英雄选择 UI |

---

## 其他参考
- [Source 2 Wiki](https://www.source2.wiki/) — Hammer 实体、KV 参考
- [SteamDatabase/GameTracking-Dota2](https://github.com/SteamDatabase/GameTracking-Dota2) — Dota 2 官方数据追踪（addon 示例如 overthrow）
- [Wayback: Panorama](https://web.archive.org/web/20181130123015/https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools/Panorama) — Wiki 被 Anubis 拦截时的备用
