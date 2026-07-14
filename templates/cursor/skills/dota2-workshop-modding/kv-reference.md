# Dota 2 KeyValues (KV) 文件完整参考

## KV 语法规则

- 交替的 `"Key" "Value"` 或 `"Key" { ... }` 嵌套
- 大小写敏感
- 多余/缺少的 `"` 或 `{}` 会导致其后所有 KV 失效
- 注释用 `//`
- 空格和缩进任意，建议用 Tab
- 可用 `#base "other_file.txt"` 引入其他 KV 文件
- 多等级数值用空格分隔: `"AbilityCooldown" "10.0 9.0 8.0 7.0"`

## npc_units_custom.txt 完整 KeyValues

```
"DOTAUnits"
{
    "Version" "1"

    "unit_name"
    {
        // === 基础 ===
        "BaseClass"                 "npc_dota_creature"
        // 常用 BaseClass:
        //   npc_dota_creature     — 通用生物 (推荐，支持 Creature 块)
        //   npc_dota_building     — 建筑 (塔/兵营/Ancient)
        //   npc_dota_creep        — 普通小兵
        //   npc_dota_creep_neutral — 野怪

        "Model"                     "models/creeps/lane_creeps/creep_radiant_melee/creep_radiant_melee.vmdl"
        "ModelScale"                "1.0"
        "Level"                     "1"
        "SoundSet"                  "Creep_Good_Melee"
        "GameSoundsFile"            "soundevents/game_sounds_creeps.vsndevts"

        // === 技能 (最多16个) ===
        "AbilityLayout"             "4"
        "Ability1"                  ""
        "Ability2"                  ""

        // === 护甲 ===
        "ArmorPhysical"             "2"
        "MagicalResistance"         "0"

        // === 攻击 ===
        "AttackCapabilities"        "DOTA_UNIT_CAP_MELEE_ATTACK"
        // DOTA_UNIT_CAP_MELEE_ATTACK / RANGED_ATTACK / NO_ATTACK
        "AttackDamageMin"           "25"
        "AttackDamageMax"           "30"
        "AttackDamageType"          "DAMAGE_TYPE_ArmorPhysical"
        "AttackRate"                "1.6"
        "AttackAnimationPoint"      "0.5"
        "AttackRange"               "128"
        "ProjectileModel"           ""  // 远程单位投射物模型
        "ProjectileSpeed"           ""  // 远程投射物速度

        // === 属性 (仅英雄有效) ===
        "AttributePrimary"          "DOTA_ATTRIBUTE_STRENGTH"
        "AttributeBaseStrength"     "20"
        "AttributeStrengthGain"     "2.0"
        "AttributeBaseAgility"      "15"
        "AttributeAgilityGain"      "1.5"
        "AttributeBaseIntelligence" "18"
        "AttributeIntelligenceGain" "1.8"

        // === 移动 ===
        "MovementCapabilities"      "DOTA_UNIT_CAP_MOVE_GROUND"
        // DOTA_UNIT_CAP_MOVE_GROUND / MOVE_FLY / MOVE_NONE
        "MovementSpeed"             "300"
        "MovementTurnRate"          "0.6"

        // === 状态 ===
        "StatusHealth"              "500"
        "StatusHealthRegen"         "1.0"
        "StatusMana"                "200"
        "StatusManaRegen"           "1.0"
        "StatusStartingMana"        "-1"    // -1 = 满蓝

        // === 视野 ===
        "VisionDaytimeRange"        "800"
        "VisionNighttimeRange"      "600"

        // === 赏金 ===
        "BountyXP"                  "30"
        "BountyGoldMin"             "15"
        "BountyGoldMax"             "20"

        // === 队伍 ===
        "TeamName"                  "DOTA_TEAM_BADGUYS"
        // DOTA_TEAM_GOODGUYS / BADGUYS / NEUTRALS / CUSTOM_1 ~ CUSTOM_8

        // === 战斗分类 ===
        "CombatClassAttack"         "DOTA_COMBAT_CLASS_ATTACK_BASIC"
        "CombatClassDefend"         "DOTA_COMBAT_CLASS_DEFEND_WEAK"
        "UnitRelationshipClass"     "DOTA_NPC_UNIT_RELATIONSHIP_TYPE_DEFAULT"

        // === 碰撞体 ===
        "BoundsHullName"            "DOTA_HULL_SIZE_REGULAR"
        // DOTA_HULL_SIZE_SMALL / REGULAR / HERO / TOWER / BARRACKS

        // === VScript AI ===
        "vscripts"                  "ai/my_unit_ai.lua"

        // === Creature 块 (仅 npc_dota_creature) ===
        "Creature"
        {
            "CanRespawn"                "0"
            "DisableClumpingBehavior"   "1"

            // === Creature AI ===
            "DefaultState"      "Assault"
            "States"
            {
                "Assault"
                {
                    "Name"          "Assault"
                    "Aggression"    "100.0"
                    "Avoidance"     "0.0"
                    "Support"       "0.0"
                }
            }

            // === 装备外观 ===
            "EquippedItems"
            {
                "Wearable1" { "ItemDef" "64" }
                "Wearable2" { "ItemDef" "65" }
            }

            // === 等级加成 ===
            "HPGain"                "100"
            "DamageGain"            "5"
            "ArmorGain"             "1"
            "MagicResistGain"       "1"
            "MoveSpeedGain"         "5"
            "BountyGain"            "3"
            "XPGain"                "20"

            // === 物品 ===
            "EquippedItems"
            {
                "Item1"
                {
                    "Item"  "item_boots"
                }
            }
        }
    }
}
```

## npc_abilities_custom.txt 技能 KV

### DataDriven 技能 (ability_datadriven)

```
"DOTAAbilities"
{
    "Version" "1"

    "my_datadriven_ability"
    {
        "BaseClass"             "ability_datadriven"
        "AbilityTextureName"    "axe_berserkers_call"

        // === 行为 (可组合用 |) ===
        "AbilityBehavior"       "DOTA_ABILITY_BEHAVIOR_NO_TARGET"
        // DOTA_ABILITY_BEHAVIOR_NO_TARGET
        // DOTA_ABILITY_BEHAVIOR_UNIT_TARGET
        // DOTA_ABILITY_BEHAVIOR_POINT
        // DOTA_ABILITY_BEHAVIOR_PASSIVE
        // DOTA_ABILITY_BEHAVIOR_CHANNELLED
        // DOTA_ABILITY_BEHAVIOR_AOE
        // DOTA_ABILITY_BEHAVIOR_HIDDEN
        // DOTA_ABILITY_BEHAVIOR_IMMEDIATE
        // DOTA_ABILITY_BEHAVIOR_TOGGLE

        "AbilityUnitTargetTeam" "DOTA_UNIT_TARGET_TEAM_ENEMY"
        "AbilityUnitTargetType" "DOTA_UNIT_TARGET_HERO | DOTA_UNIT_TARGET_BASIC"
        "AbilityUnitTargetFlags" "DOTA_UNIT_TARGET_FLAG_NONE"
        "AbilityUnitDamageType" "DAMAGE_TYPE_MAGICAL"

        "AbilityType"           "DOTA_ABILITY_TYPE_BASIC"
        // DOTA_ABILITY_TYPE_BASIC / ULTIMATE / ATTRIBUTES

        // === 数值 ===
        "MaxLevel"              "4"
        "RequiredLevel"         "1"
        "LevelsBetweenUpgrades" "2"
        "AbilityCastRange"      "600"
        "AbilityCastPoint"      "0.3"
        "AbilityCooldown"       "10.0 9.0 8.0 7.0"
        "AbilityManaCost"       "100 110 120 130"
        "AbilityDamage"         "100 175 250 325"
        "AbilityDuration"       "5.0"
        "AoERadius"             "300"
        "AbilityChannelTime"    "3.0"
        "AbilityCastAnimation"  "ACT_DOTA_CAST_ABILITY_1"

        // === 自定义特殊值 ===
        "AbilityValues"
        {
            "damage"            "100 175 250 325"
            "radius"            "300"
            "stun_duration"     "1.0 1.5 2.0 2.5"
        }
        // 旧语法 (仍可用):
        "AbilitySpecial"
        {
            "01"
            {
                "var_type"  "FIELD_INTEGER"
                "damage"    "100 175 250 325"
            }
            "02"
            {
                "var_type"  "FIELD_FLOAT"
                "stun_duration" "1.0 1.5 2.0 2.5"
            }
        }

        // === Precache ===
        "precache"
        {
            "particle"      "particles/my_particle.vpcf"
            "soundfile"     "soundevents/my_sounds.vsndevts"
            "model"         "models/my_model.vmdl"
        }

        // === DataDriven 事件 ===
        "OnSpellStart"
        {
            "RunScript"
            {
                "ScriptFile"    "abilities/my_ability.lua"
                "Function"      "OnSpellStart"
            }
            "FireSound"
            {
                "EffectName"    "Hero_Axe.Berserkers_Call"
                "Target"        "CASTER"
            }
            "Damage"
            {
                "Target"        "TARGET"
                "Type"          "DAMAGE_TYPE_MAGICAL"
                "Damage"        "%damage"
            }
            "ApplyModifier"
            {
                "ModifierName"  "modifier_my_buff"
                "Target"        "CASTER"
                "Duration"      "%duration"
            }
        }

        // === Modifiers ===
        "Modifiers"
        {
            "modifier_my_buff"
            {
                "IsBuff"        "1"
                "IsHidden"      "0"
                "Duration"      "%duration"
                "Properties"
                {
                    "MODIFIER_PROPERTY_MOVESPEED_BONUS_PERCENTAGE"   "30"
                    "MODIFIER_PROPERTY_ATTACKSPEED_BONUS_CONSTANT"   "50"
                }
                "States"
                {
                    "MODIFIER_STATE_MAGIC_IMMUNE" "MODIFIER_STATE_VALUE_ENABLED"
                }
                "ThinkInterval"  "1.0"
                "OnIntervalThink"
                {
                    "Heal"
                    {
                        "Target"        "TARGET"
                        "HealAmount"    "%heal_per_second"
                    }
                }
            }
        }
    }
}
```

### Lua 技能 (ability_lua)

```
"my_lua_ability"
{
    "BaseClass"             "ability_lua"
    "ScriptFile"            "abilities/my_lua_ability"
    "AbilityTextureName"    "lina_dragon_slave"
    "AbilityBehavior"       "DOTA_ABILITY_BEHAVIOR_POINT"
    "AbilityUnitDamageType" "DAMAGE_TYPE_MAGICAL"
    "AbilityCastRange"      "800"
    "AbilityCooldown"       "8.0 7.0 6.0 5.0"
    "AbilityManaCost"       "90 105 120 135"
    "AbilityValues"
    {
        "damage"    "110 180 250 320"
        "radius"    "275"
    }
}
```

## npc_items_custom.txt 物品 KV

```
"DOTAAbilities"
{
    "Version" "1"

    "item_custom_sword"
    {
        "BaseClass"             "item_datadriven"
        "AbilityTextureName"    "item_broadsword"
        "AbilityBehavior"       "DOTA_ABILITY_BEHAVIOR_PASSIVE"
        "ItemCost"              "1500"
        "ItemShopTags"          "damage"
        "ItemQuality"           "epic"
        "ItemAliases"           "custom sword"
        "ItemShareability"      "ITEM_NOT_SHAREABLE"
        "ItemDeclarations"      "DECLARE_PURCHASES_TO_TEAMMATES"
        "SideShop"              "0"

        "Modifiers"
        {
            "modifier_item_custom_sword"
            {
                "Passive"   "1"
                "IsHidden"  "1"
                "Properties"
                {
                    "MODIFIER_PROPERTY_PREATTACK_BONUS_DAMAGE" "40"
                    "MODIFIER_PROPERTY_ATTACKSPEED_BONUS_CONSTANT" "15"
                }
            }
        }
    }
}
```

## npc_heroes_custom.txt 英雄覆盖

```
"DOTAHeroes"
{
    "npc_dota_hero_sven"
    {
        "override_hero"     "npc_dota_hero_sven"

        // 替换技能
        "Ability1"          "sven_storm_hammer"
        "Ability2"          "sven_great_cleave"
        "Ability3"          "sven_warcry"
        "Ability6"          "sven_gods_strength"

        // 修改属性
        "AttributeBaseStrength"     "25"
        "AttributeStrengthGain"     "3.0"

        // 修改攻击
        "AttackDamageMin"           "45"
        "AttackDamageMax"           "47"

        // 修改移速
        "MovementSpeed"             "325"
    }
}
```

## herolist.txt 英雄选择列表

```
"CustomHeroList"
{
    // "1" = 可选, "0" = 不可选
    "npc_dota_hero_sven"        "1"
    "npc_dota_hero_lina"        "1"
    "npc_dota_hero_axe"         "1"
    "npc_dota_hero_dazzle"      "1"
    "npc_dota_hero_sniper"      "1"
}
```

## addon_<lang>.txt 本地化

```
"lang"
{
    "Language"  "schinese"
    "Tokens"
    {
        "addon_game_name"                   "遗迹守卫"
        "npc_dota_hero_sven"                "斯温"
        "DOTA_Tooltip_ability_my_ability"    "我的技能"
        "DOTA_Tooltip_ability_my_ability_Description" "技能描述文本。伤害: %damage%"
        "DOTA_Tooltip_ability_my_ability_Lore" "技能背景故事"
        "DOTA_Tooltip_ability_my_ability_Note0" "附加说明"
        "npc_dota_creature_melee_grunt"     "近战步兵"
    }
}
```

## 常用模型路径

```
// 小兵
models/creeps/lane_creeps/creep_radiant_melee/creep_radiant_melee.vmdl
models/creeps/lane_creeps/creep_radiant_ranged/creep_radiant_ranged.vmdl
models/creeps/lane_creeps/creep_bad_melee/creep_bad_melee.vmdl
models/creeps/lane_creeps/creep_bad_ranged/creep_bad_ranged.vmdl

// 超级兵
models/creeps/lane_creeps/creep_radiant_melee_mega/creep_radiant_melee_mega.vmdl
models/creeps/lane_creeps/creep_bad_melee_mega/creep_bad_melee_mega.vmdl

// Boss
models/creeps/roshan/roshan.vmdl

// 建筑
models/props_structures/radiant_ancient001.vmdl
models/props_structures/dire_ancient001.vmdl
models/props_structures/radiant_tower001.vmdl
models/props_structures/dire_tower001.vmdl
models/props_structures/radiant_barracks001.vmdl

// 隐形占位
models/development/invisiblebox.vmdl
```

## 常用英雄内部名称

```
npc_dota_hero_sven          // 斯温
npc_dota_hero_lina          // 莉娜
npc_dota_hero_axe           // 斧王
npc_dota_hero_dazzle        // 戴泽
npc_dota_hero_sniper        // 狙击手
npc_dota_hero_juggernaut    // 主宰
npc_dota_hero_crystal_maiden // 冰女
npc_dota_hero_pudge         // 帕吉
npc_dota_hero_phantom_assassin // 幻影刺客
npc_dota_hero_invoker       // 祈求者
npc_dota_hero_lion          // 莱恩
npc_dota_hero_witch_doctor  // 巫医
npc_dota_hero_earthshaker   // 撼地者
npc_dota_hero_tidehunter    // 潮汐猎人
npc_dota_hero_omniknight    // 全能骑士
npc_dota_hero_dragon_knight // 龙骑士
npc_dota_hero_windrunner    // 风行者
npc_dota_hero_shadow_fiend  // 影魔
npc_dota_hero_vengefulspirit // 复仇之魂
npc_dota_hero_skeleton_king // 冥魂大帝
```
