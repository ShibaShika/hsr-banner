// 🧭 命途註冊表：僅提供「已知命途」的排序與專屬圖示，並非白名單。
// 資料中出現的任何新命途都會被前端動態收集並渲染（排在已知命途之後），
// 未註冊圖示的命途會自動降級為「深空琉璃」純文字標章。
const PATH_ORDER = ["毀滅", "巡獵", "智識", "同諧", "虛無", "存護", "豐饒", "記憶", "歡愉", "終末"];

const PATH_ICONS = {
    "毀滅": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Destruction.png",
    "巡獵": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Hunt.png",
    "智識": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Erudition.png",
    "同諧": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Harmony.png",
    "虛無": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Nihility.png",
    "存護": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Preservation.png",
    "豐饒": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Abundance.png",
    "記憶": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Remembrance.png",
    "歡愉": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Elation.png",
    "終末": "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/path/Finality.png"
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PATH_ORDER, PATH_ICONS };
}
