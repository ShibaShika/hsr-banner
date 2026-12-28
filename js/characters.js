// 更新日期: 2026/12/28
const LAST_UPDATED = "2026/12/28";

const RAW_CHARACTERS = [
    {
        cid: "1102",
        name: "希兒",
        path: "巡獵",
        elem: "量子",
        avatar: "",
        runs: [
            "1.0上",
            "1.4下"
        ],
        buffs: [
            "4.2上"
        ],
        term: {
            type: "pool",
            patch: "3.2上"
        }
    },
    {
        cid: "1204",
        name: "景元",
        path: "智識",
        elem: "雷",
        avatar: "",
        runs: [
            "1.0下",
            "2.0下",
            "2.7上",
            "4.7下"
        ],
        buffs: [
            "4.7上"
        ],
        buffTypes: {
            "4.7上": "奇緣星魂"
        }
    },
    {
        cid: "1006",
        name: "銀狼",
        path: "虛無",
        elem: "量子",
        avatar: "",
        runs: [
            "1.1上",
            "1.5下",
            "3.0下",
            "3.5下"
        ],
        buffs: [
            "3.4上"
        ],
        term: {
            type: "pool",
            patch: "4.2上"
        }
    },
    {
        cid: "1203",
        name: "羅剎",
        path: "豐饒",
        elem: "虛數",
        avatar: "",
        runs: [
            "1.1下",
            "2.1上"
        ],
        term: {
            type: "shop",
            patch: "3.2上"
        }
    },
    {
        cid: "1205",
        name: "刃",
        path: "毀滅",
        elem: "風",
        avatar: "",
        runs: [
            "1.2上",
            "1.6上",
            "3.4下"
        ],
        buffs: [
            "3.4上"
        ],
        term: {
            type: "pool",
            patch: "3.2上"
        }
    },
    {
        cid: "1005",
        name: "卡芙卡",
        path: "虛無",
        elem: "雷",
        avatar: "",
        runs: [
            "1.2下",
            "1.6下",
            "2.5上",
            "3.5上"
        ],
        buffs: [
            "3.4上"
        ]
    },
    {
        cid: "1213",
        name: "丹恆•飲月",
        path: "毀滅",
        elem: "虛數",
        avatar: "",
        runs: [
            "1.3上",
            "2.0上",
            "2.6上",
            "4.7下"
        ],
        buffs: [
            "4.7上"
        ],
        buffTypes: {
            "4.7上": "奇緣星魂"
        }
    },
    {
        cid: "1208",
        name: "符玄",
        path: "存護",
        elem: "量子",
        avatar: "",
        runs: [
            "1.3下",
            "2.2下"
        ],
        term: {
            type: "pool",
            patch: "3.2上"
        }
    },
    {
        cid: "1212",
        name: "鏡流",
        path: "毀滅",
        elem: "冰",
        avatar: "",
        runs: [
            "1.4上",
            "2.1下",
            "3.4下"
        ],
        buffs: [
            "3.4上"
        ]
    },
    {
        cid: "1112",
        name: "托帕",
        path: "巡獵",
        elem: "火",
        avatar: "",
        runs: [
            "1.4下",
            "2.2上",
            "2.5下"
        ],
        term: {
            type: "shop",
            patch: "3.7上"
        }
    },
    {
        cid: "1217",
        name: "藿藿",
        path: "豐饒",
        elem: "風",
        avatar: "",
        runs: [
            "1.5上",
            "2.4上",
            "3.1下"
        ],
        buffs: [
            "4.2上"
        ],
        term: {
            type: "shop",
            patch: "4.2上"
        }
    },
    {
        cid: "1302",
        name: "銀枝",
        path: "智識",
        elem: "物理",
        avatar: "",
        runs: [
            "1.5下",
            "2.3下"
        ],
        term: {
            type: "pool",
            patch: "4.2上"
        }
    },
    {
        cid: "1303",
        name: "阮•梅",
        path: "同諧",
        elem: "冰",
        avatar: "",
        runs: [
            "1.6上",
            "2.3上"
        ],
        term: {
            type: "shop",
            patch: "3.2上"
        }
    },
    {
        cid: "1305",
        name: "真理醫生",
        path: "巡獵",
        elem: "虛數",
        avatar: "",
        runs: [
            "1.6下",
            "3.2下"
        ]
    },
    {
        cid: "1307",
        name: "黑天鵝",
        path: "虛無",
        elem: "風",
        avatar: "",
        runs: [
            "2.0上",
            "2.5上",
            "4.0上"
        ],
        buffs: [
            "4.0上"
        ]
    },
    {
        cid: "1306",
        name: "花火",
        path: "同諧",
        elem: "量子",
        avatar: "",
        runs: [
            "2.0下",
            "2.4下",
            "3.4上",
            "4.0下"
        ],
        buffs: [
            "4.0上"
        ]
    },
    {
        cid: "1308",
        name: "黃泉",
        path: "虛無",
        elem: "雷",
        avatar: "",
        runs: [
            "2.1上",
            "2.6下",
            "3.2上",
            "4.7下"
        ],
        buffs: [
            "4.7上"
        ],
        buffTypes: {
            "4.7上": "奇緣星魂"
        }
    },
    {
        cid: "1304",
        name: "砂金",
        path: "存護",
        elem: "虛數",
        avatar: "",
        runs: [
            "2.1下",
            "2.6下",
            "4.4下"
        ]
    },
    {
        cid: "1309",
        name: "知更鳥",
        path: "同諧",
        elem: "物理",
        avatar: "",
        runs: [
            "2.2上",
            "2.5上",
            "3.0下"
        ],
        term: {
            type: "shop",
            patch: "4.2上"
        }
    },
    {
        cid: "1315",
        name: "波提歐",
        path: "巡獵",
        elem: "物理",
        avatar: "",
        runs: [
            "2.2下",
            "3.0下",
            "4.1下"
        ]
    },
    {
        cid: "1310",
        name: "流螢",
        path: "毀滅",
        elem: "火",
        avatar: "",
        runs: [
            "2.3上",
            "2.7下",
            "3.4下",
            "3.8上",
            "4.2上"
        ],
        buffs: [
            "4.2上"
        ]
    },
    {
        cid: "1314",
        name: "翡翠",
        path: "智識",
        elem: "量子",
        avatar: "",
        runs: [
            "2.3下",
            "3.0上"
        ]
    },
    {
        cid: "1221",
        name: "雲璃",
        path: "毀滅",
        elem: "物理",
        avatar: "",
        runs: [
            "2.4上",
            "3.1上"
        ],
        term: {
            type: "pool",
            patch: "4.2上"
        }
    },
    {
        cid: "1218",
        name: "椒丘",
        path: "虛無",
        elem: "火",
        avatar: "",
        runs: [
            "2.4下",
            "3.2上"
        ],
        term: {
            type: "shop",
            patch: "4.7上"
        }
    },
    {
        cid: "1220",
        name: "飛霄",
        path: "巡獵",
        elem: "風",
        avatar: "",
        runs: [
            "2.5上",
            "3.0上",
            "4.2下"
        ]
    },
    {
        cid: "1222",
        name: "靈砂",
        path: "豐饒",
        elem: "火",
        avatar: "",
        runs: [
            "2.5下",
            "3.0上",
            "3.8中"
        ]
    },
    {
        cid: "1317",
        name: "亂破",
        path: "智識",
        elem: "虛數",
        avatar: "",
        runs: [
            "2.6上",
            "4.0下"
        ]
    },
    {
        cid: "1313",
        name: "星期日",
        path: "同諧",
        elem: "虛數",
        avatar: "",
        runs: [
            "2.7上",
            "3.4上",
            "3.8下",
            "4.2下"
        ]
    },
    {
        cid: "1225",
        name: "忘歸人",
        path: "虛無",
        elem: "火",
        avatar: "",
        runs: [
            "2.7下",
            "3.2上",
            "3.8中"
        ]
    },
    {
        cid: "1401",
        name: "大黑塔",
        path: "智識",
        elem: "冰",
        avatar: "",
        runs: [
            "3.0上",
            "3.3上",
            "3.6上"
        ]
    },
    {
        cid: "1402",
        name: "阿格萊雅",
        path: "記憶",
        elem: "雷",
        avatar: "",
        runs: [
            "3.0下",
            "3.3下",
            "3.8下"
        ]
    },
    {
        cid: "1403",
        name: "緹寶",
        path: "同諧",
        elem: "量子",
        avatar: "",
        runs: [
            "3.1上",
            "3.4上",
            "3.7上",
            "4.2下"
        ]
    },
    {
        cid: "1404",
        name: "萬敵",
        path: "毀滅",
        elem: "虛數",
        avatar: "",
        runs: [
            "3.1下",
            "3.7下"
        ]
    },
    {
        cid: "1407",
        name: "遐蝶",
        path: "記憶",
        elem: "量子",
        avatar: "",
        runs: [
            "3.2上",
            "3.7上",
            "4.2上"
        ]
    },
    {
        cid: "1405",
        name: "那刻夏",
        path: "智識",
        elem: "風",
        avatar: "",
        runs: [
            "3.2下",
            "3.6下",
            "4.4下"
        ]
    },
    {
        cid: "1409",
        name: "風堇",
        path: "記憶",
        elem: "風",
        avatar: "",
        runs: [
            "3.3上",
            "3.7上",
            "4.1上",
            "4.5上"
        ]
    },
    {
        cid: "1406",
        name: "賽飛兒",
        path: "同諧",
        elem: "量子",
        avatar: "",
        runs: [
            "3.3下",
            "3.7下"
        ]
    },
    {
        cid: "1408",
        name: "白厄",
        path: "毀滅",
        elem: "物理",
        avatar: "",
        runs: [
            "3.4上",
            "3.7下",
            "4.3下"
        ]
    },
    {
        cid: "1014",
        name: "Saber",
        path: "毀滅",
        elem: "風",
        avatar: "",
        isCollab: "3.4上",
        runs: [],
        collabDate: "2025/07/11"
    },
    {
        cid: "1015",
        name: "Archer",
        path: "巡獵",
        elem: "量子",
        avatar: "",
        isCollab: "3.4上",
        runs: [],
        collabDate: "2025/07/11"
    },
    {
        cid: "1410",
        name: "海瑟音",
        path: "虛無",
        elem: "物理",
        avatar: "",
        runs: [
            "3.5上",
            "4.0上"
        ]
    },
    {
        cid: "1412",
        name: "刻律德菈",
        path: "同諧",
        elem: "風",
        avatar: "",
        runs: [
            "3.5下",
            "4.0下",
            "4.4下"
        ]
    },
    {
        cid: "1413",
        name: "長夜月",
        path: "記憶",
        elem: "冰",
        avatar: "",
        runs: [
            "3.6上",
            "4.0上",
            "4.4上"
        ]
    },
    {
        cid: "1414",
        name: "丹恆•騰荒",
        path: "存護",
        elem: "物理",
        avatar: "",
        runs: [
            "3.6下",
            "4.4上"
        ]
    },
    {
        cid: "1415",
        name: "昔漣",
        path: "記憶",
        elem: "冰",
        avatar: "",
        runs: [
            "3.7上",
            "3.7下",
            "4.3下"
        ]
    },
    {
        cid: "1321",
        name: "大理花",
        path: "虛無",
        elem: "火",
        avatar: "",
        runs: [
            "3.8上",
            "4.2上"
        ]
    },
    {
        cid: "1502",
        name: "爻光",
        path: "歡愉",
        elem: "物理",
        avatar: "",
        runs: [
            "4.0上",
            "4.0下",
            "4.3上",
            "4.7上"
        ]
    },
    {
        cid: "1501",
        name: "火花",
        path: "歡愉",
        elem: "火",
        avatar: "",
        runs: [
            "4.0下",
            "4.4上",
            "4.7上"
        ]
    },
    {
        cid: "1504",
        name: "不死途",
        path: "巡獵",
        elem: "雷",
        avatar: "",
        runs: [
            "4.1上",
            "4.1下",
            "4.5下"
        ]
    },
    {
        cid: "1506",
        name: "銀狼LV.999",
        path: "歡愉",
        elem: "虛數",
        avatar: "",
        runs: [
            "4.2上",
            "4.7上"
        ]
    },
    {
        cid: "1505",
        name: "緋英",
        path: "歡愉",
        elem: "物理",
        avatar: "",
        runs: [
            "4.2下",
            "4.6上"
        ]
    },
    {
        cid: "1507",
        name: "千冶•刃",
        path: "虛無",
        elem: "火",
        avatar: "",
        runs: [
            "4.3上",
            "4.6下"
        ]
    },
    {
        cid: "1510",
        name: "姬子•啟行",
        path: "智識",
        elem: "火",
        avatar: "",
        runs: [
            "4.4上",
            "4.4下"
        ]
    },
    {
        cid: "1508",
        name: "遠坂凜",
        path: "智識",
        elem: "量子",
        avatar: "",
        runs: [],
        isCollab: "4.4上",
        collabDate: "2026/07/24"
    },
    {
        cid: "1509",
        name: "吉爾伽美什",
        path: "毀滅",
        elem: "雷",
        avatar: "",
        runs: [],
        isCollab: "4.4上",
        collabDate: "2026/07/24"
    },
    {
        cid: "1512",
        name: "知更鳥•晴歌",
        path: "記憶",
        elem: "風",
        avatar: "",
        runs: [
            "4.5上",
            "4.8上"
        ]
    },
    {
        cid: "1513",
        name: "砂金•戲浪",
        path: "歡愉",
        elem: "量子",
        avatar: "",
        runs: [
            "4.5下",
            "4.8下"
        ]
    },
    {
        cid: "1503",
        name: "真珠",
        path: "歡愉",
        elem: "冰",
        avatar: "",
        runs: [
            "4.6上",
            "4.6下"
        ],
        buffs: []
    },
    {
        cid: "1511",
        name: "星神★阿哈",
        path: "歡愉",
        elem: "量子",
        avatar: "",
        runs: [
            "4.7上",
            "4.7下"
        ]
    },
    {
        cid: "1515",
        name: "耀嘉音",
        path: "同諧",
        elem: "物理",
        avatar: "",
        runs: [
            "4.8上",
            "4.8下"
        ]
    },
    {
        cid: "1516",
        name: "艾蓮•喬",
        path: "巡獵",
        elem: "冰",
        avatar: "",
        runs: [
            "4.8上",
            "4.8下"
        ]
    },
    {
        cid: "",
        name: "流螢•末光",
        path: "Finality",
        elem: "火",
        avatar: "",
        runs: [
            "4.9上"
        ],
        isPreview: true
    },
    {
        cid: "",
        name: "失鄉客",
        path: "同諧",
        elem: "物理",
        avatar: "",
        runs: [
            "4.9上"
        ],
        isPreview: true
    },
    {
        cid: "",
        name: "開拓者",
        path: "毀滅",
        elem: "物理",
        avatar: "",
        runs: [
            "4.9上"
        ],
        isPreview: true
    },
    {
        cid: "1514",
        name: "艾蓮",
        path: "毀滅",
        elem: "冰",
        avatar: "",
        runs: [
            "4.8上",
            "4.8下"
        ]
    }
];
