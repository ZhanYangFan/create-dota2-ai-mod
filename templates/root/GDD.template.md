# {{ADDON_NAME}} — Game Design Document

> 由 create-dota2-ai-mod 生成。先填设计，再写代码。

## 一、概述

| 项目 | 内容 |
|------|------|
| 名称 | {{ADDON_NAME}} |
| 类型 | （例：PvE 合作 / 对战 / Roguelike） |
| 平台 | Dota 2 Workshop |
| 玩家数 | |
| 单局时长 | |
| 灵感来源 | |

### 一句话描述

> …

## 二、核心玩法循环

```
选英雄 → … → 胜利/失败
```

- **胜利条件**：
- **失败条件**：

## 三、地图与实体

列出 Hammer / 脚本依赖的实体名（`Entities:FindByName`）：

| 实体 Name | 用途 |
|-----------|------|
| `ancient_position` | 示例：遗迹 |
| `enemy_spawn_point` | 示例：刷怪点 |

## 四、系统列表

| 系统 | 说明 | 优先级 |
|------|------|--------|
| GameMode | 规则、队伍、事件入口 | P0 |
| … | | |

## 五、数值与波次 / 模式规则

（按需填写）

## 六、UI

| 面板 | 数据来源 | 备注 |
|------|----------|------|
| HUD | CustomNetTables `game_state` | |

## 七、技术备注

- 逻辑：TypeScript（TSTL）
- 数据：KV
- UI：Panorama TS
