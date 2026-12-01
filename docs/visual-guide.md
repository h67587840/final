# 像素風美術指南

| 方案 | 理由 | English keywords | 5 色票與用途 | 字型 |
|---|---|---|---|---|
| 16-bit 森林戰棋（採用） | 符合提供的格狀地圖與像素角色 | 16-bit pixel art, tactical RPG, crisp outlines, tile map, fantasy | #774022 地形線；#F8F4F2 文字；#F07F42 強調；#285C36 草地；#1C2940 面板 | Noto Sans TC |
| 復古掌機奇幻 | 低色數，手機小圖清晰 | handheld pixel game, limited palette, chunky pixels, high contrast | #263238 背景；#F8F4F2 字；#F07F42 重點；#78A85A 草；#E7C65A 金邊 | Noto Sans TC |
| 像素繪本冒險 | 中年級友善，保留戰術格 | storybook pixel art, bright palette, readable UI, friendly hero | #774022 樹幹；#F8F4F2 字；#F07F42 重點；#4C8E55 葉；#7CC7D6 冰水 | Noto Sans TC／Noto Serif TC |

Google Fonts 官方中繼資料列 Noto Sans TC 為 OFL 授權字型：[字型資料](https://github.com/google/fonts/blob/main/ofl/notosanstc/METADATA.pb)。

## 角色與場景

主角為棕金短髮、藍披風、淺色胸甲、橘金腰帶的年輕隊長，正面全身像素造型。開心：眼睛明亮、嘴角上揚；難過：眉眼下垂、頭微低；思考：手靠下巴、視線偏上。三種表情須沿用輪廓、服裝像素密度與配色。遊戲角色由 sprites.svg 透明像素圖集繪製，參照所提供的我方職業與敵軍角色造型；地形由 Canvas 繪製，不依賴外部 PNG。同一角色的開心、難過、思考、平靜四款表情另存為 player-expressions.svg。

八場景共通規格：16:9 橫向像素戰棋地圖，12×8 格、中央題目框安全區、無文字、路線和阻擋地形清楚。
- 森林：草地、古樹、石塊、苔蘚路徑。
- 海邊：潮池、礁石、木棧道、淺水陸路。
- 沙灘：沙丘、海浪、椰樹、貝殼。
- 懸崖：高低岩台、峭壁陰影、安全窄路。
- 沙漠：沙丘、岩柱、綠洲、古遺跡。
- 城市：石板路、城牆、房舍、旗幟，保留通道。
- 冰川：冰藍地、雪堆、裂冰、冰柱。
- 火山：黑曜岩、熔岩流、灰地，熔岩標為阻擋危險格。

手機、平板、筆電、桌機與互動白板採深底淺字、高對比、可折行文字、大按鈕；不以顏色作唯一提示。

