/* ============================================================
   小婉 · 形象（一碗会走路的小米饭）
   结构要点：
     .xw-rice-pos  → 由状态控制「满/空」（JS 加 is-full / is-empty）
       .xw-rice   → 白饭 + 一勺菜（.xw-sauce）+ 菜块 + 米粒碎屑
     .xw-bowl      → 碗（固定在饭团之下）
     .xw-face-pos  → 空碗时整体下移
       .xw-face   → 脸（JS 会平移它做眼神跟随，别把别的 transform 放这里）
   颜色由 CSS 变量注入：--xw-rice-a/b/c（饭色）、--xw-sauce（菜色）、--xw-chunk/2（配料）
   ============================================================ */
(function () {
    'use strict';

    var MOUND = 'M42 158C38 146 36 128 50 118C44 100 56 82 76 88C84 62 104 52 114 66C124 44 148 44 152 66C166 52 188 62 188 84C202 86 210 104 200 122C210 134 208 150 196 158Z';

    /* 盖在饭上的那勺菜：圆顶 + 波浪下沿 */
    var SCOOP = 'M58 98C50 72 70 50 96 52C108 38 138 38 148 54C174 56 190 76 182 98Q172 90 162 96Q152 102 142 94Q132 86 122 94Q112 102 102 94Q92 86 82 94Q70 102 58 98Z';

    window.__XW_SVG = '' +
        '<svg viewBox="10 16 220 244" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +

        '<defs>' +
        '<linearGradient id="xwBowlG" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#b2e0f0"/><stop offset=".55" stop-color="#95c8de"/><stop offset="1" stop-color="#7fb2cb"/></linearGradient>' +
        '<linearGradient id="xwRiceG" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#fdfbe8"/><stop offset=".7" stop-color="#f8f1d0"/><stop offset="1" stop-color="#f0e4b9"/></linearGradient>' +
        '<linearGradient id="xwFootG" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#93c5da"/><stop offset="1" stop-color="#74a6c0"/></linearGradient>' +
        '</defs>' +

        '<g class="xw-body">' +

        /* 两侧能量线 */
        '<g class="xw-dashes" stroke="#5a2a18" stroke-width="6" stroke-linecap="round" fill="none">' +
        '<path class="xw-dash-a" d="M30 80 L16 64"/>' +
        '<path class="xw-dash-b" d="M42 50 L34 36"/>' +
        '<path class="xw-dash-a" d="M210 80 L224 64"/>' +
        '<path class="xw-dash-b" d="M198 50 L206 36"/>' +
        '</g>' +

        /* ---------- 饭团 ---------- */
        '<g class="xw-rice-pos">' +
        '<g class="xw-rice">' +

        /* 1. 白饭 */
        '<path d="' + MOUND + '" fill="url(#xwRiceG)" stroke="#5a2a18" stroke-width="7.5" stroke-linejoin="round"/>' +

        /* 2. 饭上的柔光 */
        '<path d="M66 104 C72 84 88 70 104 66" stroke="#fffdf0" stroke-width="6" opacity=".5" fill="none" stroke-linecap="round"/>' +

        /* 3. 那一勺菜（有菜时才出现） */
        '<path class="xw-sauce" d="' + SCOOP + '" stroke="#5a2a18" stroke-width="6" stroke-linejoin="round"/>' +

        /* 4. 配料 */
        '<g class="xw-topping">' +
        '<rect x="86" y="66" width="15" height="14" rx="4.5" stroke="#5a2a18" stroke-width="2.6" transform="rotate(-14 93 73)"/>' +
        '<rect x="140" y="68" width="14" height="13" rx="4.2" stroke="#5a2a18" stroke-width="2.6" transform="rotate(12 147 74)"/>' +
        '<rect x="114" y="58" width="13" height="12" rx="4" stroke="#5a2a18" stroke-width="2.6" transform="rotate(6 120 64)"/>' +
        '<circle cx="74" cy="84" r="3.2" stroke="#5a2a18" stroke-width="2"/>' +
        '<circle cx="166" cy="86" r="3" stroke="#5a2a18" stroke-width="2"/>' +
        '</g>' +

        /* 5. 米粒碎屑 */
        '<g class="xw-crumbs" stroke="#eecb8b" stroke-width="5" stroke-linecap="round" fill="none">' +
        '<path d="M66 118 L75 114"/>' +
        '<path d="M160 118 L168 122"/>' +
        '<path d="M178 134 L186 138"/>' +
        '<path d="M62 134 L68 132"/>' +
        '</g>' +
        '<g class="xw-crumbs" fill="#eecb8b">' +
        '<circle cx="120" cy="122" r="2.6"/><circle cx="132" cy="114" r="2.2"/>' +
        '<circle cx="88" cy="134" r="2.4"/><circle cx="170" cy="112" r="2.2"/>' +
        '</g>' +

        '</g>' +
        '</g>' +

        /* ---------- 碗 ---------- */
        '<path class="xw-bowl" d="M26 148C26 184 44 206 76 213C96 217 144 217 164 213C196 206 214 184 214 148Z" ' +
        'fill="url(#xwBowlG)" stroke="#5a2a18" stroke-width="7.5" stroke-linejoin="round"/>' +
        '<path d="M105 215L135 215L132 234Q131.5 240 125 240L115 240Q108.5 240 108 234Z" ' +
        'fill="url(#xwFootG)" stroke="#5a2a18" stroke-width="7.5" stroke-linejoin="round"/>' +
        '<g stroke="#fdfbf2" stroke-width="5.5" stroke-linecap="round" opacity=".95">' +
        '<path d="M76 176 L77 187"/>' +
        '<path d="M97 184 L98 195"/>' +
        '<path d="M118 187 L118 198"/>' +
        '<path d="M139 186 L139 197"/>' +
        '<path d="M160 179 L159 190"/>' +
        '</g>' +

        /* ---------- 脸 ---------- */
        '<g class="xw-face-pos">' +
        '<g class="xw-face">' +

        '<ellipse cx="80" cy="128" rx="10" ry="5.6" fill="#f3b3a2" opacity=".92"/>' +
        '<ellipse cx="162" cy="128" rx="10" ry="5.6" fill="#f3b3a2" opacity=".92"/>' +

        '<g class="xw-eyes">' +
        '<g class="xw-eye"><ellipse cx="100" cy="114" rx="5.8" ry="6.4" fill="#4a2618"/></g>' +
        '<g class="xw-eye"><ellipse cx="142" cy="114" rx="5.8" ry="6.4" fill="#4a2618"/></g>' +
        '</g>' +

        '<g class="xw-eyes-star" fill="#4a2618">' +
        '<path d="M100 102C101.6 110.4 102.6 111.4 111 113C102.6 114.6 101.6 115.6 100 124C98.4 115.6 97.4 114.6 89 113C97.4 111.4 98.4 110.4 100 102Z"/>' +
        '<path d="M142 102C143.6 110.4 144.6 111.4 153 113C144.6 114.6 143.6 115.6 142 124C140.4 115.6 139.4 114.6 131 113C139.4 111.4 140.4 110.4 142 102Z"/>' +
        '</g>' +

        '<g class="xw-brows-wrong" stroke="#4a2618" stroke-width="4.2" stroke-linecap="round" fill="none">' +
        '<path d="M91 102 L106 96"/>' +
        '<path d="M151 96 L166 102"/>' +
        '</g>' +

        '<path class="xw-mouth xw-mouth-smile" d="M112 124 Q121 134 130 124" fill="none" stroke="#4a2618" stroke-width="5" stroke-linecap="round"/>' +
        '<path class="xw-mouth xw-mouth-open" d="M111 123 Q121 142 131 123 Q121 130 111 123Z" fill="#6d3526"/>' +
        '<path class="xw-mouth xw-mouth-wavy" d="M110 128 Q115 122 120 128 Q125 134 130 128" fill="none" stroke="#4a2618" stroke-width="4.6" stroke-linecap="round"/>' +

        '<path class="xw-drool" d="M124 128 C128 134 129 139 126 143 C123 139 122 133 124 128 Z" fill="#bfe6f7" stroke="#7fc4e2" stroke-width="2"/>' +

        '</g>' +
        '</g>' +

        '</g>' +
        '</svg>';
})();
