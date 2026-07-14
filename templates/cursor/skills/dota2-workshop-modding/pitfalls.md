# Dota 2 Workshop 已知陷阱与踩坑记录

本文件记录开发「遗迹守卫」过程中实际遇到的问题及解决方案。开发新功能前**必须先查阅**。

---

## 一、Panorama UI 编译规则

### 1. `custom_ui_manifest.xml` 格式

**错误**：`Found duplicate root panel tag; only one per file permitted`

正确写法——不能有 XML 声明，`<CustomUIElement>` 必须被 `<Panel>` 包裹：

```xml
<root>
    <Panel>
        <CustomUIElement type="Hud" layoutfile="file://{resources}/layout/custom_game/hud.xml" />
        <CustomUIElement type="Hud" layoutfile="file://{resources}/layout/custom_game/debug_panel.xml" />
    </Panel>
</root>
```

违规写法（都会报错）：

```xml
<!-- 错误1：有 XML 声明 -->
<?xml version="1.0" encoding="utf-8"?>
<root>...</root>

<!-- 错误2：CustomUIElement 直接放在 <root> 下，没有 <Panel> 包裹 -->
<root>
    <CustomUIElement type="Hud" layoutfile="..." />
</root>
```

### 2. 布局文件根面板不能有 `id`

**错误**：`Found root panel with 'id' attribute, which is not permitted`

`<root>` 的直接子 `<Panel>` 不能设 `id`。需要嵌套一层：

```xml
<!-- 正确 -->
<root>
    <styles>...</styles>
    <scripts>...</scripts>
    <Panel hittest="false">
        <Panel id="MyRoot">
            ...
        </Panel>
    </Panel>
</root>

<!-- 错误 -->
<root>
    <Panel id="MyRoot" hittest="false">
        ...
    </Panel>
</root>
```

### 3. 根面板必须设置宽高

如果根面板（`<root>` 直接子 `<Panel>`）没有 CSS 设置 `width: 100%; height: 100%;`，所有子元素尺寸会为 0，**完全不可见且不报错**。

解决：给根面板加 CSS class 并设置全屏尺寸：

```xml
<Panel class="RootOuter" hittest="false">
```

```css
.RootOuter {
    width: 100%;
    height: 100%;
}
```

### 4. 引擎编译缓存

Panorama 文件的编译结果会被引擎缓存。如果一次编译失败被缓存了，即使修复了文件，**不重启 Workshop Tools 就不会重新编译**。

标准操作流程：
1. 修改 Panorama XML/CSS/JS 文件
2. **完全关闭** Workshop Tools（不是只关游戏窗口）
3. 重新启动 Workshop Tools
4. 在控制台执行 `dota_launch_custom_game <addon_name> <map_name>`

### 5. Panorama CSS 不是 Web CSS

| Panorama | Web CSS 等价 |
|----------|-------------|
| `flow-children: down/right` | `display: flex; flex-direction` |
| `visibility: collapse` | `display: none` |
| `horizontal-align: center` | `align-items: center`（横向） |
| `vertical-align: center` | `justify-content: center`（纵向） |

**不支持的属性**：`position: absolute/relative/fixed`、`display`、`float`、`z-index`。
用 `margin-left`/`margin-top` + `horizontal-align`/`vertical-align` 替代定位。

---

## 二、文件编码规则

### 1. UTF-8 无 BOM

所有文件（`.xml`、`.txt`、`.css`、`.js`、`.lua`）必须保存为 **UTF-8 无 BOM**。

**错误**：`Unable to determine buffer encoding`

BOM（字节序标记，`EF BB BF`）会导致 KV 解析器无法识别文件编码，首个键被读坏，整份数据失效。

检测方法（PowerShell）：

```powershell
$b = [System.IO.File]::ReadAllBytes("file.txt")
if ($b[0] -eq 239 -and $b[1] -eq 187 -and $b[2] -eq 191) { "HAS BOM" }
```

修复方法：

```powershell
$content = [System.IO.File]::ReadAllText("file.txt")
[System.IO.File]::WriteAllText("file.txt", $content, (New-Object System.Text.UTF8Encoding($false)))
```

### 2. `custom_net_tables.txt` 必须用 KV3 格式

位于 `game/scripts/custom_net_tables.txt`，**不是**普通 KV1 格式，需要 KV3 header：

```
<!-- kv3 encoding:text:version{e21c7f3c-8a33-41c5-9977-a76d3a32aa0d} format:generic:version{7412167c-06e9-4698-aff2-e63eb59037e7} -->
{
    custom_net_tables =
    [
        "game_state",
    ]
}
```

**错误写法**（KV1 格式，会报 `Unable to determine buffer encoding`）：

```
"CustomNetTables"
{
    "game_state" "1"
}
```

---

## 三、KV 数据文件规则

### 1. 自定义物品 ID 范围

**错误**：`FATAL ERROR: Encountered duplicate assigned ability id: 1005`

自定义物品（`npc_items_custom.txt`）会被分配 ability ID。如果 ID 与 Dota 2 内置技能冲突，会导致致命错误。

**规则**：自定义物品 ID 必须使用 **90000+** 范围：

```
"item_my_custom_item"
{
    "ID"  "90001"
    ...
}
```

### 2. KV 语法错误的连锁效应

KV 文件中一处引号或花括号不匹配，会导致**该位置之后的所有条目**全部失效，且不一定有明确报错。

调试方法：逐段注释排查，或用外部 KV 校验工具。

### 3. `SetCustomHeroMaxLevel` 已废弃

日志会出现 `SetCustomHeroMaxLevel is a deprecated API`。使用以下替代：

```lua
GameRules:GetGameModeEntity():SetCustomXPRequiredToReachNextLevel({
    0, 200, 230, 260, ...  -- 每级所需经验
})
```

---

## 四、调试流程

### VConsole 日志定位问题

1. 在 Workshop Tools 中启动游戏后，打开 VConsole2
2. 搜索关键词：`ERROR`、`FATAL`、`Failed`、`Unable`
3. 重点关注 Panorama 编译输出（`Recompiling resource asset`、`RESOURCE COMPILE ERROR`）

### 常见错误信息对照表

| 错误信息 | 原因 | 解决 |
|---------|------|------|
| `Found duplicate root panel tag` | manifest 有 XML 声明或缺 `<Panel>` 包裹 | 见上文一.1 |
| `Found root panel with 'id' attribute` | 根面板直接子 Panel 带了 id | 见上文一.2 |
| `Unable to determine buffer encoding` | 文件有 BOM 或 KV3 格式不对 | 见上文二.1/二.2 |
| `Encountered duplicate assigned ability id` | 物品 ID 与内置技能冲突 | 见上文三.1 |
| `Unknown custom nettable 'xxx'` | net_tables.txt 格式不对或有 BOM | 见上文二.2 |
| UI 不可见但无报错 | 根面板没设宽高 | 见上文一.3 |
| `SetCustomHeroMaxLevel is a deprecated API` | API 已废弃 | 见上文三.3 |

### 修改后的测试清单

- [ ] 文件编码为 UTF-8 无 BOM
- [ ] XML 文件没有 `<?xml?>` 声明
- [ ] manifest 有 `<Panel>` 包裹层
- [ ] 布局文件根面板无 `id` 属性
- [ ] 根面板 CSS 设置了 `width: 100%; height: 100%;`
- [ ] 完全重启 Workshop Tools（清除编译缓存）
- [ ] 在 VConsole 中搜索 ERROR 确认无编译错误

---

## 五、item_datadriven 注意事项

### 1. Modifier Properties 中不要用 %variable 引用

`item_datadriven` 的 `Modifiers > Properties` 块中使用 `%variable` 引用 `AbilitySpecial` 的值**可能不生效**（尤其是地面拾取的物品）。直接使用硬编码数值更可靠：

```
// 正确 — 直接写数值
"Properties"
{
    "MODIFIER_PROPERTY_PHYSICAL_ARMOR_BONUS"  "12"
    "MODIFIER_PROPERTY_HEALTH_BONUS"          "250"
}

// 可能不生效 — 使用 %variable
"Properties"
{
    "MODIFIER_PROPERTY_PHYSICAL_ARMOR_BONUS"  "%bonus_armor"
}
```

`%variable` 在 `OnAttackLanded`、`Damage`、`Random > Chance` 等**动作块**中可以正常使用。

### 2. StashToHeroThink 频率不能太高

自定义的 Stash → Inventory 搬运逻辑（`SwapItems`）如果频率过高（< 1s），可能干扰原生物品的自动合成系统。合成需要物品在同一个容器中稳定存在一帧以上才能触发。

建议：`StashToHeroThink` 的返回间隔 >= 3.0 秒。

### 3. Panorama UI 跟踪世界坐标需要每帧更新

使用 `Game.WorldToScreenX/Y` 将世界坐标映射到屏幕坐标的 UI 面板，如果更新频率低（如 0.2s），在镜头拖拽时会明显漂移后归位。

解决方案：使用独立的 `$.Schedule(0.0, TrackFunc)` 循环（每帧更新），与数据更新循环分离。同时确保面板 CSS 没有 `transition` 属性影响位置变化。

### 4. AttachWearables 的 ItemDef 必须匹配英雄

`npc_units_custom.txt` 中 `Creature > AttachWearables` 的 `ItemDef` 如果填错英雄的 ID（如把 Techies 的 486-492 填给 Doom），会导致模型显示错误（显示其他英雄的饰品部件）。

获取正确 ID 的方法：在 Lua 中用 `LoadKeyValues("scripts/items/items_game.txt")` 遍历查找 `prefab == "default_item"` 且 `used_by_heroes` 包含目标英雄名的条目。
