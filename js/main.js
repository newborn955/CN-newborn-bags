/* ===== 分类线图标 ===== */

const categoryIcons = {

    // ...

    sichuan: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 8v8"/><path d="M18 16h12l-2 6H20l-2-6z"/><path d="M20 22c-2 6-4 12-4 18"/><path d="M28 22c2 6 4 12 4 18"/><path d="M16 36h16"/><circle cx="30" cy="14" r="2"/></svg>`,

    cantonese: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 6v6"/><path d="M18 12h12l-2 22H20l-2-22z"/><path d="M20 34h8"/><path d="M22 12c0-3 1-5 2-6s2 3 2 6"/></svg>`,

    shandong: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 38c2-14 6-22 12-28 6 6 10 14 12 28H12z"/><path d="M16 30h16"/><path d="M18 24h12"/><path d="M20 18h8"/></svg>`,

    jiangsu: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 38h24"/><path d="M14 38v-8l10-14 10 14v8"/><path d="M18 38v-6h4v6M26 38v-6h4v6"/></svg>`,

    zhejiang: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 38h24"/><path d="M16 38v-12l8-16 8 16v12"/><path d="M20 38v-8h8v8"/><path d="M24 18v-6"/></svg>`,

    fujian: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="24" cy="28" rx="14" ry="10"/><path d="M10 28h28"/><path d="M14 28c0-8 4-14 10-14s10 6 10 14"/><path d="M20 16l4-8 4 8"/><path d="M18 38h12"/></svg>`,

    hunan: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 38h28"/><path d="M14 38V20l20-8v26"/><path d="M18 38V24h4v14M26 38V22h4v16"/></svg>`,

    anhui: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 38h32"/><path d="M10 38V24c0-4 4-8 8-8h12c4 0 8 4 8 8v14"/><path d="M10 24h28"/><path d="M16 16c2-4 6-6 8-6s6 2 8 6"/></svg>`,

    homeStyle: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 20l16-10 16 10"/><path d="M12 20v18h24V20"/><path d="M20 38V26h8v12"/><path d="M24 10V6"/></svg>`,

    qiongcai: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 38h32"/><path d="M10 38V22c0-2 2-4 4-4h20c2 0 4 2 4 4v16"/><path d="M10 28h28"/><path d="M14 22v-6h4v6M22 22v-6h4v6M30 22v-6h4v6"/></svg>`,

    western: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 6v4"/><path d="M16 10h16l-4 28h-8L16 10z"/><path d="M18 18h12"/><path d="M19 38l-3 4M29 38l3 4"/></svg>`,

    japaneseKorean: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 38h28"/><path d="M14 38V20c0-2 2-4 4-4h12c2 0 4 2 4 4v18"/><path d="M10 24h28"/><path d="M18 16v-6M24 16V8M30 16v-6"/></svg>`,

    southeastAsia: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 6v8"/><path d="M12 38h24l6-24H6l6 24z"/><path d="M16 38V28h4v10M28 38V26h4v12"/></svg>`,

    drinks: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 14h24l-3 26H15l-3-26z"/><path d="M24 14V6"/><path d="M24 6l7-3M24 6l-7-3"/><path d="M14 22h20"/><circle cx="20" cy="32" r="2"/><circle cx="28" cy="30" r="2"/></svg>`,

    // ...

    sourSpicy: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="17" cy="25" r="9"/><path d="M17 16v18M8 25h18"/><path d="M34 34c0-7 5-12 5-18a5 5 0 0 0-10 0c0 6 5 11 5 18z"/></svg>`,

    numbingSpicy: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 36c0-8 6-14 6-22a6 6 0 0 0-12 0c0 8 6 14 6 22z"/><circle cx="33" cy="19" r="6"/><path d="M33 13v12M27 19h12M29 15l8 8M37 15l-8 8"/></svg>`,

    mild: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 32h24c0-10-4-16-12-16s-12 6-12 16z"/><path d="M18 24c2-1 10-1 12 0"/><path d="M16 28c4-1 12-1 16 0"/><path d="M22 18c2-2 6-2 8 0"/></svg>`,

    freshSavory: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 28c2-10 10-14 18-14s14 6 12 14H10z"/><circle cx="18" cy="26" r="2"/><circle cx="30" cy="26" r="2"/><path d="M16 32c4 2 12 2 16 0"/><path d="M24 14v-3M30 16l2-3M18 16l-2-3"/></svg>`,

    saltySavory: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 36h20c0-12-4-18-10-22-6 4-10 10-10 22z"/><path d="M18 30h12"/><path d="M20 24h8"/><path d="M16 18c4-2 12-2 16 0"/></svg>`,

    sweetSticky: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 32h24c0-8-4-12-12-12s-12 4-12 12z"/><circle cx="18" cy="28" r="3"/><circle cx="30" cy="28" r="3"/><circle cx="24" cy="34" r="3"/></svg>`,

    fragrantSpicy: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 38c0-8 8-14 8-22a8 8 0 0 0-16 0c0 8 8 14 8 22z"/><path d="M24 12v-4"/><path d="M17 16c-2-2-4-2-6 0M37 16c2-2 4-2 6 0"/></svg>`,

    sweetSour: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="27" r="11"/><path d="M24 14c-2-3-4-5-6-5s-2 3 0 7"/><path d="M24 14c2-3 4-5 6-5s2 3 0 7"/><path d="M20 22c2-2 6-2 8 0"/></svg>`,

    rich: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 36h24V18H12v18z"/><path d="M12 18l6-6h12l6 6"/><circle cx="18" cy="26" r="1.5"/><circle cx="24" cy="30" r="1.5"/><circle cx="30" cy="24" r="1.5"/></svg>`,

    smoky: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 36h28l-3-14H13l-3 14z"/><path d="M16 16c0-4 2-6 4-6s4 2 4 6"/><path d="M24 16c0-5 2-7 4-7s4 2 4 7"/><path d="M32 16c0-4 2-6 4-6s2 4 0 6"/></svg>`

};



/* ... */

const cuisineData = [

    { id: 'sichuan', name: '川菜', tag: 'china', icon: categoryIcons.sichuan, desc: '麻辣鲜香，口味厚重' },

    { id: 'cantonese', name: '粤菜', tag: 'china', icon: categoryIcons.cantonese, desc: '清淡鲜嫩，风味精致' },

    { id: 'shandong', name: '鲁菜', tag: 'china', icon: categoryIcons.shandong, desc: '咸鲜浓厚，讲究火候' },

    { id: 'jiangsu', name: '苏菜', tag: 'china', icon: categoryIcons.jiangsu, desc: '刀工细腻，风味平和' },

    { id: 'zhejiang', name: '浙菜', tag: 'china', icon: categoryIcons.zhejiang, desc: '清鲜爽嫩，讲究色香味' },

    { id: 'fujian', name: '闽菜', tag: 'china', icon: categoryIcons.fujian, desc: '汤鲜味醇，重油重香' },

    { id: 'hunan', name: '湘菜', tag: 'china', icon: categoryIcons.hunan, desc: '香辣酸辣，滋味浓郁' },

    { id: 'anhui', name: '徽菜', tag: 'china', icon: categoryIcons.anhui, desc: '重油重色，火功独特' },

    { id: 'home-style', name: '家常菜', tag: 'china', icon: categoryIcons.homeStyle, desc: '平易近人，味道朴实' },

    { id: 'qiongcai', name: '琼菜', tag: 'china', icon: categoryIcons.qiongcai, desc: '热带风味，清爽鲜香' },

    { id: 'western', name: '西餐', tag: 'global', icon: categoryIcons.western, desc: '讲究风味与摆盘' },

    { id: 'japanese-korean', name: '日韩料理', tag: 'global', icon: categoryIcons.japaneseKorean, desc: '清新细腻，口味轻爽' },

    { id: 'southeast-asia', name: '东南亚', tag: 'global', icon: categoryIcons.southeastAsia, desc: '香辣酸甜，热带风情' },

    { id: 'drinks', name: '饮品', tag: 'global', icon: categoryIcons.drinks, desc: '清爽解腻，四季皆宜' },

];



const tasteData = [

    { id: 'sour-spicy', name: '酸辣', tag: 'spicy', icon: categoryIcons.sourSpicy, desc: '酸辣开胃，味道鲜明' },

    { id: 'numbing-spicy', name: '麻辣', tag: 'spicy', icon: categoryIcons.numbingSpicy, desc: '麻辣交织，口感强烈' },

    { id: 'mild', name: '清淡', tag: 'mild', icon: categoryIcons.mild, desc: '清爽柔和，适合日常' },

    { id: 'fresh-savory', name: '鲜香', tag: 'mild', icon: categoryIcons.freshSavory, desc: '鲜美醇香，滋味自然' },

    { id: 'salty-savory', name: '咸鲜', tag: 'mild', icon: categoryIcons.saltySavory, desc: '咸香浓郁，回味悠长' },

    { id: 'sweet-sticky', name: '甜糯', tag: 'sweet', icon: categoryIcons.sweetSticky, desc: '香甜软糯，口感丰富' },

    { id: 'fragrant-spicy', name: '香辣', tag: 'spicy', icon: categoryIcons.fragrantSpicy, desc: '香辣诱人，味道浓郁' },

    { id: 'sweet-sour', name: '酸甜', tag: 'sweet', icon: categoryIcons.sweetSour, desc: '酸甜开胃，风味均衡' },

    { id: 'rich', name: '浓郁', tag: 'rich', icon: categoryIcons.rich, desc: '口感丰富，味道厚重' },

    { id: 'smoky', name: '烟熏', tag: 'rich', icon: categoryIcons.smoky, desc: '烟熏风味，格外醇香' },

];



const recipeData = [


    {

        id: 'mapo-tofu',

        name: '麻婆豆腐',

        cuisine: 'sichuan',

        taste: 'numbing-spicy',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '川菜经典，豆腐嫩滑、麻辣鲜香、下饭神器',

        image: 'images/mapo-tofu.png',

        ingredients: {

            main: ["嫩豆腐 400g", "猪肉末 100g"],

            auxiliary: ["姜末 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["豆瓣酱 1 勺", "花椒粉 1 勺", "生抽 1 勺", "老抽 半勺", "白糖 少许", "水淀粉 适量", "食用油 适量"],

        },

        steps: ["豆腐切 2cm 方块，放入加盐沸水中焯烫 2 分钟捞出沥干", "热锅凉油，下肉末炒散至变色，加入姜蒜末和豆瓣酱炒出红油", "加入适量清水，放入豆腐，调入生抽、老抽、白糖，中小火烧 5 分钟", "分三次淋入水淀粉勾芡，轻轻推动豆腐", "出锅装盘，撒花椒粉和葱花即可"],

        tips: '豆腐焯水可去豆腥味并防止碎裂；勾芡要分次，汤汁才浓稠红亮',

        nutrition: { calories: 288, protein: 20, fat: 11, carbs: 27, sodium: 491 }
    },

    {

        id: 'kung-pao-chicken',

        name: '宫保鸡丁',

        cuisine: 'sichuan',

        taste: 'sweet-sour',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '酸甜微辣，鸡肉嫩滑，花生酥脆，经典川味',

        image: 'images/kung-pao-chicken.png',

        ingredients: {

            main: ["鸡胸肉 300g"],

            auxiliary: ["干辣椒 10 个", "花生米 30g", "葱段 适量", "姜末 适量", "蒜末 适量"],

            seasoning: ["生抽 2 勺", "醋 2 勺", "白糖 2 勺", "料酒 1 勺", "淀粉 1 勺", "花椒 20 粒", "食用油 适量"],

        },

        steps: ["鸡肉切丁，加料酒、生抽、淀粉腌 15 分钟", "调碗汁：生抽、醋、白糖、淀粉和少许水搅匀", "热锅凉油，下花生米炸至酥脆盛出", "锅留底油，下花椒、干辣椒爆香，滑入鸡丁炒至变色", "倒入碗汁快速翻炒，加花生米和葱段炒匀出锅"],

        tips: '鸡丁不要炒太久，保持嫩滑；碗汁酸甜比例可依口味调整',

        nutrition: { calories: 406, protein: 43, fat: 19, carbs: 16, sodium: 580 }
    },

    {

        id: 'sweet-sour-pork-canton',

        name: '菠萝咕噜肉',

        cuisine: 'cantonese',

        taste: 'sweet-sour',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '简单',

        servings: '2-3 人',

        description: '粤菜经典，外酥里嫩、酸甜开胃，菠萝清香解腻',

        image: 'images/sweet-sour-pork-canton.png',

        ingredients: {

            main: ["猪里脊 300g"],

            auxiliary: ["菠萝 150g", "青椒 半个", "红椒 半个", "鸡蛋 1 个"],

            seasoning: ["番茄酱 3 勺", "白醋 2 勺", "白糖 2 勺", "生抽 1 勺", "淀粉 适量", "盐 少许"],

        },

        steps: ["里脊切小块，加少许盐和生抽腌 10 分钟", "打入半个鸡蛋，裹上淀粉，油温六成热炸至金黄捞出", "复炸一次至外壳酥脆；菠萝、青红椒切块", "番茄酱、白醋、白糖、少许水调成酸甜汁", "锅留底油，倒入酸甜汁煮开，下所有食材快速翻炒均匀"],

        tips: '复炸能让外皮更酥脆；酸甜汁比例可根据口味调整',

        nutrition: { calories: 572, protein: 26, fat: 33, carbs: 43, sodium: 857 }
    },

    {

        id: 'poached-chicken',

        name: '白切鸡',

        cuisine: 'cantonese',

        taste: 'mild',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '中等',

        servings: '3-4 人',

        description: '粤菜代表，皮爽肉嫩，原汁原味，蘸姜葱油最经典',

        image: 'images/poached-chicken.png',

        ingredients: {

            main: ["三黄鸡 1 只（约 1000g）"],

            auxiliary: ["姜片 适量", "葱段 适量", "冰块 适量"],

            seasoning: ["盐 适量", "料酒 2 勺", "姜葱油蘸料 适量"],

        },

        steps: ["鸡洗净沥干，锅中加足量水、姜片、葱段、料酒烧开", "手提鸡头将鸡身浸入沸水三次，使鸡皮收紧", "整鸡放入水中，小火保持微沸煮 25 分钟", "捞出立即放入冰水中浸泡 15 分钟，使皮爽肉紧", "沥干水分，斩件装盘，配姜葱油蘸料"],

        tips: '煮鸡时水保持微沸，避免大火煮老；冰镇是关键',

        nutrition: { calories: 386, protein: 41, fat: 18, carbs: 15, sodium: 504 }
    },

    {

        id: 'vietnamese-pho',

        name: '越南河粉',

        cuisine: 'southeast-asia',

        taste: 'mild',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '1-2 人',

        description: '越南国食，清汤牛肉、香草清新、河粉爽滑',

        image: 'images/vietnamese-pho.png',

        ingredients: {

            main: ["河粉 200g", "牛肉片 150g"],

            auxiliary: ["绿豆芽 适量", "九层塔 适量", "青柠 半个", "洋葱丝 适量"],

            seasoning: ["鱼露 2 勺", "白糖 1 勺", "高汤 适量", "白胡椒粉 少许"],

        },

        steps: ["河粉用温水泡软，牛肉切薄片", "高汤烧开，加鱼露、糖、白胡椒粉调味", "河粉烫熟放入碗中，铺上生牛肉片", "浇入滚烫高汤烫熟牛肉，摆上豆芽、九层塔、洋葱丝", "挤入青柠汁，趁热食用"],

        tips: '牛肉要切得够薄，热汤一浇即熟；香草最后放保持香气',

        nutrition: { calories: 440, protein: 16, fat: 10, carbs: 72, sodium: 608 }
    },

    {

        id: 'seafood-paella',

        name: '西班牙海鲜饭',

        cuisine: 'western',

        taste: 'rich',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '困难',

        servings: '3-4 人',

        description: '地中海风情，藏红花染出金黄米饭，海鲜丰富',

        image: 'images/seafood-paella.png',

        ingredients: {

            main: ["西班牙短米 300g", "大虾 6 只", "青口贝 6 个", "鱿鱼圈 100g"],

            auxiliary: ["洋葱 半个", "彩椒 半个", "番茄 1 个", "蒜末 适量"],

            seasoning: ["藏红花 少许", "高汤 600ml", "白葡萄酒 2 勺", "盐 适量", "黑胡椒 适量"],

        },

        steps: ["洋葱、彩椒、番茄切丁，海鲜清洗干净", "热油炒香洋葱、蒜末、彩椒和番茄，加入米翻炒", "倒入白葡萄酒、藏红花和高汤，加盐和黑胡椒调味", "中小火煮 15 分钟，摆入虾、青口贝、鱿鱼圈", "继续煮 10 分钟至汤汁收干，海鲜熟透即可"],

        tips: '不要频繁翻动米饭，让底部形成锅巴；高汤要一次加足',

        nutrition: { calories: 431, protein: 16, fat: 10, carbs: 70, sodium: 420 }
    },

    {

        id: 'beef-wellington',

        name: '惠灵顿牛排',

        cuisine: 'western',

        taste: 'rich',

        time: '120 分钟',

        timeMinutes: 120,

        difficulty: '困难',

        servings: '2-3 人',

        description: '西餐经典大菜，酥皮包裹牛排、蘑菇酱和火腿，层次分明',

        image: 'images/beef-wellington.png',

        ingredients: {

            main: ["菲力牛排 400g", "酥皮 1 张", "火腿片 6 片"],

            auxiliary: ["蘑菇 300g", "第戎芥末 1 勺", "蛋黄 1 个"],

            seasoning: ["盐 适量", "黑胡椒 适量", "橄榄油 适量"],

        },

        steps: ["牛排撒盐和黑胡椒，热油快速煎封表面，刷第戎芥末晾凉", "蘑菇打碎炒干水分成蘑菇酱", "保鲜膜铺火腿片，抹蘑菇酱，放牛排卷紧冷藏定型", "酥皮包裹牛排卷，刷蛋黄液", "烤箱 200℃ 烤 25-30 分钟，静置 10 分钟后切开"],

        tips: '牛排要先煎封锁住肉汁；蘑菇酱要炒干，否则酥皮会变湿',

        nutrition: { calories: 402, protein: 42, fat: 19, carbs: 16, sodium: 411 }
    },

    {

        id: 'song-sao-fish',

        name: '宋嫂鱼羹',

        cuisine: 'zhejiang',

        taste: 'fresh-savory',

        time: '45 分钟',

        timeMinutes: 45,

        difficulty: '中等',

        servings: '2-3 人',

        description: '杭州传统名菜，鱼肉细嫩、羹汤滑润、鲜香可口',

        image: 'images/song-sao-fish.png',

        ingredients: {

            main: ["鲈鱼 1 条", "火腿丝 30g"],

            auxiliary: ["香菇丝 适量", "笋丝 适量", "姜丝 适量", "葱花 适量"],

            seasoning: ["高汤 适量", "料酒 1 勺", "盐 适量", "白胡椒粉 少许", "醋 1 勺", "水淀粉 适量"],

        },

        steps: ["鲈鱼处理干净蒸熟，去骨取肉拆成细茸", "高汤烧开，放入姜丝、笋丝、香菇丝、火腿丝煮香", "倒入鱼肉茸，加料酒、盐、白胡椒粉调味", "水淀粉勾芡至浓稠，淋入醋", "撒葱花即可出锅"],

        tips: '鱼肉要拆干净刺；勾芡要慢慢倒入，避免结块',

        nutrition: { calories: 206, protein: 21, fat: 6, carbs: 16, sodium: 515 }
    },

    {

        id: 'braised-bamboo-shoots',

        name: '油焖笋',

        cuisine: 'zhejiang',

        taste: 'rich',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '浙菜时令美味，春笋鲜嫩、酱香浓郁、油润不腻',

        image: 'images/braised-bamboo-shoots.png',

        ingredients: {

            main: ["春笋 500g"],

            auxiliary: ["葱花 适量"],

            seasoning: ["生抽 2 勺", "老抽 半勺", "白糖 1 勺", "料酒 1 勺", "食用油 适量"],

        },

        steps: ["春笋剥去外壳，切滚刀块，焯水去涩味", "热锅凉油，下笋块煸炒至微黄", "加入生抽、老抽、白糖、料酒和少许水", "盖上锅盖小火焖 15 分钟", "大火收汁，撒葱花出锅"],

        tips: '春笋要焯水去草酸；糖量可稍多，突出浙菜鲜甜',

        nutrition: { calories: 508, protein: 23, fat: 29, carbs: 38, sodium: 891 }
    },

    {

        id: 'mao-tofu',

        name: '徽州毛豆腐',

        cuisine: 'anhui',

        taste: 'rich',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '2-3 人',

        description: '徽菜名点，表面长满白色菌丝，煎后外酥里嫩、香气独特',

        image: 'images/mao-tofu.png',

        ingredients: {

            main: ["毛豆腐 8 块"],

            auxiliary: ["葱花 适量", "蒜末 适量"],

            seasoning: ["食用油 适量", "生抽 1 勺", "辣椒酱 1 勺", "盐 少许"],

        },

        steps: ["毛豆腐轻轻冲洗，沥干水分，用厨房纸吸干表面", "平底锅烧热油，放入毛豆腐中小火慢煎", "煎至两面金黄微脆，撒蒜末和少许盐", "淋上生抽和辣椒酱，撒上葱花即可出锅"],

        tips: '毛豆腐易碎，煎制时不要频繁翻动；油要稍多，煎出外脆里嫩',

        nutrition: { calories: 297, protein: 21, fat: 11, carbs: 28, sodium: 665 }
    },

    {

        id: 'stinky-mandarin-fish-anhui',

        name: '徽州臭鳜鱼',

        cuisine: 'anhui',

        taste: 'salty-savory',

        time: '60 分钟',

        timeMinutes: 60,

        difficulty: '困难',

        servings: '2-3 人',

        description: '徽菜经典，闻着臭吃着香，蒜瓣肉紧实入味',

        image: 'images/stinky-mandarin-fish-anhui.png',

        ingredients: {

            main: ["臭鳜鱼 1 条（约 500g）"],

            auxiliary: ["姜末 适量", "蒜末 适量", "青红椒 各半个", "葱花 适量"],

            seasoning: ["料酒 2 勺", "生抽 2 勺", "老抽 1 勺", "白糖 1 勺", "食用油 适量"],

        },

        steps: ["臭鳜鱼处理干净，两面打花刀，用料酒和姜片腌 15 分钟", "热锅凉油，将鱼煎至两面金黄盛出", "留底油爆香姜蒜，加生抽、老抽、白糖和适量水烧开", "放入鱼，中小火焖 15 分钟，期间用勺子浇汁", "撒青红椒和葱花，收汁出锅"],

        tips: '臭鳜鱼本身有咸味，调味时盐要少放；煎鱼前擦干水分防粘锅',

        nutrition: { calories: 382, protein: 40, fat: 18, carbs: 15, sodium: 500 }
    },

    {

        id: 'steamed-spare-ribs',

        name: '豉汁蒸排骨',

        cuisine: 'cantonese',

        taste: 'fresh-savory',

        time: '45 分钟',

        timeMinutes: 45,

        difficulty: '中等',

        servings: '2-3 人',

        description: '粤式早茶王牌，豆豉香浓、排骨嫩滑脱骨',

        image: 'images/steamed-spare-ribs.png',

        ingredients: {

            main: ["猪肋排 400g"],

            auxiliary: ["豆豉 2 勺", "蒜末 适量", "姜末 适量", "葱花 适量"],

            seasoning: ["生抽 1 勺", "蚝油 1 勺", "料酒 1 勺", "淀粉 1 勺", "白糖 少许", "食用油 少许"],

        },

        steps: ["排骨斩小块，用清水浸泡 30 分钟去血水，沥干", "豆豉切碎，与蒜末一起用油小火炒香", "排骨加生抽、蚝油、料酒、糖、淀粉和豆豉拌匀，腌 20 分钟", "装盘铺平，水开后上锅大火蒸 25-30 分钟", "出锅撒葱花即可"],

        tips: '排骨泡去血水后口感更清爽；淀粉锁住水分，蒸出来更嫩滑',

        nutrition: { calories: 406, protein: 43, fat: 19, carbs: 16, sodium: 794 }
    },

    {

        id: 'fujian-fishballs',

        name: '福州鱼丸汤',

        cuisine: 'fujian',

        taste: 'fresh-savory',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '福州传统小吃，鱼丸皮薄馅大、汤汁清鲜',

        image: 'images/fujian-fishballs.png',

        ingredients: {

            main: ["福州鱼丸 10 颗"],

            auxiliary: ["葱花 适量", "香菜 适量", "姜丝 适量"],

            seasoning: ["盐 适量", "白胡椒粉 少许", "香油 几滴"],

        },

        steps: ["锅中加水烧开，放入姜丝", "下鱼丸，中火煮至鱼丸浮起膨胀", "撇去浮沫，加盐和白胡椒粉调味", "撒葱花、香菜，滴香油即可出锅"],

        tips: '鱼丸浮起后再煮 2 分钟，确保内馅熟透；汤要清淡，突出鱼丸鲜味',

        nutrition: { calories: 216, protein: 22, fat: 7, carbs: 17, sodium: 896 }
    },

    {

        id: 'mazu-noodles',

        name: '妈祖面线',

        cuisine: 'fujian',

        taste: 'mild',

        time: '25 分钟',

        timeMinutes: 25,

        difficulty: '简单',

        servings: '1-2 人',

        description: '闽南家常面线，汤清味鲜，寓意平安长寿',

        image: 'images/mazu-noodles.png',

        ingredients: {

            main: ["面线 1 把", "青菜 适量"],

            auxiliary: ["香菇 2 朵", "虾米 少许", "葱花 适量"],

            seasoning: ["生抽 1 勺", "料酒 1 勺", "香油 少许", "白胡椒粉 少许"],

        },

        steps: ["香菇泡发切丝，虾米用温水泡软", "热油爆香葱花、虾米和香菇", "加入适量清水烧开，放入面线煮软", "加生抽、料酒、白胡椒粉调味，下青菜烫熟", "出锅滴香油，撒葱花即可"],

        tips: '面线本身有咸味，盐和生抽要少放；煮的时间不宜过长，以免糊烂',

        nutrition: { calories: 440, protein: 16, fat: 10, carbs: 72, sodium: 564 }
    },

    {

        id: 'di-san-xian',

        name: '地三鲜',

        cuisine: 'home-style',

        taste: 'rich',

        time: '35 分钟',

        timeMinutes: 35,

        difficulty: '简单',

        servings: '2-3 人',

        description: '东北家常经典，茄子土豆青椒三鲜合一，咸香下饭',

        image: 'images/di-san-xian.png',

        ingredients: {

            main: ["茄子 1 根", "土豆 1 个", "青椒 1 个"],

            auxiliary: ["蒜末 适量", "姜末 适量"],

            seasoning: ["生抽 2 勺", "蚝油 1 勺", "白糖 1 勺", "淀粉 1 勺", "食用油 适量"],

        },

        steps: ["茄子切滚刀块，土豆切块，青椒切块", "茄子拍薄淀粉，油温六成热分别炸软土豆和茄子", "留底油爆香姜蒜，下青椒翻炒断生", "倒入炸好的茄子和土豆，加生抽、蚝油、糖翻炒", "水淀粉勾芡，翻炒均匀出锅"],

        tips: '茄子拍淀粉可减少吸油；炸土豆油温稍高更不易软烂',

        nutrition: { calories: 524, protein: 24, fat: 30, carbs: 39, sodium: 642 }
    },

    {

        id: 'braised-eggplant',

        name: '红烧茄子',

        cuisine: 'home-style',

        taste: 'rich',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '色泽红亮、软糯入味，配米饭一绝',

        image: 'images/braised-eggplant.png',

        ingredients: {

            main: ["长茄子 2 根"],

            auxiliary: ["蒜末 适量", "葱花 适量", "小米辣 2 个"],

            seasoning: ["生抽 2 勺", "老抽 半勺", "蚝油 1 勺", "白糖 1 勺", "淀粉 1 勺", "食用油 适量"],

        },

        steps: ["茄子切长条，加盐腌 10 分钟，挤干水分，拍少许淀粉", "热锅多油，下茄子煸软盛出", "留底油爆香蒜末、小米辣，加入生抽、老抽、蚝油、糖", "倒入茄子翻炒均匀，加少许水焖 3 分钟", "水淀粉勾芡，撒葱花出锅"],

        tips: '腌茄子能去除涩味并减少吸油；老抽不要多，颜色才自然',

        nutrition: { calories: 502, protein: 23, fat: 29, carbs: 38, sodium: 465 }
    },

    {

        id: 'grandma-dish',

        name: '湘西外婆菜',

        cuisine: 'hunan',

        taste: 'fragrant-spicy',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '湘西特色下饭菜，咸香辣爽，越嚼越香',

        image: 'images/grandma-dish.png',

        ingredients: {

            main: ["外婆菜 250g", "五花肉末 100g"],

            auxiliary: ["蒜末 适量", "姜末 适量", "青蒜 2 根"],

            seasoning: ["生抽 1 勺", "料酒 1 勺", "辣椒酱 1 勺", "白糖 少许"],

        },

        steps: ["外婆菜用清水冲洗几遍，挤干水分", "热油炒香五花肉末，煸出油脂", "加入姜蒜和辣椒酱炒出香味", "倒入外婆菜大火翻炒，加生抽、料酒、糖调味", "撒青蒜段炒匀出锅"],

        tips: '外婆菜本身较咸，调味要尝后再加盐；大火快炒更香',

        nutrition: { calories: 297, protein: 21, fat: 11, carbs: 28, sodium: 706 }
    },

    {

        id: 'hunan-cured-meat',

        name: '腊味合蒸',

        cuisine: 'hunan',

        taste: 'rich',

        time: '60 分钟',

        timeMinutes: 60,

        difficulty: '中等',

        servings: '3-4 人',

        description: '湘菜传统名菜，腊肉、腊肠、腊鸡合蒸，腊香浓郁',

        image: 'images/hunan-cured-meat.png',

        ingredients: {

            main: ["腊肉 150g", "腊肠 2 根", "腊鸡腿 1 个"],

            auxiliary: ["姜片 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["料酒 2 勺", "生抽 1 勺", "辣椒油 1 勺", "白糖 少许"],

        },

        steps: ["腊肉、腊肠切片，腊鸡腿切块，用温水泡洗去表面浮尘", "盘底铺姜片，码好腊味，淋料酒和生抽", "水开后上锅大火蒸 40 分钟", "出锅淋辣椒油，撒蒜末和葱花即可"],

        tips: '腊味本身很咸，无需额外加盐；蒸出的油脂可拌饭',

        nutrition: { calories: 421, protein: 44, fat: 20, carbs: 17, sodium: 442 }
    },

    {

        id: 'tonkotsu-ramen',

        name: '日式豚骨拉面',

        cuisine: 'japanese-korean',

        taste: 'rich',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '中等',

        servings: '2 人',

        description: '浓郁奶白豚骨汤，叉烧软嫩，溏心蛋一口爆浆',

        image: 'images/tonkotsu-ramen.png',

        ingredients: {

            main: ["猪骨 800g", "拉面 2 份", "叉烧肉 6 片"],

            auxiliary: ["溏心蛋 2 个", "海苔 2 片", "葱花 适量", "玉米粒 适量"],

            seasoning: ["生抽 2 勺", "味淋 1 勺", "盐 适量", "白胡椒粉 少许"],

        },

        steps: ["猪骨冷水下锅焯水洗净，重新加足量水大火煮开转小火熬 2 小时至汤白", "汤底加生抽、味淋、盐调味", "另起锅煮拉面，煮熟后捞出放入碗中", "倒入滚烫豚骨汤，摆上叉烧、溏心蛋、海苔、葱花和玉米粒"],

        tips: '熬汤要一次性加足水，中途不加水；可用高压锅缩短时间',

        nutrition: { calories: 449, protein: 17, fat: 10, carbs: 73, sodium: 787 }
    },

    {

        id: 'korean-fried-chicken',

        name: '韩式炸鸡',

        cuisine: 'japanese-korean',

        taste: 'sweet-sour',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '中等',

        servings: '2-3 人',

        description: '外脆里嫩，裹上酸甜辣酱，配啤酒绝佳',

        image: 'images/korean-fried-chicken.png',

        ingredients: {

            main: ["鸡翅中 8 个"],

            auxiliary: ["牛奶 100ml", "蒜末 适量", "花生碎 少许"],

            seasoning: ["韩式辣酱 2 勺", "番茄酱 2 勺", "蜂蜜 1 勺", "白醋 1 勺", "淀粉 适量", "面粉 适量"],

        },

        steps: ["鸡翅洗净划刀，用牛奶和盐腌 30 分钟", "倒掉牛奶，裹上面粉和淀粉混合粉", "油温六成热炸至金黄，升高油温复炸一次", "韩式辣酱、番茄酱、蜂蜜、白醋、蒜末和少许水煮成酱汁", "倒入炸鸡快速翻匀，撒花生碎即可"],

        tips: '牛奶腌制让鸡肉更嫩；复炸是酥脆的关键',

        nutrition: { calories: 567, protein: 26, fat: 33, carbs: 43, sodium: 613 }
    },

    {

        id: 'nanjing-salted-duck',

        name: '南京盐水鸭',

        cuisine: 'jiangsu',

        taste: 'salty-savory',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '中等',

        servings: '3-4 人',

        description: '苏菜代表，皮白肉嫩、咸鲜清香，冷食更佳',

        image: 'images/nanjing-salted-duck.png',

        ingredients: {

            main: ["鸭腿 2 只"],

            auxiliary: ["姜片 适量", "葱段 适量", "八角 2 个", "花椒 1 小把"],

            seasoning: ["盐 适量", "料酒 2 勺", "香叶 2 片"],

        },

        steps: ["鸭腿洗净擦干，用盐内外抹匀，腌 4 小时以上", "锅中加水、姜片、葱段、八角、花椒、香叶煮开", "放入鸭腿和料酒，小火煮 25 分钟，关火焖 15 分钟", "捞出晾凉，切块装盘即可"],

        tips: '腌制时间越长越入味；煮好后冰镇口感更紧实',

        nutrition: { calories: 206, protein: 21, fat: 6, carbs: 16, sodium: 591 }
    },

    {

        id: 'crab-roe-lionhead',

        name: '蟹粉狮子头',

        cuisine: 'jiangsu',

        taste: 'fresh-savory',

        time: '60 分钟',

        timeMinutes: 60,

        difficulty: '困难',

        servings: '3-4 人',

        description: '淮扬名菜，蟹粉鲜香、肉圆肥而不腻',

        image: 'images/crab-roe-lionhead.png',

        ingredients: {

            main: ["猪肉末 400g", "蟹粉 100g"],

            auxiliary: ["马蹄 4 个", "姜末 适量", "葱花 适量"],

            seasoning: ["生抽 1 勺", "料酒 1 勺", "盐 适量", "白胡椒粉 少许", "高汤 适量"],

        },

        steps: ["猪肉末加姜末、料酒、生抽、盐、白胡椒粉顺时针搅打上劲", "加入切碎的马蹄和一半蟹粉拌匀，摔打成大肉圆", "锅中加高汤，放入菜心垫底，码上狮子头", "大火烧开转小火炖 45 分钟，出锅前撒剩余蟹粉和葱花"],

        tips: '肉圆要摔打才有弹性；小火慢炖口感更嫩滑',

        nutrition: { calories: 497, protein: 22, fat: 29, carbs: 37, sodium: 829 }
    },

    {

        id: 'baoluo-noodles',

        name: '文昌抱罗粉',

        cuisine: 'qiongcai',

        taste: 'mild',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '1-2 人',

        description: '海南文昌特色米粉，汤清味鲜、牛肉嫩滑',

        image: 'images/baoluo-noodles.png',

        ingredients: {

            main: ["抱罗粉 1 把", "牛肉片 100g"],

            auxiliary: ["花生米 适量", "酸菜 适量", "葱花 适量", "香菜 适量"],

            seasoning: ["生抽 1 勺", "芝麻油 1 勺", "白胡椒粉 少许", "高汤 适量"],

        },

        steps: ["抱罗粉用温水泡软，牛肉片用生抽和油腌一下", "高汤烧开，下牛肉片烫熟捞出", "放入抱罗粉煮软，盛入碗中", "摆上牛肉、酸菜、花生米，撒葱花香菜，淋芝麻油即可"],

        tips: '抱罗粉不宜久煮，保持爽滑；高汤是味道的关键',

        nutrition: { calories: 444, protein: 17, fat: 10, carbs: 72, sodium: 485 }
    },

    {

        id: 'coconut-rice',

        name: '海南椰子饭',

        cuisine: 'qiongcai',

        taste: 'sweet-sticky',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '简单',

        servings: '2-3 人',

        description: '椰香四溢、糯米软糯，海南特色甜品主食',

        image: 'images/coconut-rice.png',

        ingredients: {

            main: ["糯米 200g", "老椰子 1 个"],

            auxiliary: ["枸杞 适量", "红枣 3 颗"],

            seasoning: ["白糖 2 勺", "椰浆 50ml"],

        },

        steps: ["糯米提前浸泡 4 小时，沥干", "椰子开盖，倒出部分椰汁，留约一半在椰壳内", "将糯米、枸杞、红枣、白糖、椰浆混合均匀，填入椰壳", "盖上椰盖，水开后上锅蒸 35-40 分钟", "取出晾凉，连椰肉一起挖出食用"],

        tips: '糯米要充分泡透；蒸时椰壳会出水，底盘要稳',

        nutrition: { calories: 453, protein: 17, fat: 10, carbs: 74, sodium: 685 }
    },

    {

        id: 'scallion-sea-cucumber',

        name: '葱烧海参',

        cuisine: 'shandong',

        taste: 'rich',

        time: '45 分钟',

        timeMinutes: 45,

        difficulty: '困难',

        servings: '2-3 人',

        description: '鲁菜经典，海参软糯、葱香浓郁、汤汁醇厚',

        image: 'images/scallion-sea-cucumber.png',

        ingredients: {

            main: ["水发海参 5 只", "大葱 2 根"],

            auxiliary: ["姜片 适量", "蒜末 适量"],

            seasoning: ["生抽 2 勺", "老抽 半勺", "蚝油 1 勺", "料酒 2 勺", "高汤 适量", "水淀粉 适量"],

        },

        steps: ["海参焯水去腥，沥干；大葱切大段", "热油将葱段煸至金黄，盛出葱段留葱油", "用葱油爆香姜蒜，下海参翻炒，烹入料酒", "加生抽、老抽、蚝油、高汤，小火焖 10 分钟", "放入葱段，水淀粉勾芡，收汁出锅"],

        tips: '海参要用高汤煨入味；葱油要多煸一些，香气才足',

        nutrition: { calories: 291, protein: 20, fat: 11, carbs: 28, sodium: 859 }
    },

    {

        id: 'milk-soup-pucai',

        name: '奶汤蒲菜',

        cuisine: 'shandong',

        taste: 'mild',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '中等',

        servings: '2-3 人',

        description: '济南传统名菜，汤色乳白、蒲菜鲜嫩，清口解腻',

        image: 'images/milk-soup-pucai.png',

        ingredients: {

            main: ["蒲菜 300g", "猪骨 300g"],

            auxiliary: ["姜片 适量", "葱段 适量"],

            seasoning: ["盐 适量", "白胡椒粉 少许", "料酒 1 勺"],

        },

        steps: ["猪骨焯水后加足量水、姜片、葱段、料酒，大火煮开转小火熬 1 小时至汤白", "蒲菜去皮洗净，切成长段", "将熬好的奶汤过滤倒入锅中，烧开", "下蒲菜煮 2-3 分钟，加盐和白胡椒粉调味即可"],

        tips: '蒲菜要嫩，煮久了会失去脆嫩；奶汤熬白需要大火催白',

        nutrition: { calories: 193, protein: 19, fat: 6, carbs: 15, sodium: 695 }
    },

    {

        id: 'fuqi-feipian',

        name: '夫妻肺片',

        cuisine: 'sichuan',

        taste: 'numbing-spicy',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '2-3 人',

        description: '川菜凉菜代表，麻辣鲜香、牛肉牛杂薄切入味',

        image: 'images/fuqi-feipian.png',

        ingredients: {

            main: ["牛腱 200g", "牛肚 100g", "牛舌 100g"],

            auxiliary: ["花生米 适量", "香菜 适量", "蒜末 适量"],

            seasoning: ["生抽 2 勺", "花椒粉 1 勺", "辣椒油 2 勺", "香醋 1 勺", "白糖 1 勺", "芝麻 适量"],

        },

        steps: ["牛腱、牛肚、牛舌分别焯水，加葱姜料酒煮至熟透", "捞出晾凉，切成薄片", "碗中调汁：生抽、辣椒油、花椒粉、香醋、白糖、蒜末、芝麻拌匀", "倒入肉片拌匀，撒花生米和香菜即可"],

        tips: '牛肉逆纹理切更嫩；花椒粉和辣椒油要现做才香',

        nutrition: { calories: 297, protein: 21, fat: 11, carbs: 28, sodium: 683 }
    },

    {

        id: 'kaishui-baicai',

        name: '开水白菜',

        cuisine: 'sichuan',

        taste: 'mild',

        time: '120 分钟',

        timeMinutes: 120,

        difficulty: '困难',

        servings: '2-3 人',

        description: '川菜清淡巅峰，汤清如水、白菜鲜美、鲜味极致',

        image: 'images/kaishui-baicai.png',

        ingredients: {

            main: ["大白菜心 1 颗", "老母鸡 半只", "猪骨 500g"],

            auxiliary: ["火腿 50g", "干贝 10g", "姜片 适量"],

            seasoning: ["盐 适量", "料酒 2 勺"],

        },

        steps: ["老母鸡、猪骨焯水后加足量水、姜片、料酒熬 2 小时", "汤中加入火腿、干贝继续煮 30 分钟，过滤出清汤", "白菜心修成莲花状，用开水烫熟，放入碗中", "将澄清的开水汤缓缓倒入碗中，没过白菜即可"],

        tips: '高汤要反复过滤澄清；白菜只取最嫩菜心',

        nutrition: { calories: 197, protein: 20, fat: 6, carbs: 16, sodium: 496 }
    },

    {

        id: 'indonesian-fried-rice',

        name: '印尼炒饭',

        cuisine: 'southeast-asia',

        taste: 'rich',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '1-2 人',

        description: '东南亚风味炒饭，虾酱香浓、配料丰富',

        image: 'images/indonesian-fried-rice.png',

        ingredients: {

            main: ["米饭 1 碗", "鸡蛋 2 个", "虾仁 80g"],

            auxiliary: ["洋葱丁 适量", "蒜末 适量", "黄瓜片 适量", "番茄片 适量"],

            seasoning: ["虾酱 1 勺", "生抽 1 勺", "甜酱油 1 勺", "辣椒酱 少许"],

        },

        steps: ["虾仁切丁，鸡蛋打散炒熟盛出", "热油爆香蒜末、洋葱丁，下虾仁炒至变色", "倒入米饭炒散，加虾酱、生抽、甜酱油炒匀", "倒入炒蛋，加辣椒酱翻炒", "装盘配黄瓜片和番茄片即可"],

        tips: '用隔夜饭炒更干爽；虾酱是灵魂，不可替代',

        nutrition: { calories: 471, protein: 18, fat: 10, carbs: 77, sodium: 825 }
    },

    {

        id: 'beggars-chicken',

        name: '叫花鸡',

        cuisine: 'zhejiang',

        taste: 'rich',

        time: '180 分钟',

        timeMinutes: 180,

        difficulty: '困难',

        servings: '3-4 人',

        description: '杭州传统名菜，荷叶包裹、泥土密封，鸡肉酥烂入味',

        image: 'images/beggars-chicken.png',

        ingredients: {

            main: ["三黄鸡 1 只"],

            auxiliary: ["荷叶 1 张", "猪网油 1 张", "香菇 适量", "笋丁 适量"],

            seasoning: ["生抽 2 勺", "料酒 2 勺", "盐 适量", "五香粉 适量", "葱姜 适量"],

        },

        steps: ["鸡洗净沥干，用生抽、料酒、盐、五香粉、葱姜腌 2 小时", "香菇、笋丁塞入鸡腹，用猪网油包裹，再包荷叶", "外层裹上调好的黄泥，放入烤箱 220℃ 烤 2 小时", "敲开泥壳，揭开荷叶，香气四溢", "斩件或手撕食用"],

        tips: '传统做法用荷叶和黄泥；家庭可用锡纸替代黄泥简化',

        nutrition: { calories: 386, protein: 41, fat: 18, carbs: 15, sodium: 712 }
    },

    {

        id: 'bibimbap',

        name: '韩式拌饭',

        cuisine: 'japanese-korean',

        taste: 'rich',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '1-2 人',

        description: '韩国国民美食，五彩蔬菜配辣酱和溏心蛋，拌匀喷香',

        image: 'images/bibimbap.png',

        ingredients: {

            main: ["米饭 1 碗", "鸡蛋 1 个"],

            auxiliary: ["菠菜 适量", "黄豆芽 适量", "胡萝卜丝 适量", "香菇片 适量", "牛肉末 50g"],

            seasoning: ["韩式辣酱 1 勺", "芝麻油 1 勺", "生抽 1 勺", "白芝麻 适量"],

        },

        steps: ["菠菜、豆芽分别焯水，胡萝卜丝、香菇片炒熟，牛肉末用生抽炒熟", "将各色菜码在米饭上，中间放煎好的溏心蛋", "加一勺韩式辣酱，淋少许芝麻油", "吃前充分拌匀即可"],

        tips: '食材种类越丰富颜色越好看；辣酱可根据口味增减',

        nutrition: { calories: 405, protein: 15, fat: 9, carbs: 66, sodium: 879 }
    },

    {

        id: 'braised-pork',

        name: '红烧肉',

        cuisine: 'home-style',

        taste: 'rich',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '中等',

        servings: '3-4 人',

        description: '肥而不腻、入口即化，家常宴席的永恒主角',

        image: 'images/braised-pork.png',

        ingredients: {

            main: ["五花肉 500g"],

            auxiliary: ["姜片 适量", "葱段 适量", "八角 2 个"],

            seasoning: ["生抽 2 勺", "老抽 1 勺", "冰糖 20g", "料酒 2 勺", "盐 适量"],

        },

        steps: ["五花肉切块，冷水下锅焯水去血沫，沥干", "锅中少油，放入冰糖小火炒出糖色", "下肉块翻炒上色，加姜片、葱段、八角炒香", "加生抽、老抽、料酒和没过肉的热水，大火烧开转小火炖 1 小时", "大火收汁，汤汁浓稠裹满肉块即可"],

        tips: '炒糖色要小火，避免发苦；用热水炖煮肉质更软烂',

        nutrition: { calories: 562, protein: 25, fat: 32, carbs: 42, sodium: 425 }
    },

    {

        id: 'braised-sea-cucumber',

        name: '红烧海参',

        cuisine: 'shandong',

        taste: 'rich',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '困难',

        servings: '2-3 人',

        description: '鲁菜海味精品，海参软糯弹牙，酱汁浓郁鲜美',

        image: 'images/braised-sea-cucumber.png',

        ingredients: {

            main: ["水发海参 5 只"],

            auxiliary: ["姜片 适量", "蒜末 适量", "葱段 适量"],

            seasoning: ["生抽 2 勺", "老抽 半勺", "蚝油 1 勺", "料酒 2 勺", "高汤 适量", "水淀粉 适量"],

        },

        steps: ["海参焯水去腥，沥干备用", "热油爆香姜蒜，下海参翻炒，烹料酒", "加生抽、老抽、蚝油和高汤，小火煨 15 分钟", "放入葱段，水淀粉勾芡", "大火收汁出锅"],

        tips: '海参要提前泡发干净；用高汤煨制更鲜美',

        nutrition: { calories: 551, protein: 25, fat: 32, carbs: 41, sodium: 441 }
    },

    {

        id: 'caesar-salad',

        name: '凯撒沙拉',

        cuisine: 'western',

        taste: 'mild',

        time: '15 分钟',

        timeMinutes: 15,

        difficulty: '简单',

        servings: '1-2 人',

        description: '经典西式沙拉，罗马生菜爽脆，凯撒酱浓郁',

        image: 'images/caesar-salad.png',

        ingredients: {

            main: ["罗马生菜 1 颗"],

            auxiliary: ["面包丁 适量", "帕玛森芝士 适量", "培根碎 适量"],

            seasoning: ["凯撒酱 2 勺", "黑胡椒 少许", "柠檬汁 少许"],

        },

        steps: ["生菜洗净沥干，撕成适口大小", "面包丁烤至酥脆，培根煎至焦脆切碎", "将生菜、面包丁、培根碎放入大碗", "淋上凯撒酱，撒芝士碎和黑胡椒", "挤少许柠檬汁拌匀即可"],

        tips: '生菜要沥干水分，否则酱汁会稀释；现拌现吃口感最佳',

        nutrition: { calories: 204, protein: 20, fat: 6, carbs: 16, sodium: 874 }
    },

    {

        id: 'claypot-rice',

        name: '煲仔饭',

        cuisine: 'cantonese',

        taste: 'rich',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '1-2 人',

        description: '粤式经典，米饭粒粒分明，锅底金黄锅巴香脆',

        image: 'images/claypot-rice.png',

        ingredients: {

            main: ["丝苗米 150g", "腊肠 2 根", "腊肉 50g"],

            auxiliary: ["青菜 2 棵", "鸡蛋 1 个"],

            seasoning: ["生抽 1 勺", "老抽 半勺", "白糖 少许", "食用油 少许"],

        },

        steps: ["米洗净浸泡 30 分钟，放入刷油的砂锅中，加适量水", "中火烧开后转小火，煮至水分快干", "铺上腊肠、腊肉，沿锅边淋少许油，盖盖小火焖 10 分钟", "放入焯水的青菜和煎蛋，淋上调好的酱油汁", "关火焖 5 分钟，拌匀食用"],

        tips: '火候是关键，小火慢焖才能形成香脆锅巴',

        nutrition: { calories: 578, protein: 26, fat: 33, carbs: 43, sodium: 845 }
    },

    {

        id: 'cola-chicken-wings',

        name: '可乐鸡翅',

        cuisine: 'home-style',

        taste: 'sweet-sour',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '甜咸适口、色泽红亮，新手也能轻松驾驭',

        image: 'images/cola-chicken-wings.png',

        ingredients: {

            main: ["鸡翅中 10 个"],

            auxiliary: ["姜片 适量", "葱花 适量"],

            seasoning: ["可乐 300ml", "生抽 2 勺", "老抽 半勺", "料酒 1 勺", "盐 少许"],

        },

        steps: ["鸡翅两面划刀，冷水下锅加姜片料酒焯水", "捞出沥干，锅中少许油煎至两面金黄", "倒入可乐、生抽、老抽，大火烧开转小火焖 15 分钟", "大火收汁，汤汁浓稠裹满鸡翅", "撒葱花出锅"],

        tips: '可乐含糖量高，收汁时要勤翻动防糊锅',

        nutrition: { calories: 497, protein: 22, fat: 29, carbs: 37, sodium: 683 }
    },

    {

        id: 'curry-chicken',

        name: '咖喱鸡',

        cuisine: 'southeast-asia',

        taste: 'rich',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '简单',

        servings: '2-3 人',

        description: '椰香咖喱浓郁，鸡肉嫩滑，配米饭绝佳',

        image: 'images/curry-chicken.png',

        ingredients: {

            main: ["鸡腿肉 300g", "土豆 1 个", "胡萝卜 1 根"],

            auxiliary: ["洋葱 半个", "姜片 适量"],

            seasoning: ["咖喱块 3 块", "椰浆 100ml", "生抽 1 勺", "盐 少许"],

        },

        steps: ["鸡肉切块，土豆、胡萝卜、洋葱切块", "热油炒香洋葱和姜片，下鸡肉炒至变色", "加土豆、胡萝卜翻炒，加足量水没过食材", "大火煮开转小火炖 20 分钟，放入咖喱块搅匀", "倒入椰浆，小火煮 5 分钟至浓稠"],

        tips: '椰浆最后放，煮久了会油水分离；咖喱块本身有咸味，盐要少放',

        nutrition: { calories: 508, protein: 23, fat: 29, carbs: 38, sodium: 778 }
    },

    {

        id: 'dongpo-pork',

        name: '东坡肉',

        cuisine: 'zhejiang',

        taste: 'rich',

        time: '120 分钟',

        timeMinutes: 120,

        difficulty: '中等',

        servings: '3-4 人',

        description: '浙菜经典，色泽红亮、酥烂不腻，入口即化',

        image: 'images/dongpo-pork.png',

        ingredients: {

            main: ["五花肉 600g"],

            auxiliary: ["小葱 1 把", "姜片 适量"],

            seasoning: ["生抽 3 勺", "老抽 1 勺", "黄酒 200ml", "冰糖 30g"],

        },

        steps: ["五花肉整块焯水，切成 5cm 见方的大块", "砂锅底部铺小葱和姜片，肉皮朝下码放", "加生抽、老抽、黄酒和冰糖，大火烧开转小火炖 1.5 小时", "翻面继续炖 30 分钟，汤汁浓稠", "装盘，淋原汁即可"],

        tips: '用黄酒代替水更香；炖制时间要足，才能达到酥烂效果',

        nutrition: { calories: 518, protein: 23, fat: 30, carbs: 39, sodium: 664 }
    },

    {

        id: 'dongshan-lamb',

        name: '东山羊',

        cuisine: 'qiongcai',

        taste: 'rich',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '中等',

        servings: '3-4 人',

        description: '海南四大名菜之一，羊皮软糯、肉质鲜美无膻',

        image: 'images/dongshan-lamb.png',

        ingredients: {

            main: ["东山羊肉 500g"],

            auxiliary: ["姜片 适量", "蒜末 适量", "蒜苗 适量"],

            seasoning: ["生抽 2 勺", "料酒 2 勺", "八角 2 个", "盐 适量"],

        },

        steps: ["羊肉切块焯水去血沫，沥干", "热油爆香姜蒜和八角，下羊肉煸炒", "加料酒、生抽翻炒均匀，加热水没过羊肉", "大火烧开转小火炖 1 小时至软烂", "加盐调味，撒蒜苗出锅"],

        tips: '羊肉焯水时加料酒和姜片去膻；炖煮要用热水',

        nutrition: { calories: 390, protein: 41, fat: 18, carbs: 16, sodium: 544 }
    },

    {

        id: 'dry-fried-green-beans',

        name: '干煸豆角',

        cuisine: 'sichuan',

        taste: 'fragrant-spicy',

        time: '25 分钟',

        timeMinutes: 25,

        difficulty: '简单',

        servings: '2-3 人',

        description: '川菜经典，豆角干香微皱，麻辣下饭',

        image: 'images/dry-fried-green-beans.png',

        ingredients: {

            main: ["四季豆 300g", "猪肉末 50g"],

            auxiliary: ["干辣椒 适量", "花椒 适量", "蒜末 适量"],

            seasoning: ["生抽 1 勺", "料酒 1 勺", "盐 少许", "白糖 少许"],

        },

        steps: ["四季豆洗净掰段，沥干水分", "油温六成热，下豆角炸至表皮起皱捞出", "锅留底油，下肉末炒散，加干辣椒、花椒、蒜末炒香", "倒入豆角，加生抽、料酒、盐、糖翻炒均匀", "大火快炒出锅"],

        tips: '豆角要炸透，否则有毒素；控干油分更健康',

        nutrition: { calories: 535, protein: 24, fat: 31, carbs: 40, sodium: 867 }
    },

    {

        id: 'egg-fried-rice',

        name: '蛋炒饭',

        cuisine: 'home-style',

        taste: 'mild',

        time: '15 分钟',

        timeMinutes: 15,

        difficulty: '简单',

        servings: '1-2 人',

        description: '最简单也最考验功力的家常主食，粒粒分明蛋香浓郁',

        image: 'images/egg-fried-rice.png',

        ingredients: {

            main: ["隔夜米饭 1 碗", "鸡蛋 2 个"],

            auxiliary: ["葱花 适量"],

            seasoning: ["盐 适量", "白胡椒粉 少许", "食用油 适量"],

        },

        steps: ["鸡蛋打散，热锅凉油倒入蛋液快速炒散盛出", "锅中再加少许油，下米饭炒散，用铲子压散结块", "倒入炒蛋翻炒均匀，加盐和白胡椒粉调味", "撒葱花，大火快炒出锅"],

        tips: '隔夜饭炒出来粒粒分明；油不宜过多，保持清爽',

        nutrition: { calories: 471, protein: 18, fat: 10, carbs: 77, sodium: 797 }
    },

    {

        id: 'fish-fragrant-pork',

        name: '鱼香肉丝',

        cuisine: 'sichuan',

        taste: 'sweet-sour',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '川菜下饭之王，酸甜微辣、葱姜蒜香浓郁',

        image: 'images/fish-fragrant-pork.png',

        ingredients: {

            main: ["猪里脊 250g"],

            auxiliary: ["木耳 适量", "胡萝卜 适量", "泡椒 适量", "姜末 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["生抽 2 勺", "醋 2 勺", "白糖 2 勺", "料酒 1 勺", "淀粉 1 勺", "豆瓣酱 1 勺"],

        },

        steps: ["里脊切丝，加料酒、生抽、淀粉腌 10 分钟", "木耳、胡萝卜切丝，泡椒剁碎", "调碗汁：生抽、醋、白糖、淀粉和少许水搅匀", "热油滑炒肉丝至变色盛出", "爆香姜蒜、泡椒和豆瓣酱，下配菜翻炒，倒入肉丝和碗汁炒匀", "撒葱花出锅"],

        tips: '鱼香汁糖醋比例要平衡；泡椒是鱼香味的关键',

        nutrition: { calories: 413, protein: 43, fat: 19, carbs: 17, sodium: 793 }
    },

    {

        id: 'fish-head-chili',

        name: '剁椒鱼头',

        cuisine: 'hunan',

        taste: 'fragrant-spicy',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '3-4 人',

        description: '湘菜经典，鲜辣开胃，鱼头嫩滑、剁椒咸香',

        image: 'images/超写实美食摄影_湘菜剁椒鱼头_只有一个巨大的鳙鱼鱼头_从中间_2026-10-29T06-52-25.png',

        ingredients: {

            main: ["大鱼头 1 个"],

            auxiliary: ["剁椒 3 勺", "姜末 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["料酒 2 勺", "生抽 2 勺", "盐 适量", "白糖 少许", "食用油 适量"],

        },

        steps: ["鱼头处理干净，对半剖开，用料酒和盐腌 15 分钟", "盘底铺姜片，放上鱼头，撒姜蒜末", "均匀铺上剁椒，淋生抽和少许白糖", "水开后上锅大火蒸 15-20 分钟", "出锅撒葱花，淋热油激香"],

        tips: '鱼头要新鲜；剁椒本身很咸，盐要少放',

        nutrition: { calories: 359, protein: 38, fat: 17, carbs: 14, sodium: 455 }
    },

    {

        id: 'fotiaoqiang',

        name: '佛跳墙',

        cuisine: 'fujian',

        taste: 'fresh-savory',

        time: '240 分钟',

        timeMinutes: 240,

        difficulty: '困难',

        servings: '4-6 人',

        description: '闽菜至尊，集山海珍馐于一坛，汤浓味醇',

        image: 'images/fotiaoqiang.png',

        ingredients: {

            main: ["鲍鱼 4 只", "海参 3 只", "干贝 10g", "花菇 3 朵", "鸽蛋 4 个", "排骨 200g"],

            auxiliary: ["姜片 适量", "花雕酒 适量"],

            seasoning: ["高汤 适量", "盐 适量", "白胡椒粉 少许"],

        },

        steps: ["鲍鱼、海参、干贝提前泡发，排骨焯水", "坛底铺姜片，依次码入排骨、花菇、干贝、鲍鱼、海参", "倒入花雕酒和高汤，密封坛口", "小火慢煨 3-4 小时", "开坛加入煮熟的鸽蛋，调味即可"],

        tips: '食材泡发要充分；慢火久炖才能味道融合',

        nutrition: { calories: 206, protein: 21, fat: 6, carbs: 16, sodium: 616 }
    },

    {

        id: 'garlic-broccoli',

        name: '蒜蓉西兰花',

        cuisine: 'home-style',

        taste: 'mild',

        time: '10 分钟',

        timeMinutes: 10,

        difficulty: '简单',

        servings: '2-3 人',

        description: '清爽健康的家常素菜，蒜香浓郁、色泽翠绿',

        image: 'images/garlic-broccoli.png',

        ingredients: {

            main: ["西兰花 1 颗"],

            auxiliary: ["蒜末 适量"],

            seasoning: ["盐 适量", "蚝油 1 勺", "食用油 适量"],

        },

        steps: ["西兰花切小朵，盐水浸泡后洗净", "沸水中加少许油和盐，焯烫西兰花 1 分钟捞出沥干", "热油爆香蒜末，下西兰花快速翻炒", "加蚝油和盐调味，炒匀出锅"],

        tips: '焯水时加油和盐可保持翠绿；炒制时间要短，保持脆嫩',

        nutrition: { calories: 312, protein: 22, fat: 12, carbs: 30, sodium: 848 }
    },

    {

        id: 'garlic-shrimp-vermicelli',

        name: '蒜蓉粉丝虾',

        cuisine: 'cantonese',

        taste: 'fresh-savory',

        time: '25 分钟',

        timeMinutes: 25,

        difficulty: '简单',

        servings: '2-3 人',

        description: '粤菜家常蒸菜，虾肉鲜甜、粉丝吸饱蒜香汤汁',

        image: 'images/garlic-shrimp-vermicelli.png',

        ingredients: {

            main: ["鲜虾 10 只", "粉丝 1 把"],

            auxiliary: ["蒜末 适量", "葱花 适量", "小米辣 少许"],

            seasoning: ["生抽 2 勺", "蚝油 1 勺", "白糖 少许", "食用油 适量"],

        },

        steps: ["粉丝温水泡软铺盘底，虾开背去虾线摆在粉丝上", "蒜末用热油激香，加生抽、蚝油、糖调成蒜蓉酱", "将蒜蓉酱均匀淋在虾和粉丝上", "水开后上锅蒸 8-10 分钟", "撒葱花和小米辣，淋热油即可"],

        tips: '虾开背要深一些，更容易入味；粉丝不要泡太久',

        nutrition: { calories: 414, protein: 16, fat: 9, carbs: 67, sodium: 603 }
    },

    {

        id: 'hainan-rice-noodles',

        name: '海南粉',

        cuisine: 'qiongcai',

        taste: 'mild',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '1-2 人',

        description: '海南传统早餐，米粉细滑、配料丰富、腌汁香浓',

        image: 'images/hainan-rice-noodles.png',

        ingredients: {

            main: ["海南粉 1 把"],

            auxiliary: ["牛肉干 适量", "炸面皮 适量", "豆芽 适量", "酸菜 适量", "花生 适量", "香菜 适量"],

            seasoning: ["生抽 1 勺", "老抽 半勺", "芝麻油 1 勺", "甜面酱 1 勺"],

        },

        steps: ["海南粉用温水泡软，沥干水分", "将生抽、老抽、芝麻油、甜面酱调成腌汁", "粉中加入各种配料和腌汁拌匀", "撒上花生和香菜即可食用"],

        tips: '海南粉宜凉拌，配料可根据喜好自由搭配',

        nutrition: { calories: 418, protein: 16, fat: 9, carbs: 68, sodium: 514 }
    },

    {

        id: 'har-gow',

        name: '虾饺',

        cuisine: 'cantonese',

        taste: 'fresh-savory',

        time: '60 分钟',

        timeMinutes: 60,

        difficulty: '困难',

        servings: '2-3 人',

        description: '粤式早茶四大天王之一，皮薄透明、虾肉弹牙',

        image: 'images/har-gow.png',

        ingredients: {

            main: ["虾仁 200g", "澄粉 100g", "生粉 30g"],

            auxiliary: ["猪肥膘 30g", "笋丁 适量"],

            seasoning: ["盐 适量", "白胡椒粉 少许", "芝麻油 少许", "猪油 适量"],

        },

        steps: ["虾仁拍扁剁细，加肥膘丁、笋丁、盐、胡椒粉、芝麻油拌匀摔打上劲", "澄粉和生粉混合，用开水烫面，加猪油揉成光滑面团", "面团搓条切剂子，擀成薄圆皮", "包入虾馅，捏出褶皱", "水开后上锅大火蒸 6-8 分钟"],

        tips: '面皮要薄而均匀；蒸制时间不宜过长，避免虾肉变老',

        nutrition: { calories: 363, protein: 38, fat: 17, carbs: 15, sodium: 742 }
    },

    {

        id: 'hele-crab',

        name: '和乐蟹',

        cuisine: 'qiongcai',

        taste: 'fresh-savory',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '中等',

        servings: '2-3 人',

        description: '海南四大名菜之一，蟹肉鲜甜、膏满肥美',

        image: 'images/hele-crab.png',

        ingredients: {

            main: ["和乐蟹 2 只"],

            auxiliary: ["姜片 适量", "蒜末 适量", "葱段 适量"],

            seasoning: ["料酒 2 勺", "生抽 1 勺", "盐 少许", "食用油 适量"],

        },

        steps: ["活蟹洗净，掀开蟹盖，去腮切块", "切口蘸少许淀粉，热油煎至定型", "爆香姜蒜，放入蟹块翻炒，烹料酒", "加生抽、少许水，盖盖焖 5 分钟", "撒葱段，收汁出锅"],

        tips: '选膏满的活蟹；煎切口可防止蟹黄流失',

        nutrition: { calories: 418, protein: 16, fat: 9, carbs: 68, sodium: 428 }
    },

    {

        id: 'hot-sour-potato',

        name: '酸辣土豆丝',

        cuisine: 'sichuan',

        taste: 'sour-spicy',

        time: '15 分钟',

        timeMinutes: 15,

        difficulty: '简单',

        servings: '2-3 人',

        description: '国民下饭菜，酸辣爽脆、开胃解腻',

        image: 'images/hot-sour-potato.png',

        ingredients: {

            main: ["土豆 2 个"],

            auxiliary: ["干辣椒 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["白醋 2 勺", "盐 适量", "白糖 少许", "花椒 少许"],

        },

        steps: ["土豆去皮切细丝，清水冲洗掉淀粉，浸泡备用", "热油爆香花椒和干辣椒，下蒜末炒香", "倒入土豆丝大火快炒，沿锅边淋入白醋", "加盐和少许糖调味，撒葱花炒匀出锅"],

        tips: '土豆丝要切均匀；冲洗淀粉后炒出来更爽脆',

        nutrition: { calories: 204, protein: 20, fat: 6, carbs: 16, sodium: 860 }
    },

    {

        id: 'hunan-stir-fry-pork',

        name: '农家小炒肉',

        cuisine: 'hunan',

        taste: 'fragrant-spicy',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '2-3 人',

        description: '湘菜家常代表，肉片焦香、辣椒入味，超级下饭',

        image: 'images/hunan-stir-fry-pork.png',

        ingredients: {

            main: ["五花肉 200g", "青椒 3 个"],

            auxiliary: ["蒜末 适量", "豆豉 少许"],

            seasoning: ["生抽 2 勺", "料酒 1 勺", "盐 少许", "白糖 少许"],

        },

        steps: ["五花肉切薄片，青椒切滚刀块", "干锅煸香青椒至起虎皮盛出", "热油下五花肉煸出油脂，加蒜末、豆豉炒香", "倒入青椒，加生抽、料酒、盐、糖大火快炒", "炒匀出锅"],

        tips: '五花肉要煸出油脂才香；辣椒选螺丝椒更辣更入味',

        nutrition: { calories: 382, protein: 40, fat: 18, carbs: 15, sodium: 432 }
    },

    {

        id: 'huoshan-pigeon',

        name: '霍山乳鸽',

        cuisine: 'anhui',

        taste: 'salty-savory',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '2-3 人',

        description: '徽菜名肴，乳鸽皮脆肉嫩、咸香入味',

        image: 'images/huoshan-pigeon.png',

        ingredients: {

            main: ["乳鸽 1 只"],

            auxiliary: ["姜片 适量", "葱段 适量"],

            seasoning: ["盐 适量", "料酒 2 勺", "五香粉 少许", "生抽 1 勺"],

        },

        steps: ["乳鸽洗净沥干，用料酒、生抽、盐、五香粉内外抹匀腌 1 小时", "盘底铺姜片葱段，放入乳鸽", "水开后上锅蒸 25 分钟至熟透", "取出沥干，热油淋至表皮金黄酥脆", "斩件装盘"],

        tips: '腌制时间要足；淋油时油温要高，皮才脆',

        nutrition: { calories: 312, protein: 22, fat: 12, carbs: 30, sodium: 812 }
    },

    {

        id: 'hushi-hotpot',

        name: '胡适一品锅',

        cuisine: 'anhui',

        taste: 'rich',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '中等',

        servings: '4-6 人',

        description: '徽菜传统大菜，层层叠叠、一锅烩尽山珍家味',

        image: 'images/hushi-hotpot.png',

        ingredients: {

            main: ["蛋饺 8 个", "红烧肉 200g", "豆腐泡 适量", "笋干 适量", "白菜 适量"],

            auxiliary: ["姜片 适量", "蒜末 适量"],

            seasoning: ["生抽 2 勺", "老抽 1 勺", "料酒 2 勺", "高汤 适量"],

        },

        steps: ["白菜铺锅底，依次码上笋干、豆腐泡、红烧肉、蛋饺", "加入姜片、蒜末和高汤，调入生抽、老抽、料酒", "大火烧开转小火炖 1 小时", "食材软烂入味后即可连锅上桌"],

        tips: '食材码放要有层次；用高汤炖煮味道更醇厚',

        nutrition: { calories: 300, protein: 21, fat: 11, carbs: 28, sodium: 808 }
    },

    {

        id: 'kimchi-stew',

        name: '韩式泡菜汤',

        cuisine: 'japanese-korean',

        taste: 'sour-spicy',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '酸辣开胃的韩式暖锅，泡菜香浓郁、豆腐嫩滑',

        image: 'images/kimchi-stew.png',

        ingredients: {

            main: ["韩式泡菜 200g", "嫩豆腐 1 块", "五花肉 100g"],

            auxiliary: ["洋葱 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["韩式辣酱 1 勺", "生抽 1 勺", "盐 少许", "芝麻油 少许"],

        },

        steps: ["五花肉切片，洋葱切丝，豆腐切块", "热油炒香五花肉和洋葱，加入泡菜翻炒", "加足量水，放韩式辣酱和生抽煮开", "放入豆腐，小火煮 15 分钟", "撒葱花，淋芝麻油出锅"],

        tips: '泡菜要选发酵充分的，酸味足；豆腐不要翻动太多',

        nutrition: { calories: 216, protein: 22, fat: 7, carbs: 17, sodium: 698 }
    },

    {

        id: 'lion-head-meatball',

        name: '清炖狮子头',

        cuisine: 'jiangsu',

        taste: 'fresh-savory',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '中等',

        servings: '3-4 人',

        description: '淮扬名菜，肉圆肥嫩、清汤鲜美，入口即化',

        image: 'images/lion-head-meatball.png',

        ingredients: {

            main: ["猪肉末 400g"],

            auxiliary: ["马蹄 4 个", "姜末 适量", "葱花 适量", "白菜叶 适量"],

            seasoning: ["生抽 1 勺", "料酒 1 勺", "盐 适量", "白胡椒粉 少许", "高汤 适量"],

        },

        steps: ["肉末加姜末、料酒、生抽、盐、胡椒粉搅打上劲", "马蹄切碎拌入肉馅，摔打成大肉圆", "砂锅垫白菜叶，放入肉圆，加高汤没过一半", "大火烧开转小火炖 1.5 小时", "撒葱花出锅"],

        tips: '肉圆要摔打才紧实；小火慢炖口感更嫩滑',

        nutrition: { calories: 518, protein: 23, fat: 30, carbs: 39, sodium: 474 }
    },

    {

        id: 'longjing-shrimp',

        name: '龙井虾仁',

        cuisine: 'zhejiang',

        taste: 'fresh-savory',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '中等',

        servings: '2-3 人',

        description: '杭州名菜，虾仁玉白鲜嫩、茶香清雅',

        image: 'images/longjing-shrimp.png',

        ingredients: {

            main: ["虾仁 250g"],

            auxiliary: ["龙井茶叶 3g", "蛋清 半个"],

            seasoning: ["盐 适量", "料酒 1 勺", "淀粉 1 勺", "食用油 适量"],

        },

        steps: ["虾仁洗净吸干水分，加料酒、盐、蛋清、淀粉抓匀腌 15 分钟", "龙井茶用 80℃ 水冲泡，留少许茶汤", "热油滑炒虾仁至变色", "倒入茶汤快速翻炒，撒泡开的茶叶点缀", "出锅装盘"],

        tips: '虾仁要上浆锁住水分；茶叶不宜久炒，保持清香',

        nutrition: { calories: 378, protein: 40, fat: 18, carbs: 15, sodium: 466 }
    },

    {

        id: 'lychee-pork',

        name: '荔枝肉',

        cuisine: 'fujian',

        taste: 'sweet-sour',

        time: '35 分钟',

        timeMinutes: 35,

        difficulty: '中等',

        servings: '2-3 人',

        description: '闽菜经典，形似荔枝、外酥里嫩、酸甜可口',

        image: 'images/lychee-pork.png',

        ingredients: {

            main: ["猪里脊 300g"],

            auxiliary: ["荸荠 5 个", "蒜末 适量", "葱花 适量"],

            seasoning: ["番茄酱 3 勺", "白醋 2 勺", "白糖 2 勺", "生抽 1 勺", "淀粉 适量"],

        },

        steps: ["里脊切花刀小块，加生抽、料酒腌入味", "荸荠切小块，塞入肉中成荔枝状", "裹上淀粉，油温六成热炸至金黄", "番茄酱、白醋、白糖调成酸甜汁", "锅留底油，下蒜末炒香，倒入汁和肉球翻炒，撒葱花"],

        tips: '刀工决定造型；复炸一次更酥脆',

        nutrition: { calories: 398, protein: 42, fat: 19, carbs: 16, sodium: 465 }
    },

    {

        id: 'nine-turn-intestines',

        name: '九转大肠',

        cuisine: 'shandong',

        taste: 'rich',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '困难',

        servings: '2-3 人',

        description: '鲁菜经典，大肠套叠、酸甜苦辣咸五味俱全',

        image: 'images/nine-turn-intestines.png',

        ingredients: {

            main: ["猪大肠 500g"],

            auxiliary: ["姜末 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["生抽 2 勺", "老抽 1 勺", "醋 1 勺", "白糖 2 勺", "料酒 2 勺", "胡椒粉 少许"],

        },

        steps: ["大肠反复用盐、醋、面粉搓洗干净，焯水", "将大肠套叠成段，焯水定型", "热油煎至大肠表面金黄", "加姜蒜、料酒、生抽、老抽、白糖、醋和少许水，小火煨 30 分钟", "大火收汁，撒胡椒粉和葱花"],

        tips: '清洗大肠是关键，要彻底去异味；套叠后口感更有层次',

        nutrition: { calories: 288, protein: 20, fat: 11, carbs: 27, sodium: 748 }
    },

    {

        id: 'oyster-omelette',

        name: '海蛎煎',

        cuisine: 'fujian',

        taste: 'fresh-savory',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '1-2 人',

        description: '闽南特色小吃，海蛎鲜美、外酥里嫩',

        image: 'images/oyster-omelette.png',

        ingredients: {

            main: ["海蛎 200g", "鸡蛋 2 个", "红薯粉 50g"],

            auxiliary: ["蒜苗 适量", "香菜 适量"],

            seasoning: ["盐 适量", "白胡椒粉 少许", "甜辣酱 适量"],

        },

        steps: ["海蛎轻轻洗净沥干，红薯粉加水调成粉浆", "粉浆中加入海蛎、蛋液、盐、胡椒粉拌匀", "平底锅热油，倒入粉浆摊平", "中小火煎至底部金黄，翻面继续煎", "出锅切块，配甜辣酱食用"],

        tips: '海蛎不要过度清洗；粉浆比例决定口感软硬',

        nutrition: { calories: 202, protein: 20, fat: 6, carbs: 16, sodium: 638 }
    },

    {

        id: 'qingbuliang',

        name: '清补凉',

        cuisine: 'qiongcai',

        taste: 'sweet-sticky',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2-3 人',

        description: '海南经典甜品，椰奶清凉、配料丰富、消暑解渴',

        image: 'images/qingbuliang.png',

        ingredients: {

            main: ["椰奶 300ml"],

            auxiliary: ["绿豆 适量", "红豆 适量", "薏米 适量", "西米 适量", "西瓜丁 适量", "葡萄干 适量"],

            seasoning: ["白糖 适量", "冰块 适量"],

        },

        steps: ["绿豆、红豆、薏米分别煮熟晾凉", "西米煮至透明，过凉水", "碗中放入各种配料，倒入冰椰奶", "根据口味加糖，拌匀食用"],

        tips: '配料可自由搭配；冰镇后口感最佳',

        nutrition: { calories: 218, protein: 22, fat: 7, carbs: 17, sodium: 566 }
    },

    {

        id: 'saliva-chicken',

        name: '口水鸡',

        cuisine: 'sichuan',

        taste: 'numbing-spicy',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '2-3 人',

        description: '川菜凉菜名品，鸡肉嫩滑、红油飘香、麻辣鲜香',

        image: 'images/saliva-chicken.png',

        ingredients: {

            main: ["鸡腿 2 个"],

            auxiliary: ["花生米 适量", "蒜末 适量", "葱花 适量", "香菜 适量"],

            seasoning: ["生抽 2 勺", "香醋 1 勺", "辣椒油 3 勺", "花椒粉 1 勺", "白糖 1 勺", "芝麻 适量"],

        },

        steps: ["鸡腿冷水下锅，加姜片料酒煮熟，关火焖 10 分钟", "捞出放入冰水中浸泡，使皮脆肉紧", "鸡腿切块装盘", "将生抽、香醋、辣椒油、花椒粉、白糖、蒜末、芝麻调成红油汁", "淋在鸡块上，撒花生和香菜"],

        tips: '煮好后冰镇是皮脆的关键；红油汁要现调才香',

        nutrition: { calories: 206, protein: 21, fat: 6, carbs: 16, sodium: 535 }
    },

    {

        id: 'satay-noodles',

        name: '沙茶面',

        cuisine: 'southeast-asia',

        taste: 'rich',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '1-2 人',

        description: '闽南风味面食，沙茶酱香浓、配料丰富',

        image: 'images/satay-noodles.png',

        ingredients: {

            main: ["油面 1 把", "虾 3 只", "肉片 50g"],

            auxiliary: ["豆芽 适量", "豆腐 适量", "葱花 适量"],

            seasoning: ["沙茶酱 2 勺", "花生酱 1 勺", "生抽 1 勺", "高汤 适量"],

        },

        steps: ["沙茶酱和花生酱用高汤调匀煮开成汤底", "另起锅烫熟油面、虾、肉片、豆芽和豆腐", "将面盛入碗中，摆上配料", "倒入滚烫的沙茶汤，撒葱花即可"],

        tips: '沙茶酱是灵魂，可先炒香再调汤；配料随心搭配',

        nutrition: { calories: 436, protein: 16, fat: 10, carbs: 71, sodium: 463 }
    },

    {

        id: 'shuizhu-beef',

        name: '水煮牛肉',

        cuisine: 'sichuan',

        taste: 'numbing-spicy',

        time: '35 分钟',

        timeMinutes: 35,

        difficulty: '中等',

        servings: '2-3 人',

        description: '川菜经典，牛肉嫩滑、麻辣鲜香、红油诱人',

        image: 'images/shuizhu-beef.png',

        ingredients: {

            main: ["牛里脊 300g", "豆芽 150g"],

            auxiliary: ["干辣椒 适量", "花椒 适量", "蒜末 适量", "姜末 适量", "葱花 适量"],

            seasoning: ["豆瓣酱 2 勺", "生抽 1 勺", "料酒 1 勺", "淀粉 1 勺", "盐 少许"],

        },

        steps: ["牛肉切片，加生抽、料酒、淀粉和少许水抓匀腌 20 分钟", "豆芽焯水铺入碗底", "热油炒香豆瓣酱、姜蒜，加高汤煮开，调入盐", "下牛肉片滑散，煮至变色连汤倒入碗中", "撒干辣椒、花椒、蒜末、葱花，淋热油激香"],

        tips: '牛肉要上浆才嫩；最后淋油油温要高才能激发香味',

        nutrition: { calories: 227, protein: 23, fat: 7, carbs: 18, sodium: 526 }
    },

    {

        id: 'spicy-crayfish',

        name: '麻辣小龙虾',

        cuisine: 'hunan',

        taste: 'fragrant-spicy',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '中等',

        servings: '3-4 人',

        description: '夏日夜宵之王，香辣入味、肉质弹嫩',

        image: 'images/spicy-crayfish.png',

        ingredients: {

            main: ["小龙虾 1000g"],

            auxiliary: ["干辣椒 适量", "花椒 适量", "姜片 适量", "蒜末 适量", "葱段 适量", "啤酒 1 罐"],

            seasoning: ["豆瓣酱 2 勺", "生抽 2 勺", "白糖 1 勺", "盐 适量"],

        },

        steps: ["小龙虾刷洗干净，去虾线，沥干", "热油将小龙虾炸至变红捞出", "锅留底油，爆香姜蒜、干辣椒、花椒、豆瓣酱", "倒入小龙虾翻炒，加生抽、白糖、盐和啤酒", "大火烧开转小火焖 15 分钟，撒葱段出锅"],

        tips: '小龙虾要刷洗干净；啤酒焖煮去腥增香',

        nutrition: { calories: 417, protein: 44, fat: 19, carbs: 17, sodium: 547 }
    },

    {

        id: 'squirrel-mandarin-fish',

        name: '松鼠鳜鱼',

        cuisine: 'jiangsu',

        taste: 'sweet-sour',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '困难',

        servings: '3-4 人',

        description: '苏菜经典，造型似松鼠、外酥里嫩、酸甜可口',

        image: 'images/squirrel-mandarin-fish.png',

        ingredients: {

            main: ["鳜鱼 1 条"],

            auxiliary: ["松子 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["番茄酱 3 勺", "白醋 2 勺", "白糖 3 勺", "生抽 1 勺", "淀粉 适量"],

        },

        steps: ["鳜鱼去骨，鱼肉切菱形花刀，加盐、料酒腌入味", "拍上干淀粉，抖去多余粉末", "油温七成热，手提鱼尾炸至定型，再复炸至金黄酥脆", "番茄酱、白醋、白糖、生抽调成酸甜汁，煮沸淋在鱼身", "撒松子和葱花"],

        tips: '花刀要深至鱼皮但不切断；炸制时先定形再松手',

        nutrition: { calories: 382, protein: 40, fat: 18, carbs: 15, sodium: 413 }
    },

    {

        id: 'steak',

        name: '香煎牛排',

        cuisine: 'western',

        taste: 'rich',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '中等',

        servings: '1-2 人',

        description: '西餐经典，外焦里嫩、肉汁丰盈',

        image: 'images/steak.png',

        ingredients: {

            main: ["西冷牛排 1 块（约 200g）"],

            auxiliary: ["大蒜 2 瓣", "迷迭香 1 枝", "黄油 20g"],

            seasoning: ["盐 适量", "黑胡椒 适量", "橄榄油 适量"],

        },

        steps: ["牛排回温，用厨房纸吸干表面水分，撒盐和黑胡椒", "热锅倒橄榄油，烧至冒烟后放入牛排", "每面煎 1-2 分钟，加入黄油、大蒜、迷迭香淋油", "夹起牛排封边，出锅静置 5 分钟", "切片装盘，淋少许肉汁"],

        tips: '牛排要回温再煎；煎后静置让肉汁回流',

        nutrition: { calories: 402, protein: 42, fat: 19, carbs: 16, sodium: 703 }
    },

    {

        id: 'steamed-sea-bass',

        name: '清蒸鲈鱼',

        cuisine: 'cantonese',

        taste: 'fresh-savory',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '2-3 人',

        description: '粤菜经典，最大程度保留鱼肉鲜美，清淡健康',

        image: 'images/steamed-sea-bass.png',

        ingredients: {

            main: ["鲈鱼 1 条"],

            auxiliary: ["姜丝 适量", "葱丝 适量", "红椒丝 少许"],

            seasoning: ["生抽 2 勺", "料酒 1 勺", "食用油 适量", "盐 少许"],

        },

        steps: ["鲈鱼处理干净，两面划刀，用料酒和盐腌 10 分钟", "盘底铺姜丝，放上鱼，鱼身再放姜丝", "水开后上锅大火蒸 8-10 分钟", "倒掉蒸出的汤汁，铺上葱丝、红椒丝", "淋生抽，烧热油浇在葱丝上激香"],

        tips: '蒸鱼时间根据大小调整；倒掉汤汁可减少腥味',

        nutrition: { calories: 214, protein: 21, fat: 7, carbs: 17, sodium: 619 }
    },

    {

        id: 'stinky-mandarin-fish',

        name: '臭鳜鱼',

        cuisine: 'anhui',

        taste: 'salty-savory',

        time: '60 分钟',

        timeMinutes: 60,

        difficulty: '困难',

        servings: '2-3 人',

        description: '徽菜代表，闻着臭吃着香，蒜瓣肉紧实入味',

        image: 'images/stinky-mandarin-fish.png',

        ingredients: {

            main: ["臭鳜鱼 1 条"],

            auxiliary: ["姜片 适量", "蒜末 适量", "青红椒 适量", "葱花 适量"],

            seasoning: ["生抽 2 勺", "老抽 1 勺", "料酒 2 勺", "白糖 1 勺"],

        },

        steps: ["臭鳜鱼洗净，两面打花刀，用料酒和姜片腌 15 分钟", "热锅凉油，将鱼煎至两面金黄盛出", "爆香姜蒜，加生抽、老抽、白糖和适量水烧开", "放入鱼中小火焖 15 分钟，期间浇汁", "撒青红椒和葱花，收汁出锅"],

        tips: '臭鳜鱼本身咸味重，无需额外加盐；煎鱼前擦干水分',

        nutrition: { calories: 386, protein: 41, fat: 18, carbs: 15, sodium: 859 }
    },

    {

        id: 'sweet-sour-carp',

        name: '糖醋鲤鱼',

        cuisine: 'shandong',

        taste: 'sweet-sour',

        time: '45 分钟',

        timeMinutes: 45,

        difficulty: '中等',

        servings: '3-4 人',

        description: '鲁菜经典，色泽金黄、酸甜酥脆、造型昂首',

        image: 'images/sweet-sour-carp.png',

        ingredients: {

            main: ["鲤鱼 1 条"],

            auxiliary: ["蒜末 适量", "姜末 适量", "葱花 适量"],

            seasoning: ["番茄酱 3 勺", "白醋 2 勺", "白糖 3 勺", "生抽 1 勺", "淀粉 适量"],

        },

        steps: ["鲤鱼处理干净，两面切牡丹花刀，用盐、料酒腌入味", "拍干淀粉，油温七成热炸至金黄酥脆，捞出摆盘", "锅留底油，炒香姜蒜，加番茄酱、白醋、白糖、生抽煮开", "水淀粉勾芡，淋明油，浇在鱼身上", "撒葱花"],

        tips: '花刀要均匀，炸后造型才美观；糖醋汁要趁热浇',

        nutrition: { calories: 529, protein: 24, fat: 31, carbs: 40, sodium: 845 }
    },

    {

        id: 'sweet-sour-ribs',

        name: '糖醋排骨',

        cuisine: 'home-style',

        taste: 'sweet-sour',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '中等',

        servings: '2-3 人',

        description: '家常宴客菜，酸甜可口、骨肉分离、色泽红亮',

        image: 'images/sweet-sour-ribs.png',

        ingredients: {

            main: ["猪肋排 400g"],

            auxiliary: ["姜片 适量", "葱花 适量", "白芝麻 适量"],

            seasoning: ["生抽 2 勺", "老抽 半勺", "醋 3 勺", "白糖 3 勺", "料酒 2 勺"],

        },

        steps: ["排骨斩块，冷水下锅加姜片料酒焯水，沥干", "热油将排骨煎至两面微黄", "加生抽、老抽、料酒、醋、白糖和没过排骨的热水", "大火烧开转小火炖 30 分钟", "大火收汁，撒芝麻和葱花"],

        tips: '糖醋比例可按口味调整；收汁时要勤翻动防糊',

        nutrition: { calories: 497, protein: 22, fat: 29, carbs: 37, sodium: 448 }
    },

    {

        id: 'tom-yum-goong',

        name: '冬阴功汤',

        cuisine: 'southeast-asia',

        taste: 'sour-spicy',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '中等',

        servings: '2-3 人',

        description: '泰国国汤，酸辣鲜香、椰香浓郁、虾肉弹嫩',

        image: 'images/tom-yum-goong.png',

        ingredients: {

            main: ["大虾 8 只", "草菇 100g"],

            auxiliary: ["香茅 2 根", "南姜 适量", "柠檬叶 3 片", "小米辣 适量", "青柠 1 个"],

            seasoning: ["鱼露 1 勺", "椰浆 50ml", "冬阴功酱 2 勺", "糖 少许"],

        },

        steps: ["虾去虾线，草菇对半切开", "锅中加水，放入香茅、南姜、柠檬叶煮开", "加冬阴功酱、鱼露、糖调味", "放入虾和草菇煮熟", "关火加椰浆，挤入青柠汁即可"],

        tips: '青柠和椰浆最后放，久煮会发苦；香茅要拍散更出味',

        nutrition: { calories: 218, protein: 22, fat: 7, carbs: 17, sodium: 419 }
    },

    {

        id: 'tomato-egg',

        name: '番茄炒蛋',

        cuisine: 'home-style',

        taste: 'mild',

        time: '15 分钟',

        timeMinutes: 15,

        difficulty: '简单',

        servings: '2-3 人',

        description: '国民家常菜，酸甜可口、蛋嫩汁浓，拌饭一绝',

        image: 'images/tomato-egg.png',

        ingredients: {

            main: ["番茄 2 个", "鸡蛋 3 个"],

            auxiliary: ["葱花 适量"],

            seasoning: ["盐 适量", "白糖 1 勺", "番茄酱 1 勺", "食用油 适量"],

        },

        steps: ["番茄顶部划十字，用开水烫去皮切块", "鸡蛋打散，热油炒熟盛出", "锅留底油，下番茄炒出汁，加番茄酱和白糖", "倒入炒蛋翻炒均匀，加盐调味", "撒葱花出锅"],

        tips: '番茄去皮口感更好；加少许糖可提鲜中和酸味',

        nutrition: { calories: 315, protein: 22, fat: 12, carbs: 30, sodium: 714 }
    },

    {

        id: 'tomato-meat-sauce-pasta',

        name: '番茄肉酱意面',

        cuisine: 'western',

        taste: 'rich',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '简单',

        servings: '2 人',

        description: '经典意式家常面，番茄酸甜、肉酱香浓',

        image: 'images/tomato-meat-sauce-pasta.png',

        ingredients: {

            main: ["意大利面 200g", "牛肉末 150g"],

            auxiliary: ["洋葱 半个", "蒜末 适量", "番茄 2 个"],

            seasoning: ["番茄酱 2 勺", "生抽 1 勺", "黑胡椒 适量", "盐 适量", "橄榄油 适量"],

        },

        steps: ["番茄去皮切丁，洋葱切末", "热油炒香洋葱蒜末，下牛肉末炒散", "加入番茄丁和番茄酱，小火熬成肉酱", "意面煮熟沥干，拌入肉酱", "撒黑胡椒和盐调味"],

        tips: '肉酱小火慢熬更浓郁；煮面水中加盐更筋道',

        nutrition: { calories: 449, protein: 17, fat: 10, carbs: 73, sodium: 619 }
    },

    {

        id: 'twice-cooked-pork',

        name: '回锅肉',

        cuisine: 'sichuan',

        taste: 'rich',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '2-3 人',

        description: '川菜之首，肉片灯盏窝状、肥而不腻、酱香浓郁',

        image: 'images/twice-cooked-pork.png',

        ingredients: {

            main: ["五花肉 300g", "青蒜 3 根"],

            auxiliary: ["姜片 适量", "蒜末 适量"],

            seasoning: ["豆瓣酱 1 勺", "生抽 1 勺", "料酒 1 勺", "白糖 少许"],

        },

        steps: ["五花肉整块冷水下锅，加姜片料酒煮至七八成熟，捞出晾凉切片", "青蒜切段，蒜白和蒜叶分开", "热油下肉片煸炒至卷曲出油，拨到一边", "下豆瓣酱、姜蒜炒香，与肉片炒匀", "加生抽、料酒、白糖，最后下青蒜快炒出锅"],

        tips: '煮肉不要全熟，回锅才会软糯；豆瓣酱是灵魂',

        nutrition: { calories: 518, protein: 23, fat: 30, carbs: 39, sodium: 509 }
    },

    {

        id: 'wenchang-chicken',

        name: '文昌鸡',

        cuisine: 'qiongcai',

        taste: 'mild',

        time: '60 分钟',

        timeMinutes: 60,

        difficulty: '中等',

        servings: '3-4 人',

        description: '海南四大名菜之首，皮薄骨酥、肉质鲜嫩',

        image: 'images/wenchang-chicken.png',

        ingredients: {

            main: ["文昌鸡 1 只"],

            auxiliary: ["姜片 适量", "葱段 适量", "冰块 适量"],

            seasoning: ["盐 适量", "料酒 2 勺", "姜葱蘸料 适量"],

        },

        steps: ["鸡洗净沥干，锅中加足量水、姜片、葱段、料酒煮开", "手提鸡反复浸烫三次，然后整只小火煮 25 分钟", "捞出立即冰镇 15 分钟", "斩件装盘，配姜葱蘸料"],

        tips: '煮鸡保持微沸；冰镇后皮更爽脆',

        nutrition: { calories: 413, protein: 43, fat: 19, carbs: 17, sodium: 804 }
    },

    {

        id: 'west-lake-fish',

        name: '西湖醋鱼',

        cuisine: 'zhejiang',

        taste: 'sweet-sour',

        time: '30 分钟',

        timeMinutes: 30,

        difficulty: '中等',

        servings: '2-3 人',

        description: '杭州传统名菜，鱼肉鲜嫩、酸甜清香、色泽红亮',

        image: 'images/west-lake-fish.png',

        ingredients: {

            main: ["草鱼 1 条"],

            auxiliary: ["姜末 适量", "蒜末 适量", "葱花 适量"],

            seasoning: ["香醋 3 勺", "白糖 3 勺", "生抽 1 勺", "料酒 2 勺", "水淀粉 适量"],

        },

        steps: ["草鱼处理干净，从背部剖开，两面划刀", "锅中加水、姜片、料酒烧开，放入鱼小火煮 5 分钟", "捞出装盘", "另起锅，加香醋、白糖、生抽和少许水煮开，水淀粉勾芡", "淋在鱼身上，撒姜末葱花"],

        tips: '鱼要选活鱼；糖醋汁比例可根据口味调整',

        nutrition: { calories: 402, protein: 42, fat: 19, carbs: 16, sodium: 618 }
    },

    {

        id: 'wood-ear-pork',

        name: '木耳炒肉',

        cuisine: 'home-style',

        taste: 'fragrant-spicy',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '2-3 人',

        description: '家常快手菜，木耳爽脆、肉片嫩滑、香辣下饭',

        image: 'images/wood-ear-pork.png',

        ingredients: {

            main: ["猪肉 200g", "干木耳 20g"],

            auxiliary: ["青椒 1 个", "蒜末 适量"],

            seasoning: ["生抽 2 勺", "料酒 1 勺", "盐 适量", "淀粉 少许"],

        },

        steps: ["木耳泡发撕小朵，猪肉切片加生抽、料酒、淀粉腌 10 分钟", "热油滑炒肉片至变色盛出", "爆香蒜末，下青椒和木耳翻炒", "倒入肉片，加盐和少许生抽调味", "大火快炒出锅"],

        tips: '木耳要充分泡发；大火快炒保持脆嫩',

        nutrition: { calories: 386, protein: 41, fat: 18, carbs: 15, sodium: 496 }
    },

    {

        id: 'yongzhou-blood-duck',

        name: '永州血鸭',

        cuisine: 'hunan',

        taste: 'fragrant-spicy',

        time: '50 分钟',

        timeMinutes: 50,

        difficulty: '中等',

        servings: '3-4 人',

        description: '湘菜传统名菜，鸭肉香辣、鸭血裹满、黑亮诱人',

        image: 'images/yongzhou-blood-duck.png',

        ingredients: {

            main: ["麻鸭 半只", "鸭血 1 碗"],

            auxiliary: ["姜片 适量", "蒜末 适量", "青红椒 适量"],

            seasoning: ["生抽 2 勺", "料酒 2 勺", "盐 适量", "辣椒酱 1 勺"],

        },

        steps: ["鸭肉切块，鸭血加少许醋搅匀防凝固", "热油爆香姜蒜，下鸭肉煸炒出油", "加料酒、生抽、辣椒酱和适量水，大火烧开转小火焖 30 分钟", "倒入鸭血快速翻炒，使鸭血均匀裹在鸭肉上", "加青红椒炒匀出锅"],

        tips: '鸭血最后放，快速翻炒才能均匀裹住；鸭肉要煸干水分',

        nutrition: { calories: 406, protein: 43, fat: 19, carbs: 16, sodium: 632 }
    },

    {

        id: 'peking-duck',

        name: '北京烤鸭',

        cuisine: 'home-style',

        taste: 'rich',

        time: '180 分钟',

        timeMinutes: 180,

        difficulty: '困难',

        servings: '3-4 人',

        description: '中华名菜，鸭皮酥脆油亮，鸭肉细嫩，卷饼蘸酱最地道',

        image: 'images/peking-duck.png',

        ingredients: {

            main: ["填鸭 1 只"],

            auxiliary: ["黄瓜条 适量", "葱丝 适量", "薄饼 适量"],

            seasoning: ["甜面酱 适量", "蜂蜜 2 勺", "料酒 2 勺", "白醋 1 勺"],

        },

        steps: ["鸭子洗净充气使皮肉分离，用开水烫皮后刷蜂蜜水风干 24 小时", "烤箱 200℃ 预热，放入鸭子烤 40 分钟，降至 160℃ 再烤 60 分钟", "取出晾凉，片下鸭皮和鸭肉", "薄饼铺底，放葱丝、黄瓜条、鸭肉，卷上甜面酱食用"],

        tips: '家庭制作可用半成品鸭胚；风干是脆皮关键',

        nutrition: { calories: 363, protein: 38, fat: 17, carbs: 15, sodium: 477 }
    },

    {

        id: 'xiaolongbao',

        name: '小笼包',

        cuisine: 'jiangsu',

        taste: 'fresh-savory',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '困难',

        servings: '2-3 人',

        description: '苏式点心，皮薄汁多、肉馅鲜美，先开窗后喝汤',

        image: 'images/xiaolongbao.png',

        ingredients: {

            main: ["中筋面粉 200g", "猪肉馅 250g"],

            auxiliary: ["肉皮冻 100g", "姜末 适量", "葱花 适量"],

            seasoning: ["生抽 1 勺", "料酒 1 勺", "盐 适量", "白胡椒粉 少许"],

        },

        steps: ["面粉加温水揉成面团，醒 30 分钟", "肉馅加姜末、生抽、料酒、盐、胡椒粉搅打上劲，拌入切碎的肉皮冻", "面团搓条切剂子，擀成中间厚边缘薄的皮", "包入馅料，捏出 18 道褶", "水开后上锅大火蒸 8 分钟即可"],

        tips: '肉皮冻决定汤汁多少；蒸制时间不宜过长',

        nutrition: { calories: 418, protein: 16, fat: 9, carbs: 68, sodium: 879 }
    },

    {

        id: 'jianbing-guozi',

        name: '煎饼果子',

        cuisine: 'home-style',

        taste: 'rich',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '1-2 人',

        description: '天津特色早餐，薄脆鲜香、酱料浓郁、边走边吃',

        image: 'images/jianbing-guozi.png',

        ingredients: {

            main: ["绿豆面浆 适量", "鸡蛋 1 个", "薄脆 1 张"],

            auxiliary: ["葱花 适量", "香菜 适量"],

            seasoning: ["甜面酱 1 勺", "辣椒酱 少许", "黑芝麻 少许"],

        },

        steps: ["平底锅刷油，倒入面浆摊成薄饼", "打一个鸡蛋刮匀，撒葱花、香菜、芝麻", "翻面刷甜面酱和辣椒酱，放上薄脆", "卷起切块即可食用"],

        tips: '面浆要稀才能摊薄；薄脆要现放才酥脆',

        nutrition: { calories: 458, protein: 17, fat: 10, carbs: 74, sodium: 597 }
    },

    {

        id: 'roujiamo',

        name: '肉夹馍',

        cuisine: 'home-style',

        taste: 'rich',

        time: '120 分钟',

        timeMinutes: 120,

        difficulty: '中等',

        servings: '2-3 人',

        description: '陕西名吃，馍酥肉烂、肥而不腻、香气扑鼻',

        image: 'images/roujiamo.png',

        ingredients: {

            main: ["五花肉 400g", "中筋面粉 300g"],

            auxiliary: ["酵母 3g", "姜片 适量", "葱花 适量"],

            seasoning: ["生抽 2 勺", "老抽 1 勺", "冰糖 15g", "八角 2 个", "料酒 2 勺"],

        },

        steps: ["五花肉切块焯水，加香料、生抽、老抽、冰糖、料酒炖 1.5 小时至软烂", "面粉加酵母和水揉成面团，发酵后分成小剂子，擀成饼烙至两面金黄", "将炖好的肉剁碎，夹入切开的馍中，淋少许肉汁"],

        tips: '肉要炖到酥烂；馍要外酥里软',

        nutrition: { calories: 421, protein: 44, fat: 20, carbs: 17, sodium: 859 }
    },

    {

        id: 'liangpi',

        name: '凉皮',

        cuisine: 'home-style',

        taste: 'sour-spicy',

        time: '60 分钟',

        timeMinutes: 60,

        difficulty: '中等',

        servings: '1-2 人',

        description: '陕西传统小吃，爽滑筋道、酸辣开胃、夏日消暑',

        image: 'images/liangpi.png',

        ingredients: {

            main: ["面粉 300g"],

            auxiliary: ["黄瓜丝 适量", "豆芽 适量", "蒜末 适量", "香菜 适量"],

            seasoning: ["辣椒油 2 勺", "香醋 2 勺", "生抽 1 勺", "芝麻酱 1 勺", "盐 少许"],

        },

        steps: ["面粉加水揉成面团，醒 30 分钟后洗面，沉淀面浆", "倒掉上层清水，搅匀面浆倒入平盘蒸 2-3 分钟成凉皮", "凉皮切条，配黄瓜丝、豆芽、蒜末、香菜", "淋上调好的料汁拌匀即可"],

        tips: '洗面要充分沉淀；蒸凉皮要大火且厚度均匀',

        nutrition: { calories: 453, protein: 17, fat: 10, carbs: 74, sodium: 414 }
    },

    {

        id: 'yangzhou-fried-rice',

        name: '扬州炒饭',

        cuisine: 'jiangsu',

        taste: 'fresh-savory',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '2 人',

        description: '苏菜经典，配料丰富、色彩缤纷、粒粒分明',

        image: 'images/yangzhou-fried-rice.png',

        ingredients: {

            main: ["米饭 1 碗", "鸡蛋 2 个", "虾仁 50g", "火腿丁 30g"],

            auxiliary: ["豌豆 适量", "玉米粒 适量", "胡萝卜丁 适量", "葱花 适量"],

            seasoning: ["盐 适量", "生抽 1 勺", "食用油 适量"],

        },

        steps: ["鸡蛋打散炒熟盛出，虾仁焯水", "热油炒香火腿丁和胡萝卜丁", "倒入米饭炒散，加豌豆、玉米粒、虾仁、炒蛋", "加盐、生抽调味，撒葱花大火快炒出锅"],

        tips: '米饭要硬一些；配料先炒熟再下米饭',

        nutrition: { calories: 453, protein: 17, fat: 10, carbs: 74, sodium: 732 }
    },

    {

        id: 'char-siu-bao',

        name: '叉烧包',

        cuisine: 'cantonese',

        taste: 'salty-savory',

        time: '90 分钟',

        timeMinutes: 90,

        difficulty: '中等',

        servings: '2-3 人',

        description: '粤式早茶经典，松软面皮包裹甜咸叉烧馅',

        image: 'images/char-siu-bao.png',

        ingredients: {

            main: ["中筋面粉 250g", "叉烧肉 200g"],

            auxiliary: ["酵母 3g", "洋葱丁 适量"],

            seasoning: ["蚝油 1 勺", "生抽 1 勺", "白糖 1 勺", "水淀粉 适量"],

        },

        steps: ["叉烧肉切丁，加蚝油、生抽、白糖和洋葱丁炒香，水淀粉勾芡成馅", "面粉加酵母温水揉成面团，发酵至两倍大", "面团分成剂子擀圆，包入叉烧馅，收口朝下", "醒发 15 分钟后上锅大火蒸 12 分钟"],

        tips: '馅料要浓稠才不漏汁；蒸好后焖 3 分钟再开盖',

        nutrition: { calories: 518, protein: 23, fat: 30, carbs: 39, sodium: 458 }
    },

    {

        id: 'wonton-noodles',

        name: '云吞面',

        cuisine: 'cantonese',

        taste: 'fresh-savory',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '1-2 人',

        description: '粤式经典面食，云吞皮薄馅鲜、面条弹牙、汤底清鲜',

        image: 'images/wonton-noodles.png',

        ingredients: {

            main: ["鲜虾云吞 6 个", "竹升面 1 把"],

            auxiliary: ["韭黄 适量", "葱花 适量"],

            seasoning: ["生抽 1 勺", "蚝油 1 勺", "高汤 适量", "白胡椒粉 少许"],

        },

        steps: ["高汤烧开，加生抽、蚝油、白胡椒粉调味", "另起锅煮熟竹升面，捞出放入碗中", "云吞煮熟放在面上，浇入高汤", "撒韭黄和葱花即可"],

        tips: '竹升面煮的时间要短，保持弹牙；汤底要清鲜',

        nutrition: { calories: 466, protein: 17, fat: 10, carbs: 76, sodium: 771 }
    },

    {

        id: 'reganmian',

        name: '热干面',

        cuisine: 'home-style',

        taste: 'rich',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '1-2 人',

        description: '武汉早餐名片，芝麻酱浓香、面条筋道、百吃不厌',

        image: 'images/reganmian.png',

        ingredients: {

            main: ["碱水面 1 把"],

            auxiliary: ["酸豆角 适量", "葱花 适量", "萝卜干 适量"],

            seasoning: ["芝麻酱 2 勺", "生抽 1 勺", "醋 1 勺", "辣椒油 少许", "白糖 少许"],

        },

        steps: ["碱水面煮至八成熟捞出，淋上食用油抖散晾凉", "吃前将面在沸水中烫 10 秒捞出", "芝麻酱用温水调开，加生抽、醋、白糖拌匀", "淋上麻酱汁，加酸豆角、萝卜干、葱花、辣椒油拌匀"],

        tips: '面要先掸凉再烫，才筋道不糊；芝麻酱要调稀一些',

        nutrition: { calories: 458, protein: 17, fat: 10, carbs: 74, sodium: 845 }
    },

    {

        id: 'luosifen',

        name: '螺蛳粉',

        cuisine: 'home-style',

        taste: 'sour-spicy',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '简单',

        servings: '1 人',

        description: '广西柳州名吃，酸辣臭香、米粉爽滑、配料丰富',

        image: 'images/luosifen.png',

        ingredients: {

            main: ["螺蛳粉 1 包"],

            auxiliary: ["酸笋 适量", "炸腐竹 适量", "花生 适量", "木耳 适量"],

            seasoning: ["螺蛳汤料 1 包", "辣椒油 适量", "香醋 适量"],

        },

        steps: ["米粉冷水下锅煮 10 分钟，捞出过凉水", "另起锅加水和螺蛳汤料煮开", "放入米粉和配菜煮 2 分钟", "倒入碗中，加辣椒油、香醋调味即可"],

        tips: '米粉煮好后过凉水更爽滑；酸笋和汤料是灵魂',

        nutrition: { calories: 462, protein: 17, fat: 10, carbs: 75, sodium: 712 }
    },

    {

        id: 'crossing-bridge-noodles',

        name: '过桥米线',

        cuisine: 'home-style',

        taste: 'mild',

        time: '40 分钟',

        timeMinutes: 40,

        difficulty: '中等',

        servings: '1-2 人',

        description: '云南经典，热汤烫熟配料，米线滑嫩、汤鲜味美',

        image: 'images/crossing-bridge-noodles.png',

        ingredients: {

            main: ["米线 200g", "鸡胸肉片 50g", "鱼片 50g"],

            auxiliary: ["豆芽 适量", "韭菜 适量", "豆腐皮 适量", "鹌鹑蛋 1 个"],

            seasoning: ["高汤 适量", "盐 适量", "白胡椒粉 少许"],

        },

        steps: ["米线泡软焯水，各种肉类切薄片", "高汤烧开，保持滚烫", "大碗中放入米线，依次摆入生肉片、蔬菜、鹌鹑蛋", "浇入滚烫高汤，利用汤温烫熟食材", "加盐和胡椒粉调味即可"],

        tips: '汤要足够烫才能烫熟生料；肉片越薄越好',

        nutrition: { calories: 431, protein: 16, fat: 10, carbs: 70, sodium: 534 }
    },

    {

        id: 'beef-chow-fun',

        name: '干炒牛河',

        cuisine: 'cantonese',

        taste: 'rich',

        time: '20 分钟',

        timeMinutes: 20,

        difficulty: '中等',

        servings: '1-2 人',

        description: '粤式经典粉面，牛肉嫩滑、河粉干香、镬气十足',

        image: 'images/beef-chow-fun.png',

        ingredients: {

            main: ["河粉 300g", "牛肉 100g", "豆芽 100g"],

            auxiliary: ["葱段 适量", "蒜末 适量"],

            seasoning: ["生抽 2 勺", "老抽 1 勺", "蚝油 1 勺", "料酒 1 勺", "淀粉 少许"],

        },

        steps: ["牛肉切片加生抽、料酒、淀粉腌 15 分钟", "热油滑炒牛肉至变色盛出", "热锅下河粉煎炒至微焦，加豆芽、葱段、蒜末", "倒入牛肉，加生抽、老抽、蚝油大火快炒", "炒匀出锅"],

        tips: '河粉不要频繁翻动，防止碎裂；大火快炒才有镬气',

        nutrition: { calories: 410, protein: 43, fat: 19, carbs: 16, sodium: 823 }
    },
    {
        id: 'boiled-fish',
        name: '水煮鱼',
        cuisine: 'sichuan',
        taste: 'numbing-spicy',
        time: '40 分钟',
        timeMinutes: 40,
        difficulty: '困难',
        servings: '3-4 人',
        description: '麻辣鲜香，鱼片嫩滑，红油滚滚',
        image: 'images/boiled-fish.png',
        ingredients: {
            main: ['草鱼 1 条（约1000g）'],
            auxiliary: ['黄豆芽 200g', '莴笋 1 根', '干辣椒 一把', '花椒 一把', '葱 姜 蒜 适量'],
            seasoning: ['豆瓣酱 2 勺', '火锅底料 1 块', '生抽 1 勺', '料酒 1 勺', '淀粉 适量', '食用油 适量', '盐 少许'],
        },
        steps: ['鱼肉片成薄片，加料酒、盐、淀粉腌 10 分钟；鱼骨焯水', '豆芽、莴笋焯熟铺碗底', '热油炒香豆瓣酱、火锅底料，加水煮开，下鱼片滑熟捞出', '鱼片铺在菜上，撒干辣椒花椒，淋热油激香'],
        tips: '鱼片要顺着纹路切，滑煮时间不宜过长，否则易散',
        nutrition: { calories: 320, protein: 38, fat: 16, carbs: 6, sodium: 880 }
    },

    {
        id: 'char-siu',
        name: '蜜汁叉烧',
        cuisine: 'cantonese',
        taste: 'sweet-sticky',
        time: '90 分钟',
        timeMinutes: 90,
        difficulty: '中等',
        servings: '3-4 人',
        description: '粤式烧味，外焦里嫩，蜜汁香甜',
        image: 'images/char-siu.png',
        ingredients: {
            main: ['猪梅头肉 500g'],
            auxiliary: ['蒜 适量'],
            seasoning: ['叉烧酱 3 勺', '蜂蜜 2 勺', '生抽 1 勺', '料酒 1 勺', '五香粉 少许'],
        },
        steps: ['肉切长条，加叉烧酱、生抽、料酒、蒜腌 4 小时', '烤箱 200℃ 烤 25 分钟，翻面刷蜂蜜再烤 15 分钟', '取出晾凉切片'],
        tips: '腌渍越久越入味；最后刷蜂蜜上色更亮',
        nutrition: { calories: 480, protein: 32, fat: 22, carbs: 30, sodium: 850 }
    },

    {
        id: 'muxu-pork',
        name: '木须肉',
        cuisine: 'shandong',
        taste: 'salty-savory',
        time: '25 分钟',
        timeMinutes: 25,
        difficulty: '简单',
        servings: '2-3 人',
        description: '鲁式家常，木耳黄瓜鸡蛋，清爽鲜香',
        image: 'images/muxu-pork.png',
        ingredients: {
            main: ['猪里脊 200g'],
            auxiliary: ['木耳 50g', '黄瓜 1 根', '鸡蛋 2 个', '黄花菜 适量'],
            seasoning: ['生抽 2 勺', '料酒 1 勺', '淀粉 1 勺', '盐 少许', '葱姜 适量'],
        },
        steps: ['里脊切片腌 10 分钟，滑炒盛出', '鸡蛋打散炒熟盛出', '热油爆香葱姜，下木耳黄花黄瓜炒软', '倒肉片和蛋，调生抽盐炒匀'],
        tips: '配料丰富，快炒保持清爽口感',
        nutrition: { calories: 260, protein: 24, fat: 14, carbs: 10, sodium: 560 }
    },

    {
        id: 'squirrel-fish',
        name: '松鼠桂鱼',
        cuisine: 'jiangsu',
        taste: 'sweet-sour',
        time: '60 分钟',
        timeMinutes: 60,
        difficulty: '困难',
        servings: '3-4 人',
        description: '苏菜名菜，造型如松鼠，外酥酸甜',
        image: 'images/squirrel-fish.png',
        ingredients: {
            main: ['桂鱼 1 条（约700g）'],
            auxiliary: ['青豆 适量', '松子 适量', '番茄 适量'],
            seasoning: ['番茄酱 3 勺', '白醋 2 勺', '白糖 3 勺', '淀粉 适量', '料酒 1 勺', '盐 少许'],
        },
        steps: ['桂鱼去骨改花刀，裹淀粉糊', '油温八成热炸至定型金黄', '调糖醋汁炒至浓稠', '鱼装盘，淋汁，撒松子青豆'],
        tips: '改刀要深至鱼皮不断，炸后蓬松似松鼠',
        nutrition: { calories: 390, protein: 34, fat: 16, carbs: 26, sodium: 680 }
    },

    {
        id: 'salted-duck',
        name: '盐水鸭',
        cuisine: 'jiangsu',
        taste: 'salty-savory',
        time: '90 分钟',
        timeMinutes: 90,
        difficulty: '中等',
        servings: '3-4 人',
        description: '金陵名菜，皮白肉嫩，咸鲜清香',
        image: 'images/salted-duck.png',
        ingredients: {
            main: ['光鸭 1 只（约1200g）'],
            auxiliary: ['姜 葱 适量', '花椒 1 勺'],
            seasoning: ['盐 适量', '料酒 2 勺', '八角 2 颗'],
        },
        steps: ['鸭洗净，用炒花椒盐抹匀腌 2 小时', '冷水下锅加姜葱八角料酒，小火浸煮 40 分钟', '关火焖 20 分钟，捞出晾凉斩件'],
        tips: '盐水煮鸭讲究低温浸熟，肉质不柴',
        nutrition: { calories: 300, protein: 28, fat: 18, carbs: 2, sodium: 700 }
    },

    {
        id: 'pepper-pork',
        name: '辣椒炒肉',
        cuisine: 'hunan',
        taste: 'fragrant-spicy',
        time: '20 分钟',
        timeMinutes: 20,
        difficulty: '简单',
        servings: '2-3 人',
        description: '湘菜家常，香辣下饭，镬气十足',
        image: 'images/pepper-pork.png',
        ingredients: {
            main: ['五花肉 250g'],
            auxiliary: ['青辣椒 200g', '蒜 姜 适量'],
            seasoning: ['生抽 2 勺', '老抽 半勺', '豆豉 1 勺', '料酒 1 勺', '盐 少许'],
        },
        steps: ['五花肉切薄片，青椒切滚刀', '热锅少油煸炒肉片出油', '下豆豉、蒜姜爆香', '加青椒炒至断生，调生抽老抽盐炒匀'],
        tips: '选用螺丝椒更香辣；肉煸出油才香',
        nutrition: { calories: 350, protein: 18, fat: 28, carbs: 8, sodium: 670 }
    },

    {
        id: 'dongan-chicken',
        name: '东安子鸡',
        cuisine: 'hunan',
        taste: 'sour-spicy',
        time: '40 分钟',
        timeMinutes: 40,
        difficulty: '中等',
        servings: '3-4 人',
        description: '湘菜名菜，酸辣鲜香，嫩滑开胃',
        image: 'images/dongan-chicken.png',
        ingredients: {
            main: ['仔鸡 1 只（约800g）'],
            auxiliary: ['红椒 青椒 适量', '姜 适量', '蒜 适量'],
            seasoning: ['醋 2 勺', '干辣椒 适量', '花椒 少许', '生抽 1 勺', '料酒 1 勺', '盐 少许'],
        },
        steps: ['鸡冷水煮 15 分钟至熟，晾凉斩块', '热油爆香干辣椒花椒姜蒜', '下鸡块翻炒，烹入醋和生抽', '加青红椒炒断生调味'],
        tips: '东安子鸡酸辣突出，醋要分两次放',
        nutrition: { calories: 250, protein: 26, fat: 13, carbs: 4, sodium: 520 }
    },

    {
        id: 'mao-doufu',
        name: '毛豆腐',
        cuisine: 'anhui',
        taste: 'salty-savory',
        time: '30 分钟',
        timeMinutes: 30,
        difficulty: '中等',
        servings: '2-3 人',
        description: '徽菜特色，表面菌丝，煎后外酥里嫩',
        image: 'images/mao-doufu.png',
        ingredients: {
            main: ['毛豆腐 400g'],
            auxiliary: ['葱 蒜 辣椒 适量'],
            seasoning: ['生抽 1 勺', '辣椒酱 1 勺', '食用油 适量', '盐 少许'],
        },
        steps: ['毛豆腐切厚片', '热油小火煎至两面金黄长满菌丝', '下葱蒜辣椒爆香', '调生抽辣椒酱翻匀出锅'],
        tips: '煎毛豆腐火要小，避免糊底',
        nutrition: { calories: 200, protein: 14, fat: 12, carbs: 8, sodium: 480 }
    },

    {
        id: 'braised-ribs',
        name: '红烧排骨',
        cuisine: 'home-style',
        taste: 'salty-savory',
        time: '50 分钟',
        timeMinutes: 50,
        difficulty: '简单',
        servings: '3-4 人',
        description: '家常硬菜，色泽红亮，软糯入味',
        image: 'images/braised-ribs.png',
        ingredients: {
            main: ['猪肋排 500g'],
            auxiliary: ['姜 葱 适量', '八角 2 颗'],
            seasoning: ['生抽 2 勺', '老抽 1 勺', '冰糖 适量', '料酒 2 勺', '盐 少许'],
        },
        steps: ['排骨冷水焯水去血沫', '热油炒糖色，下排骨上色', '加生抽老抽料酒姜葱八角', '加水没过，小火炖 40 分钟', '大火收汁'],
        tips: '炒糖色用小火，避免发苦',
        nutrition: { calories: 460, protein: 30, fat: 28, carbs: 18, sodium: 720 }
    },

    {
        id: 'coconut-chicken',
        name: '椰子鸡',
        cuisine: 'qiongcai',
        taste: 'fresh-savory',
        time: '60 分钟',
        timeMinutes: 60,
        difficulty: '中等',
        servings: '3-4 人',
        description: '海南风味，椰香清甜，鸡肉嫩滑',
        image: 'images/coconut-chicken.png',
        ingredients: {
            main: ['文昌鸡 半只（约600g）'],
            auxiliary: ['椰子 1 个', '红枣 枸杞 适量', '姜 适量'],
            seasoning: ['盐 少许', '料酒 1 勺'],
        },
        steps: ['椰子取椰肉和椰汁', '鸡切块冷水焯水', '椰汁加水烧开，下鸡块、椰肉、红枣姜片', '小火煮 20 分钟，加枸杞盐调味'],
        tips: '用鲜椰子汤底清甜，鸡肉嫩滑',
        nutrition: { calories: 280, protein: 28, fat: 14, carbs: 6, sodium: 420 }
    },

    {
        id: 'jiaji-duck',
        name: '加积鸭',
        cuisine: 'qiongcai',
        taste: 'salty-savory',
        time: '90 分钟',
        timeMinutes: 90,
        difficulty: '中等',
        servings: '3-4 人',
        description: '海南四大名菜，皮糯肉香，咸鲜醇厚',
        image: 'images/jiaji-duck.png',
        ingredients: {
            main: ['番鸭 半只（约800g）'],
            auxiliary: ['姜 葱 适量', '蒜 适量'],
            seasoning: ['盐 适量', '料酒 2 勺', '八角 2 颗', '生抽 1 勺'],
        },
        steps: ['鸭洗净焯水', '姜蒜爆香，下鸭块煸炒', '加料酒生抽八角和水炖 60 分钟', '大火收汁，撒葱花'],
        tips: '海南四大名菜之一，皮糯肉香',
        nutrition: { calories: 360, protein: 30, fat: 22, carbs: 3, sodium: 760 }
    },

    {
        id: 'spaghetti-bolognese',
        name: '意大利肉酱面',
        cuisine: 'western',
        taste: 'salty-savory',
        time: '30 分钟',
        timeMinutes: 30,
        difficulty: '简单',
        servings: '2-3 人',
        description: '经典意餐，肉酱浓郁，面条弹牙',
        image: 'images/spaghetti-bolognese.png',
        ingredients: {
            main: ['意大利面 200g', '牛肉末 200g'],
            auxiliary: ['洋葱 半个', '番茄 2 个', '蒜 适量'],
            seasoning: ['番茄酱 3 勺', '橄榄油 适量', '盐 少许', '黑胡椒 少许', '罗勒 少许'],
        },
        steps: ['意面加盐水中煮熟捞起', '热橄榄油炒香洋葱蒜，下牛肉末炒散', '加番茄和番茄酱熬成肉酱', '意面拌入肉酱，撒罗勒黑胡椒'],
        tips: '肉酱可加少许红酒提香',
        nutrition: { calories: 470, protein: 26, fat: 16, carbs: 52, sodium: 680 }
    },

    {
        id: 'sushi',
        name: '寿司',
        cuisine: 'japanese-korean',
        taste: 'fresh-savory',
        time: '40 分钟',
        timeMinutes: 40,
        difficulty: '中等',
        servings: '2 人',
        description: '日式经典，米饭温润，配料清新',
        image: 'images/sushi.png',
        ingredients: {
            main: ['寿司米 200g', '三文鱼 150g'],
            auxiliary: ['海苔 适量', '黄瓜 1 根', '牛油果 1 个'],
            seasoning: ['寿司醋 2 勺', '芥末 适量', '生抽 适量'],
        },
        steps: ['米饭拌寿司醋晾凉', '三文鱼、黄瓜、牛油果切条', '海苔铺饭放配料卷紧', '刀沾水切段，配芥末生抽'],
        tips: '米饭温度降到温热再卷，海苔不易软',
        nutrition: { calories: 300, protein: 18, fat: 8, carbs: 40, sodium: 520 }
    },

    {
        id: 'budae-jjigae',
        name: '部队锅',
        cuisine: 'japanese-korean',
        taste: 'fragrant-spicy',
        time: '40 分钟',
        timeMinutes: 40,
        difficulty: '中等',
        servings: '3-4 人',
        description: '韩式暖锅，丰富食材，辣香浓郁',
        image: 'images/budae-jjigae.png',
        ingredients: {
            main: ['午餐肉 150g', '香肠 100g', '豆腐 1 块'],
            auxiliary: ['年糕 100g', '泡菜 150g', '方便面 1 包', '芝士 2 片', '葱 适量'],
            seasoning: ['韩式辣酱 2 勺', '生抽 1 勺', '蒜 适量'],
        },
        steps: ['锅中铺泡菜、年糕、豆腐、午餐肉香肠', '调辣酱加水煮开', '放入方便面，盖芝士片', '煮至面熟撒葱花'],
        tips: '泡菜是汤底灵魂，辣酱适量',
        nutrition: { calories: 430, protein: 22, fat: 26, carbs: 30, sodium: 1100 }
    },

    {
        id: 'miso-soup',
        name: '味噌汤',
        cuisine: 'japanese-korean',
        taste: 'mild',
        time: '15 分钟',
        timeMinutes: 15,
        difficulty: '简单',
        servings: '2 人',
        description: '日式汤品，清淡鲜美，暖胃首选',
        image: 'images/miso-soup.png',
        ingredients: {
            main: ['嫩豆腐 100g'],
            auxiliary: ['裙带菜 适量', '木鱼花 适量', '葱 适量'],
            seasoning: ['味噌 2 勺', '生抽 少许'],
        },
        steps: ['水烧开，下裙带菜和豆腐丁', '味噌用温水化开倒入', '小火煮开，撒葱花，勿久沸'],
        tips: '味噌不宜高温久煮，避免失去风味',
        nutrition: { calories: 90, protein: 7, fat: 4, carbs: 6, sodium: 520 }
    },

    {
        id: 'pad-thai',
        name: '泰式炒河粉',
        cuisine: 'southeast-asia',
        taste: 'sweet-sour',
        time: '25 分钟',
        timeMinutes: 25,
        difficulty: '简单',
        servings: '2-3 人',
        description: '泰式街头美味，酸甜鲜香，配料丰富',
        image: 'images/pad-thai.png',
        ingredients: {
            main: ['河粉 250g', '虾仁 150g'],
            auxiliary: ['鸡蛋 1 个', '豆芽 100g', '花生 适量', '葱 适量'],
            seasoning: ['罗望子酱 2 勺', '鱼露 1 勺', '白糖 1 勺', '生抽 1 勺'],
        },
        steps: ['河粉泡软沥干', '热油炒虾仁，推到一边炒蛋', '下河粉和豆芽快炒', '调罗望子酱鱼露糖炒匀', '撒花生葱花'],
        tips: '罗望子带来酸甜，是灵魂调味',
        nutrition: { calories: 380, protein: 20, fat: 10, carbs: 55, sodium: 720 }
    },
    {
        id: 'hot-sour-soup',
        name: '酸辣汤',
        cuisine: 'sichuan',
        taste: 'sour-spicy',
        time: '30 分钟',
        timeMinutes: 30,
        difficulty: '简单',
        servings: '2-3 人',
        description: '川菜经典汤品，酸辣开胃、勾芡滑润，蛋花豆腐火腿丝齐全',
        image: 'images/suan-la-tang.png',
        ingredients: {
            main: ['豆腐 150g', '鸡蛋 1 个', '火腿 50g', '香菇 3 朵', '木耳 适量'],
            auxiliary: ['姜末 适量', '蒜末 适量', '葱花 适量'],
            seasoning: ['醋 3 勺', '生抽 1 勺', '白胡椒粉 1 勺', '盐 少许', '淀粉 1 勺', '香油 几滴', '食用油 适量']
        },
        steps: ['豆腐切丝，火腿、香菇、木耳切丝，鸡蛋打散', '锅中加水烧开，下香菇、木耳、火腿丝煮 3 分钟', '加豆腐丝，调入生抽、盐、姜蒜末煮开', '淋入水淀粉勾薄芡，缓缓倒入蛋液成蛋花', '关火加醋、白胡椒粉、香油，撒葱花即可'],
        tips: '醋和胡椒粉最后放，酸辣味更突出；勾芡要顺一个方向',
        nutrition: { calories: 120, protein: 9, fat: 6, carbs: 8, sodium: 520 }
    },
    {
        id: 'qingjiao-rousi',
        name: '青椒肉丝',
        cuisine: 'home-style',
        taste: 'salty-savory',
        time: '20 分钟',
        timeMinutes: 20,
        difficulty: '简单',
        servings: '2-3 人',
        description: '经典家常快手菜，肉丝滑嫩、青椒爽脆，咸鲜下饭',
        image: 'images/家常菜青椒肉丝的超写实美食摄影_翠绿青椒丝与酱褐色嫩肉丝旺火_2026-10-29T06-47-53.png',
        ingredients: {
            main: ['猪里脊 200g', '青椒 2 个'],
            auxiliary: ['蒜 2 瓣', '姜 少许'],
            seasoning: ['生抽 1 勺', '料酒 1 勺', '淀粉 1 勺', '盐 少许', '食用油 适量']
        },
        steps: ['猪里脊切丝，加生抽、料酒、淀粉抓匀腌 10 分钟', '青椒去籽切丝；蒜姜切末', '热油滑炒肉丝至变色盛出', '爆香蒜姜，下青椒丝大火翻炒', '倒回肉丝，加盐和少许生抽快速炒匀出锅'],
        tips: '肉丝先滑油再回锅，口感更嫩；青椒别炒过火保持脆感',
        nutrition: { calories: 210, protein: 18, fat: 12, carbs: 9, sodium: 560 }
    },
    {
        id: 'yuxiang-qiezi',
        name: '鱼香茄子',
        cuisine: 'home-style',
        taste: 'sweet-sour',
        time: '25 分钟',
        timeMinutes: 25,
        difficulty: '简单',
        servings: '2-3 人',
        description: '咸甜酸辣兼备的鱼香味，茄子软糯入味，超级下饭',
        image: 'images/川菜鱼香茄子的超写实美食摄影_紫皮茄子条裹红亮浓稠鱼香汁_点_2026-10-29T06-48-01.png',
        ingredients: {
            main: ['茄子 2 根', '猪肉末 100g'],
            auxiliary: ['蒜 3 瓣', '姜 少许', '葱 1 根'],
            seasoning: ['豆瓣酱 1 勺', '生抽 1 勺', '醋 1 勺', '白糖 1 勺', '淀粉 1 勺', '食用油 适量']
        },
        steps: ['茄子切条，用淡盐水泡一下沥干', '调碗汁：生抽、醋、白糖、淀粉加少许水', '热油煎软茄子盛出', '爆香蒜姜葱和豆瓣酱，下肉末炒散', '倒回茄子，淋碗汁翻炒收汁撒葱花'],
        tips: '茄子先煎软再烧，少吸油更清爽；鱼香汁糖醋比例约 1:1',
        nutrition: { calories: 230, protein: 9, fat: 14, carbs: 18, sodium: 610 }
    },
    {
        id: 'jingjiang-rousi',
        name: '京酱肉丝',
        cuisine: 'home-style',
        taste: 'salty-savory',
        time: '25 分钟',
        timeMinutes: 25,
        difficulty: '中等',
        servings: '2-3 人',
        description: '北方名菜，酱香浓郁，配豆腐皮和葱丝一卷，咸甜适口',
        image: 'images/jingjiang-rousi.png',
        ingredients: {
            main: ['猪里脊 250g', '豆腐皮 2 张'],
            auxiliary: ['葱 2 根', '姜 少许'],
            seasoning: ['甜面酱 2 勺', '生抽 1 勺', '白糖 1 勺', '料酒 1 勺', '淀粉 1 勺', '食用油 适量']
        },
        steps: ['猪里脊切丝，加料酒、生抽、淀粉腌 10 分钟', '豆腐皮切方块蒸软；葱切细丝铺盘', '热油滑炒肉丝至变色', '下甜面酱、白糖小火炒出香味，加少许水炒匀裹住肉丝', '连酱汁盛出，配豆腐皮和葱丝卷食'],
        tips: '甜面酱下锅要小火，炒出酱香不糊；配葱丝解腻',
        nutrition: { calories: 280, protein: 22, fat: 14, carbs: 16, sodium: 720 }
    },
    {
        id: 'liangban-huanggua',
        name: '凉拌黄瓜',
        cuisine: 'home-style',
        taste: 'sour-spicy',
        time: '10 分钟',
        timeMinutes: 10,
        difficulty: '简单',
        servings: '2 人',
        description: '夏日开胃凉菜，清脆爽口，蒜香酸辣，三两下搞定',
        image: 'images/凉拌黄瓜的超写实美食摄影_拍碎的黄瓜块拌蒜末_香菜_熟花生米_2026-10-29T06-47-51.png',
        ingredients: {
            main: ['黄瓜 2 根'],
            auxiliary: ['蒜 3 瓣', '香菜 少许'],
            seasoning: ['生抽 1 勺', '醋 1 勺', '香油 几滴', '盐 少许', '辣椒油 1 勺']
        },
        steps: ['黄瓜拍裂切段，加少许盐腌 5 分钟倒掉水', '蒜剁蓉，香菜切段', '调汁：生抽、醋、辣椒油、香油、少许盐', '淋汁拌匀，撒香菜即可'],
        tips: '拍黄瓜比切更入味；先腌去生水口感更脆',
        nutrition: { calories: 80, protein: 2, fat: 5, carbs: 6, sodium: 320 }
    },
    {
        id: 'tangcu-liji',
        name: '糖醋里脊',
        cuisine: 'home-style',
        taste: 'sweet-sour',
        time: '35 分钟',
        timeMinutes: 35,
        difficulty: '中等',
        servings: '2-3 人',
        description: '酸甜酥脆的经典，外焦里嫩，小孩最爱',
        image: 'images/tangcu-liji.png',
        ingredients: {
            main: ['猪里脊 300g', '鸡蛋 1 个'],
            auxiliary: ['白芝麻 少许'],
            seasoning: ['番茄酱 3 勺', '白醋 2 勺', '白糖 2 勺', '淀粉 适量', '盐 少许', '食用油 适量']
        },
        steps: ['里脊切条，加盐、蛋液、淀粉裹糊', '油温六成热下锅炸至金黄捞出，复炸一次更酥', '番茄酱、白醋、白糖加少许水调成糖醋汁', '锅留底油下汁煮稠，倒里脊翻匀', '撒白芝麻出锅'],
        tips: '复炸是酥脆关键；糖醋汁糖:醋约 1:1 偏甜口',
        nutrition: { calories: 360, protein: 20, fat: 18, carbs: 28, sodium: 480 }
    },
    {
        id: 'xianggu-huaji',
        name: '香菇滑鸡',
        cuisine: 'home-style',
        taste: 'fresh-savory',
        time: '30 分钟',
        timeMinutes: 30,
        difficulty: '简单',
        servings: '2-3 人',
        description: '鸡肉嫩滑、香菇鲜香，咸鲜清淡，老少皆宜',
        image: 'images/xianggu-huaji.png',
        ingredients: {
            main: ['鸡胸肉 300g', '干香菇 8 朵'],
            auxiliary: ['姜 少许', '葱 1 根'],
            seasoning: ['生抽 1 勺', '蚝油 1 勺', '料酒 1 勺', '淀粉 1 勺', '盐 少许', '食用油 适量']
        },
        steps: ['干香菇泡发切片；鸡胸肉切丁加盐、淀粉腌 10 分钟', '热油滑炒鸡丁至变色盛出', '爆香姜葱，下香菇翻炒出香', '倒回鸡丁，加生抽、蚝油、少许水焖 2 分钟', '收汁撒葱花'],
        tips: '香菇泡发的水可留着焖煮更鲜；鸡丁先滑油保持嫩滑',
        nutrition: { calories: 200, protein: 26, fat: 9, carbs: 6, sodium: 540 }
    },
    {
        id: 'hongshao-daiyu',
        name: '红烧带鱼',
        cuisine: 'home-style',
        taste: 'salty-savory',
        time: '30 分钟',
        timeMinutes: 30,
        difficulty: '中等',
        servings: '2-3 人',
        description: '咸鲜红烧，鱼肉细嫩，酱汁浓郁，下饭一绝',
        image: 'images/hongshao-daiyu.png',
        ingredients: {
            main: ['带鱼 500g'],
            auxiliary: ['姜 少许', '葱 1 根', '蒜 3 瓣'],
            seasoning: ['生抽 2 勺', '老抽 半勺', '料酒 2 勺', '白糖 1 勺', '盐 少许', '食用油 适量']
        },
        steps: ['带鱼去内脏切段，两面划刀，擦干水分', '热油将带鱼煎至两面金黄盛出', '爆香姜蒜葱，加生抽、老抽、料酒、白糖和少许水', '放入带鱼，中小火烧 8 分钟入味', '大火收汁撒葱花'],
        tips: '带鱼擦干再煎不破皮；煎定型后再翻面',
        nutrition: { calories: 250, protein: 22, fat: 15, carbs: 8, sodium: 680 }
    },
    {
        id: 'meicai-kourou',
        name: '梅菜扣肉',
        cuisine: 'home-style',
        taste: 'salty-savory',
        time: '90 分钟',
        timeMinutes: 90,
        difficulty: '困难',
        servings: '3-4 人',
        description: '咸香软糯，肥肉入口即化，梅干菜吸饱肉油，经典宴客菜',
        image: 'images/梅菜扣肉的超写实美食摄影_一碗倒扣装盛的扣肉_切厚片五花肉整_2026-10-29T06-47-54.png',
        ingredients: {
            main: ['五花肉 500g', '梅干菜 100g'],
            auxiliary: ['姜 少许', '葱 1 根'],
            seasoning: ['生抽 2 勺', '老抽 1 勺', '料酒 2 勺', '白糖 1 勺', '盐 少许']
        },
        steps: ['五花肉整块煮至七分熟，抹老抽晾干', '皮朝下煎至金黄上色，切片', '梅干菜泡发洗净切碎，炒香', '肉片皮朝下码碗，铺梅干菜，淋生抽、糖、料酒', '上锅蒸 60 分钟，倒扣盘中'],
        tips: '五花肉煮后扎孔抹老抽更易上色；蒸足时间肉才软糯',
        nutrition: { calories: 480, protein: 18, fat: 38, carbs: 12, sodium: 820 }
    },
    {
        id: 'suan-mei-tang',
        name: '酸梅汤',
        cuisine: 'drinks',
        taste: 'sweet-sour',
        time: '25 分钟',
        timeMinutes: 25,
        difficulty: '简单',
        servings: '3-4 人',
        description: '老北京消暑饮品，乌梅山楂熬出酸甜醇厚，冰镇后格外清爽解腻',
        image: 'images/suan-mei-tang.png',
        ingredients: {
            main: ['乌梅 30g', '干山楂 20g'],
            auxiliary: ['陈皮 5g', '甘草 2g', '干桂花 少许', '清水 1.5L'],
            seasoning: ['冰糖 40g', '冰块 适量']
        },
        steps: ['乌梅、山楂、陈皮、甘草用清水浸泡 20 分钟，洗净沥干', '锅中加 1.5L 清水，放入所有材料，大火煮开后转小火熬 20 分钟', '加入冰糖搅拌至融化，关火撒入干桂花焖 5 分钟', '滤出汤汁，晾凉后冷藏，饮用时加冰块即可'],
        tips: '忌用铁锅熬煮，易与乌梅反应影响色泽；冷藏后风味更佳',
        nutrition: { calories: 62, protein: 0, fat: 0, carbs: 15, sodium: 12 }
    },
    {
        id: 'chrysanthemum-tea',
        name: '菊花枸杞茶',
        cuisine: 'drinks',
        taste: 'mild',
        time: '10 分钟',
        timeMinutes: 10,
        difficulty: '简单',
        servings: '1-2 人',
        description: '清润养生的日常茶饮，菊花淡香与枸杞微甜相融，明目又解乏',
        image: 'images/chrysanthemum-tea.png',
        ingredients: {
            main: ['干菊花 4-5 朵', '枸杞 10g'],
            auxiliary: ['清水 500ml'],
            seasoning: ['冰糖 适量']
        },
        steps: ['菊花与枸杞用温水快速冲洗一遍', '杯中放入菊花，冲入 85℃ 热水，浸泡 3 分钟', '加入枸杞继续泡 2 分钟，按口味加冰糖调味即可'],
        tips: '水温不宜过高，85℃ 左右最能激发菊花清香；可反复冲泡 2-3 次',
        nutrition: { calories: 18, protein: 0, fat: 0, carbs: 4, sodium: 3 }
    },
    {
        id: 'watermelon-juice',
        name: '鲜榨西瓜汁',
        cuisine: 'drinks',
        taste: 'sweet-sour',
        time: '8 分钟',
        timeMinutes: 8,
        difficulty: '简单',
        servings: '2 人',
        description: '夏日解暑必备，现榨西瓜清甜多汁，冰镇后一口沁凉透心',
        image: 'images/watermelon-juice.png',
        ingredients: {
            main: ['西瓜 500g'],
            auxiliary: ['薄荷叶 少许', '冰块 适量'],
            seasoning: ['蜂蜜 少许（可选）']
        },
        steps: ['西瓜去皮去籽，切成小块', '将西瓜块放入榨汁机，榨成细腻果汁', '过滤一遍口感更顺滑，倒入杯中加冰块', '点缀薄荷叶，按口味淋少许蜂蜜即可'],
        tips: '选用成熟度高的西瓜更甜；不要加水稀释，保留浓郁果香',
        nutrition: { calories: 48, protein: 1, fat: 0, carbs: 12, sodium: 2 }
    },
    {
        id: 'coconut-sago',
        name: '椰汁西米露',
        cuisine: 'drinks',
        taste: 'sweet-sticky',
        time: '30 分钟',
        timeMinutes: 30,
        difficulty: '简单',
        servings: '2-3 人',
        description: '港式经典甜品饮品，椰香浓郁、西米晶莹弹牙，冷热皆宜',
        image: 'images/coconut-sago.png',
        ingredients: {
            main: ['西米 80g', '椰浆 200ml'],
            auxiliary: ['牛奶 200ml', '清水 适量'],
            seasoning: ['冰糖 30g']
        },
        steps: ['水开后下西米，中火煮 15 分钟至只剩白芯，关火焖 5 分钟至全透明', '捞出西米过冷水，沥干备用', '锅中倒入椰浆、牛奶和冰糖，小火加热至糖融化（勿煮沸）', '放入西米拌匀，晾凉后冷藏，食用前可再加少许椰浆'],
        tips: '西米要水开再下锅；椰浆小火加热不可大火煮沸，否则会分层',
        nutrition: { calories: 215, protein: 3, fat: 12, carbs: 24, sodium: 28 }
    },
    {
        id: 'mung-bean-soup',
        name: '绿豆沙',
        cuisine: 'drinks',
        taste: 'sweet-sticky',
        time: '50 分钟',
        timeMinutes: 50,
        difficulty: '简单',
        servings: '3-4 人',
        description: '广式传统糖水，绿豆熬至绵密起沙，清甜滋润，冰镇热饮两相宜',
        image: 'images/mung-bean-soup.png',
        ingredients: {
            main: ['绿豆 200g'],
            auxiliary: ['清水 1.2L', '陈皮 1 小片'],
            seasoning: ['冰糖 50g']
        },
        steps: ['绿豆洗净，提前浸泡 2 小时以上', '锅中加水放入绿豆和陈皮，大火煮开转小火熬 40 分钟至豆子开花软烂', '用勺背压碎部分豆子，熬至汤汁浓稠起沙', '加入冰糖煮化，晾凉后冷藏或趁热食用'],
        tips: '浸泡后更易煮烂起沙；喜欢细腻口感可用料理机打成糊再回锅',
        nutrition: { calories: 165, protein: 7, fat: 1, carbs: 34, sodium: 15 }
    }
];

const FAVORITES_KEY = 'weinierlai_favorites';



function getFavorites() {

    try {

        const raw = localStorage.getItem(FAVORITES_KEY);

        return raw ? JSON.parse(raw) : [];

    } catch (e) {

        return [];

    }

}



function isFavorite(id) {

    return getFavorites().includes(id);

}



function toggleFavorite(id) {

    const favorites = getFavorites();

    const index = favorites.indexOf(id);

    let active;

    if (index > -1) {

        favorites.splice(index, 1);

        active = false;

    } else {

        favorites.push(id);

        active = true;

    }

    try {

        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

    } catch (e) {

        // ...

    }

    return active;

}



/* ... */

const CLOUD_ENV = 'my-recipe-app-d0ggl9snz47f73504'; // 你的 CloudBase 环境 ID

let cloudApp = null;

let cloudDB = null;

let cloudAuth = null;

let contribPollingHandles = {}; // recipeId -> intervalId

let contribBroadcastChannel = null;

let contribStorageListener = null;



function initCloudBaseIfAvailable() {

    try {

        if (window.cloudbase && typeof cloudbase.init === 'function') {

            try {

                cloudApp = cloudbase.init({ env: CLOUD_ENV });

                // ...

                if (cloudApp && typeof cloudApp.database === 'function') {

                    cloudDB = cloudApp.database();

                }

                try {

                    // ...

                    cloudAuth = (typeof cloudApp.auth === 'function') ? cloudApp.auth() : null;

                } catch (e) {

                    cloudAuth = null;

                }

                console.log('[CloudBase] 初始化结果', { db: !!cloudDB, auth: !!cloudAuth });

            } catch (e) {

                console.warn('[CloudBase] 初始化失败：', e);

                cloudApp = null;

                cloudDB = null;

                cloudAuth = null;

            }

        }

    } catch (e) {

        console.warn('[CloudBase] 不可用：', e);

    }

}



// ...

async function cloudSignInWithProvider(provider) {

    // ...

    if (!cloudApp) {

        showToast('当前设备未安装 CloudBase SDK 或版本不兼容，请确认页面已加载 CloudBase SDK');

        return null;

    }



    // ...

    try {

        if (!cloudAuth) {

            showToast('云认证接口不可用，可能 SDK 版本不支持或未正确初始化');

            return null;

        }



        // ...

        if (typeof cloudAuth.signInWithPopup === 'function' && typeof window.cloudbase !== 'undefined' && typeof window.cloudbase.OAuthProvider === 'function') {

            try {

                const p = new cloudbase.OAuthProvider(provider);

                const result = await cloudAuth.signInWithPopup(p);

                // ...

                const user = result && (result.user || result);

                if (user) {

                    // ...

                    const uid = user.uid || user.id || (user._id || null) || (user.openId || null);

                    const nickname = (user.displayName || user.nickName || user.nickname || user.name) || `${provider} 用户`;

                    const profile = { id: uid || generateId('u'), nickname, provider, providerId: uid || null, createdAt: Date.now() };

                    // ...

                    const users = getUsers();

                    users[profile.id] = { ...users[profile.id], ...profile };

                    saveUsers(users);

                    setCurrentUser({ id: profile.id, nickname: profile.nickname, provider });

                    showToast('已使用云端账号登录（本地已登录）');

                    return profile;

                }

            } catch (e) {

                console.warn('[CloudBase] signInWithPopup 失败：', e);

                // ...

            }

        }



        // ...

        if (typeof cloudAuth.signInWithRedirect === 'function' && typeof cloudbase !== 'undefined' && typeof cloudbase.OAuthProvider === 'function') {

            try {

                const p = new cloudbase.OAuthProvider(provider);

                await cloudAuth.signInWithRedirect(p);

                // ...

                showToast('正在跳转到授权页面，请完成授权后返回继续');

                return null;

            } catch (e) {

                console.warn('[CloudBase] signInWithRedirect 失败：', e);

            }

        }



        // ...

        if (typeof cloudAuth.signIn === 'function') {

            try {

                const res = await cloudAuth.signIn({ provider });

                const user = res && (res.user || res);

                if (user) {

                    const uid = user.uid || user.id || (user._id || null);

                    const nickname = (user.displayName || user.nickName || user.nickname || user.name) || `${provider} 用户`;

                    const profile = { id: uid || generateId('u'), nickname, provider, providerId: uid || null, createdAt: Date.now() };

                    const users = getUsers();

                    users[profile.id] = { ...users[profile.id], ...profile };

                    saveUsers(users);

                    setCurrentUser({ id: profile.id, nickname: profile.nickname, provider });

                    showToast('已使用云端账号登录（本地已登录）');

                    return profile;

                }

            } catch (e) {

                console.warn('[CloudBase] signIn 失败：', e);

            }

        }



        // ...

        showToast('当前环境不支持该登录方式，请刷新后重新尝试');

        openCloudBaseHelp();

    } catch (e) {

        console.warn('[CloudBase] 登录尝试失败：', e);

        showToast('尝试云端登录时出错，请查看控制台日志');

    }

    return null;

}



function openCloudBaseHelp() {

    // ...

    const env = CLOUD_ENV || '';

    // ...

    const docUrl = 'https://cloud.tencent.com/document/product/876/';

    const consoleUrl = env ? `https://console.cloud.tencent.com/tcb/env?envId=${encodeURIComponent(env)}` : 'https://console.cloud.tencent.com/tcb';

    window.open(docUrl, '_blank');

    window.open(consoleUrl, '_blank');

}



// ...

/* ... */

const USERS_KEY = 'weinierlai_users';

const CURRENT_USER_KEY = 'weinierlai_current_user';

const USER_RECIPES_KEY = 'weinierlai_user_recipes';



function generateId(prefix = '') {

    return (prefix ? prefix + '_' : '') + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

}



function getUsers() {

    try {

        const raw = localStorage.getItem(USERS_KEY);

        return raw ? JSON.parse(raw) : {};

    } catch (e) { return {}; }

}



function saveUsers(users) {

    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); return true; } catch (e) { return false; }

}



function getCurrentUser() {

    try {

        const s = sessionStorage.getItem(CURRENT_USER_KEY);

        if (s) return JSON.parse(s);

        const raw = localStorage.getItem(CURRENT_USER_KEY);

        return raw ? JSON.parse(raw) : null;

    } catch (e) { return null; }

}



// ...

function setCurrentUser(user, remember = true) {

    try {

        try { sessionStorage.removeItem(CURRENT_USER_KEY); } catch (e) {}

        if (remember) {

            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

        } else {

            sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

        }

        updateHeaderUserArea();

        return true;

    } catch (e) { return false; }

}



function logoutCurrentUser() {

    try {

        try { sessionStorage.removeItem(CURRENT_USER_KEY); } catch (e) {}

        try { localStorage.removeItem(CURRENT_USER_KEY); } catch (e) {}

        updateHeaderUserArea();

        return true;

    } catch (e) { return false; }

}



async function hashText(text) {

    const normalized = String(text || '').trim();

    if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === 'function') {

        try {

            const encoder = new TextEncoder();

            const data = encoder.encode(normalized);

            const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);

            return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');

        } catch (e) {

            // ...

        }

    }

    let hash = 0;

    for (let i = 0; i < normalized.length; i += 1) {

        hash = ((hash << 5) - hash) + normalized.charCodeAt(i);

        hash |= 0;

    }

    return `fallback_${hash.toString(16)}`;

}



function normalizeUsername(username) {

    return String(username || '').trim().toLowerCase();

}



function getUserByUsername(username) {

    const normalized = normalizeUsername(username);

    if (!normalized) return null;

    const users = getUsers();

    return Object.values(users).find(user => normalizeUsername(user.username) === normalized) || null;

}



async function registerLocalUser(username, password, nickname = '', signature = '') {

    const name = String(username || '').trim();

    const pwd = String(password || '');

    if (!name || !pwd) {

        return { success: false, message: '请填写用户名和密码' };

    }

    if (getUserByUsername(name)) {

        return { success: false, message: '用户名已存在，请换一个用户名' };

    }

    const passwordHash = await hashText(pwd);

    const users = getUsers();

    const id = generateId('u');

    const user = {

        id,

        username: name,

        passwordHash,

        nickname: String(nickname || name).trim().slice(0, 32),

        signature: String(signature || '').trim().slice(0, 140),

        provider: 'local',

        providerId: null,

        createdAt: Date.now()

    };

    users[id] = user;

    saveUsers(users);

    // ...

    return { success: true, user };

}





async function loginLocalUser(username, password) {

    const name = String(username || '').trim();

    const pwd = String(password || '');

    if (!name || !pwd) {

        return { success: false, message: '请填写用户名和密码' };

    }

    const user = getUserByUsername(name);

    if (!user) {

        return { success: false, message: '用户名不存在' };

    }

    const passwordHash = await hashText(pwd);

    if (user.passwordHash !== passwordHash) {

        return { success: false, message: '密码错误' };

    }

    // ...

    return { success: true, user };

}



// ...

function evaluatePasswordStrength(pwd) {

    const s = String(pwd || '');

    let score = 0;

    if (s.length >= 8) score++;

    if (/[a-z]/.test(s)) score++;

    if (/[A-Z]/.test(s)) score++;

    if (/\d/.test(s)) score++;

    if (/[^A-Za-z0-9]/.test(s)) score++;

    let label = '弱';

    let color = 'red';

    if (s.length < 8) {

        label = '太短';

        color = 'red';

    } else if (score >= 5) {

        label = '弱';

        color = 'green';

    } else if (score >= 3) {

        label = '中';

        color = '#e6a600';

    } else {

        label = '弱';

        color = 'red';

    }

    return { score, label, color };

}



function createMockLogin(provider) {

    // ...

    const users = getUsers();

    const id = generateId('u');

    const nickname = provider === 'wechat' ? `微信用户${id.slice(-4)}` : `QQ用户${id.slice(-4)}`;

    const user = {

        id,

        username: `${provider}_${id.slice(-4)}`,

        passwordHash: '',

        provider,

        providerId: `${provider}_${id}`,

        nickname,

        signature: '',

        createdAt: Date.now()

    };

    users[id] = user;

    saveUsers(users);

    setCurrentUser({ id: user.id, username: user.username, nickname: user.nickname, provider: user.provider });

    showToast(`${nickname} 已登录`);

    return user;

}



async function loginWithProvider(provider) {

    // 优先尝试 CloudBase 官方 OAuth；未配置或失败时使用本地模拟账号，保证功能可用

    if (cloudApp && cloudAuth) {

        try {

            const profile = await cloudSignInWithProvider(provider);

            if (profile) return profile;

        } catch (e) {

            console.warn('[Login] CloudBase OAuth 失败，使用本地回退', e);

        }

    }

    return createMockLogin(provider);

}



function showLoginModal() {

    // ...

    if (document.getElementById('loginModal')) return;

    const modal = document.createElement('div');

    modal.id = 'loginModal';

    modal.className = 'share-card-modal';

    modal.innerHTML = `

        <div class="share-card-backdrop"></div>

        <div class="share-card-content">

            <div class="share-card-header">

                <h3>用户名登录 / 注册</h3>

                <button class="share-card-close" id="closeLoginModal">关闭</button>

            </div>

            <p style="color:var(--color-text-muted)">请输入用户名和密码登录。若用户名不存在，可切换到注册并创建本地账号</p>

            <div class="auth-toggle" style="display:flex;gap:10px;margin:18px 0;flex-wrap:wrap;">

                <button type="button" class="btn btn-secondary active" id="authLoginTab">登录</button>

                <button type="button" class="btn btn-secondary" id="authRegisterTab">注册</button>

            </div>

            <div class="oauth-login" style="margin:16px 0;">

                <p style="font-size:0.85rem;color:var(--color-text-muted);text-align:center;margin-bottom:10px;">使用第三方账号登录</p>

                <div style="display:flex;gap:10px;flex-wrap:wrap;">

                    <button type="button" class="btn btn-qq btn-block" id="qqLoginBtn" style="flex:1;min-width:120px;">

                        <span style="margin-right:6px;font-weight:800;">Q</span>QQ 登录

                    </button>

                    <button type="button" class="btn btn-wechat btn-block" id="wechatLoginBtn" style="flex:1;min-width:120px;">

                        <span style="margin-right:6px;font-weight:800;">微</span>微信登录

                    </button>

                </div>

            </div>

            <div id="loginPane">

                <input id="loginUsername" class="review-input" placeholder="用户名" maxlength="32" aria-label="用户名" />

                <div style="display:flex;gap:8px;align-items:center;">

                    <input id="loginPassword" type="password" class="review-input" placeholder="密码" maxlength="64" aria-label="密码" />

                    <button type="button" class="btn btn-text" id="toggleLoginPassword" aria-label="切换密码可见">显示</button>

                </div>

                <div class="pwd-strength-meter"><span class="pwd-strength-bar" id="loginPwdStrengthBar"></span></div>

                <div class="pwd-strength-msg" id="loginPwdHint">建议：至少 8 位，包含字母和数字</div>

                <label style="display:flex;align-items:center;gap:8px;margin-top:8px;"><input type="checkbox" id="rememberMeLogin" checked /> 记住我</label>

                <button type="button" class="btn btn-primary btn-block" id="loginSubmit">登录</button>

            </div>

            <div id="registerPane" style="display:none;">

                <input id="registerUsername" class="review-input" placeholder="用户名（唯一，2-32 字符）" maxlength="32" aria-label="用户名" />

                <div style="display:flex;gap:8px;align-items:center;">

                    <input id="registerPassword" type="password" class="review-input" placeholder="密码" maxlength="64" aria-label="密码" />

                    <button type="button" class="btn btn-text" id="toggleRegisterPassword" aria-label="切换密码可见">显示</button>

                </div>

                <div style="display:flex;gap:8px;align-items:center;">

                    <input id="registerPasswordConfirm" type="password" class="review-input" placeholder="确认密码" maxlength="64" aria-label="确认密码" />

                    <button type="button" class="btn btn-text" id="toggleRegisterConfirmPassword" aria-label="切换确认密码可见">显示</button>

                </div>

                <div class="pwd-strength-meter"><span class="pwd-strength-bar" id="registerPwdStrengthBar"></span></div>

                <div class="pwd-strength-msg" id="registerPwdHint">建议：至少 8 位，包含字母和数字</div>

                <div class="pwd-strength-msg" id="registerConfirmHint" style="margin-top:4px;"></div>

                <input id="registerNickname" class="review-input" placeholder="昵称（可选）" maxlength="32" aria-label="昵称" />

                <input id="registerSignature" class="review-input" placeholder="个性化签名（可选）" maxlength="140" aria-label="签名" />

                <label style="display:flex;align-items:center;gap:8px;margin-top:8px;"><input type="checkbox" id="rememberMeRegister" checked /> 记住我</label>

                <button type="button" class="btn btn-primary btn-block" id="registerSubmit">注册并登录</button>

            </div>

            <button class="btn btn-secondary btn-block" id="loginCancel">取消</button>

        </div>

    `;

    document.body.appendChild(modal);



    const loginPane = modal.querySelector('#loginPane');

    const registerPane = modal.querySelector('#registerPane');

    const loginTab = modal.querySelector('#authLoginTab');

    const registerTab = modal.querySelector('#authRegisterTab');

    const toggleActive = (showLogin) => {

        if (showLogin) {

            loginPane.style.display = '';

            registerPane.style.display = 'none';

            loginTab.classList.add('active');

            registerTab.classList.remove('active');

        } else {

            loginPane.style.display = 'none';

            registerPane.style.display = '';

            loginTab.classList.remove('active');

            registerTab.classList.add('active');

        }

    };



    loginTab.addEventListener('click', () => toggleActive(true));

    registerTab.addEventListener('click', () => toggleActive(false));

    document.getElementById('closeLoginModal').addEventListener('click', () => modal.remove());

    document.getElementById('loginCancel').addEventListener('click', () => modal.remove());



    // ...

    const toggleLoginPwdBtn = modal.querySelector('#toggleLoginPassword');

    const loginPwdInput = modal.querySelector('#loginPassword');

    const loginPwdHint = modal.querySelector('#loginPwdHint');

    const loginPwdStrengthBar = modal.querySelector('#loginPwdStrengthBar');

    if (toggleLoginPwdBtn && loginPwdInput) {

        toggleLoginPwdBtn.addEventListener('click', () => {

            const t = loginPwdInput.getAttribute('type') === 'password' ? 'text' : 'password';

            loginPwdInput.setAttribute('type', t);

            toggleLoginPwdBtn.textContent = t === 'password' ? '显示' : '隐藏';

        });

    }

    const toggleRegPwdBtn = modal.querySelector('#toggleRegisterPassword');

    const regPwdInput = modal.querySelector('#registerPassword');

    const regPwdConfirmInput = modal.querySelector('#registerPasswordConfirm');

    const toggleRegConfirmPwdBtn = modal.querySelector('#toggleRegisterConfirmPassword');

    const registerPwdHint = modal.querySelector('#registerPwdHint');

    const registerPwdStrengthBar = modal.querySelector('#registerPwdStrengthBar');

    const registerConfirmHint = modal.querySelector('#registerConfirmHint');

    if (toggleRegPwdBtn && regPwdInput) {

        toggleRegPwdBtn.addEventListener('click', () => {

            const t = regPwdInput.getAttribute('type') === 'password' ? 'text' : 'password';

            regPwdInput.setAttribute('type', t);

            toggleRegPwdBtn.textContent = t === 'password' ? '显示' : '隐藏';

        });

    }

    if (toggleRegConfirmPwdBtn && regPwdConfirmInput) {

        toggleRegConfirmPwdBtn.addEventListener('click', () => {

            const t = regPwdConfirmInput.getAttribute('type') === 'password' ? 'text' : 'password';

            regPwdConfirmInput.setAttribute('type', t);

            toggleRegConfirmPwdBtn.textContent = t === 'password' ? '显示' : '隐藏';

        });

    }



    function _updatePwdHint(elem, hintElem, strengthBar) {

        if (!elem || !hintElem) return;

        const res = evaluatePasswordStrength(elem.value);

        let msg = `建议：至少 8 位，包含字母和数字。强度：${res.label}`;

        if ((elem.value || '').length < 8) msg = '密码太短：至少 8 位';

        hintElem.textContent = msg;

        hintElem.style.color = res.color || 'var(--color-text-muted)';

        if (strengthBar) {

            strengthBar.style.width = `${Math.min(100, res.score * 20)}%`;

            strengthBar.style.background = res.color;

        }

    }



    function _updateRegisterConfirmHint() {

        if (!regPwdInput || !regPwdConfirmInput || !registerConfirmHint) return;

        const confirmValue = regPwdConfirmInput.value || '';

        if (!confirmValue) {

            registerConfirmHint.textContent = '';

            return;

        }

        if (regPwdInput.value !== confirmValue) {

            registerConfirmHint.textContent = '两次密码输入不一致';

            registerConfirmHint.style.color = 'red';

        } else {

            registerConfirmHint.textContent = '密码输入一致';

            registerConfirmHint.style.color = 'green';

        }

    }



    if (loginPwdInput) {

        loginPwdInput.addEventListener('input', () => _updatePwdHint(loginPwdInput, loginPwdHint, loginPwdStrengthBar));

        _updatePwdHint(loginPwdInput, loginPwdHint, loginPwdStrengthBar);

    }

    if (regPwdInput) {

        regPwdInput.addEventListener('input', () => {

            _updatePwdHint(regPwdInput, registerPwdHint, registerPwdStrengthBar);

            _updateRegisterConfirmHint();

        });

        _updatePwdHint(regPwdInput, registerPwdHint, registerPwdStrengthBar);

    }

    if (regPwdConfirmInput) {

        regPwdConfirmInput.addEventListener('input', _updateRegisterConfirmHint);

    }



    modal.querySelector('#loginSubmit').addEventListener('click', async () => {

        const username = modal.querySelector('#loginUsername').value.trim();

        const password = modal.querySelector('#loginPassword').value;

        const remember = !!modal.querySelector('#rememberMeLogin') && modal.querySelector('#rememberMeLogin').checked;

        const result = await loginLocalUser(username, password);

        if (result.success) {

            setCurrentUser({ id: result.user.id, username: result.user.username, nickname: result.user.nickname, provider: result.user.provider }, remember);

            showToast('登录成功');

            modal.remove();

            renderCurrentRoute();

        } else {

            showToast(result.message || '登录失败');

        }

    });



    const qqLoginBtn = modal.querySelector('#qqLoginBtn');

    const wechatLoginBtn = modal.querySelector('#wechatLoginBtn');

    if (qqLoginBtn) {

        qqLoginBtn.addEventListener('click', async () => {

            await loginWithProvider('qq');

            modal.remove();

            renderCurrentRoute();

        });

    }

    if (wechatLoginBtn) {

        wechatLoginBtn.addEventListener('click', async () => {

            await loginWithProvider('wechat');

            modal.remove();

            renderCurrentRoute();

        });

    }



    modal.querySelector('#registerSubmit').addEventListener('click', async () => {

        const username = modal.querySelector('#registerUsername').value.trim();

        const password = modal.querySelector('#registerPassword').value;

        const confirmPassword = modal.querySelector('#registerPasswordConfirm').value;

        const nickname = modal.querySelector('#registerNickname').value.trim();

        const signature = modal.querySelector('#registerSignature').value.trim();

        const remember = !!modal.querySelector('#rememberMeRegister') && modal.querySelector('#rememberMeRegister').checked;

        if ((password || '').length < 8) {

            if (registerPwdHint) { registerPwdHint.textContent = '密码太短：至少 8 位'; registerPwdHint.style.color = 'red'; }

            if (registerPwdStrengthBar) { registerPwdStrengthBar.style.width = '100%'; registerPwdStrengthBar.style.background = 'red'; }

            showToast('密码至少 8 位');

            return;

        }

        if (password !== confirmPassword) {

            if (registerConfirmHint) { registerConfirmHint.textContent = '两次密码输入不一致'; registerConfirmHint.style.color = 'red'; }

            showToast('两次输入的密码不一致');

            return;

        }

        const strength = evaluatePasswordStrength(password);

        if (strength.score < 3) {

            if (registerPwdHint) {

                registerPwdHint.textContent = '密码强度不足，请使用字母、数字和特殊字符的组合';

                registerPwdHint.style.color = 'red';

            }

            if (registerPwdStrengthBar) { registerPwdStrengthBar.style.background = 'red'; }

            showToast('密码强度不足');

            return;

        }

        const result = await registerLocalUser(username, password, nickname, signature);

        if (result.success) {

            setCurrentUser({ id: result.user.id, username: result.user.username, nickname: result.user.nickname, provider: result.user.provider }, remember);

            showToast('注册成功');

            modal.remove();

            renderCurrentRoute();

        } else {

            showToast(result.message || '注册失败');

        }

    });

}



function updateHeaderUserArea() {

    const user = getCurrentUser();

    const loginBtn = document.getElementById('loginBtn');

    const profileLink = document.getElementById('profileLink');

    const userNick = document.getElementById('userNick');

    const logoutHeader = document.getElementById('logoutBtnHeader');

    if (user) {

        if (loginBtn) loginBtn.style.display = 'none';

        if (profileLink) profileLink.style.display = 'inline-flex';

        if (userNick) userNick.textContent = user.nickname || user.username || '用户';

        // ...

        if (profileLink) profileLink.href = '#/profile';

        // ...

        if (logoutHeader) {

            logoutHeader.style.display = '';

            // ...

            logoutHeader.onclick = () => { logoutCurrentUser(); navigateTo('#/'); showToast('已登出'); };

        }

    } else {

        if (loginBtn) loginBtn.style.display = '';

        if (profileLink) profileLink.style.display = 'none';

        if (logoutHeader) {

            logoutHeader.style.display = 'none';

            logoutHeader.onclick = null;

        }

    }

}



function saveUserRecipe(recipe) {

    try {

        const raw = localStorage.getItem(USER_RECIPES_KEY);

        const list = raw ? JSON.parse(raw) : [];

        list.push(recipe);

        localStorage.setItem(USER_RECIPES_KEY, JSON.stringify(list));

        return true;

    } catch (e) { return false; }

}



function loadUserRecipesOnInit() {

    try {

        const raw = localStorage.getItem(USER_RECIPES_KEY);

        const list = raw ? JSON.parse(raw) : [];

        // ...

        list.forEach(r => {

            // ...

            if (r && (!r.image || !String(r.image).trim())) {

                r.image = 'images/placeholder.png';

            }

            if (!recipeData.find(x => x.id === r.id)) {

                recipeData.push(r);

            }

        });

    } catch (e) { console.warn('loadUserRecipesOnInit error', e); }

}



// ...



const CONTRIBUTIONS_KEY = 'weinierlai_contributions';



function _readAllContribsLocal() {

    try {

        const raw = localStorage.getItem(CONTRIBUTIONS_KEY);

        return raw ? JSON.parse(raw) : {};

    } catch (e) {

        return {};

    }

}



function _writeAllContribsLocal(obj) {

    try {

        localStorage.setItem(CONTRIBUTIONS_KEY, JSON.stringify(obj));

        return true;

    } catch (e) {

        return false;

    }

}



function getContributions(recipeId) {

    const all = _readAllContribsLocal();

    return (all[recipeId] || []).slice().sort((a, b) => b.date - a.date);

}



function addContributionLocal(recipeId, content, author) {

    if (!recipeId || !content) return false;

    const all = _readAllContribsLocal();

    if (!all[recipeId]) all[recipeId] = [];

    const currentUser = getCurrentUser();

    const contribution = {

        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),

        recipeId,

        content: (content || '').trim().slice(0, 1000),

        author: (currentUser && currentUser.nickname) ? currentUser.nickname.trim().slice(0,32) : (author || '匿名网友').trim().slice(0, 32),

        authorId: currentUser ? currentUser.id : null,

        date: Date.now()

    };

    all[recipeId].push(contribution);

    const ok = _writeAllContribsLocal(all);

    if (ok) {

        // ...

        try {

            const bc = new BroadcastChannel('weinierlai_updates');

            bc.postMessage({ type: 'contrib', recipeId, contribution });

            bc.close();

        } catch (e) {

            // ...

            // ...

            try { localStorage.setItem('weinierlai_last_update', JSON.stringify({ t: Date.now(), k: 'contrib', recipeId })); } catch (e2) {}

        }

    }

    return ok ? contribution : false;

}



async function cloudAddContribution(recipeId, contribution) {

    // ...

    try {

        if (!cloudDB || typeof cloudDB.collection !== 'function') return null;

        const col = cloudDB.collection('contributions');

        if (col && typeof col.add === 'function') {

            // ...

            const res = await col.add(contribution);

            return res;

        }

    } catch (e) {

        console.warn('[CloudBase] 写入资料失败：', e);

    }

    return null;

}



async function cloudFetchContributions(recipeId) {

    try {

        if (!cloudDB || typeof cloudDB.collection !== 'function') return [];

        const col = cloudDB.collection('contributions');

        if (col && typeof col.where === 'function') {

            // ...

            const query = col.where({ recipeId });

            if (query && typeof query.get === 'function') {

                const ret = await query.get();

                // ...

                const data = ret && (ret.data || ret.list || []);

                return data.map(d => ({

                    id: d.id || d._id || (d._openid ? d._id : Date.now().toString()),

                    recipeId: d.recipeId,

                    content: d.content,

                    author: d.author || '匿名网友',

                    date: d.date || d._createTime || Date.now()

                }));

            }

        }

    } catch (e) {

        console.warn('[CloudBase] 读取资料失败：', e);

    }

    return [];

}



function mergeRemoteContributionsToLocal(recipeId, remoteList) {

    if (!Array.isArray(remoteList) || remoteList.length === 0) return false;

    const all = _readAllContribsLocal();

    const local = all[recipeId] || [];

    const existingIds = new Set(local.map(i => i.id));

    let changed = false;

    remoteList.forEach(r => {

        if (!existingIds.has(r.id)) {

            local.push({ id: r.id, recipeId: r.recipeId, content: r.content, author: r.author, date: r.date });

            changed = true;

        }

    });

    if (changed) {

        all[recipeId] = local.sort((a, b) => b.date - a.date);

        _writeAllContribsLocal(all);

    }

    return changed;

}



function startContribPolling(recipeId) {

    if (contribPollingHandles[recipeId]) return;

    // ...

    const id = setInterval(async () => {

        if (!cloudDB) return;

        try {

            const remote = await cloudFetchContributions(recipeId);

            if (remote && remote.length) {

                const changed = mergeRemoteContributionsToLocal(recipeId, remote);

                if (changed) {

                    // ...

                    try { localStorage.setItem('weinierlai_last_update', JSON.stringify({ t: Date.now(), k: 'contrib', recipeId })); } catch (e) {}

                }

            }

        } catch (e) { /* ignore */ }

    }, 8000);

    contribPollingHandles[recipeId] = id;

}



function stopContribPolling(recipeId) {

    const id = contribPollingHandles[recipeId];

    if (id) { clearInterval(id); delete contribPollingHandles[recipeId]; }

}



function stopAllContribPolling() {

    Object.keys(contribPollingHandles).forEach(stopContribPolling);

}



function initContribSyncListeners(recipeId, refresh) {

    if (contribBroadcastChannel) {

        try { contribBroadcastChannel.close(); } catch (e) {}

        contribBroadcastChannel = null;

    }

    if (contribStorageListener) {

        window.removeEventListener('storage', contribStorageListener);

        contribStorageListener = null;

    }



    try {

        const bc = new BroadcastChannel('weinierlai_updates');

        contribBroadcastChannel = bc;

        bc.addEventListener('message', (ev) => {

            try {

                const m = ev.data;

                if (m && m.type === 'contrib' && m.recipeId === recipeId) {

                    mergeRemoteContributionsToLocal(recipeId, [m.contribution]);

                    refresh();

                }

            } catch (e) {}

        });

    } catch (e) {

        contribStorageListener = (ev) => {

            if (ev.key === 'weinierlai_last_update') {

                try {

                    const data = JSON.parse(ev.newValue || '{}');

                    if (data && data.k === 'contrib' && data.recipeId === recipeId) refresh();

                } catch (inner) {}

            }

        };

        window.addEventListener('storage', contribStorageListener);

    }

}



// ...

initCloudBaseIfAvailable();



/* ... */

function formatDate(timestamp) {

    const d = new Date(timestamp);

    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

}function createStarRatingHTML(rating, interactive = false) {

    const stars = [1, 2, 3, 4, 5].map(i => {

        const filled = i <= rating;

        const cls = interactive ? 'star-btn' : 'star';

        const attrs = interactive

            ? `type="button" data-value="${i}" aria-label="${i} 星`

            : 'aria-hidden="true"';

        return `<${interactive ? 'button' : 'span'} class="${cls} ${filled ? 'filled' : ''}" ${attrs}>星</${interactive ? 'button' : 'span'}>`;

    }).join('');

    return `<div class="star-rating ${interactive ? 'interactive' : ''}" ${interactive ? 'role="radiogroup" aria-label="评分"' : ''}>${stars}</div>`;

}



function copyToClipboard(text) {

    if (navigator.clipboard && navigator.clipboard.writeText) {

        return navigator.clipboard.writeText(text);

    }

    return new Promise((resolve) => {

        const textarea = document.createElement('textarea');

        textarea.value = text;

        textarea.style.position = 'fixed';

        textarea.style.left = '-9999px';

        document.body.appendChild(textarea);

        textarea.select();

        try {

            document.execCommand('copy');

        } catch (e) {

            // ...

        }

        document.body.removeChild(textarea);

        resolve();

    });

}



/* ... */

function announceToScreenReader(message) {

    let live = document.getElementById('a11yLiveRegion');

    if (!live) {

        live = document.createElement('div');

        live.id = 'a11yLiveRegion';

        live.setAttribute('aria-live', 'polite');

        live.setAttribute('aria-atomic', 'true');

        live.className = 'sr-only';

        document.body.appendChild(live);

    }

    live.textContent = '';

    requestAnimationFrame(() => {

        live.textContent = message;

    });

}



function showToast(message) {

    let toast = document.getElementById('globalToast');

    if (!toast) {

        toast = document.createElement('div');

        toast.id = 'globalToast';

        toast.className = 'global-toast';

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add('show');

    if (toast._timer) clearTimeout(toast._timer);

    toast._timer = setTimeout(() => {

        toast.classList.remove('show');

    }, 2000);

    announceToScreenReader(message);

}



function createHeartSVG(active) {

    return `<svg class="heart-icon ${active ? 'active' : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">

        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>

    </svg>`;

}



function bindFavoriteButton(btn, recipeName, onChange) {

    if (!btn) return;

    btn.addEventListener('click', (e) => {

        e.preventDefault();

        e.stopPropagation();

        const id = btn.dataset.id;

        const active = toggleFavorite(id);

        const icon = btn.querySelector('.heart-icon');

        if (icon) {

            icon.classList.toggle('active', active);

        }

        btn.setAttribute('aria-pressed', String(active));

        btn.setAttribute('aria-label', `${active ? '取消收藏' : '收藏'}${recipeName || ''}`);

        announceToScreenReader(`${active ? '已收藏' : '已取消收藏'}${recipeName || '该菜谱'}`);

        if (typeof onChange === 'function') {

            onChange(id, active);

        }

    });

}



function jumpToRandomRecipe() {

    const randomIndex = Math.floor(Math.random() * recipeData.length);

    const recipe = recipeData[randomIndex];

    navigateTo(`#/detail/${recipe.id}`);

}



/* ... */

const seasonalRecommendations = {

    spring: ['white-cut-chicken', 'mapo-tofu', 'poached-chicken', 'wenchang-chicken'],

    summer: ['qingbuliang', 'wenchang-chicken', 'white-cut-chicken'],

    autumn: ['white-cut-chicken', 'mapo-tofu', 'braised-pork'],

    winter: ['braised-pork', 'poached-chicken', 'mapo-tofu', 'wenchang-chicken']

};



const seasonalNames = {

    spring: '春天',

    summer: '夏天',

    autumn: '秋天',

    winter: '冬天'

};



const seasonalIcons = {

    spring: '春天',

    summer: '夏天',

    autumn: '秋天',

    winter: '冬天',

};



function getCurrentSeason() {

    const month = new Date().getMonth() + 1;

    if (month >= 3 && month <= 5) return 'spring';

    if (month >= 6 && month <= 8) return 'summer';

    if (month >= 9 && month <= 11) return 'autumn';

    return 'winter';

}



function getSeasonalRecipes() {

    const season = getCurrentSeason();

    const ids = seasonalRecommendations[season] || [];

    return ids.map(id => getRecipeById(id)).filter(Boolean).slice(0, 4);

}



/* ... */

const HISTORY_KEY = 'weinierlai_history';

const MAX_HISTORY = 10;



function getHistory() {

    try {

        const raw = localStorage.getItem(HISTORY_KEY);

        return raw ? JSON.parse(raw) : [];

    } catch (e) {

        return [];

    }

}



function addHistory(id) {

    if (!id) return;

    let history = getHistory();

    history = history.filter(item => item !== id);

    history.unshift(id);

    if (history.length > MAX_HISTORY) {

        history = history.slice(0, MAX_HISTORY);

    }

    try {

        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));

    } catch (e) {

        // ...

    }

}



function clearHistory() {

    try {

        localStorage.removeItem(HISTORY_KEY);

    } catch (e) {

        // ...

    }

}



function renderHistoryCard(recipe) {

    const card = document.createElement('a');

    card.className = 'history-card';

    card.href = `#/detail/${recipe.id}`;

    card.setAttribute('aria-label', `${recipe.name}的${getCuisineName(recipe.cuisine)}`);

    card.innerHTML = `

        <div class="history-image">

            <div class="image-skeleton" aria-hidden="true"></div>

            ${imgPicture(recipe.image, {alt: recipe.name, loading: 'lazy', sizes: '150px', onerror: "if (this.src !== 'images/placeholder.png') { this.onerror = null; this.src = 'images/placeholder.png'; }"})}

            <div class="history-placeholder" style="display:none" aria-hidden="true">${recipe.name.slice(0, 1)}</div>

        </div>

        <span class="history-name">${recipe.name}</span>

    `;

    return card;

}



/* ... */

const SEARCH_COUNTS_KEY = 'weinierlai_search_counts';

const DEFAULT_HOT_RECIPES = ['mapo-tofu', 'poached-chicken', 'fish-head-chili', 'wenchang-chicken', 'braised-pork', 'qingbuliang'];



function getSearchCounts() {

    try {

        const raw = localStorage.getItem(SEARCH_COUNTS_KEY);

        return raw ? JSON.parse(raw) : {};

    } catch (e) {

        return {};

    }

}



function recordSearchClick(recipeId) {

    if (!recipeId) return;

    const counts = getSearchCounts();

    counts[recipeId] = (counts[recipeId] || 0) + 1;

    try {

        localStorage.setItem(SEARCH_COUNTS_KEY, JSON.stringify(counts));

    } catch (e) {

        // ...

    }

}



function getHotSearchRecipes(limit = 6) {

    const counts = getSearchCounts();

    const hasCounts = Object.keys(counts).length > 0;



    if (!hasCounts) {

        return DEFAULT_HOT_RECIPES.map(id => getRecipeById(id)).filter(Boolean).slice(0, limit);

    }



    return recipeData

        .slice()

        .sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0))

        .slice(0, limit);

}



function getRecipeViewCount(recipeId) {

    const counts = getSearchCounts();

    return counts[recipeId] || 0;

}



/* ... */

function recordRecipeView(recipeId) {

    recordSearchClick(recipeId);

}



/* ... */

function getCuisineName(id) {

    const item = cuisineData.find(c => c.id === id);

    return item ? item.name : id;

}



function getTasteName(id) {

    const item = tasteData.find(t => t.id === id);

    return item ? item.name : id;

}



const CAPTION_CUISINE_EMOJI = {
    'sichuan': '🥘', 'cantonese': '🥟', 'shandong': '🦐', 'jiangsu': '🦀',
    'zhejiang': '🐟', 'fujian': '🍜', 'hunan': '🌶️', 'anhui': '🍄',
    'home-style': '🏠', 'qiongcai': '🥥', 'western': '🍝', 'japanese-korean': '🍣',
    'southeast-asia': '🍛', 'drinks': '🧋'
};
const CAPTION_TASTE_EMOJI = {
    'sour-spicy': '🍋', 'numbing-spicy': '🌶️', 'mild': '🍵', 'fresh-savory': '🦪',
    'salty-savory': '🧂', 'sweet-sticky': '🍡', 'fragrant-spicy': '🔥', 'sweet-sour': '🍍',
    'rich': '🍯', 'smoky': '💨'
};
const CAPTION_DIFFICULTY_EMOJI = { '简单': '🥄', '中等': '🍳', '困难': '🏆' };

function captionEmoji(map, key) {
    return (map && map[key]) ? '<span class="tag-emoji">' + map[key] + '</span>' : '';
}


function getRecipeById(id) {

    return recipeData.find(r => r.id === id);

}



function getRecipeCountByCuisine(cuisineId) {

    return recipeData.filter(r => r.cuisine === cuisineId).length;

}



function getRecipeCountByTaste(tasteId) {

    return recipeData.filter(r => r.taste === tasteId).length;

}



/* ... */

function shuffleArray(array) {

    const arr = array.slice();

    for (let i = arr.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [arr[i], arr[j]] = [arr[j], arr[i]];

    }

    return arr;

}



/* ... */

/* ===== 专题标签：基于现有字段规则化计算，集中维护 ===== */

const tagData = [

    { id: 'quick', name: '快手菜', icon: '⚡', desc: '20 分钟搞定，下班也能好好吃饭' },

    { id: 'rice', name: '下饭神器', icon: '🍚', desc: '重口味硬菜，忍不住多吃一碗饭' },

    { id: 'light', name: '减脂轻食', icon: '🥗', desc: '低卡清爽，吃着也没负担' },

    { id: 'soup', name: '暖心汤羹', icon: '🍲', desc: '一碗热汤，熨帖肠胃' },

    { id: 'feast', name: '宴客硬菜', icon: '🎉', desc: '撑场面的功夫菜，招待有面子' },

    { id: 'spicy', name: '无辣不欢', icon: '🌶️', desc: '麻辣鲜香，越吃越上头' },

    { id: 'veg', name: '素食清淡', icon: '🥦', desc: '少肉多蔬，肠胃更轻松' },

    { id: 'kid', name: '宝宝爱吃', icon: '🧒', desc: '清淡软糯，孩子也光盘' }

];

const TAG_MEAT_KEYWORDS = ['猪', '牛', '羊', '鸡', '鸭', '鹅', '鱼', '虾', '蟹', '贝', '海鲜', '肉', '肠', '肚', '肝', '排', '腿', '翅', '蛤', '鱿', '章', '鲍', '参', '鳝', '鳅', '骨', '火腿', '腊'];

function recipeFullText(r) {
    const parts = [r.name || ''];
    if (r.ingredients) {
        ['main', 'auxiliary', 'seasoning'].forEach(k => {
            if (Array.isArray(r.ingredients[k])) parts.push(r.ingredients[k].join(' '));
        });
    }
    return parts.join(' ');
}

function getRecipeTags(r) {
    const tags = new Set();
    const t = r.timeMinutes || 0;
    const taste = r.taste;
    const cuisine = r.cuisine;
    const cal = (r.nutrition && r.nutrition.calories) || 0;
    const name = r.name || '';
    const text = recipeFullText(r);

    const isSpicy = ['sour-spicy', 'numbing-spicy', 'fragrant-spicy'].includes(taste) || ['sichuan', 'hunan'].includes(cuisine) || taste === 'smoky';
    const isVeg = !TAG_MEAT_KEYWORDS.some(k => text.includes(k));
    const isSoup = /汤|羹|煲|锅/.test(name);

    if (t <= 20) tags.add('quick');
    if (r.difficulty === '困难' || t >= 60) tags.add('feast');
    if (isSoup) tags.add('soup');
    if (isSpicy) tags.add('spicy');
    if (isVeg) tags.add('veg');
    if (cal <= 330 || taste === 'mild' || /沙拉|凉拌|拌/.test(name)) tags.add('light');
    if (!isVeg && !isSoup && ['sour-spicy', 'numbing-spicy', 'fragrant-spicy', 'sweet-sour', 'rich', 'salty-savory', 'fresh-savory', 'smoky'].includes(taste)) tags.add('rice');
    if (taste === 'mild') tags.add('kid');

    return Array.from(tags);
}

function getRecipeCountByTag(tagId) {
    return recipeData.filter(r => getRecipeTags(r).includes(tagId)).length;
}

function getTagName(id) {
    const item = tagData.find(t => t.id === id);
    return item ? item.name : id;
}


function parseHash() {

    const hash = window.location.hash || '#/home';

    const [pathPart, queryPart] = hash.slice(1).split('?');

    const params = new URLSearchParams(queryPart || '');

    return { path: pathPart, params };

}



function navigateTo(route) {

    window.location.hash = route;

}



function updateActiveNav() {

    const { path } = parseHash();

    document.querySelectorAll('.nav-link').forEach(link => {

        const route = link.dataset.route;

        if (route === path.replace('/', '')) {

            link.classList.add('active');

        } else {

            link.classList.remove('active');

        }

    });

}



/* ... */

/* 模糊底色用的低清图：优先用 480 宽的 WebP，避免为一张背景再拉 1MB 的 PNG */
function imgBlurUrl(src) {
    const key = String(src || '').replace(/^.*?images\//, '').replace(/\.png$/i, '');
    const meta = (window.IMG_META || {})[key];
    if (!meta || !meta.v || !meta.v.length) return src;
    const small = meta.v[0];
    return small && small.f ? small.f : src;
}

/* 菜谱配图：输出 <picture> + WebP 多档 srcset + 宽高占位
   · 清单来自 js/img-manifest.js（tools/optimize-images.py 生成）
   · 清单缺失时自动退化成普通 <img>，PNG 原图始终是兜底 */
function imgPicture(src, opts) {
    opts = opts || {};
    const path = String(src || '');
    const key = path.replace(/^.*?images\//, '').replace(/\.png$/i, '');
    const meta = (window.IMG_META || {})[key];
    const attrs = ['src="' + path + '"'];
    if (opts.alt !== undefined) attrs.push('alt="' + opts.alt + '"');
    if (meta && meta.w && meta.h) attrs.push('width="' + meta.w + '"', 'height="' + meta.h + '"');
    if (opts.loading) attrs.push('loading="' + opts.loading + '"');
    attrs.push('decoding="async"');
    if (opts.onerror) attrs.push('onerror="' + opts.onerror + '"');
    attrs.push('data-imgopt="1"');
    let source = '';
    if (meta && meta.v && meta.v.length) {
        const srcset = meta.v.map(function (v) { return v.f + ' ' + v.w + 'w'; }).join(', ');
        source = '<source type="image/webp" srcset="' + srcset + '"' + (opts.sizes ? ' sizes="' + opts.sizes + '"' : '') + '>';
    }
    return '<picture class="img-opt-picture">' + source + '<img ' + attrs.join(' ') + '></picture>';
}

function createRecipeCard(recipe) {

    const card = document.createElement('a');

    card.className = 'recipe-card';

    card.href = `#/detail/${recipe.id}`;

    const favorite = isFavorite(recipe.id);

    // ...

    const imgSrc = (recipe && recipe.image && String(recipe.image).trim()) ? recipe.image : 'images/placeholder.png';

    const topicTags = getRecipeTags(recipe).map(function (id) {
        const t = tagData.find(function (x) { return x.id === id; });
        return t ? '<span class="caption-tag caption-tag--topic"><span class="tag-emoji">' + t.icon + '</span>' + t.name + '</span>' : '';
    }).join('');

    card.innerHTML = `

        <div class="recipe-image">

            <div class="image-skeleton" aria-hidden="true"></div>

            ${imgPicture(imgSrc, {alt: recipe.name + ' - ' + getCuisineName(recipe.cuisine) + '经典菜品', loading: 'lazy', sizes: '(max-width: 700px) 100vw, 420px', onerror: "if (this.src !== 'images/placeholder.png') { this.onerror = null; this.src = 'images/placeholder.png'; }"})}

            <button type="button" class="favorite-btn" data-id="${recipe.id}" aria-label="${favorite ? '取消收藏' : '收藏'}${recipe.name}" aria-pressed="${favorite}">

                ${createHeartSVG(favorite)}

            </button>

            <div class="recipe-cuisine-badge">${captionEmoji(CAPTION_CUISINE_EMOJI, recipe.cuisine)}${getCuisineName(recipe.cuisine)}</div>

            <div class="recipe-placeholder-icon" style="display:none" aria-hidden="true">${(recipe.name && recipe.name.slice ? recipe.name.slice(0, 1) : '')}</div>

            <div class="recipe-caption">
                <div class="caption-tags">
                    ${topicTags}
                    <span class="caption-tag caption-tag--cuisine">${captionEmoji(CAPTION_CUISINE_EMOJI, recipe.cuisine)}${getCuisineName(recipe.cuisine)}</span>
                    <span class="caption-tag caption-tag--taste">${captionEmoji(CAPTION_TASTE_EMOJI, recipe.taste)}${getTasteName(recipe.taste)}</span>
                    <span class="caption-tag caption-tag--meta">${captionEmoji(CAPTION_DIFFICULTY_EMOJI, recipe.difficulty)}${recipe.difficulty}</span>
                    <span class="caption-tag caption-tag--meta"><span class="tag-emoji">⏱</span>${recipe.time}</span>
                </div>
                <p class="caption-text">${recipe.description}</p>
            </div>

        </div>

        <div class="recipe-body">

            <div class="recipe-tags">

                <span class="tag tag-cuisine">${getCuisineName(recipe.cuisine)}</span>

                <span class="tag tag-taste">${getTasteName(recipe.taste)}</span>

            </div>

            <h3>${recipe.name}</h3>

            <div class="recipe-meta">

                <span>⏱ ${recipe.time}</span>

                <span>难度 ${recipe.difficulty}</span>

                <span>份量 ${recipe.servings}</span>

                <span class="recipe-heat">🔥 总浏览 ${getRecipeViewCount(recipe.id)}</span>

            </div>

        </div>

    `;

    const favBtn = card.querySelector('.favorite-btn');

    bindFavoriteButton(favBtn, recipe.name);

    return card;

}



function renderRecipeGrid(container, recipes, options = {}) {

    container.innerHTML = '';

    if (recipes.length === 0) {

        if (options.hideEmpty) return;



        const hotRecipes = recipeData.filter(r =>

            ['wenchang-chicken', 'mapo-tofu', 'braised-pork', 'poached-chicken', 'fish-head-chili'].includes(r.id)

        );



        const emptyState = document.createElement('div');

        emptyState.className = 'empty-state';

        emptyState.innerHTML = `

            <div class="empty-icon">暂无菜谱</div>

            <h3>没有找到匹配的菜谱</h3>

            <p>换个关键词或筛选条件试试，也可以看看这些热门推荐</p>

        `;

        const recGrid = document.createElement('div');

        recGrid.className = 'recipe-grid empty-recommend-grid';

        hotRecipes.forEach((recipe, index) => {

            const card = createRecipeCard(recipe);

            card.style.animationDelay = `${index * 0.05}s`;

            recGrid.appendChild(card);

        });

        emptyState.appendChild(recGrid);

        container.appendChild(emptyState);

        initImageFadeIn();

        return;

    }

    recipes.forEach((recipe, index) => {

        const card = createRecipeCard(recipe);

        card.style.animationDelay = `${index * 0.05}s`;

        container.appendChild(card);

    });

    initImageFadeIn();

}





function createCategoryCard(item, type, onClick) {

    const card = document.createElement('button');

    card.className = 'category-card';

    card.type = 'button';



    const count = type === 'cuisine'

        ? getRecipeCountByCuisine(item.id)

        : getRecipeCountByTaste(item.id);



    const filterLabel = type === 'cuisine' ? '菜系' : '口味';

    card.setAttribute('aria-label', `{filterLabel}筛选：${item.name}，共 ${count} 道菜谱`);



    card.innerHTML = `

        <div class="category-icon" aria-hidden="true">${item.icon}</div>

        <h3>${item.name}</h3>

        <p>${item.desc}</p>

        <span class="count">${count} 道菜谱</span>

    `;



    const svg = card.querySelector('.category-icon svg');

    if (svg) svg.classList.add('category-icon-svg');



    if (onClick) {

        card.addEventListener('click', () => onClick(item));

    }

    return card;

}



function initCategoryIconAnimation(card) {

    const svg = card.querySelector('.category-icon-svg');

    if (!svg) return;

    const paths = svg.querySelectorAll('path, circle, rect, ellipse, line, polyline');

    paths.forEach(path => {

        try {

            const len = path.getTotalLength ? path.getTotalLength() : 100;

            path.style.setProperty('--path-length', len);

            path.style.strokeDasharray = len;

            path.style.strokeDashoffset = len;

        } catch (e) {

            // ...

        }

    });

}



/* ... */

function renderHome() {

    const app = document.getElementById('app');

    app.innerHTML = `

        <section class="hero hero-carousel" id="heroCarousel">

            <div class="carousel-track" id="carouselTrack"></div>

            <button type="button" class="carousel-btn carousel-prev" id="carouselPrev" aria-label="上一张"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>

            <button type="button" class="carousel-btn carousel-next" id="carouselNext" aria-label="下一张"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>

            <div class="carousel-dots" id="carouselDots"></div>

        </section>

        <section class="home-quicknav">

            <div class="container">

                <div class="section-header">

                    <h2>快速选菜</h2>
                    <p class="section-subtitle">不想慢慢翻？点菜系，直接开做</p>

                </div>

                <div class="quicknav-chips">
                    <a href="#/list" class="quicknav-chip">全部美食</a>
                    ${cuisineData.map(function (c) { return '<a href="#/list?cuisine=' + c.id + '" class="quicknav-chip">' + c.name + '</a>'; }).join('')}
                </div>

            </div>

        </section>

        <section class="section intro-section">

            <div class="container">

                <div class="intro-head">
                    <h2>不止是菜谱，更是你的家庭厨房助手</h2>
                    <p class="intro-lead">从八大菜系到家常小炒，每道菜都标注清晰的营养估算与烹饪难度，让你吃得明白、做得轻松</p>
                </div>

                <div class="feature-grid">
                    <div class="feature-item">
                        <div class="feature-icon">🥗</div>
                        <h3>营养透明</h3>
                        <p>热量、蛋白质、脂肪按人数自动换算，吃得心里有数</p>
                    </div>
                    <div class="feature-item">
                        <div class="feature-icon">🍲</div>
                        <h3>菜系齐全</h3>
                        <p>粤川湘琼等 13 大菜系，从宴客大菜到快手小炒全覆盖</p>
                    </div>
                    <div class="feature-item">
                        <div class="feature-icon">🤖</div>
                        <h3>智能推荐</h3>
                        <p>结合时令与你的浏览习惯，帮你决定下一顿吃什么</p>
                    </div>
                </div>

            </div>

        </section>



        <section class="section">

            <div class="container">

                <div class="section-header">

                    <h2>热门搜索排行</h2>
                    <p class="section-subtitle">大家都在搜的这几道，闭眼做也不翻车</p>

                    <div class="section-actions">

                        <button type="button" class="btn-random" id="randomRecipeBtn">🎲 随机一道菜谱</button>

                        <a href="#/list" class="link-more">查看全部 →</a>

                    </div>

                </div>

                <div class="recipe-grid" id="featuredRecipes"></div>

            </div>

        </section>



        <section class="section section-muted">

            <div class="container">

                <div class="section-header">

                    <h2>按菜系搜索</h2>
                    <p class="section-subtitle">挑一个家乡味，或尝尝还没试过的地方菜</p>

                    <a href="#/list" class="link-more">全部美食 →</a>

                </div>

                <div class="category-grid" id="cuisineShortcuts"></div>

            </div>

        </section>



        <section class="section">

            <div class="container">

                <div class="section-header">

                    <h2>按口味搜索</h2>
                    <p class="section-subtitle">酸甜麻辣鲜，总有一款对胃口</p>

                    <a href="#/list" class="link-more">全部美食 →</a>

                </div>

                <div class="category-grid" id="tasteShortcuts"></div>

            </div>

        </section>



        <section class="section">
            <div class="container">
                <div class="section-header">
                    <h2>美食专题</h2>
                    <p class="section-subtitle">按场景挑菜，今天想吃什么一目了然</p>
                    <a href="#/list" class="link-more">全部美食 →</a>
                </div>
                <div class="category-grid" id="tagShortcuts"></div>
            </div>
        </section>

        <section class="section section-muted seasonal-section">

            <div class="container">

                <div class="section-header">

                    <h2>${seasonalIcons[getCurrentSeason()]} 今日时令推荐 路 ${seasonalNames[getCurrentSeason()]}</h2>

                    <a href="#/list" class="link-more">全部美食 →</a>

                </div>

                <div class="recipe-grid" id="seasonalRecipes"></div>

            </div>

        </section>



        <section class="section section-muted">

            <div class="container">

                <div class="section-header">

                    <h2>最近浏览</h2>

                    <button type="button" class="btn-text" id="clearHistoryBtn">清空记录</button>

                </div>

                <div class="history-grid" id="historyGrid"></div>

            </div>

        </section>

    `;



    const featured = document.getElementById('featuredRecipes');

    const heroRecipes = shuffleArray(recipeData.slice()).slice(0, 5);

    const hotSearchRecipes = getHotSearchRecipes(6);

    renderRecipeGrid(featured, hotSearchRecipes);



    initCarousel(heroRecipes);



    const cuisineShortcuts = document.getElementById('cuisineShortcuts');

    cuisineData.forEach(item => {

        if (getRecipeCountByCuisine(item.id) > 0) {

            const card = createCategoryCard(item, 'cuisine', (cat) => {

                navigateTo(`#/list?cuisine=${cat.id}`);

            });

            cuisineShortcuts.appendChild(card);

            initCategoryIconAnimation(card);

        }

    });



    const tasteShortcuts = document.getElementById('tasteShortcuts');

    tasteData.forEach(item => {

        if (getRecipeCountByTaste(item.id) > 0) {

            const card = createCategoryCard(item, 'taste', (cat) => {

                navigateTo(`#/list?taste=${cat.id}`);

            });

            tasteShortcuts.appendChild(card);

            initCategoryIconAnimation(card);

        }

    });

    const tagShortcuts = document.getElementById('tagShortcuts');
    if (tagShortcuts) {
        tagData.forEach(item => {
            const count = getRecipeCountByTag(item.id);
            if (count > 0) {
                const card = document.createElement('button');
                card.className = 'category-card';
                card.type = 'button';
                card.setAttribute('aria-label', `专题筛选：${item.name}，共 ${count} 道菜谱`);
                card.innerHTML = `
                    <div class="category-icon tag-icon" aria-hidden="true">${item.icon}</div>
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <span class="count">${count} 道菜谱</span>
                `;
                card.addEventListener('click', () => navigateTo(`#/list?tag=${item.id}`));
                tagShortcuts.appendChild(card);
            }
        });
    }

    const randomBtn = document.getElementById('randomRecipeBtn');

    if (randomBtn) {

        randomBtn.addEventListener('click', jumpToRandomRecipe);

    }



    const seasonalContainer = document.getElementById('seasonalRecipes');

    if (seasonalContainer) {

        const seasonalRecipes = getSeasonalRecipes();

        if (seasonalRecipes.length > 0) {

            renderRecipeGrid(seasonalContainer, seasonalRecipes);

        } else {

            seasonalContainer.innerHTML = '<p class="empty-tip">暂无时令推荐</p>';

        }

    }



    const historyGrid = document.getElementById('historyGrid');

    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    if (historyGrid) {

        const history = getHistory();

        const historyRecipes = history.map(id => getRecipeById(id)).filter(Boolean);

        if (historyRecipes.length > 0) {

            historyRecipes.forEach((recipe, index) => {

                const card = renderHistoryCard(recipe);

                card.style.animationDelay = `${index * 0.04}s`;

                historyGrid.appendChild(card);

            });

            initImageFadeIn();

            if (clearHistoryBtn) {

                clearHistoryBtn.addEventListener('click', () => {

                    clearHistory();

                    historyGrid.innerHTML = '<p class="empty-tip">暂无浏览记录，快去搜索美食吧</p>';

                    clearHistoryBtn.style.display = 'none';

                });

            }

        } else {

            historyGrid.innerHTML = '<p class="empty-tip">暂无浏览记录，快去搜索美食吧</p>';

            if (clearHistoryBtn) clearHistoryBtn.style.display = 'none';

        }

    }

}



/* ... */

function initCarousel(recipes) {

    const track = document.getElementById('carouselTrack');

    const dotsContainer = document.getElementById('carouselDots');

    const prevBtn = document.getElementById('carouselPrev');

    const nextBtn = document.getElementById('carouselNext');

    const carousel = document.getElementById('heroCarousel');

    if (!track || !recipes.length) return;



    track.innerHTML = recipes.map((recipe, i) => `

        <a href="#/detail/${recipe.id}" class="carousel-slide">

            <div class="carousel-visual">

                <div class="carousel-blur" style="background-image:url('${imgBlurUrl(recipe.image)}')" aria-hidden="true"></div>
                ${imgPicture(recipe.image, {alt: recipe.name + ' - ' + getCuisineName(recipe.cuisine) + '热门推荐', loading: 'eager', sizes: '100vw', onerror: "if (this.src !== 'images/placeholder.png') { this.onerror = null; this.src = 'images/placeholder.png'; }"})}

            </div>

            <div class="carousel-content">

                <span class="carousel-cuisine">${getCuisineName(recipe.cuisine)}</span>

                <h2>${recipe.name}</h2>

                <p>${recipe.description}</p>

                <span class="btn btn-primary">查看美食</span>

            </div>

        </a>

    `).join('');



    dotsContainer.innerHTML = recipes.map((_, i) => `

        <button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="切换到第 ${i + 1} 页"></button>

    `).join('');



    let current = 0;

    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    let interval = null;

    let touchStartX = 0;



    function update() {

        track.style.transform = `translateX(-${current * 100}%)`;

        dots.forEach((dot, i) => dot.classList.toggle('active', i === current));

    }



    function next() {

        current = (current + 1) % recipes.length;

        update();

    }



    function prev() {

        current = (current - 1 + recipes.length) % recipes.length;

        update();

    }



    function goTo(index) {

        current = index;

        update();

    }



    function startAutoplay() {

        stopAutoplay();

        interval = setInterval(next, 5000);

    }



    function stopAutoplay() {

        if (interval) clearInterval(interval);

        interval = null;

    }



    prevBtn.addEventListener('click', (e) => {

        e.preventDefault();

        e.stopPropagation();

        prev();

        startAutoplay();

    });



    nextBtn.addEventListener('click', (e) => {

        e.preventDefault();

        e.stopPropagation();

        next();

        startAutoplay();

    });



    dots.forEach(dot => {

        dot.addEventListener('click', (e) => {

            e.preventDefault();

            e.stopPropagation();

            goTo(parseInt(dot.dataset.index, 10));

            startAutoplay();

        });

    });



    carousel.addEventListener('mouseenter', stopAutoplay);

    carousel.addEventListener('mouseleave', startAutoplay);

    carousel.addEventListener('touchstart', (e) => {

        touchStartX = e.touches[0].clientX;

    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {

        const diff = e.changedTouches[0].clientX - touchStartX;

        if (Math.abs(diff) > 50) {

            diff < 0 ? next() : prev();

            startAutoplay();

        }

    }, { passive: true });



    update();

    startAutoplay();

}



/* ... */

function matchesTimeFilter(minutes, filter) {

    if (!filter) return true;

    if (filter === 'short') return minutes <= 15;

    if (filter === 'medium') return minutes > 15 && minutes <= 30;

    if (filter === 'long') return minutes > 30 && minutes <= 60;

    if (filter === 'extra') return minutes > 60;

    return true;

}



function calculateMatchScore(recipe, searchTerms) {

    const cuisineName = getCuisineName(recipe.cuisine);

    const tasteName = getTasteName(recipe.taste);

    const searchableText = [

        recipe.name,

        recipe.description,

        cuisineName,

        tasteName,

        ...(recipe.ingredients.main || []),

        ...(recipe.ingredients.auxiliary || []),

        ...(recipe.ingredients.seasoning || []),

        ...(recipe.steps || []),

        recipe.tips

    ].join(' ').toLowerCase();



    return searchTerms.reduce((score, term) => {

        if (recipe.name.toLowerCase().includes(term)) score += 10;

        else if (cuisineName.toLowerCase().includes(term)) score += 6;

        else if (tasteName.toLowerCase().includes(term)) score += 5;

        else if (recipe.description.toLowerCase().includes(term)) score += 4;

        else if (searchableText.includes(term)) score += 2;

        return score;

    }, 0);

}



function filterRecipes(params) {

    const cuisine = params.get('cuisine');

    const taste = params.get('taste');

    const difficulty = params.get('difficulty');

    const time = params.get('time');

    const rawSearch = (params.get('search') || '').trim();

    const searchTerms = rawSearch.toLowerCase().split(/\s+/).filter(Boolean);



    let filtered = recipeData.filter(r => {

        if (cuisine && r.cuisine !== cuisine) return false;

        if (taste && r.taste !== taste) return false;

        if (difficulty && r.difficulty !== difficulty) return false;

        if (time && !matchesTimeFilter(r.timeMinutes, time)) return false;

        const tag = params.get('tag');

        if (tag && !getRecipeTags(r).includes(tag)) return false;

        return true;

    });



    if (searchTerms.length > 0) {

        filtered = filtered

            .map(r => ({ recipe: r, score: calculateMatchScore(r, searchTerms) }))

            .filter(item => item.score > 0)

            .sort((a, b) => b.score - a.score)

            .map(item => item.recipe);

    }



    return filtered;

}



function renderFilterGroup(containerId, title, options, currentValue, paramKey) {

    const container = document.getElementById(containerId);

    if (!container) return;



    const { params } = parseHash();



    let html = `<h3 class="filter-group-title">${title}</h3><div class="filter-options">`;

    options.forEach(opt => {

        const active = currentValue === opt.value ? 'active' : '';

        html += `<button class="filter-pill ${active}" data-param="${paramKey}" data-value="${opt.value}">${opt.label}</button>`;

    });

    html += '</div>';

    container.innerHTML = html;



    container.querySelectorAll('.filter-pill').forEach(btn => {

        btn.addEventListener('click', () => {

            const { path, params: currentParams } = parseHash();

            const value = btn.dataset.value;

            const key = btn.dataset.param;



            if (currentParams.get(key) === value) {

                currentParams.delete(key);

            } else {

                currentParams.set(key, value);

            }



            const query = currentParams.toString();

            navigateTo(query ? `#${path}?${query}` : `#${path}`);

        });

    });

}



function renderList() {

    const app = document.getElementById('app');

    const { params } = parseHash();



    app.innerHTML = `

        <section class="page-header">

            <div class="container">

                <h1>美食大全</h1>

                <p>按菜系、口味、难度、时长自由组合，找到最适合你的那一餐</p>

            </div>

        </section>



        <section class="section list-section">

            <div class="container list-layout">

                <aside class="filter-sidebar">

                    <div class="filter-card">

                        <div class="filter-group" id="cuisineFilter"></div>

                        <div class="filter-group" id="tasteFilter"></div>

                        <div class="filter-group" id="difficultyFilter"></div>

                        <div class="filter-group" id="timeFilter"></div>

                        <div class="filter-group" id="tagFilter"></div>

                        <button class="btn btn-secondary btn-block" id="resetFilters">重置筛选</button>

                    </div>

                </aside>



                <div class="list-main">

                    <div class="quick-filters" id="quickFilters"></div>

                    <div class="list-summary" id="listSummary"></div>

                    <div class="recipe-grid" id="recipeGrid"></div>

                </div>

            </div>

        </section>

    `;



    const cuisineOptions = cuisineData

        .filter(c => getRecipeCountByCuisine(c.id) > 0)

        .map(c => ({ label: c.name, value: c.id }));

    const tasteOptions = tasteData

        .filter(t => getRecipeCountByTaste(t.id) > 0)

        .map(t => ({ label: t.name, value: t.id }));



    renderFilterGroup('cuisineFilter', '菜系', cuisineOptions, params.get('cuisine'), 'cuisine');

    renderFilterGroup('tasteFilter', '口味', tasteOptions, params.get('taste'), 'taste');

    renderFilterGroup('difficultyFilter', '难度', [

        { label: '简单', value: '简单' },

        { label: '中等', value: '中等' },

        { label: '困难', value: '困难' }

    ], params.get('difficulty'), 'difficulty');

    renderFilterGroup('timeFilter', '时间', [

        { label: '≤ 15 分钟', value: 'short' },

        { label: '15-30 分钟', value: 'medium' },

        { label: '30-60 分钟', value: 'long' },

        { label: '>60 分钟', value: 'extra' }

        ], params.get('time'), 'time');

    const tagOptions = tagData
        .filter(t => getRecipeCountByTag(t.id) > 0)
        .map(t => ({ label: t.name, value: t.id }));

    renderFilterGroup('tagFilter', '专题', tagOptions, params.get('tag'), 'tag');

    const quickFilters = document.getElementById('quickFilters');

    const quickCuisines = ['cantonese', 'sichuan', 'hunan', 'qiongcai', 'drinks'];

    const currentCuisine = params.get('cuisine');

    quickFilters.innerHTML = quickCuisines.map(id => {

        const cuisine = cuisineData.find(c => c.id === id);

        const active = currentCuisine === id ? 'active' : '';

        return `<button class="quick-filter-pill ${active}" data-cuisine="${id}">${cuisine.name}</button>`;

    }).join('');

    quickFilters.querySelectorAll('.quick-filter-pill').forEach(btn => {

        btn.addEventListener('click', () => {

            const { path, params: currentParams } = parseHash();

            const value = btn.dataset.cuisine;

            if (currentParams.get('cuisine') === value) {

                currentParams.delete('cuisine');

            } else {

                currentParams.set('cuisine', value);

            }

            const query = currentParams.toString();

            navigateTo(query ? `#${path}?${query}` : `#${path}`);

        });

    });



    const filtered = filterRecipes(params);

    if (!params.get('search') && params.get('tag')) {
        const tagSort = {
            quick: (a, b) => (a.timeMinutes || 0) - (b.timeMinutes || 0),
            light: (a, b) => ((a.nutrition && a.nutrition.calories) || 0) - ((b.nutrition && b.nutrition.calories) || 0),
            veg: (a, b) => ((a.nutrition && a.nutrition.calories) || 0) - ((b.nutrition && b.nutrition.calories) || 0),
            feast: (a, b) => (b.timeMinutes || 0) - (a.timeMinutes || 0),
            kid: (a, b) => (a.timeMinutes || 0) - (b.timeMinutes || 0)
        };
        if (tagSort[params.get('tag')]) {
            filtered = filtered.slice().sort(tagSort[params.get('tag')]);
        }
    }

    const recipeGrid = document.getElementById('recipeGrid');

    renderRecipeGrid(recipeGrid, filtered);



    const search = params.get('search');

    if (search && recipeGrid) {

        recipeGrid.querySelectorAll('.recipe-card').forEach(card => {

            const href = card.getAttribute('href') || '';

            const match = href.match(/\/detail\/([^/]+)$/);

            if (!match) return;

            const id = match[1];

            card.addEventListener('click', () => recordSearchClick(id));

        });

    }



    const summary = document.getElementById('listSummary');

        const activeFilters = [];
    if (params.get('tag')) activeFilters.push(`专题「${getTagName(params.get('tag'))}」`);
    if (params.get('cuisine')) activeFilters.push(`菜系「${getCuisineName(params.get('cuisine'))}」`);
    if (params.get('taste')) activeFilters.push(`口味「${getTasteName(params.get('taste'))}」`);
    if (params.get('difficulty')) activeFilters.push(`难度「${params.get('difficulty')}」`);
    const timeLabels = { short: '≤15 分钟', medium: '15-30 分钟', long: '30-60 分钟', extra: '>60 分钟' };
    if (params.get('time')) activeFilters.push(`时间「${timeLabels[params.get('time')] || ''}」`);
    const filterText = activeFilters.length ? `（已筛选：${activeFilters.join('，')}）` : '';

    summary.innerHTML = search
        ? `<p>搜索“<strong>${escapeHtml(search)}</strong>”共找到 <strong>${filtered.length}</strong> 道菜谱${filterText}</p>`
        : `<p>共<strong>${filtered.length}</strong> 道菜谱${filterText}</p>`;



    document.getElementById('resetFilters').addEventListener('click', () => {

        navigateTo('#/list');

    });

}



/* ... */

function escapeHtml(text) {

    const div = document.createElement('div');

    div.textContent = text;

    return div.innerHTML;

}



function renderIngredientSection(title, items, recipeId) {

    if (!items || items.length === 0) return '';

    const icons = {

        '主料': '🥩 主料',

        '辅料': '🥬 辅料',

        '调料': '🧂 调料',

    };

    const icon = icons[title] || '';

    return `

        <div class="ingredient-group" data-group="${title}">

            <h3><span class="ingredient-icon" aria-hidden="true">${icon}</span>${title}</h3>

            <ul class="ingredient-list">

                ${items.map((item, i) => `<li data-base="${escapeHtml(item)}" data-recipe="${recipeId}" data-group="${title}" data-index="${i}">${escapeHtml(item)}</li>`).join('')}

            </ul>

        </div>

    `;

}



function parseServings(servingsStr) {

    const match = String(servingsStr).match(/(\d+(\.\d+)?)/);

    return match ? parseFloat(match[1]) : 2;

}



function formatScaledValue(value) {

    const rounded = Math.round(value);

    if (Math.abs(value - rounded) < 0.06) return String(rounded);

    const half = Math.round(value * 2) / 2;

    if (Math.abs(value - half) < 0.06) return String(half).replace('.5', '陆');

    return String(parseFloat(value.toFixed(1))).replace('.5', '陆');

}



function scaleIngredientText(text, ratio) {

    if (ratio === 1) return text;

    const fractionMatch = text.match(/(\d+)\/(\d+)/);

    if (fractionMatch) {

        const value = parseInt(fractionMatch[1], 10) / parseInt(fractionMatch[2], 10);

        const scaled = value * ratio;

        return text.replace(fractionMatch[0], formatScaledValue(scaled));

    }

    const numMatch = text.match(/(\d+(\.\d+)?)/);

    if (numMatch) {

        const value = parseFloat(numMatch[1]);

        const scaled = value * ratio;

        return text.replace(numMatch[1], formatScaledValue(scaled));

    }

    return text;

}



function getSmartRecommendations(currentRecipe, limit = 4) {

    const favorites = getFavorites();

    const history = getHistory();

    const counts = getSearchCounts();



    const scored = recipeData

        .filter(r => r.id !== currentRecipe.id)

        .map(r => {

            let score = 0;

            if (r.cuisine === currentRecipe.cuisine) score += 10;

            if (r.taste === currentRecipe.taste) score += 8;

            if (favorites.includes(r.id)) score += 5;

            if (history.includes(r.id)) score += 3;

            score += (counts[r.id] || 0) * 0.5;

            return { recipe: r, score };

        });



    scored.sort((a, b) => b.score - a.score);

    return scored.slice(0, limit).map(item => item.recipe);

}



function renderDetail() {

    const app = document.getElementById('app');

    const { path } = parseHash();

    const id = path.split('/').pop();

    const recipe = getRecipeById(id);

    if (recipe) recordRecipeView(recipe.id);



    if (!recipe) {

        app.innerHTML = `

            <div class="container detail-container">

                <p class="empty-tip">菜谱不存在或已移除，<a href="#/home">返回首页</a></p>

            </div>

        `;

        return;

    }



    const baseServings = parseServings(recipe.servings);

    const servingsOptions = [2, 4, 6];

    const defaultServings = servingsOptions.includes(baseServings) ? baseServings : 2;



    const smartRecipes = getSmartRecommendations(recipe, 4);



    const favorite = isFavorite(recipe.id);



    const similarSection = smartRecipes.length > 0 ? `

        <section class="section section-muted">

            <div class="container">

                <div class="section-header">

                    <h2>猜你喜欢</h2>

                    <a href="#/list?cuisine=${recipe.cuisine}" class="link-more">查看更多 →</a>

                </div>

                <div class="recipe-grid" id="similarRecipes"></div>

            </div>

        </section>

    ` : '';



    const detailTopicTags = getRecipeTags(recipe).map(function (id) {
        const t = tagData.find(function (x) { return x.id === id; });
        return t ? '<a href="#/list?tag=' + t.id + '" class="caption-tag caption-tag--topic"><span class="tag-emoji">' + t.icon + '</span>' + t.name + '</a>' : '';
    }).join('');

    const detailTagsHtml = detailTopicTags
        + '<a href="#/list?cuisine=' + recipe.cuisine + '" class="caption-tag caption-tag--cuisine">' + captionEmoji(CAPTION_CUISINE_EMOJI, recipe.cuisine) + getCuisineName(recipe.cuisine) + '</a>'
        + '<a href="#/list?taste=' + recipe.taste + '" class="caption-tag caption-tag--taste">' + captionEmoji(CAPTION_TASTE_EMOJI, recipe.taste) + getTasteName(recipe.taste) + '</a>';

    app.innerHTML = `

        <section class="detail-hero">

            <div class="container detail-container">

                <nav class="breadcrumb" aria-label="面包屑导航">

                    <a href="#/home">首页</a>

                    <span class="breadcrumb-separator" aria-hidden="true">/</span>

                    <a href="#/list">美食大全</a>

                    <span class="breadcrumb-separator" aria-hidden="true">/</span>

                    <span class="breadcrumb-current" aria-current="page">${escapeHtml(recipe.name)}</span>

                </nav>

                <div class="detail-hero-image">

                    <div class="image-skeleton" aria-hidden="true"></div>

                    <div class="detail-hero-blur" style="background-image:url('${imgBlurUrl(recipe.image)}')" aria-hidden="true"></div>

                    ${imgPicture(recipe.image, {alt: recipe.name + ' - ' + getCuisineName(recipe.cuisine) + '菜品成品图', loading: 'eager', sizes: '(max-width: 1200px) 100vw, 1152px', onerror: "this.style.display='none'; var w=this.closest('.detail-hero-image')||this.parentElement; if(w){var ic=w.querySelector('.recipe-placeholder-icon'); if(ic) ic.style.display='flex';}"})}

                    <div class="recipe-placeholder-icon large" style="display:none" aria-hidden="true">${recipe.name.slice(0, 1)}</div>

                </div>

                <div class="detail-hero-info">

                    <div class="detail-tags">
                        ${detailTagsHtml}
                    </div>

                    <div class="detail-title-row">

                        <h1>${recipe.name}</h1>

                        <span class="detail-heat">🔥 总浏览 ${getRecipeViewCount(recipe.id)}</span>

                        <div class="detail-actions">

                            <button type="button" class="share-btn" id="shareRecipeBtn" aria-label="生成分享卡片">

                                <svg class="share-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">

                                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>

                                </svg>

                                <span>分享</span>

                            </button>

                            <button type="button" class="favorite-btn favorite-btn-large" data-id="${recipe.id}" aria-label="${favorite ? '取消收藏' : '收藏'}${recipe.name}" aria-pressed="${favorite}">

                                ${createHeartSVG(favorite)}

                            </button>

                        </div>

                    </div>

                    <p class="detail-desc">${recipe.description}</p>

                    <div class="detail-meta">

                        <span>⏱ ${recipe.time}</span>

                        <span>难度 ${recipe.difficulty}</span>

                        <span>份量 ${recipe.servings}</span>

                    </div>

                </div>

            </div>

        </section>



        <section class="section">

            <div class="container detail-body">

                <aside class="detail-sidebar">

                    <div class="detail-card ingredient-card">

                        <div class="detail-card-header">

                            <h2>食材清单</h2>

                            <div class="servings-toggle" role="radiogroup" aria-label="选择用餐人数">

                                ${servingsOptions.map(s => `

                                    <button type="button" class="servings-btn ${s === defaultServings ? 'active' : ''}" data-servings="${s}" role="radio" aria-checked="${s === defaultServings}">${s}人份</button>

                                `).join('')}

                            </div>

                        </div>

                        ${renderIngredientSection('主料', recipe.ingredients.main, recipe.id)}

                        ${renderIngredientSection('辅料', recipe.ingredients.auxiliary, recipe.id)}

                        ${renderIngredientSection('调料', recipe.ingredients.seasoning, recipe.id)}

                    </div>

                </aside>



                <div class="detail-main">

                    <div class="detail-card steps-card">

                        <div class="detail-card-header">

                            <h2>制作步骤</h2>

                            <button type="button" class="cook-mode-btn" id="startCookingBtn" aria-label="进入全屏烹饪模式">

                                <span>步骤详解</span>

                                <span>开始烹饪</span>

                            </button>

                        </div>

                        <ol class="step-list" id="detailStepList">

                            ${recipe.steps.map((step, index) => `

                                <li data-step="${index}">

                                    <span class="step-number">${index + 1}</span>

                                    <p>${escapeHtml(step)}</p>

                                </li>

                            `).join('')}

                        </ol>

                    </div>



                    <!-- 资料区：用户账号补充制作步骤与细节（本地存储 + 可选 CloudBase 同步）-->

                    <div class="detail-card contributions-card">

                        <h2>大家的补充与细节（可编辑）</h2>

                        <div class="contrib-form" id="contribForm">

                            <input type="text" id="contribAuthor" class="review-input" placeholder="你的昵称（可选）" maxlength="32" aria-label="昵称（可选）">

                            <textarea id="contribContent" class="review-textarea" rows="3" placeholder="补充制作步骤或细节，尽可能清晰（最大1000 字）" maxlength="1000" aria-label="补充内容"></textarea>

                            <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">

                                <button type="button" class="btn btn-primary" id="submitContrib">提交补充</button>

                                <button type="button" class="btn btn-secondary" id="syncContribsBtn">同步到云端</button>

                                <div class="contrib-sync-hint" id="contribSyncHint">当前未配置云端或失败时仅保存在本地</div>

                            </div>

                        </div>

                        <div class="contrib-list" id="contribList">

                            <!-- 由 JS 渲染 -->

                        </div>

                    </div>



                    <div class="detail-card tip-card">

                        <h2>烹饪小贴士</h2>

                        <p>${escapeHtml(recipe.tips)}</p>

                    </div>



                    <div class="detail-card nutrition-card">

                        <h2>营养成分 <span class="nutrition-sub">（${defaultServings}人份合计）</span></h2>

                        ${recipe.nutrition ? `
                        <div class="nutrition-grid">
                            <div class="nutrition-item"><span class="nutrition-val" data-per="${recipe.nutrition.calories}">${Math.round(recipe.nutrition.calories * defaultServings)}</span><span class="nutrition-unit">千卡</span></div>
                            <div class="nutrition-item"><span class="nutrition-val" data-per="${recipe.nutrition.protein}">${Math.round(recipe.nutrition.protein * defaultServings)}</span><span class="nutrition-unit">g 蛋白质</span></div>
                            <div class="nutrition-item"><span class="nutrition-val" data-per="${recipe.nutrition.fat}">${Math.round(recipe.nutrition.fat * defaultServings)}</span><span class="nutrition-unit">g 脂肪</span></div>
                            <div class="nutrition-item"><span class="nutrition-val" data-per="${recipe.nutrition.carbs}">${Math.round(recipe.nutrition.carbs * defaultServings)}</span><span class="nutrition-unit">g 碳水</span></div>
                            <div class="nutrition-item"><span class="nutrition-val" data-per="${recipe.nutrition.sodium}">${Math.round(recipe.nutrition.sodium * defaultServings)}</span><span class="nutrition-unit">mg 钠</span></div>
                        </div>
                        <p class="nutrition-caption" data-per="${recipe.nutrition.calories}">数值为 ${defaultServings} 人份总量估算，每人约 ${recipe.nutrition.calories} 千卡，仅供参考</p>
                        ` : '<p class="nutrition-empty">暂无营养数据</p>'}

                    </div>




                </div>

            </div>

        </section>



        ${similarSection}

        <div id="dishReviews"></div>

    `;



    const similarContainer = document.getElementById('similarRecipes');

    if (similarContainer) {

        renderRecipeGrid(similarContainer, smartRecipes, { hideEmpty: true });

    }



    const detailFavBtn = document.querySelector('.detail-title-row .favorite-btn');

    bindFavoriteButton(detailFavBtn, recipe.name);



    initServingsToggle(recipe, baseServings);

    initCookingMode(recipe);

    initShareCard(recipe);

    initContributions(recipe);



    addHistory(recipe.id);

}






/* ... */

function renderContributionsList(recipeId) {

    const list = getContributions(recipeId);

    if (!list || list.length === 0) {

        return '<p class="reviews-empty">还没有人补充过该美食的经验，来写下你的经验吧</p>';

    }

    return `

        <ul class="reviews-list-items">

            ${list.map(c => `

                <li class="review-item">

                    <div class="review-header">

                        ${c.authorId ? `<a class="review-author" href="#/profile/${c.authorId}">${escapeHtml(c.author || '匿名网友')}</a>` : `<span class="review-author">${escapeHtml(c.author || '匿名网友')}</span>`}

                        <span class="review-date">${formatDate(c.date)}</span>

                    </div>

                    <p class="review-content">${escapeHtml(c.content)}</p>

                </li>

            `).join('')}

        </ul>

    `;

}



function initContributions(recipe) {

    if (!recipe) return;

    const contribListEl = document.getElementById('contribList');

    const formEl = document.getElementById('contribForm');

    if (!contribListEl || !formEl) return;



    function refresh() {

        contribListEl.innerHTML = renderContributionsList(recipe.id);

    }



    refresh();



    // ...

    initContribSyncListeners(recipe.id, refresh);



    // ...

    const submitBtn = document.getElementById('submitContrib');

    const authorInput = document.getElementById('contribAuthor');

    const contentInput = document.getElementById('contribContent');

    const syncBtn = document.getElementById('syncContribsBtn');

    const syncHint = document.getElementById('contribSyncHint');



    function updateContribSyncStatus() {

        if (!syncHint) return;

        if (cloudDB) {

            syncHint.textContent = '已开启云端同步，补充内容会尽量同步到 CloudBase 并与他人共享';

            syncHint.style.color = 'var(--color-text-muted)';

        } else {

            syncHint.textContent = '当前未连接云端，提交仅保存在本地浏览器';

            syncHint.style.color = '#d64541';

        }

        if (syncBtn) {

            syncBtn.disabled = !cloudDB;

            syncBtn.textContent = cloudDB ? '同步到云端' : '云端未启用';

        }

    }



    updateContribSyncStatus();



    // ...

    try {

        const cur = getCurrentUser();

        if (cur && authorInput) authorInput.value = cur.nickname || '';

    } catch (e) {}



    submitBtn.addEventListener('click', async () => {

        const content = (contentInput.value || '').trim();

        const author = (authorInput.value || '').trim() || '匿名网友';

        if (!content) { showToast('请填写内容后提交'); return; }

        const contribution = addContributionLocal(recipe.id, content, author);

        if (contribution) {

            showToast('发布成功');

            contentInput.value = '';

            authorInput.value = '';

            refresh();

            // ...

            if (cloudDB) {

                try {

                    await cloudAddContribution(recipe.id, contribution);

                    showToast('评价已提交，感谢分享');

                } catch (e) { /* ignore */ }

            }

        } else {

            showToast('保存失败，请稍后重试');

        }

    });



    if (syncBtn) {

        syncBtn.addEventListener('click', async () => {

            if (!cloudDB) { showToast('当前环境未连接云端数据库，请稍后重试'); return; }

            try {

                const remote = await cloudFetchContributions(recipe.id);

                const changed = mergeRemoteContributionsToLocal(recipe.id, remote);

                if (changed) {

                    showToast('同步成功，内容已保存到云端');

                    refresh();

                } else {

                    showToast('云端同步失败，已保存到本地');

                }

            } catch (e) {

                showToast('同步失败，请稍后重试');

            }

        });

    }



    stopAllContribPolling();

    if (cloudDB) startContribPolling(recipe.id);

}





/* ... */

function initServingsToggle(recipe, baseServings) {

    const card = document.querySelector('.ingredient-card');

    if (!card) return;



    const buttons = card.querySelectorAll('.servings-btn');

    const listItems = card.querySelectorAll('.ingredient-list li[data-base]');



    function applyServings(servings) {

        const ratio = servings / baseServings;

        listItems.forEach(li => {

            const baseText = li.dataset.base;

            li.textContent = scaleIngredientText(baseText, ratio);

        });

        buttons.forEach(btn => {

            const active = parseInt(btn.dataset.servings, 10) === servings;

            btn.classList.toggle('active', active);

            btn.setAttribute('aria-checked', String(active));

        });

        const nutCard = document.querySelector('.nutrition-card');
        if (nutCard) {
            nutCard.querySelectorAll('.nutrition-val[data-per]').forEach(el => {
                const per = parseFloat(el.dataset.per);
                el.textContent = Math.round(per * servings);
            });
            const nutSub = nutCard.querySelector('.nutrition-sub');
            if (nutSub) nutSub.textContent = `（${servings}人份合计）`;
            const nutCap = nutCard.querySelector('.nutrition-caption');
            if (nutCap) nutCap.textContent = `数值为 ${servings} 人份总量估算，每人约 ${parseFloat(nutCap.dataset.per)} 千卡，仅供参考`;
        }
        announceToScreenReader(`已切换为 ${servings} 人份食材用量`);

    }



    buttons.forEach(btn => {

        btn.addEventListener('click', () => {

            const servings = parseInt(btn.dataset.servings, 10);

            applyServings(servings);

        });

    });

}



/* ... */

function initCookingMode(recipe) {

    const startBtn = document.getElementById('startCookingBtn');

    if (!startBtn) return;



    startBtn.addEventListener('click', () => {

        openCookingMode(recipe);

    });

}



function openCookingMode(recipe) {

    let currentStep = 0;

    const total = recipe.steps.length;



    const modal = document.createElement('div');

    modal.className = 'cook-mode-modal';

    modal.setAttribute('role', 'dialog');

    modal.setAttribute('aria-modal', 'true');

    modal.setAttribute('aria-label', `${recipe.name} 的烹饪模式`);

    modal.innerHTML = `

        <div class="cook-mode-backdrop"></div>

        <div class="cook-mode-content">

            <div class="cook-mode-header">

                <span class="cook-mode-title">${escapeHtml(recipe.name)}</span>

                <button type="button" class="cook-mode-close" aria-label="关闭烹饪模式">关闭</button>

            </div>

            <div class="cook-mode-progress" aria-hidden="true">

                <div class="cook-mode-progress-bar" style="width: ${(1 / total) * 100}%"></div>

                <span class="cook-mode-progress-text">1 / ${total}</span>

            </div>

            <div class="cook-mode-step" tabindex="0" aria-live="polite" aria-atomic="true">

                <span class="cook-mode-step-number">1</span>

                <p class="cook-mode-step-text">${escapeHtml(recipe.steps[0])}</p>

            </div>

            <div class="cook-mode-controls">

                <button type="button" class="cook-mode-prev" disabled>上一步</button>

                <button type="button" class="cook-mode-next">下一步</button>

            </div>

            <div class="cook-mode-hint">使用左右方向键或点击按钮切换步骤，按 Esc 退出全屏模式</div>

        </div>

    `;



    document.body.appendChild(modal);

    document.body.style.overflow = 'hidden';

    modal.querySelector('.cook-mode-step').focus();



    const stepEl = modal.querySelector('.cook-mode-step');

    const numberEl = modal.querySelector('.cook-mode-step-number');

    const textEl = modal.querySelector('.cook-mode-step-text');

    const prevBtn = modal.querySelector('.cook-mode-prev');

    const nextBtn = modal.querySelector('.cook-mode-next');

    const progressBar = modal.querySelector('.cook-mode-progress-bar');

    const progressText = modal.querySelector('.cook-mode-progress-text');

    const closeBtn = modal.querySelector('.cook-mode-close');



    function updateStep(index) {

        currentStep = index;

        numberEl.textContent = index + 1;

        textEl.textContent = recipe.steps[index];

        progressBar.style.width = `${((index + 1) / total) * 100}%`;

        progressText.textContent = `${index + 1} / ${total}`;

        prevBtn.disabled = index === 0;

        if (index === total - 1) {

            nextBtn.textContent = '完成烹饪';

        } else {

            nextBtn.textContent = '下一步';

        }

        stepEl.focus();

    }



    function close() {

        modal.remove();

        document.body.style.overflow = '';

    }



    function next() {

        if (currentStep < total - 1) {

            updateStep(currentStep + 1);

        } else {

            showToast('烹饪完成！快去品尝你的手艺吧');

            close();

        }

    }



    function prev() {

        if (currentStep > 0) {

            updateStep(currentStep - 1);

        }

    }



    nextBtn.addEventListener('click', next);

    prevBtn.addEventListener('click', prev);

    closeBtn.addEventListener('click', close);



    modal.addEventListener('click', (e) => {

        if (e.target.classList.contains('cook-mode-backdrop') || e.target.classList.contains('cook-mode-modal')) {

            close();

        } else if (e.target.classList.contains('cook-mode-content')) {

            const rect = e.target.getBoundingClientRect();

            const x = e.clientX - rect.left;

            if (x < rect.width * 0.35) {

                prev();

            } else if (x > rect.width * 0.65) {

                next();

            }

        }

    });



    modal.addEventListener('keydown', (e) => {

        if (e.key === 'ArrowRight') {

            e.preventDefault();

            next();

        } else if (e.key === 'ArrowLeft') {

            e.preventDefault();

            prev();

        } else if (e.key === 'Escape') {

            e.preventDefault();

            close();

        } else if (e.key === 'Tab') {

            e.preventDefault();

            const focusables = Array.from(modal.querySelectorAll('button, [tabindex="0"]'))

                .filter(el => el.tabIndex >= 0);

            const current = document.activeElement;

            let idx = focusables.indexOf(current);

            if (idx === -1) idx = 0;

            idx = e.shiftKey

                ? (idx - 1 + focusables.length) % focusables.length

                : (idx + 1) % focusables.length;

            focusables[idx].focus();

        }

    });



    // ...

    let touchStartX = 0;

    modal.addEventListener('touchstart', (e) => {

        touchStartX = e.touches[0].clientX;

    }, { passive: true });

    modal.addEventListener('touchend', (e) => {

        const touchEndX = e.changedTouches[0].clientX;

        const diff = touchEndX - touchStartX;

        if (Math.abs(diff) > 50) {

            if (diff < 0) next();

            else prev();

        }

    }, { passive: true });

}



/* ... */

function initShareCard(recipe) {

    const shareBtn = document.getElementById('shareRecipeBtn');

    if (!shareBtn) return;



    shareBtn.addEventListener('click', () => {

        openShareCardModal(recipe);

    });

}



function openShareCardModal(recipe) {

    const url = `${window.location.origin}${window.location.pathname}#/detail/${recipe.id}`;

    const modal = document.createElement('div');

    modal.className = 'share-card-modal';

    modal.setAttribute('role', 'dialog');

    modal.setAttribute('aria-modal', 'true');

    modal.setAttribute('aria-label', '生成分享卡片');

    modal.innerHTML = `

        <div class="share-card-backdrop"></div>

        <div class="share-card-content">

            <div class="share-card-header">

                <h3>生成分享卡片</h3>

                <button type="button" class="share-card-close" aria-label="关闭">关闭</button>

            </div>

            <div class="share-card-preview">

                <canvas id="shareCardCanvas" width="600" height="800" aria-label="${recipe.name} 美食分享卡片"></canvas>

            </div>

            <div class="share-card-actions">

                <button type="button" class="btn-primary" id="downloadShareCard">下载分享卡</button>

                <button type="button" class="btn-secondary" id="copyRecipeLink">复制链接</button>

            </div>

        </div>

    `;



    document.body.appendChild(modal);

    document.body.style.overflow = 'hidden';



    const canvas = modal.querySelector('#shareCardCanvas');

    drawShareCard(canvas, recipe).catch(() => {

        // ...

        drawFallbackShareCard(canvas, recipe);

    });



    modal.querySelector('.share-card-close').addEventListener('click', close);

    modal.querySelector('.share-card-backdrop').addEventListener('click', close);

    modal.addEventListener('keydown', (e) => {

        if (e.key === 'Escape') close();

    });



    modal.querySelector('#downloadShareCard').addEventListener('click', () => {

        const link = document.createElement('a');

        link.download = `${recipe.name}_味你而来.png`;

        link.href = canvas.toDataURL('image/png');

        link.click();

        showToast('海报已生成');

    });



    modal.querySelector('#copyRecipeLink').addEventListener('click', () => {

        copyToClipboard(url).then(() => showToast('链接已复制')).catch(() => showToast('复制失败，请手动复制'));

    });



    function close() {

        modal.remove();

        document.body.style.overflow = '';

    }

}



async function drawShareCard(canvas, recipe) {

    const ctx = canvas.getContext('2d');

    const width = canvas.width;

    const height = canvas.height;



    // ...

    const gradient = ctx.createLinearGradient(0, 0, width, height);

    gradient.addColorStop(0, '#fffaf5');

    gradient.addColorStop(0.45, '#fff0e4');

    gradient.addColorStop(1, '#ffe4d4');

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, width, height);



    // ...

    ctx.fillStyle = 'rgba(230, 106, 44, 0.08)';

    ctx.beginPath();

    ctx.arc(width - 80, 120, 140, 0, Math.PI * 2);

    ctx.fill();

    ctx.fillStyle = 'rgba(245, 166, 35, 0.10)';

    ctx.beginPath();

    ctx.arc(-40, height - 100, 180, 0, Math.PI * 2);

    ctx.fill();



    // ...

    ctx.fillStyle = '#e66a2c';

    ctx.font = 'bold 26px system-ui, -apple-system, sans-serif';

    ctx.textAlign = 'center';

    ctx.fillText('味你而来', width / 2, 64);

    ctx.fillStyle = '#8d8279';

    ctx.font = '16px system-ui, -apple-system, sans-serif';

    ctx.fillText('WEI NI ER LAI · 味你而来', width / 2, 92);



    // ...

    const imgY = 120;

    const imgSize = 360;

    const imgX = (width - imgSize) / 2;



    ctx.save();

    ctx.beginPath();

    ctx.roundRect(imgX, imgY, imgSize, imgSize, 24);

    ctx.clip();



    try {

        await drawRecipeImage(ctx, recipe.image, imgX, imgY, imgSize, imgSize);

    } catch (e) {

        // ...

        ctx.fillStyle = '#f5f0eb';

        ctx.fillRect(imgX, imgY, imgSize, imgSize);

        ctx.fillStyle = '#e66a2c';

        ctx.font = 'bold 120px system-ui, -apple-system, sans-serif';

        ctx.textAlign = 'center';

        ctx.textBaseline = 'middle';

        ctx.fillText(recipe.name.slice(0, 1), imgX + imgSize / 2, imgY + imgSize / 2);

    }

    ctx.restore();



    // ...

    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = '#2c2a28';

    ctx.font = 'bold 36px system-ui, -apple-system, sans-serif';

    ctx.textAlign = 'center';

    ctx.fillText(recipe.name, width / 2, imgY + imgSize + 56);



    // ...

    const tag1 = getCuisineName(recipe.cuisine);

    const tag2 = getTasteName(recipe.taste);

    const tagY = imgY + imgSize + 96;

    drawTag(ctx, tag1, width / 2 - 80, tagY, '#e66a2c');

    drawTag(ctx, tag2, width / 2 + 80, tagY, '#f5a623');



    // ...

    ctx.fillStyle = '#5a534d';

    ctx.font = '18px system-ui, -apple-system, sans-serif';

    ctx.textAlign = 'center';

    const desc = truncateText(ctx, recipe.description, 520);

    ctx.fillText(desc, width / 2, tagY + 56);



    // ...

    ctx.fillStyle = '#e66a2c';

    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';

    ctx.fillText(`🔥 总浏览 ${getRecipeViewCount(recipe.id)}`, width / 2, tagY + 106);



    // ...

    ctx.fillStyle = '#8d8279';

    ctx.font = '14px system-ui, -apple-system, sans-serif';

    ctx.fillText('长按识别二维码或扫码访问完整美食', width / 2, height - 90);

    ctx.fillStyle = '#2c2a28';

    ctx.font = '16px system-ui, -apple-system, sans-serif';

    ctx.fillText(url, width / 2, height - 64);

}



function drawFallbackShareCard(canvas, recipe) {

    drawShareCard(canvas, recipe).catch(() => {});

}



function drawTag(ctx, text, x, y, color) {

    ctx.save();

    ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';

    const paddingX = 16;

    const paddingY = 8;

    const metrics = ctx.measureText(text);

    const w = metrics.width + paddingX * 2;

    const h = 30;

    ctx.fillStyle = color + '15';

    ctx.strokeStyle = color;

    ctx.lineWidth = 1.5;

    ctx.beginPath();

    ctx.roundRect(x - w / 2, y - h / 2, w, h, 15);

    ctx.fill();

    ctx.stroke();

    ctx.fillStyle = color;

    ctx.textAlign = 'center';

    ctx.textBaseline = 'middle';

    ctx.fillText(text, x, y + 1);

    ctx.restore();

}



function truncateText(ctx, text, maxWidth) {

    let result = text;

    while (ctx.measureText(result + '…').width > maxWidth && result.length > 0) {

        result = result.slice(0, -1);

    }

    if (result.length < text.length) result += '…';

    return result;

}



function drawRecipeImage(ctx, src, x, y, w, h) {

    return new Promise((resolve, reject) => {

        const img = new Image();

        img.crossOrigin = 'anonymous';

        img.onload = () => {

            ctx.drawImage(img, x, y, w, h);

            resolve();

        };

        img.onerror = () => {

            if (src !== 'images/placeholder.png') {

                img.onerror = reject;

                img.src = 'images/placeholder.png';

            } else {

                reject(new Error('Image load failed: ' + src));

            }

        };

        img.src = src;

    });

}



/* ... */

function renderCollect() {

    const app = document.getElementById('app');

    const favorites = getFavorites();

    const favoriteRecipes = recipeData.filter(r => favorites.includes(r.id));



    app.innerHTML = `

        <section class="page-header collect-header">

            <div class="container">

                <h1>我的收藏</h1>

                <p>${favoriteRecipes.length > 0 ? `已收藏 ${favoriteRecipes.length} 道心仪菜谱，随时开启美味之旅` : '收藏你喜欢的美食，打造专属美食清单'}</p>

            </div>

        </section>



        <section class="section list-section">

            <div class="container">

                <div class="recipe-grid" id="collectGrid"></div>

            </div>

        </section>

    `;



    const grid = document.getElementById('collectGrid');

    if (favoriteRecipes.length === 0) {

        grid.innerHTML = `

            <div class="empty-state collect-empty">

                <div class="empty-icon">暂无收藏</div>

                <h3>你还没有收藏美食</h3>

                <p>快去挑选喜欢的美食吧</p>

                <div class="empty-actions">

                    <button type="button" class="btn-random" id="collectRandomBtn">🎲 随机推荐一道菜谱</button>

                    <a href="#/list" class="btn btn-secondary">去菜谱大全</a>

                </div>

            </div>

        `;

        const randomBtn = document.getElementById('collectRandomBtn');

        if (randomBtn) {

            randomBtn.addEventListener('click', jumpToRandomRecipe);

        }

    } else {

        favoriteRecipes.forEach((recipe, index) => {

            const card = createRecipeCard(recipe);

            card.style.animationDelay = `${index * 0.05}s`;

            const favBtn = card.querySelector('.favorite-btn');

            bindFavoriteButton(favBtn, recipe.name, () => {

                card.classList.add('removing');

                card.addEventListener('transitionend', () => {

                    card.remove();

                    if (grid.querySelectorAll('.recipe-card').length === 0) {

                        renderCollect();

                    }

                }, { once: true });

            });

            grid.appendChild(card);

        });

        initImageFadeIn();

    }

}



/* ... */

function setMetaDescription(description) {

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {

        meta = document.createElement('meta');

        meta.name = 'description';

        document.head.appendChild(meta);

    }

    meta.content = description;

}



function updateSEO(recipe) {

    const baseTitle = '味你而来';

    const baseDesc = '味你而来汇聚粤菜、川菜、湘菜、琼菜等经典中餐及全球风味美食食谱，让美食更近一步';



        if (recipe) {

        document.title = `${recipe.name} - ${getCuisineName(recipe.cuisine)}${getTasteName(recipe.taste)} - ${baseTitle}`;

        setMetaDescription(`${recipe.description} 查看${recipe.name}的详细做法、食材清单与烹饪技巧。这是一道${getCuisineName(recipe.cuisine)}${getTasteName(recipe.taste)}经典家常菜谱。`);
    } else {

        const { path } = parseHash();

        if (path === '/list') {

            document.title = `美食大全 - ${baseTitle}`;

            setMetaDescription('按菜系、口味、难度、时长自由筛选，发现适合你的美食菜谱');

        } else if (path === '/collect') {

            document.title = `我的收藏 - ${baseTitle}`;

            setMetaDescription('查看你在味你而来收藏的美食菜谱，随时回味心仪美味');

        } else {

            document.title = `${baseTitle} - 发现经典中餐与全球美食食谱`;

            setMetaDescription(baseDesc);

        }

    }

}



/* ... */

function renderCurrentRoute() {

    const { path } = parseHash();

    const app = document.getElementById('app');



    app.classList.add('page-transition');



    requestAnimationFrame(() => {

        const doRender = () => {

            closeMobileMenu();

            window.scrollTo({ top: 0 });



            if (path === '/home' || path === '/') {

                renderHome();

            } else if (path === '/list') {

                renderList();

            } else if (path.startsWith('/detail/')) {

                renderDetail();

            } else if (path === '/collect') {

                renderCollect();

            } else if (path === '/pantry') {

                renderPantry();

            } else if (path === '/profile') {

                renderProfile();

            } else if (path.startsWith('/profile/')) {

                renderPublicProfile(path.split('/').pop());

            } else if (path === '/community') {

                if (window.CommunityApp) window.CommunityApp.renderCommunity(app);
                else app.innerHTML = '<div class="container"><div class="detail-card"><h2>社区模块加载中…</h2></div></div>';

            } else if (path.startsWith('/post/')) {

                if (window.CommunityApp) window.CommunityApp.renderPostDetail(app, path.split('/').pop());
                else app.innerHTML = '<div class="container"><div class="detail-card"><h2>社区模块加载中…</h2></div></div>';

            } else {

                renderHome();

            }



            updateActiveNav();

            initMobileMenu();

            initSearch();

            initBackToTop();

            initImageFadeIn();



            const detailId = path.startsWith('/detail/') ? path.split('/').pop() : null;

            const recipe = detailId ? getRecipeById(detailId) : null;

            updateSEO(recipe);

            if (recipe && window.CommunityApp) {
                window.CommunityApp.mountDishReviews(app, recipe.name, recipe.id);
            }



            requestAnimationFrame(() => {

                app.classList.remove('page-transition');

            });

        };



        const styles = window.getComputedStyle(app);

        const hasTransition = parseFloat(styles.transitionDuration) > 0;

        if (hasTransition) {

            setTimeout(doRender, 250);

        } else {

            doRender();

        }

    });

}



/* ... */

function escapeRegExp(string) {

    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

}



function highlightSearch(text, keyword) {

    if (!keyword) return escapeHtml(text);

    const lowerText = text.toLowerCase();

    const lowerKeyword = keyword.toLowerCase();

    const index = lowerText.indexOf(lowerKeyword);

    if (index === -1) return escapeHtml(text);

    const before = escapeHtml(text.slice(0, index));

    const match = escapeHtml(text.slice(index, index + keyword.length));

    const after = escapeHtml(text.slice(index + keyword.length));

    return `${before}<mark>${match}</mark>${after}`;

}



function initSearch() {

    const form = document.getElementById('headerSearch');

    if (!form || form.dataset.inited) return;

    form.dataset.inited = 'true';



    const input = form.querySelector('input');

    const suggestionsBox = document.getElementById('searchSuggestions');

    if (!suggestionsBox) return;



    let activeIndex = -1;



    function setExpanded(expanded) {

        input.setAttribute('aria-expanded', String(expanded));

    }



    function getSuggestionItems() {

        return Array.from(suggestionsBox.querySelectorAll('.search-suggestion-item'));

    }



    function updateActiveItem(index) {

        const items = getSuggestionItems();

        items.forEach((item, i) => {

            item.classList.toggle('active', i === index);

            item.setAttribute('aria-selected', String(i === index));

            if (i === index) {

                item.setAttribute('id', `search-suggestion-${index}`);

                input.setAttribute('aria-activedescendant', item.id);

            }

        });

        activeIndex = index;

    }



    function clearSuggestions() {

        suggestionsBox.innerHTML = '';

        suggestionsBox.classList.remove('open');

        setExpanded(false);

        activeIndex = -1;

        input.removeAttribute('aria-activedescendant');

    }



    function updateSuggestions(keyword) {

        const term = keyword.trim().toLowerCase();

        activeIndex = -1;



        if (!term) {

            clearSuggestions();

            return;

        }



        const matches = recipeData.filter(r => {

            const text = [

                r.name,

                ...(r.ingredients.main || []),

                ...(r.ingredients.auxiliary || []),

                ...(r.ingredients.seasoning || [])

            ].join(' ').toLowerCase();

            return text.includes(term);

        }).slice(0, 6);



        if (matches.length === 0) {

            clearSuggestions();

            return;

        }



        suggestionsBox.innerHTML = matches.map((r, i) => `

            <a href="#/detail/${r.id}" class="search-suggestion-item" role="option" tabindex="-1" aria-selected="false" id="search-suggestion-${i}">

                <span class="suggestion-name">${highlightSearch(r.name, keyword)}</span>

                <span class="suggestion-cuisine">${getCuisineName(r.cuisine)}</span>

            </a>

        `).join('');

        suggestionsBox.classList.add('open');

        setExpanded(true);

        updateActiveItem(0);

    }



    function activateSuggestion(item) {

        if (!item) return;

        const href = item.getAttribute('href');

        const match = href.match(/\/detail\/([^/]+)$/);

        if (match) recordSearchClick(match[1]);

        navigateTo(href);

        input.value = '';

        clearSuggestions();

    }



    input.addEventListener('input', () => updateSuggestions(input.value));

    input.addEventListener('focus', () => updateSuggestions(input.value));



    input.addEventListener('blur', () => {

        setTimeout(() => {

            if (!suggestionsBox.matches(':hover')) {

                clearSuggestions();

            }

        }, 150);

    });



    input.addEventListener('keydown', (e) => {

        const items = getSuggestionItems();

        if (!items.length) return;



        if (e.key === 'ArrowDown') {

            e.preventDefault();

            const next = activeIndex + 1 < items.length ? activeIndex + 1 : 0;

            updateActiveItem(next);

        } else if (e.key === 'ArrowUp') {

            e.preventDefault();

            const prev = activeIndex > 0 ? activeIndex - 1 : items.length - 1;

            updateActiveItem(prev);

        } else if (e.key === 'Enter') {

            e.preventDefault();

            if (activeIndex >= 0 && activeIndex < items.length) {

                activateSuggestion(items[activeIndex]);

            } else {

                const keyword = input.value.trim();

                if (keyword) {

                    navigateTo(`#/list?search=${encodeURIComponent(keyword)}`);

                    clearSuggestions();

                }

            }

        } else if (e.key === 'Escape') {

            clearSuggestions();

            input.blur();

        }

    });



    suggestionsBox.addEventListener('mousedown', (e) => {

        const item = e.target.closest('.search-suggestion-item');

        if (item) {

            e.preventDefault();

            activateSuggestion(item);

        }

    });



    document.addEventListener('click', (e) => {

        if (!form.contains(e.target)) {

            clearSuggestions();

        }

    });



    form.addEventListener('submit', (e) => {

        e.preventDefault();

        const keyword = input.value.trim();

        if (keyword) {

            navigateTo(`#/list?search=${encodeURIComponent(keyword)}`);

            clearSuggestions();

        }

    });



    setExpanded(false);

}



/* ... */

function closeMobileMenu() {

    const toggle = document.getElementById('menuToggle');

    const nav = document.getElementById('mainNav');

    if (toggle) toggle.classList.remove('active');

    if (nav) nav.classList.remove('open');

}



function initMobileMenu() {

    const toggle = document.getElementById('menuToggle');

    const nav = document.getElementById('mainNav');

    if (!toggle || !nav || toggle.dataset.inited) return;

    toggle.dataset.inited = 'true';



    toggle.addEventListener('click', () => {

        toggle.classList.toggle('active');

        nav.classList.toggle('open');

    });



    nav.querySelectorAll('.nav-link').forEach(link => {

        link.addEventListener('click', () => {

            toggle.classList.remove('active');

            nav.classList.remove('open');

        });

    });

}



/* ... */

function initImageFadeIn() {

    document.querySelectorAll('.recipe-card .recipe-image img, .carousel-visual img, .detail-hero-image img, .history-image img').forEach(img => {

        if (img.dataset.fadeInited) return;

        img.dataset.fadeInited = 'true';



        const skeletonWrap = img.closest('.recipe-image, .carousel-visual, .detail-hero-image, .history-image') || img.parentElement;

        const skeleton = skeletonWrap ? skeletonWrap.querySelector('.image-skeleton') : null;

        const markLoaded = () => {

            img.classList.add('loaded');

            if (skeleton) skeleton.classList.add('loaded');

        };

        const markError = () => {

            img.classList.remove('loaded');

            if (skeleton) skeleton.classList.add('loaded');

        };



        img.addEventListener('load', markLoaded, { once: true });

        img.addEventListener('error', markError, { once: true });



        if (img.complete) {

            if (img.naturalWidth > 0) {

                markLoaded();

            } else {

                markError();

            }

        }

    });

}



/* ... */

function initBackToTop() {

    const btn = document.getElementById('backToTop');

    if (!btn || btn.dataset.inited) return;

    btn.dataset.inited = 'true';



    window.addEventListener('scroll', () => {

        btn.classList.toggle('visible', window.scrollY > 300);

    });



    btn.addEventListener('click', () => {

        window.scrollTo({ top: 0, behavior: 'smooth' });

    });

}



/* ... */

/* ... 冰箱觅食：根据已有食材推荐可做的菜并附做法 ... */

function renderPantry() {

    const app = document.getElementById('app');
    if (!app) return;

    // 从食材字符串提取基础名称（去掉分量）
    const baseIngredient = (raw) => {
        const s = String(raw || '').trim();
        if (!s) return '';
        return (s.split(/\s+/)[0]) || s;
    };

    // 食材分类与 emoji 映射（全部使用 Unicode emoji，无 AI 生成水印）
    const ING_EXACT = {
            '三文鱼': ['seafood','🍣'], '三黄鸡': ['meat','🍗'], '东山羊肉': ['meat','🍖'], '丝苗米': ['staple','🍚'],
            '中筋面粉': ['common','🥣'], '九层塔': ['veg','🌿'], '乳鸽': ['meat','🐦'], '五花肉': ['meat','🥓'],
            '五花肉末': ['meat','🥩'], '五香粉': ['common','🫙'], '仔鸡': ['meat','🍗'], '光鸭': ['meat','🦆'],
            '八角': ['common','⭐'], '冬阴功酱': ['common','🥫'], '冰块': ['common','🧊'], '冰糖': ['common','🍬'],
            '凯撒酱': ['common','🥫'], '剁椒': ['veg','🌶️'], '午餐肉': ['meat','🥓'], '南姜': ['veg','🫚'],
            '叉烧肉': ['meat','🍖'], '叉烧酱': ['common','🥫'], '可乐': ['common','🥤'], '味噌': ['common','🥫'],
            '味淋': ['common','🍶'], '和乐蟹': ['seafood','🦀'], '咖喱块': ['common','🍛'], '啤酒': ['common','🍺'],
            '四季豆': ['veg','🫛'], '土豆': ['veg','🥔'], '培根碎': ['meat','🥓'], '填鸭': ['meat','🦆'],
            '外婆菜': ['veg','🥫'], '大白菜心': ['veg','🥬'], '大葱': ['veg','🧅'], '大蒜': ['veg','🧄'],
            '大虾': ['seafood','🦐'], '大鱼头': ['seafood','🐟'], '姜': ['veg','🫚'], '姜丝': ['veg','🥗'],
            '姜末': ['veg','🥗'], '姜片': ['veg','🥗'], '姜葱油蘸料': ['common','🥣'], '姜葱蘸料': ['common','🥣'],
            '嫩豆腐': ['eggs','🧊'], '寿司米': ['staple','🍚'], '寿司醋': ['veg','🥗'], '小米辣': ['veg','🌶️'],
            '小葱': ['veg','🧅'], '小龙虾': ['seafood','🦞'], '帕玛森芝士': ['eggs','🧀'], '干木耳': ['mushroom','🍄'],
            '干贝': ['seafood','🦪'], '干辣椒': ['common','🌶️'], '年糕': ['staple','🍡'], '彩椒': ['veg','🫑'],
            '意大利面': ['staple','🍝'], '抱罗粉': ['common','🥣'], '拉面': ['staple','🍜'], '排骨': ['meat','🍖'],
            '文昌鸡': ['meat','🍗'], '料酒': ['common','🍶'], '方便面': ['staple','🍜'], '春笋': ['veg','🎋'],
            '木耳': ['mushroom','🍄'], '木鱼花': ['veg','🌿'], '松子': ['common','🌰'], '枸杞': ['veg','🫐'],
            '柠檬叶': ['fruit','🍋'], '柠檬汁': ['common','🧃'], '桂鱼': ['seafood','🐟'], '椰奶': ['fruit','🥥'],
            '椰子': ['fruit','🥥'], '椰浆': ['fruit','🥥'], '橄榄油': ['common','🫒'], '毛豆腐': ['eggs','🥚'],
            '水发海参': ['seafood','🫧'], '水淀粉': ['common','🌾'], '沙茶酱': ['common','🥫'], '河粉': ['staple','🍜'],
            '油面': ['staple','🍜'], '泡椒': ['veg','🌶️'], '泡菜': ['common','🥬'], '洋葱': ['veg','🧅'],
            '洋葱丁': ['veg','🧅'], '洋葱丝': ['veg','🧅'], '海南粉': ['common','🥣'], '海参': ['seafood','🫧'],
            '海苔': ['veg','🍙'], '海蛎': ['seafood','🦪'], '淀粉': ['common','🌾'], '溏心蛋': ['eggs','🥚'],
            '澄粉': ['common','🥣'], '火腿': ['meat','🍖'], '火腿丁': ['meat','🍖'], '火腿丝': ['meat','🍖'],
            '火腿片': ['meat','🍖'], '火锅底料': ['common','🍲'], '炸腐竹': ['eggs','🥚'], '炸面皮': ['staple','🫓'],
            '牛奶': ['eggs','🥛'], '牛油果': ['fruit','🥑'], '牛肉': ['meat','🥩'], '牛肉干': ['meat','🍖'],
            '牛肉末': ['meat','🥩'], '牛肉片': ['meat','🥩'], '牛肚': ['meat','🍖'], '牛腱': ['meat','🍖'],
            '牛舌': ['meat','👅'], '牛里脊': ['meat','🥩'], '猪大肠': ['meat','🍖'], '猪梅头肉': ['meat','🥩'],
            '猪油': ['common','🫒'], '猪网油': ['common','🫒'], '猪肉': ['meat','🥩'], '猪肉末': ['meat','🥩'],
            '猪肉馅': ['meat','🥩'], '猪肋排': ['meat','🍖'], '猪肥膘': ['meat','🥓'], '猪里脊': ['meat','🥩'],
            '猪骨': ['meat','🍖'], '玉米粒': ['veg','🌽'], '甜辣酱': ['common','🥫'], '甜酱油': ['common','🫒'],
            '甜面酱': ['common','🥫'], '生抽': ['common','🍾'], '生粉': ['common','🌾'], '番茄': ['veg','🍅'],
            '番茄片': ['veg','🍅'], '番茄酱': ['common','🥫'], '番鸭': ['meat','🦆'], '白糖': ['common','🍬'],
            '白胡椒粉': ['common','🫙'], '白芝麻': ['common','⚪'], '白菜': ['veg','🥬'], '白菜叶': ['veg','🥬'],
            '白葡萄酒': ['common','🍶'], '白醋': ['common','🍾'], '盐': ['common','🧂'], '碱水面': ['staple','🍜'],
            '福州鱼丸': ['meat','🍡'], '竹升面': ['staple','🍜'], '笋丁': ['veg','🎋'], '笋丝': ['veg','🎋'],
            '笋干': ['veg','🎋'], '第戎芥末': ['common','🟡'], '米线': ['staple','🍜'], '米饭': ['staple','🍚'],
            '粉丝': ['staple','🍜'], '糖': ['common','🍬'], '糯米': ['staple','🍚'], '红枣': ['veg','🍒'],
            '红椒': ['veg','🌶️'], '红椒丝': ['veg','🌶️'], '红烧肉': ['meat','🍖'], '红薯粉': ['staple','🌾'],
            '红豆': ['eggs','🫘'], '绿豆': ['eggs','🫘'], '绿豆芽': ['veg','🌱'], '绿豆面浆': ['staple','🍚'],
            '罗勒': ['veg','🌿'], '罗望子酱': ['common','🥫'], '罗马生菜': ['veg','🥗'], '老抽': ['common','🍾'],
            '老椰子': ['fruit','🥥'], '老母鸡': ['meat','🍗'], '肉片': ['meat','🥩'], '肉皮冻': ['meat','🥩'],
            '胡椒粉': ['common','🫙'], '胡萝卜': ['veg','🥕'], '胡萝卜丁': ['veg','🥕'], '胡萝卜丝': ['veg','🥕'],
            '腊肉': ['meat','🥓'], '腊肠': ['meat','🌭'], '腊鸡腿': ['meat','🍗'], '臭鳜鱼': ['seafood','🐟'],
            '芝士': ['eggs','🧀'], '芝麻': ['common','🌾'], '芝麻油': ['common','🍾'], '芝麻酱': ['common','🥫'],
            '芥末': ['common','🟡'], '花椒': ['common','🌿'], '花椒粉': ['common','🌿'], '花生': ['common','🥜'],
            '花生碎': ['common','🥜'], '花生米': ['common','🥜'], '花生酱': ['common','🥫'], '花菇': ['mushroom','🍄'],
            '花雕酒': ['common','🍶'], '茄子': ['veg','🍆'], '草菇': ['mushroom','🍄'], '草鱼': ['seafood','🐟'],
            '荷叶': ['veg','🍃'], '荸荠': ['veg','🌰'], '莴笋': ['veg','🥬'], '菠菜': ['veg','🥬'],
            '菠萝': ['fruit','🍍'], '菲力牛排': ['meat','🥩'], '萝卜干': ['veg','🥕'], '葡萄干': ['fruit','🍇'],
            '葱': ['veg','🧅'], '葱丝': ['veg','🥗'], '葱姜': ['veg','🥗'], '葱姜蒜': ['veg','🥗'],
            '葱段': ['veg','🥗'], '葱花': ['veg','🌿'], '蒜': ['veg','🧄'], '蒜末': ['veg','🥗'],
            '蒜苗': ['veg','🧄'], '蒲菜': ['veg','🥗'], '薄脆': ['common','🥠'], '薄饼': ['staple','🫓'],
            '薏米': ['staple','🍚'], '藏红花': ['veg','🌸'], '蘑菇': ['mushroom','🍄'], '蘸料：姜末': ['common','🥣'],
            '虾': ['seafood','🦐'], '虾仁': ['seafood','🍤'], '虾米': ['seafood','🦐'], '虾酱': ['seafood','🥫'],
            '蚝油': ['common','🦪'], '蛋清': ['eggs','🥚'], '蛋饺': ['eggs','🥟'], '蛋黄': ['eggs','🥚'],
            '蜂蜜': ['common','🍯'], '螺蛳汤料': ['common','🍲'], '螺蛳粉': ['common','🥣'], '蟹粉': ['common','🦀'],
            '裙带菜': ['veg','🥗'], '西兰花': ['veg','🥦'], '西冷牛排': ['meat','🥩'], '西班牙短米': ['staple','🍚'],
            '西瓜丁': ['fruit','🍉'], '西米': ['staple','🍚'], '豆瓣酱': ['common','🥫'], '豆腐': ['eggs','🧊'],
            '豆腐泡': ['eggs','🧊'], '豆腐皮': ['eggs','🧊'], '豆芽': ['veg','🌱'], '豆豉': ['eggs','🫘'],
            '豌豆': ['veg','🫛'], '辣椒油': ['common','🌶️'], '辣椒酱': ['common','🥫'], '迷迭香': ['common','🌿'],
            '郫县豆瓣': ['veg','🥗'], '酥皮': ['staple','🥐'], '酵母': ['common','🧂'], '酸笋': ['veg','🎋'],
            '酸菜': ['veg','🥬'], '酸豆角': ['veg','🫛'], '醋': ['common','🍾'], '长茄子': ['veg','🍆'],
            '隔夜米饭': ['staple','🍚'], '青口贝': ['seafood','🦪'], '青柠': ['fruit','🍋'], '青椒': ['veg','🫑'],
            '青红椒': ['veg','🫑'], '青菜': ['veg','🥬'], '青蒜': ['veg','🧄'], '青豆': ['eggs','🫘'],
            '青辣椒': ['veg','🥗'], '面包丁': ['staple','🍞'], '面粉': ['staple','🌾'], '面线': ['staple','🍜'],
            '韩式泡菜': ['common','🥬'], '韩式辣酱': ['common','🥫'], '韭菜': ['veg','🌿'], '韭黄': ['veg','🌿'],
            '食用油': ['common','🛢️'], '香叶': ['common','🍃'], '香油': ['common','🍾'], '香肠': ['meat','🌭'],
            '香茅': ['veg','🌾'], '香菇': ['mushroom','🍄'], '香菇丝': ['mushroom','🍄'], '香菇片': ['mushroom','🍄'],
            '香菜': ['veg','🌿'], '香醋': ['common','🍾'], '马蹄': ['veg','🌰'], '高汤': ['common','🍲'],
            '鱼片': ['seafood','🐟'], '鱼露': ['common','🐟'], '鱿鱼圈': ['seafood','🦑'], '鲈鱼': ['seafood','🐟'],
            '鲍鱼': ['seafood','🐚'], '鲜虾': ['seafood','🦐'], '鲜虾云吞': ['seafood','🦐'], '鲤鱼': ['seafood','🐟'],
            '鳜鱼': ['seafood','🐟'], '鸡翅中': ['meat','🍗'], '鸡胸肉': ['meat','🍗'], '鸡胸肉片': ['meat','🍗'],
            '鸡腿': ['meat','🍗'], '鸡腿肉': ['meat','🍗'], '鸡蛋': ['eggs','🥚'], '鸭腿': ['meat','🦆'],
            '鸭血': ['meat','🩸'], '鸽蛋': ['eggs','🥚'], '鹌鹑蛋': ['eggs','🥚'], '麻鸭': ['meat','🦆'],
            '黄油': ['eggs','🧈'], '黄瓜': ['veg','🥒'], '黄瓜丝': ['veg','🥒'], '黄瓜条': ['veg','🥒'],
            '黄瓜片': ['veg','🥒'], '黄花菜': ['veg','🥗'], '黄豆芽': ['veg','🌱'], '黄酒': ['common','🍶'],
            '黑胡椒': ['common','🫙'], '黑芝麻': ['common','⚫'], '龙井茶叶': ['veg','🍵'], '带鱼': ['seafood','🐟'], '梅干菜': ['veg','🥬'],
    };
    const getIngredientMeta = (name) => {
        if (ING_EXACT[name]) return { cat: ING_EXACT[name][0], emoji: ING_EXACT[name][1] };
        // 去掉形态后缀再查一次（白菜叶→白菜、番茄片→番茄）
        const stripped = name.replace(/[叶片丝丁末块段粒瓣花蓉泥条籽仁]/g, '');
        if (stripped && stripped !== name && ING_EXACT[stripped]) return { cat: ING_EXACT[stripped][0], emoji: ING_EXACT[stripped][1] };
        if (/酱$/.test(name)) return { cat: 'common', emoji: '🥫' };
        if (/(酒|酿)$/.test(name)) return { cat: 'common', emoji: '🍶' };
        if (/(糖|蜜)$/.test(name)) return { cat: 'common', emoji: '🍬' };
        if (/盐$/.test(name)) return { cat: 'common', emoji: '🧂' };
        if (/油$/.test(name)) return { cat: 'common', emoji: '🫒' };
        if (/(茶)$/.test(name)) return { cat: 'common', emoji: '🍵' };
        if (/(汤|羹)$/.test(name)) return { cat: 'common', emoji: '🍲' };
        if (/(汁|露)$/.test(name)) return { cat: 'common', emoji: '🧃' };
        if (/(水|冰)$/.test(name)) return { cat: 'common', emoji: '💧' };
        if (/鱼/.test(name)) return { cat: 'seafood', emoji: '🐟' };
        if (/虾/.test(name)) return { cat: 'seafood', emoji: '🦐' };
        if (/蟹/.test(name)) return { cat: 'seafood', emoji: '🦀' };
        if (/贝|蛤|蛏|蚝|鲍|瑶柱/.test(name)) return { cat: 'seafood', emoji: '🦪' };
        if (/鱿|墨鱼|章鱼|八爪/.test(name)) return { cat: 'seafood', emoji: '🦑' };
        if (/海参|海蜇/.test(name)) return { cat: 'seafood', emoji: '🫧' };
        if (/鸡/.test(name)) return { cat: 'meat', emoji: '🍗' };
        if (/鸭|鹅/.test(name)) return { cat: 'meat', emoji: '🦆' };
        if (/羊/.test(name)) return { cat: 'meat', emoji: '🍖' };
        if (/猪|牛|肉|排|蹄|腊|火腿|培根|香肠/.test(name)) return { cat: 'meat', emoji: '🥩' };
        if (/蛋|奶|芝士|奶酪|豆腐|豆干|豆皮|豆泡|腐|百叶|千张|豆浆|豆花/.test(name)) return { cat: 'eggs', emoji: '🥚' };
        if (/菇|菌|木耳|银耳/.test(name)) return { cat: 'mushroom', emoji: '🍄' };
        if (/米|饭|面|粉|馒头|包子|饼|面包|年糕|凉皮/.test(name)) return { cat: 'staple', emoji: '🍚' };
        if (/果|瓜|莓|桃|梨|葡萄|橙|橘|柚|柿|荔|枣/.test(name)) return { cat: 'fruit', emoji: '🍎' };
        return { cat: 'veg', emoji: '🥗' };
    };

    const CATS = [
        { key: 'common', label: '常用', icon: '⭐' },
        { key: 'veg', label: '蔬菜', icon: '🥬' },
        { key: 'meat', label: '肉类', icon: '🥩' },
        { key: 'seafood', label: '海鲜', icon: '🦐' },
        { key: 'eggs', label: '蛋奶豆', icon: '🥚' },
        { key: 'mushroom', label: '菌菇', icon: '🍄' },
        { key: 'staple', label: '主食', icon: '🍚' },
        { key: 'fruit', label: '水果', icon: '🍎' }
    ];

    const STAPLES = ['食用油','盐','白糖','生抽','老抽','料酒','醋','淀粉','水淀粉','香油','芝麻油','蚝油','胡椒粉','花椒粉','辣椒粉','五香粉','鸡精','味精','葱花','葱段','姜末','蒜末','姜','蒜','葱','清水','水','高汤'];

    // 从菜谱中提取所有食材（形态后缀归并：黄瓜片/黄瓜丝/黄瓜条 → 黄瓜）
    const allNames = new Set();
    recipeData.forEach(r => {
        if (!r || !r.ingredients) return;
        ['main','auxiliary','seasoning'].forEach(cat => {
            (r.ingredients[cat] || []).forEach(it => {
                const n = baseIngredient(it);
                if (n) allNames.add(n);
            });
        });
    });
    const MERGE_RE = /[叶片丝丁末块条段粒瓣花蓉泥籽仁米]+$/;
    const known = new Set(allNames);
    allNames.forEach(n => {
        const s = n.replace(MERGE_RE, '');
        if (s && s !== n && (allNames.has(s) || ING_EXACT[s])) known.add(s);
    });
    const canonical = (n) => {
        let cur = n;
        for (;;) {
            const s = cur.replace(MERGE_RE, '');
            if (!s || s === cur || !known.has(s)) break;
            cur = s;
        }
        return cur;
    };
    const vocab = new Map();
    allNames.forEach(n => {
        const c = canonical(n);
        if (!vocab.has(c)) vocab.set(c, getIngredientMeta(c));
    });

    // 用户自定义食材
    const customNames = new Set();

    // 常备调料默认就在厨房（匹配时自动算作已有，但不预先勾选，避免一打开就“被选中”）
    const alwaysAvailable = new Set(STAPLES.filter(s => vocab.has(s)));
    // 用户实际勾选的食材（初始为空）
    const selected = new Set();

    let activeCategory = 'common';
    let resultsShown = false;

    function addCustom(name) {
        const n = name.trim();
        if (!n) return;
        if (!vocab.has(n)) {
            const meta = getIngredientMeta(n);
            vocab.set(n, meta);
            customNames.add(n);
        }
        selected.add(n);
    }

    function isCovered(required, pool) {
        if (pool.has(required)) return true;
        for (const s of pool) {
            if (required.includes(s) || s.includes(required)) return true;
        }
        return false;
    }

    function findMatches() {
        const pool = new Set([...selected, ...alwaysAvailable]);
        const results = [];
        recipeData.forEach(r => {
            if (!r || !r.ingredients) return;
            const required = [];
            ['main','auxiliary','seasoning'].forEach(cat => {
                (r.ingredients[cat] || []).forEach(it => {
                    const n = baseIngredient(it);
                    if (n) required.push(n);
                });
            });
            if (required.length === 0) return;
            const missing = required.filter(n => !isCovered(n, pool));
            const coverage = (required.length - missing.length) / required.length;
            results.push({ recipe: r, missing, coverage, total: required.length });
        });
        results.sort((a, b) => (b.coverage - a.coverage) || (a.missing.length - b.missing.length));
        return results;
    }

    function renderSidebar() {
        const el = document.getElementById('pantrySidebar');
        if (!el) return;
        el.innerHTML = CATS.map(c => {
            const active = c.key === activeCategory ? ' active' : '';
            return `<button type="button" class="pantry-cat-btn${active}" data-cat="${c.key}"><span class="pantry-cat-icon">${c.icon}</span><span>${c.label}</span></button>`;
        }).join('');
    }

    function renderGrid(filter) {
        const el = document.getElementById('pantryGrid');
        if (!el) return;
        const f = (filter || '').trim();
        const items = [...vocab.entries()].filter(([n]) => !f || n.includes(f));

        const byCat = {};
        CATS.forEach(c => byCat[c.key] = []);
        items.forEach(([n, meta]) => {
            if (!byCat[meta.cat]) byCat[meta.cat] = [];
            byCat[meta.cat].push({ name: n, ...meta });
        });

        let html = '';
        CATS.forEach(c => {
            const list = (byCat[c.key] || []).sort((a, b) => a.name.localeCompare(b.name, 'zh'));
            if (list.length === 0) return;
            html += `<div class="pantry-cat-section" id="pantry-cat-${c.key}"><div class="pantry-cat-title">${c.icon} ${c.label}</div><div class="pantry-grid-cards">`;
            list.forEach(item => {
                const isSel = selected.has(item.name);
                html += `
                    <button type="button" class="ing-card${isSel ? ' selected' : ''}" data-name="${escapeHtml(item.name)}">
                        <span class="ing-thumb"><span class="ing-emoji">${item.emoji}</span></span>
                        <span class="ing-name">${escapeHtml(item.name)}</span>
                        <span class="ing-check">${isSel ? '✓' : '+'}</span>
                    </button>`;
            });
            html += `</div></div>`;
        });

        if (html === '') {
            html = `<div class="pantry-empty-search">没有找到“${escapeHtml(f)}”</div>`;
        }
        el.innerHTML = html;
    }

    function renderAddHint() {
        const el = document.getElementById('pantryAddHint');
        const searchEl = document.getElementById('pantrySearch');
        if (!el || !searchEl) return;
        const f = searchEl.value.trim();
        if (!f) { el.innerHTML = ''; return; }
        const exists = [...vocab.keys()].some(n => n === f);
        if (exists) { el.innerHTML = ''; return; }
        el.innerHTML = `<button type="button" class="btn btn-text pantry-add-btn" id="pantryAddCustom">+ 添加自定义食材“${escapeHtml(f)}”</button>`;
    }

    function renderBottom() {
        const el = document.getElementById('pantryBottom');
        if (!el) return;
        const picks = [...selected];
        const tags = picks.map(n => `<span class="pantry-tag">${escapeHtml(n)}<button type="button" data-name="${escapeHtml(n)}">×</button></span>`).join('');
        el.innerHTML = `
            <div class="pantry-bottom-inner">
                <span class="pantry-bottom-count">已选 ${picks.length}</span>
                <div class="pantry-bottom-tags">${tags}</div>
                <button type="button" class="btn btn-primary pantry-cook-btn" id="pantryCookBtn">查看能做啥</button>
            </div>`;
    }

    function renderResults() {
        const wrap = document.getElementById('pantryResults');
        if (!wrap) return;
        const picks = [...selected];
        if (!resultsShown) {
            wrap.innerHTML = '<div class="pantry-results-hint">选择食材后，点击「查看能做啥」生成菜谱推荐</div>';
            return;
        }
        if (picks.length === 0) {
            wrap.innerHTML = '<div class="pantry-results-hint">再选几样主料或辅料，就能看到推荐菜谱</div>';
            return;
        }
        const results = findMatches();
        const exact = results.filter(r => r.missing.length === 0);

        // 优先：只展示用现有食材能直接做的菜
        if (exact.length > 0) {
            let html = `<div class="pantry-results-title">用你选的食材可以做 ${exact.length} 道菜</div>`;
            exact.forEach(item => {
                const r = item.recipe;
                const stepsHtml = (r.steps && r.steps.length)
                    ? r.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')
                    : '<li>暂无详细步骤，点击查看完整菜谱</li>';
                html += `
                    <div class="pantry-result">
                        <a class="pantry-result-media" href="#/detail/${r.id}">
                            ${imgPicture(r.image, {alt: escapeHtml(r.name), loading: 'lazy', sizes: '160px', onerror: "if(this.src!=='images/placeholder.png'){this.onerror=null;this.src='images/placeholder.png';}"})}
                        </a>
                        <div class="pantry-result-body">
                            <div class="pantry-result-head">
                                <a class="pantry-result-name" href="#/detail/${r.id}">${escapeHtml(r.name)}</a>
                                <span class="pantry-badge ok">✅ 齐了，马上做</span>
                            </div>
                            <div class="pantry-result-meta">${escapeHtml(getCuisineName(r.cuisine))} · ${escapeHtml(r.difficulty || '')} · ${escapeHtml(r.time || '')}</div>
                            <details class="pantry-method">
                                <summary>制作方法（${r.steps ? r.steps.length : 0} 步）</summary>
                                <ol class="pantry-steps">${stepsHtml}</ol>
                                <a class="pantry-more" href="#/detail/${r.id}">查看完整菜谱 →</a>
                            </details>
                        </div>
                    </div>`;
            });
            wrap.innerHTML = html;
            return;
        }

        // 兜底：做不了完整的菜时，最多推荐 3 道只差 1-2 样食材的
        const near = results.filter(r => r.missing.length <= 2).slice(0, 3);
        if (near.length === 0) {
            wrap.innerHTML = '<div class="pantry-results-hint">当前食材组合暂无可做菜品，再添一两样食材试试</div>';
            return;
        }
        let html = '<div class="pantry-results-title">现有食材还做不了完整的菜，这几道只差一点点：</div>';
        near.forEach(item => {
            const r = item.recipe;
            html += `
                <div class="pantry-result">
                    <a class="pantry-result-media" href="#/detail/${r.id}">
                        ${imgPicture(r.image, {alt: escapeHtml(r.name), loading: 'lazy', sizes: '160px', onerror: "if(this.src!=='images/placeholder.png'){this.onerror=null;this.src='images/placeholder.png';}"})}
                    </a>
                    <div class="pantry-result-body">
                        <div class="pantry-result-head">
                            <a class="pantry-result-name" href="#/detail/${r.id}">${escapeHtml(r.name)}</a>
                            <span class="pantry-badge miss">还差 ${item.missing.length} 样：${escapeHtml(item.missing.join('、'))}</span>
                        </div>
                        <div class="pantry-result-meta">${escapeHtml(getCuisineName(r.cuisine))} · ${escapeHtml(r.difficulty || '')} · ${escapeHtml(r.time || '')}</div>
                    </div>
                </div>`;
        });
        wrap.innerHTML = html;
    }

    app.innerHTML = `
        <div class="pantry-page">
            <div class="pantry-topbar"><h1>选择食材</h1></div>
            <div class="pantry-searchbar">
                <input id="pantrySearch" type="search" placeholder="搜索食材、调料" aria-label="搜索食材" />
                <button type="button" class="pantry-clear-search" id="pantryClear">清空</button>
            </div>
            <div class="pantry-add-hint" id="pantryAddHint"></div>
            <div class="pantry-tip">常备调料（油、盐、酱、醋、葱姜蒜等）默认已备齐，挑选你想做的食材即可</div>
            <div class="pantry-body">
                <aside class="pantry-sidebar" id="pantrySidebar"></aside>
                <main class="pantry-main" id="pantryGrid"></main>
            </div>
            <div class="pantry-bottom" id="pantryBottom"></div>
            <div class="pantry-results" id="pantryResults"></div>
        </div>
    `;

    renderSidebar();
    renderGrid('');
    renderAddHint();
    renderBottom();
    renderResults();

    const sidebarEl = document.getElementById('pantrySidebar');
    if (sidebarEl) {
        sidebarEl.addEventListener('click', (e) => {
            const btn = e.target.closest('.pantry-cat-btn');
            if (!btn) return;
            activeCategory = btn.dataset.cat;
            renderSidebar();
            const sec = document.getElementById(`pantry-cat-${activeCategory}`);
            if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    const gridEl = document.getElementById('pantryGrid');
    if (gridEl) {
        gridEl.addEventListener('click', (e) => {
            const card = e.target.closest('.ing-card');
            if (!card) return;
            const name = card.dataset.name;
            const isSel = selected.has(name);
            if (isSel) selected.delete(name); else selected.add(name);
            card.classList.toggle('selected', !isSel);
            const check = card.querySelector('.ing-check');
            if (check) check.textContent = isSel ? '+' : '✓';
            renderBottom();
            if (resultsShown) renderResults();
        });
    }

    const searchEl = document.getElementById('pantrySearch');
    if (searchEl) {
        searchEl.addEventListener('input', () => {
            renderGrid(searchEl.value);
            renderAddHint();
        });
    }

    const addHintEl = document.getElementById('pantryAddHint');
    if (addHintEl) {
        addHintEl.addEventListener('click', (e) => {
            const btn = e.target.closest('#pantryAddCustom');
            if (!btn) return;
            const name = searchEl ? searchEl.value.trim() : '';
            if (!name) return;
            addCustom(name);
            if (searchEl) searchEl.value = '';
            renderGrid('');
            renderAddHint();
            renderBottom();
            if (resultsShown) renderResults();
        });
    }

    const bottomEl = document.getElementById('pantryBottom');
    if (bottomEl) {
        bottomEl.addEventListener('click', (e) => {
            const remove = e.target.closest('.pantry-tag button');
            if (remove) {
                selected.delete(remove.dataset.name);
                renderGrid(searchEl ? searchEl.value : '');
                renderBottom();
                if (resultsShown) renderResults();
                return;
            }
            const cook = e.target.closest('#pantryCookBtn');
            if (cook) {
                resultsShown = true;
                renderResults();
                const resultsEl = document.getElementById('pantryResults');
                if (resultsEl) resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    const clearEl = document.getElementById('pantryClear');
    if (clearEl) {
        clearEl.addEventListener('click', () => {
            selected.clear();
            if (searchEl) searchEl.value = '';
            renderGrid('');
            renderAddHint();
            renderBottom();
            if (resultsShown) renderResults();
        });
    }

}



function renderProfile() {

    const user = getCurrentUser();

    const app = document.getElementById('app');

    if (!app) return;

    if (!user) {

        app.innerHTML = `

            <section class="section container">

                <div class="detail-card">

                    <h2>未登录</h2>

                    <p>请先登录以创建个人主页和发布个人美食</p>

                    <div style="margin-top:12px;"><button class="btn btn-primary" id="toLoginBtn">登录 / 注册后查看个人主页</button></div>

                </div>

            </section>

        `;

        document.getElementById('toLoginBtn').addEventListener('click', showLoginModal);

        return;

    }



    // ...

    const raw = localStorage.getItem(USER_RECIPES_KEY);

    const myRecipes = raw ? JSON.parse(raw) : [];

    const mine = myRecipes.filter(r => r.ownerId === user.id);



    // ...

    const allContribs = _readAllContribsLocal();

    const myContribs = Object.values(allContribs).flat().filter(c => c.authorId === user.id);



    app.innerHTML = `

        <section class="section container">

            <div class="detail-card">

                <h2>个人主页</h2>

                <div class="profile-header">

                    <div class="profile-avatar">${escapeHtml((user.nickname || user.username || '用户').slice(0,1))}</div>

                    <div class="profile-meta">

                        <strong>${escapeHtml(user.nickname || user.username || '用户')}</strong>

                        <div style="color:var(--color-text-muted);">用户账号：${escapeHtml(user.username || '')}</div>

                        <div style="color:var(--color-text-muted);">注册时间：${formatDate(user.createdAt)}</div>

                    </div>

                    <div class="profile-actions">

                        <button class="btn btn-secondary" id="editProfileBtn">编辑资料</button>

                        <button class="btn btn-secondary" id="logoutBtn">登出</button>

                    </div>

                </div>

                <p class="profile-signature">${escapeHtml(user.signature || '这个人很懒，还没有写签名')}</p>

            </div>



            <div class="detail-card">

                <h3>我的美食</h3>

                <div id="myRecipesList">

                    ${mine.length ? mine.map(r => `<div class="my-recipe-item"><a href="#/detail/${r.id}">${escapeHtml(r.name)}</a></div>`).join('') : '<p class="reviews-empty">还没有发布个人菜谱，点击下方创建一个吧</p>'}

                </div>

                <div style="margin-top:12px;"><button class="btn btn-primary" id="createRecipeBtn">创建个人美食</button></div>

            </div>



            <div class="detail-card">

                <h3>我的贡献</h3>

                <div id="myContribsList">

                    ${myContribs.length ? myContribs.map(c => `<div class="contrib-row"><a href="#/detail/${c.recipeId}">${escapeHtml(((r) => r && r.name)(getRecipeById(c.recipeId)) || c.recipeId)}</a> · ${formatDate(c.date)}<div class="contrib-content">${escapeHtml(c.content)}</div></div>`).join('') : '<p class="reviews-empty">还没有补充过任何菜谱内容</p>'}

                </div>

            </div>

        </section>

    `;



    document.getElementById('logoutBtn').addEventListener('click', () => { logoutCurrentUser(); navigateTo('#/'); showToast('已登出'); });

    document.getElementById('editProfileBtn').addEventListener('click', () => {

        openEditProfileModal(user.id);

    });

    document.getElementById('createRecipeBtn').addEventListener('click', () => {

        openCreateRecipeModal(user.id);

    });

}



function renderPublicProfile(userId) {

    const users = getUsers();

    const user = users[userId];

    const app = document.getElementById('app');

    if (!app) return;

    if (!user) {

        app.innerHTML = `<section class="section container"><div class="detail-card"><h2>页面未找到</h2><p>找不到该页面，请检查链接或返回首页</p></div></section>`;

        return;

    }

    const raw = localStorage.getItem(USER_RECIPES_KEY);

    const myRecipes = raw ? JSON.parse(raw) : [];

    const mine = myRecipes.filter(r => r.ownerId === user.id);

    const allContribs = _readAllContribsLocal();

    const myContribs = Object.values(allContribs).flat().filter(c => c.authorId === user.id);



    app.innerHTML = `

        <section class="section container">

            <div class="detail-card">

                <div class="profile-header">

                    <div class="profile-avatar">${escapeHtml((user.nickname || user.username || '用户').slice(0,1))}</div>

                    <div class="profile-meta">

                        <h2>${escapeHtml(user.nickname || user.username || '用户')}</h2>

                        <p style="color:var(--color-text-muted);">用户账号：${escapeHtml(user.username || '')}</p>

                    </div>

                </div>

                <p class="profile-signature">${escapeHtml(user.signature || '这个人很懒，还没有写签名')}</p>

            </div>

            <div class="detail-card">

                <h3>TA 的菜谱</h3>

                <div>${mine.length ? mine.map(r => `<div class="my-recipe-item"><a href="#/detail/${r.id}">${escapeHtml(r.name)}</a></div>`).join('') : '<p class="reviews-empty">TA 还没有发布菜谱</p>'}</div>

            </div>

            <div class="detail-card">

                <h3>TA 的贡献</h3>

                <div>${myContribs.length ? myContribs.map(c => `<div class="contrib-row"><a href="#/detail/${c.recipeId}">${escapeHtml(((r) => r && r.name)(getRecipeById(c.recipeId)) || c.recipeId)}</a> · ${formatDate(c.date)}<div class="contrib-content">${escapeHtml(c.content)}</div></div>`).join('') : '<p class="reviews-empty">TA 还没有补充过任何菜谱内容</p>'}</div>

            </div>

        </section>

    `;

}



function openEditProfileModal(userId) {

    const users = getUsers();

    const user = users[userId];

    if (!user) return;

    const modal = document.createElement('div');

    modal.className = 'share-card-modal';

    modal.innerHTML = `

        <div class="share-card-backdrop"></div>

        <div class="share-card-content">

            <div class="share-card-header"><h3>编辑资料</h3><button class="share-card-close" id="closeEditProfile">关闭</button></div>

            <div style="display:flex;flex-direction:column;gap:8px;">

                <input id="editNick" placeholder="昵称" value="${escapeHtml(user.nickname || '')}" />

                <input id="editSign" placeholder="签名" value="${escapeHtml(user.signature || '')}" />

                <div style="display:flex;gap:8px"><button class="btn btn-primary" id="saveProfileBtn">保存</button><button class="btn btn-secondary" id="cancelProfileBtn">取消</button></div>

            </div>

        </div>

    `;

    document.body.appendChild(modal);

    document.getElementById('closeEditProfile').addEventListener('click', () => modal.remove());

    document.getElementById('cancelProfileBtn').addEventListener('click', () => modal.remove());

    document.getElementById('saveProfileBtn').addEventListener('click', () => {

        const nick = document.getElementById('editNick').value.trim().slice(0,32);

        const sign = document.getElementById('editSign').value.trim().slice(0,140);

        user.nickname = nick;

        user.signature = sign;

        const usersAll = getUsers();

        usersAll[userId] = user;

        saveUsers(usersAll);

        // ...

        const cur = getCurrentUser();

        if (cur && cur.id === userId) {

            cur.nickname = nick;

            setCurrentUser(cur);

        }

        showToast('资料已保存');

        modal.remove();

        renderProfile();

    });

}



function openCreateRecipeModal(ownerId) {

    const modal = document.createElement('div');

    modal.className = 'share-card-modal';

    modal.innerHTML = `

        <div class="share-card-backdrop"></div>

        <div class="share-card-content">

            <div class="share-card-header"><h3>创建食谱</h3><button class="share-card-close" id="closeCreateRecipe">×</button></div>

            <div style="display:flex;flex-direction:column;gap:8px;">

                <input id="newRecipeName" placeholder="菜谱名称" />

                <input id="newRecipeCuisine" placeholder="菜系，例如 sichuan" />

                <textarea id="newRecipeDesc" placeholder="简介" rows="3"></textarea>

                <textarea id="newRecipeSteps" placeholder="步骤，每行一个" rows="6"></textarea>

                <div style="display:flex;gap:8px"><button class="btn btn-primary" id="saveRecipeBtn">保存菜谱</button><button class="btn btn-secondary" id="cancelRecipeBtn">取消</button></div>

            </div>

        </div>

    `;

    document.body.appendChild(modal);

    document.getElementById('closeCreateRecipe').addEventListener('click', () => modal.remove());

    document.getElementById('cancelRecipeBtn').addEventListener('click', () => modal.remove());

    document.getElementById('saveRecipeBtn').addEventListener('click', () => {

        const name = document.getElementById('newRecipeName').value.trim();

        if (!name) { showToast('请输入菜谱名称'); return; }

        const cuisine = document.getElementById('newRecipeCuisine').value.trim() || 'home-style';

        const desc = document.getElementById('newRecipeDesc').value.trim();

        const stepsRaw = document.getElementById('newRecipeSteps').value.trim();

        const steps = stepsRaw ? stepsRaw.split('\n').map(s => s.trim()).filter(Boolean) : [];

        const id = generateId('r');

        const recipe = {

            id,

            name,

            cuisine,

            taste: 'mild',

            time: '10 分钟',

            timeMinutes: 10,

            difficulty: '简单',

            servings: '1-2 人',

            description: desc,

            image: 'images/placeholder.png',

            ingredients: { main: [], auxiliary: [], seasoning: [] },

            steps,

            tips: '',

            ownerId

        };

        saveUserRecipe(recipe);

        if (!recipeData.find(r => r.id === id)) recipeData.push(recipe);

        showToast('用户菜谱发布成功');

        modal.remove();

        navigateTo(`#/detail/${id}`);

    });

}





/* ... */

window.addEventListener('hashchange', renderCurrentRoute);

/* ===== 主题（深色 / 浅色）===== */
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
    const btn = document.getElementById('themeToggle');
    if (btn) {
        const dark = theme === 'dark';
        btn.textContent = dark ? '🌙' : '☀️';
        btn.setAttribute('aria-label', dark ? '切换浅色模式' : '切换深色模式');
    }
}

function initTheme() {
    let theme = null;
    try { theme = localStorage.getItem('theme'); } catch (e) {}
    if (!theme) {
        theme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    }
    applyTheme(theme);
    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    }
}

/* ===== 导航菜系下拉（数据驱动）===== */
function renderNavCuisines() {
    const menu = document.getElementById('cuisineMenu');
    if (!menu || typeof cuisineData === 'undefined') return;
    menu.innerHTML = cuisineData.map(c => `
        <a href="#/list?cuisine=${c.id}" class="nav-link" data-route="list">${c.name}</a>
    `).join('');
}

function initCuisineDropdown() {
    const dd = document.getElementById('cuisineDropdown');
    if (!dd) return;
    const toggle = dd.querySelector('.nav-dropdown-toggle');
    if (toggle) {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = dd.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }
    dd.querySelectorAll('.nav-dropdown-menu .nav-link').forEach(a => {
        a.addEventListener('click', () => {
            dd.classList.remove('open');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
        });
    });
    document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) {
            dd.classList.remove('open');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {

    // ...

    initCloudBaseIfAvailable();

    loadUserRecipesOnInit();

    updateHeaderUserArea();
    initTheme();

    renderNavCuisines();

    initCuisineDropdown();



    const loginBtn = document.getElementById('loginBtn');

    if (loginBtn) loginBtn.addEventListener('click', showLoginModal);

    const profileLink = document.getElementById('profileLink');

    if (profileLink) profileLink.addEventListener('click', (e) => { e.preventDefault(); navigateTo('#/profile'); });



    renderCurrentRoute();



    // ...

    setTimeout(() => {

        try {

            document.querySelectorAll('.recipe-card .recipe-image img, .detail-hero-image img, .carousel-visual img').forEach(img => {

                // ...

                if (img.complete && img.naturalWidth === 0) {

                    try {

                        console.warn('[ImageFix] 替换失败图片为占位图：', img.src, img.closest('.recipe-card') ? (img.closest('.recipe-card').querySelector('h3') ? img.closest('.recipe-card').querySelector('h3').textContent : '') : 'detail');

                    } catch (e) {}

                    img.onerror = null;

                    img.src = 'images/placeholder.png';

                }

            });

            // ...

            initImageFadeIn();

        } catch (e) { console.warn('[ImageFix] 图片修复失败，跳过该图片', e); }

    }, 500);

});

/* ============================================================
   滚动渐进渐出动画
   - 滚动 / 尺寸变化时按位置刷新：进入视口渐入，离开视口渐出
   - MutationObserver：路由切换后动态渲染的卡片 / 区块自动加上动画
   - 内容（文案 / 图片）完全不变，只增加“高级感”的入场动效
   ============================================================ */
(function () {
    'use strict';

    var root = document.documentElement;
    root.classList.remove('no-reveal');
    clearTimeout(window.__revealFallback);

    /* 卡片类：进入视口逐个错落渐入，父容器作为错落分组 */
    var CARD = '.recipe-card, .history-card, .post-card, .cuisine-card, ' +
               '.feature-item, .quicknav-chip, .step, .my-recipe-item, .contrib-row';
    /* 区块类：整块渐入（标题、详情信息、配料分组、筛选面板等） */
    var BLOCK = '.section-header, .detail-hero-image, .detail-hero-info, ' +
                '.detail-card, .ingredient-group, .filter-panel, ' +
                '.intro-head, .pantry-results';

    var tracked = [];   /* 需要参与滚动显隐的元素 */

    function mark(el, variant) {
        if (!el || el.classList.contains('reveal')) return;
        el.classList.add('reveal');
        if (variant) el.classList.add(variant);
        tracked.push(el);
    }

    function tagReveals(scope) {
        if (!scope) return;

        /* scope 自身可能就是卡片 / 区块（如路由直接添加的单节点） */
        if (scope.matches && scope.matches(CARD)) {
            mark(scope, 'reveal-up');
            if (scope.parentElement && !scope.parentElement.classList.contains('reveal-group')) {
                scope.parentElement.classList.add('reveal-group');
            }
        }
        if (scope.matches && scope.matches(BLOCK)) mark(scope, 'reveal-up');

        scope.querySelectorAll(CARD).forEach(function (el) {
            mark(el, 'reveal-up');
            var parent = el.parentElement;
            if (parent && !parent.classList.contains('reveal-group')) {
                parent.classList.add('reveal-group');
            }
        });

        scope.querySelectorAll(BLOCK).forEach(function (el) {
            mark(el, 'reveal-up');
        });

        /* 首页大图 + 文案逐条（querySelector 不含自身，需兼容 scope 即 hero） */
        var hero = (scope.matches && scope.matches('.hero-carousel')) ? scope : scope.querySelector('.hero-carousel');
        if (hero && !hero.dataset.revealTagged) {
            hero.dataset.revealTagged = '1';
            mark(hero.querySelector('.carousel-visual'), 'reveal-zoom');
            var content = hero.querySelector('.carousel-content');
            if (content) {
                content.classList.add('reveal-group');
                Array.prototype.forEach.call(content.children, function (child) {
                    mark(child, 'reveal-up');
                });
            }
            mark(hero.querySelector('.carousel-dots'));
        }
    }

    /* 按滚动位置刷新显隐：进入视口渐入，离屏渐出 */
    var ticking = false;
    function update() {
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var limit = vh * 0.92;
        for (var i = 0; i < tracked.length; i++) {
            var el = tracked[i];
            if (!el.isConnected) { tracked.splice(i, 1); i--; continue; }
            var r = el.getBoundingClientRect();
            var visible = r.top < limit && r.bottom > 0;
            if (visible) el.classList.add('is-visible');
            else el.classList.remove('is-visible');
        }
        ticking = false;
    }
    function onScroll() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }

    var app = document.getElementById('app');
    if (app) {
        var mo = new MutationObserver(function (mutations) {
            mutations.forEach(function (mutation) {
                mutation.addedNodes.forEach(function (node) {
                    if (node.nodeType === 1) tagReveals(node);
                });
            });
            /* 新内容渲染后立刻重算初始可见性，避免未滚动时内容空白 */
            onScroll();
        });
        mo.observe(app, { childList: true, subtree: true });
    }

    /* 首屏若已渲染则补标记（多数情况由上方 MutationObserver 处理） */
    tagReveals(app);

    /* 页脚在 #app 之外，单独处理 */
    var footer = document.querySelector('.site-footer .container');
    if (footer) mark(footer, 'reveal-up');

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    /* 首屏立即计算一次（在视图内的元素渐入） */
    update();
})();