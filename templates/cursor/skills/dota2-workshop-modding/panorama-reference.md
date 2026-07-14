# Dota 2 Panorama UI 开发参考

## 文件位置

```
content/dota_addons/<addon_name>/panorama/
├── layout/custom_game/
│   ├── custom_ui_manifest.xml    ← 必须存在，注册自定义 UI
│   └── hud.xml                   ← 自定义 HUD 布局
├── scripts/custom_game/
│   └── hud.js                    ← UI 逻辑
└── styles/custom_game/
    └── hud.css                   ← UI 样式
```

## custom_ui_manifest.xml

必须存在，注册自定义 HUD 面板。注意：**不能有 `<?xml?>` 声明**，`<CustomUIElement>` 必须被 `<Panel>` 包裹。

```xml
<root>
    <Panel>
        <CustomUIElement type="Hud" layoutfile="file://{resources}/layout/custom_game/hud.xml" />
        <CustomUIElement type="Hud" layoutfile="file://{resources}/layout/custom_game/debug_panel.xml" />
    </Panel>
</root>
```

`type` 可选值:
- `"Hud"` — 游戏内 HUD 覆盖层 (最常用)
- `"HeroSelection"` — 英雄选择界面
- `"GameSetup"` — 游戏设置界面
- `"FlyoutScoreboard"` — 计分板扩展
- `"EndScreen"` — 结算界面

## XML 布局

```xml
<root>
    <styles>
        <include src="file://{resources}/styles/custom_game/hud.css" />
    </styles>
    <scripts>
        <include src="file://{resources}/scripts/custom_game/hud.js" />
    </scripts>

    <!-- Snippets (可复用模板) -->
    <snippets>
        <snippet name="EnemyEntry">
            <Panel class="EnemyRow">
                <Image id="EnemyIcon" />
                <Label id="EnemyName" />
                <Label id="EnemyHP" />
            </Panel>
        </snippet>
    </snippets>

    <!-- 根面板不能有 id，需嵌套一层 -->
    <Panel class="RootOuter" hittest="false">
    <Panel id="CustomHUD">
        <Panel id="TopBar">
            <Label id="WaveLabel" text="Wave 1/10" />
            <Label id="TimerLabel" text="00:00" />
            <Label id="EnemyCountLabel" text="Enemies: 0" />
        </Panel>
        <Panel id="AncientStatus">
            <Panel id="AncientHPBarBg">
                <Panel id="AncientHPBar" />
            </Panel>
            <Label id="AncientHPText" text="5000/5000" />
        </Panel>
        <Panel id="BossWarning" class="Hidden">
            <Label text="BOSS INCOMING!" />
        </Panel>
    </Panel>
    </Panel>
</root>
```

### 常用 XML 元素

```xml
<Panel />                   <!-- 通用容器 -->
<Label text="Hello" />      <!-- 文本 -->
<Image src="s2r://..." />   <!-- 图片 -->
<TextButton text="Click" /> <!-- 按钮 -->
<TextEntry />               <!-- 输入框 -->
<ToggleButton />            <!-- 开关 -->
<DropDown />                <!-- 下拉选择 -->
<ProgressBar min="0" max="100" value="50" />
<DOTAHeroImage heroname="npc_dota_hero_sven" heroimagestyle="landscape" />
<DOTAItemImage itemname="item_blink" />
<DOTAAbilityImage abilityname="sven_storm_hammer" />
<DOTAScenePanel />          <!-- 3D 模型展示 -->
```

### XML 属性

```xml
<Panel
    id="MyPanel"
    class="MyClass AnotherClass"
    hittest="false"         <!-- false = 不接收鼠标事件，透传到游戏 -->
    visible="true"
    enabled="true"
    style="width: 200px; height: 100px;"
    onactivate="OnButtonClick()"
    onmouseover="OnHover()"
/>
```

## CSS 样式

Panorama CSS 与标准 CSS 类似，但有差异:

```css
/* 布局 */
#MyPanel {
    width: 300px;
    height: 200px;
    margin: 10px;
    padding: 5px;
    horizontal-align: center;       /* left / center / right */
    vertical-align: middle;         /* top / middle / bottom */
    flow-children: down;            /* down / right / none (子元素排列方向) */
    overflow: squish;               /* clip / squish / scroll / noclip */
}

/* 文本 */
Label {
    color: white;
    font-size: 24px;
    font-weight: bold;
    font-family: Radiance;          /* Dota 2 默认字体 */
    text-align: center;
    text-shadow: 2px 2px 4px black;
    text-overflow: ellipsis;
    letter-spacing: 2px;
    text-transform: uppercase;
}

/* 背景和边框 */
.MyClass {
    background-color: rgba(0, 0, 0, 0.7);
    background-image: url("s2r://panorama/images/hud/my_bg_png.vtex");
    background-size: cover;
    background-repeat: no-repeat;
    border: 2px solid #gold;
    border-radius: 8px;
    box-shadow: 0px 0px 10px 2px rgba(0, 0, 0, 0.5);
}

/* 动画过渡 */
.FadeIn {
    opacity: 1.0;
    transition-property: opacity;
    transition-duration: 0.3s;
    transition-timing-function: ease-in-out;
}

/* 变换 */
.Bounce {
    transform: scale3d(1.2, 1.2, 1.0);
    animation-name: BounceAnim;
    animation-duration: 0.5s;
    animation-iteration-count: 1;
}

@keyframes BounceAnim {
    0% { transform: scale3d(1.0, 1.0, 1.0); }
    50% { transform: scale3d(1.3, 1.3, 1.0); }
    100% { transform: scale3d(1.0, 1.0, 1.0); }
}

/* 显示/隐藏 */
.Hidden {
    visibility: collapse;   /* collapse = 不占空间, 类似 display:none */
}
```

### Panorama CSS vs Web CSS 差异

| 特性 | Panorama | Web CSS |
|------|---------|---------|
| 布局 | `flow-children: down/right` | `display: flex; flex-direction` |
| 隐藏 | `visibility: collapse` | `display: none` |
| 对齐 | `horizontal-align` / `vertical-align` | `align-items` / `justify-content` |
| 字体 | `font-family: Radiance` | 自定义 |
| 尺寸 | `width: 100%; height: fill-parent-flow` | `width: 100%; height: 100%` |
| 伪类 | `:hover` 支持 | 完整支持 |
| 选择器 | `#id`, `.class`, `Type` | 完整 CSS 选择器 |

## JavaScript API

### 面板操作

```javascript
// 查找面板
var panel = $("#MyPanel");                      // 在当前上下文中按 ID 查找
var panel = $.GetContextPanel();                // 当前脚本根面板
var child = panel.FindChildTraverse("ChildID"); // 递归查找子面板

// 属性
panel.visible = true;
panel.enabled = false;
panel.style.width = "200px";
panel.style.backgroundColor = "rgba(0,0,0,0.8)";
panel.text = "New Text";                       // Label 面板
panel.SetHasClass("Active", true);             // 添加/移除 CSS class
panel.AddClass("MyClass");
panel.RemoveClass("MyClass");
panel.ToggleClass("Active");

// 创建子面板
var newPanel = $.CreatePanel("Panel", parentPanel, "NewPanelID");
var label = $.CreatePanel("Label", parentPanel, "MyLabel");
label.text = "Hello World";

// 从 Snippet 创建
var entry = $.CreatePanel("Panel", parentPanel, "entry_" + id);
entry.BLoadLayoutSnippet("EnemyEntry");

// 删除
panel.DeleteAsync(0.0);
```

### 定时器

```javascript
$.Schedule(1.0, function() {
    // 1秒后执行
});

// 循环更新
function UpdateLoop() {
    // 更新逻辑
    $.Schedule(0.1, UpdateLoop);
}
UpdateLoop();
```

### CustomNetTables (读取服务端数据)

```javascript
// 获取值
var data = CustomNetTables.GetTableValue("table_name", "key");

// 监听变化
CustomNetTables.SubscribeNetTableListener("table_name", function(tableName, key, data) {
    if (key === "wave_info") {
        $("#WaveLabel").text = "Wave: " + data.current_wave + "/" + data.max_waves;
    }
});
```

### CustomGameEvents (事件通信)

```javascript
// 监听服务端事件
GameEvents.Subscribe("boss_spawned", function(data) {
    $("#BossWarning").RemoveClass("Hidden");
    $.Schedule(3.0, function() {
        $("#BossWarning").AddClass("Hidden");
    });
});

// 发送事件到服务端
GameEvents.SendCustomGameEventToServer("player_ready", {
    player_id: Players.GetLocalPlayer()
});
```

### 游戏 API

```javascript
// 玩家信息
var localPlayerID = Players.GetLocalPlayer();
var teamID = Players.GetTeam(localPlayerID);
var heroName = Players.GetPlayerSelectedHero(localPlayerID);
var heroEntityIndex = Players.GetPlayerHeroEntityIndex(localPlayerID);
var playerName = Players.GetPlayerName(localPlayerID);

// 英雄信息
var heroName = Entities.GetUnitName(heroEntityIndex);
var health = Entities.GetHealth(heroEntityIndex);
var maxHealth = Entities.GetMaxHealth(heroEntityIndex);

// 技能信息
var abilityCount = Entities.GetAbilityCount(heroEntityIndex);
var abilityEntityIndex = Entities.GetAbility(heroEntityIndex, slot);
var abilityName = Abilities.GetAbilityName(abilityEntityIndex);
var cooldown = Abilities.GetCooldownTimeRemaining(abilityEntityIndex);
var level = Abilities.GetLevel(abilityEntityIndex);

// 物品信息
var itemEntityIndex = Entities.GetItemInSlot(heroEntityIndex, slot);  // 0-8
var itemName = Abilities.GetAbilityName(itemEntityIndex);

// UI 控制
GameUI.SetDefaultUIEnabled(DotaDefaultUIElement_t.DOTA_DEFAULT_UI_TOP_HEROES, false);
GameUI.SetDefaultUIEnabled(DotaDefaultUIElement_t.DOTA_DEFAULT_UI_TOP_BAR, false);
GameUI.SetDefaultUIEnabled(DotaDefaultUIElement_t.DOTA_DEFAULT_UI_ACTION_MINIMAP, true);

// 可隐藏的默认 UI:
// DOTA_DEFAULT_UI_TOP_HEROES
// DOTA_DEFAULT_UI_TOP_BAR
// DOTA_DEFAULT_UI_FLYOUT_SCOREBOARD
// DOTA_DEFAULT_UI_ACTION_PANEL
// DOTA_DEFAULT_UI_ACTION_MINIMAP
// DOTA_DEFAULT_UI_INVENTORY_PANEL
// DOTA_DEFAULT_UI_INVENTORY_SHOP
// DOTA_DEFAULT_UI_KILLCAM
// DOTA_DEFAULT_UI_TOP_BAR_BACKGROUND
// DOTA_DEFAULT_UI_ENDGAME
// DOTA_DEFAULT_UI_QUICK_STATS

// 音效
Game.EmitSound("ui_chat_slide_in");
```

### 完整 HUD 示例

```javascript
// hud.js — 遗迹守卫 自定义 HUD 逻辑

function UpdateGameState() {
    var waveInfo = CustomNetTables.GetTableValue("game_state", "wave_info");
    if (waveInfo) {
        $("#WaveLabel").text = "Wave " + waveInfo.current_wave + "/" + waveInfo.max_waves;
        $("#EnemyCountLabel").text = "Enemies: " + waveInfo.enemies_alive;
    }

    var ancientInfo = CustomNetTables.GetTableValue("game_state", "ancient");
    if (ancientInfo) {
        var pct = ancientInfo.hp / ancientInfo.max_hp * 100;
        $("#AncientHPBar").style.width = pct + "%";
        $("#AncientHPText").text = ancientInfo.hp + "/" + ancientInfo.max_hp;
        if (pct < 30) {
            $("#AncientHPBar").AddClass("Critical");
        } else {
            $("#AncientHPBar").RemoveClass("Critical");
        }
    }

    $.Schedule(0.1, UpdateGameState);
}

GameEvents.Subscribe("wave_started", function(data) {
    $("#WaveAlert").RemoveClass("Hidden");
    $("#WaveAlertText").text = "Wave " + data.wave_number + " Incoming!";
    $.Schedule(3.0, function() {
        $("#WaveAlert").AddClass("Hidden");
    });
    Game.EmitSound("General.PingWarning");
});

GameEvents.Subscribe("boss_spawned", function(data) {
    $("#BossWarning").RemoveClass("Hidden");
    $.Schedule(5.0, function() {
        $("#BossWarning").AddClass("Hidden");
    });
    Game.EmitSound("Roshan.Death");
});

GameEvents.Subscribe("game_victory", function(data) {
    $("#VictoryScreen").RemoveClass("Hidden");
});

GameEvents.Subscribe("game_defeat", function(data) {
    $("#DefeatScreen").RemoveClass("Hidden");
});

// 隐藏不需要的默认 UI
GameUI.SetDefaultUIEnabled(DotaDefaultUIElement_t.DOTA_DEFAULT_UI_TOP_HEROES, false);

UpdateGameState();
```
