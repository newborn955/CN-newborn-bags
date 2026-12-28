/* ============================================================
   小婉 · 站点吉祥物行为（一碗会走路的小米饭）
   形象在 js/pet-art.js，样式在 css/pet.css
   不修改 main.js 的任何逻辑，删掉 index.html 里两行即完全移除
   ============================================================ */
(function () {
    'use strict';

    if (window.__xwPetLoaded) return;
    window.__xwPetLoaded = true;

    var HIDE_KEY = 'xwPetHidden';
    var POS_KEY = 'xwPetPosition';

    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    var reduce = reduceMQ.matches;

    var SVG = window.__XW_SVG || '';

    /* ================= 表情 ================= */
    var MOOD_CLASSES = ['is-mood-drool', 'is-mood-wronged', 'is-mood-wow'];
    var CLICK_MOODS = ['drool', 'wronged', 'wow', 'wow', 'drool', 'wronged'];
    var moodTimer = 0;

    function clearMood() {
        for (var i = 0; i < MOOD_CLASSES.length; i++) pet.classList.remove(MOOD_CLASSES[i]);
        /* 空碗的时候默认一副委屈脸 */
        if (pet.classList.contains('is-empty')) pet.classList.add('is-mood-wronged');
    }

    function setMood(name, dur) {
        clearTimeout(moodTimer);
        clearMood();
        if (!name) return;
        pet.classList.add('is-mood-' + name);
        if (dur) moodTimer = setTimeout(clearMood, dur);
    }

    /* ================= 碗里有什么 ================= */
    function mixColor(a, b, t) {
        return [
            Math.round(a[0] + (b[0] - a[0]) * t),
            Math.round(a[1] + (b[1] - a[1]) * t),
            Math.round(a[2] + (b[2] - a[2]) * t)
        ];
    }

    function rgbCss(rgb) { return 'rgb(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ')'; }

    var DISH_VARS = ['--xw-rice-a', '--xw-rice-b', '--xw-rice-c', '--xw-chunk', '--xw-chunk2'];

    function setDishColors(rgb) {
        var i;
        if (!rgb) {
            for (i = 0; i < DISH_VARS.length; i++) pet.style.removeProperty(DISH_VARS[i]);
            return;
        }
        pet.style.setProperty('--xw-rice-a', rgbCss(mixColor(rgb, [255, 253, 240], 0.93)));
        pet.style.setProperty('--xw-rice-b', rgbCss(mixColor(rgb, [252, 246, 226], 0.88)));
        pet.style.setProperty('--xw-rice-c', rgbCss(mixColor(rgb, [250, 240, 214], 0.82)));
        pet.style.setProperty('--xw-sauce', rgbCss(mixColor(rgb, [255, 245, 232], 0.06)));
        pet.style.setProperty('--xw-chunk', rgbCss(mixColor(rgb, [255, 252, 244], 0.34)));
        pet.style.setProperty('--xw-chunk2', rgbCss(mixColor(rgb, [255, 250, 236], 0.62)));
    }

    function analyzeImage(img) {
        try {
            var c = document.createElement('canvas');
            c.width = 20;
            c.height = 20;
            var ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0, 20, 20);
            var d = ctx.getImageData(0, 0, 20, 20).data;
            var ar = 0, ag = 0, ab = 0, an = 0;          /* 整体 */
            var sr = 0, sg = 0, sb = 0, sn = 0;          /* 高饱和部分（菜的主体色） */
            for (var i = 0; i < d.length; i += 4) {
                var r = d[i], g = d[i + 1], b = d[i + 2];
                var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
                if (mn > 200) continue;      /* 白盘、背景 */
                if (mx < 32) continue;       /* 死黑阴影 */
                ar += r; ag += g; ab += b; an++;
                var sat = mx ? (mx - mn) / mx : 0;
                if (sat >= 0.34 && mx > 60) { sr += r; sg += g; sb += b; sn++; }
            }
            if (!an) return null;
            var dish = sn > 6 ? [sr / sn, sg / sn, sb / sn] : [ar / an, ag / an, ab / an];
            return { dish: dish, avg: [ar / an, ag / an, ab / an] };
        } catch (e) {
            return null;
        }
    }

    function detailImgEl() {
        var img = document.querySelector('.detail-hero-image img');
        if (img && img.complete && img.naturalWidth) return img;
        return null;
    }

    function detailImgUrl() {
        var blur = document.querySelector('.detail-hero-blur');
        if (!blur) return null;
        var st = blur.getAttribute('style') || '';
        var m = /url\(["']?([^"')]+)["']?\)/.exec(st);
        return m ? m[1] : null;
    }

    function applyDishResult(res) {
        if (!res) return;
        pet.classList.add('is-dish');
        setDishColors(res.dish);
    }

    function pollDish(tries) {
        if (hashRoute() !== 'detail') return;
        var img = detailImgEl();
        if (img) {
            applyDishResult(analyzeImage(img));
            return;
        }
        if (tries === 0) {
            var url = detailImgUrl();
            if (url) {
                var probe = new Image();
                probe.onload = function () {
                    if (hashRoute() !== 'detail') return;
                    applyDishResult(analyzeImage(probe));
                };
                probe.src = url;
            }
        }
        if (tries < 12) setTimeout(function () { pollDish(tries + 1); }, 220);
    }

    function updateContent() {
        var r = hashRoute();
        pet.classList.remove('is-full', 'is-empty', 'is-dish');
        setDishColors(null);
        if (r === 'pantry') {
            pet.classList.add('is-empty');
            setMood('wronged', 0);
            return;
        }
        if (r === 'collect') {
            pet.classList.add('is-full');
            setMood(null);
            return;
        }
        setMood(null);
        if (r === 'detail') pollDish(0);
    }

    /* ================= 掉米粒 ================= */
    function dropGrain() {
        if (reduce) return;
        if (pet.classList.contains('is-empty')) return;
        var g = make('div', 'xw-grain');
        var rc = pet.style.getPropertyValue('--xw-rice-b');
        if (rc) g.style.background = rc;
        g.style.left = Math.round(x + W / 2 + (Math.random() * 26 - 13)) + 'px';
        g.style.top = Math.round(window.innerHeight - groundOffset - perch - 18) + 'px';
        layer.appendChild(g);
        setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 1000);
    }

    /* ---------------- 台词 ---------------- */
    var ROUTE_LINES = {
        home: ['今天想吃什么呀？', '我闻到厨房的香味啦～', '要不要我陪你挑一道菜？', '碗已经空啦，开火吧！'],
        list: ['挑一道，我陪你一起做！', '往下翻，我跟得上哦～', '这么多菜，我先看花眼了…'],
        detail: ['这道我也想吃……可以吗？', '看步骤的时候我就在旁边陪着'],
        collect: ['这些都装进你的小本本啦～', '收藏的菜，我们做第一道吧？'],
        pantry: ['冰箱里这些宝贝，开火吧！', '还能凑合做点什么呢……', '有一碗白饭就够啦！'],
        community: ['看看别人今天吃了什么～', '别人的饭好像更香呢…'],
        profile: ['你的厨房战绩，我都有记哦'],
        _default: ['我是小婉，一碗香喷喷的小米饭～', '点我一下试试？']
    };

    function hashRoute() {
        var h = (location.hash || '#/home').replace(/^#\/?/, '');
        return h.split('?')[0].split('/')[0] || 'home';
    }

    function detailName() {
        try {
            var h = document.querySelector('.detail-title-row h1');
            if (h) {
                var t = (h.textContent || '').trim();
                if (t && t.length <= 24) return t;
            }
        } catch (e) {}
        return '';
    }

    function pickLine() {
        var r = hashRoute();
        if (r === 'detail') {
            var n = detailName();
            if (n) return '「' + n + '」～我在旁边等你哦！';
        }
        var set = ROUTE_LINES[r] || ROUTE_LINES._default;
        return set[Math.floor(Math.random() * set.length)];
    }

    /* ---------------- DOM ---------------- */
    function make(tag, cls, html) {
        var d = document.createElement(tag);
        if (cls) d.className = cls;
        if (html != null) d.innerHTML = html;
        return d;
    }

    var layer = make('div', 'xw-layer');
    var shadow = make('div', 'xw-shadow');
    var pet = make('div', 'xw-pet');
    var flip = make('div', 'xw-flip');
    var sprite = make('div', 'xw-sprite', SVG);
    var bubble = make('div', 'xw-bubble');
    var hideBtn = make('div', 'xw-hide', '\u00d7');
    var chip = make('div', 'xw-chip', '\uD83C\uDF5A \u53eb\u56de\u5c0f\u5a49');

    pet.setAttribute('role', 'button');
    pet.setAttribute('tabindex', '0');
    pet.setAttribute('aria-label', '\u5c0f\u5a49\uff0c\u4e00\u7897\u4f1a\u8d70\u8def\u7684\u5c0f\u7c73\u996d\uff0c\u70b9\u4e00\u4e0b\u548c\u6211\u6253\u62db\u547c');
    hideBtn.setAttribute('role', 'button');
    hideBtn.setAttribute('aria-label', '\u9690\u85cf\u5c0f\u5a49');
    chip.setAttribute('role', 'button');
    chip.setAttribute('tabindex', '0');

    flip.appendChild(sprite);
    pet.appendChild(flip);
    pet.appendChild(bubble);
    pet.appendChild(hideBtn);
    layer.appendChild(shadow);
    layer.appendChild(pet);

    /* ---------------- 几何 ---------------- */
    var RATIO = 244 / 220;           /* 形象 viewBox 的宽高比 */
    var W = 126, H = Math.round(126 * RATIO);
    var maxX = 300, maxY = 300;
    var groundOffset = 10;

    function measure() {
        W = window.innerWidth < 700 ? 96 : 126;
        H = Math.round(W * RATIO);
        pet.style.width = W + 'px';
        pet.style.height = H + 'px';
        shadow.style.width = Math.round(W * 0.8) + 'px';
        maxX = Math.max(20, window.innerWidth - W - 8);
        maxY = Math.max(0, window.innerHeight - H - groundOffset);
        if (x > maxX) x = maxX;
        if (perch > maxY) perch = maxY;
        if (y > maxY) y = maxY;
        render();
    }

    /* 记住停靠位置：刷新 / 回到页面后仍在原地 */
    function savePosition() {
        lsSet(POS_KEY, Math.round(x) + ',' + Math.round(perch));
    }
    function loadPosition() {
        var raw = lsGet(POS_KEY);
        if (!raw) return;
        var p = String(raw).split(',');
        if (p.length !== 2) return;
        var nx = parseInt(p[0], 10), ny = parseInt(p[1], 10);
        if (!isFinite(nx) || !isFinite(ny)) return;
        x = Math.max(0, Math.min(nx, maxX));
        perch = Math.max(0, Math.min(ny, maxY));
        y = perch;
        render();
    }

    /* ---------------- 状态 ---------------- */
    var x = 18, y = 0, perch = 0, facing = 1;
    var mode = 'idle';
    var rafId = 0, lastTs = 0;
    var idleTimer = 0, sleepTimer = 0, blinkTimer = 0, sayTimer = 0, greetTimer = 0, bootTimer = 0;
    var lastInteract = Date.now();
    var walkTarget = 0, walkSpeed = 52;
    var jumpStart = 0, jumpDur = 640, jumpH = 56;
    var grainAcc = 0;
    var started = false;

    function setMode(m) {
        mode = m;
        pet.classList.toggle('is-idle', m === 'idle');
        pet.classList.toggle('is-walk', m === 'walk');
        pet.classList.toggle('is-jump', m === 'jump');
        pet.classList.toggle('is-sleep', m === 'sleep');
        pet.classList.toggle('is-dragging', m === 'drag');
    }

    function setFacing(v) {
        if (v === facing) return;
        facing = v;
        flip.style.transform = facing < 0 ? 'scaleX(-1)' : 'scaleX(1)';
    }

    function render() {
        pet.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(-y) + 'px,0)';
        /* 影子贴在脚下（跳跃离地越高越淡越小），不再固定屏幕底部 */
        var air = Math.max(0, y - perch);
        var k = Math.max(0.36, 1 - air / 220);
        shadow.style.transform = 'translate3d(' + Math.round(x + W / 2) + 'px,' + Math.round(-perch) + 'px,0) translateX(-50%) scale(' + k.toFixed(3) + ')';
        shadow.style.opacity = String(Math.max(0.1, 0.95 - air / 300));
    }

    /* ---------------- 行为 ---------------- */
    function say(text, dur) {
        if (!text) return;
        bubble.textContent = text;
        bubble.classList.add('is-show');
        clearTimeout(sayTimer);
        sayTimer = setTimeout(function () { bubble.classList.remove('is-show'); }, dur || 3600);
    }

    function scheduleIdle() {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(function () {
            if (mode !== 'idle') return;
            if (Date.now() - lastInteract > 45000) { goSleep(); return; }
            if (reduce) return;
            var r = Math.random();
            if (r < 0.6) startWalk();
            else if (r < 0.78) doJump();
            else if (r < 0.9) { say(pickLine()); scheduleIdle(); }
            else scheduleIdle();
        }, 2400 + Math.random() * 3600);
    }

    function toIdle() {
        y = perch;
        savePosition();
        setMode('idle');
        scheduleIdle();
    }

    function startWalk() {
        if (reduce) return;
        var tgt = Math.floor(Math.random() * (maxX - 10)) + 5;
        if (Math.abs(tgt - x) < 50) {
            tgt = x > (maxX / 2) ? Math.max(6, x - 170) : Math.min(maxX, x + 170);
        }
        walkTarget = tgt;
        walkSpeed = 48 + Math.random() * 20;
        setMode('walk');
    }

    function doJump() {
        if (reduce) return;
        jumpH = 46 + Math.random() * 18;
        jumpDur = 620;
        jumpStart = performance.now();
        setMode('jump');
    }

    function goSleep() {
        setMode('sleep');
        say('Zzz…', 2600);
        zzzLoop();
    }

    function zzzLoop() {
        clearTimeout(sleepTimer);
        sleepTimer = setTimeout(function () {
            if (mode !== 'sleep') return;
            fx('z', 1);
            zzzLoop();
        }, 1100);
    }

    function wake() {
        lastInteract = Date.now();
        if (mode === 'sleep') toIdle();
    }

    function fx(glyph, count) {
        var n = count || 1;
        for (var i = 0; i < n; i++) {
            (function (i) {
                setTimeout(function () {
                    var s = make('span', 'xw-fx', glyph);
                    s.style.left = Math.round(W / 2 + (Math.random() * 46 - 23)) + 'px';
                    s.style.top = Math.round(H * 0.16 + Math.random() * 30) + 'px';
                    s.style.fontSize = Math.round(13 + Math.random() * 8) + 'px';
                    pet.appendChild(s);
                    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1200);
                }, i * 90);
            })(i);
        }
    }

    function interact() {
        lastInteract = Date.now();
        wake();
        if (reduce) { setMood('wow', 1500); say(pickLine()); return; }
        fx('\u2764\uFE0F', 2);
        setMood(CLICK_MOODS[Math.floor(Math.random() * CLICK_MOODS.length)], 1900);
        if (Math.random() < 0.45) doJump();
        say(pickLine());
    }

    /* ---------------- 主循环 ---------------- */
    function step(dt, ts) {
        if (mode === 'walk') {
            var d = walkTarget - x;
            if (Math.abs(d) < 2.5) { x = walkTarget; toIdle(); }
            else {
                var v = (d > 0 ? 1 : -1) * walkSpeed;
                x += v * dt;
                setFacing(v > 0 ? 1 : -1);
                grainAcc += Math.abs(v * dt);
                if (grainAcc > 44) {
                    grainAcc = 0;
                    dropGrain();
                    if (Math.random() < 0.4) dropGrain();
                }
            }
        } else if (mode === 'jump') {
            var p = (ts - jumpStart) / jumpDur;
            if (p >= 1) { toIdle(); dropGrain(); }
            else y = perch + Math.sin(Math.PI * p) * jumpH;
        }
        if (x < 0) x = 0;
        if (x > maxX) x = maxX;
        if (y > maxY) y = maxY;
    }

    function frame(ts) {
        rafId = requestAnimationFrame(frame);
        if (document.hidden) { lastTs = ts; return; }
        var dt = lastTs ? Math.min(48, ts - lastTs) / 1000 : 0.016;
        lastTs = ts;
        step(dt, ts);
        render();
    }

    function start() {
        if (started) return;
        started = true;
        lastTs = 0;
        rafId = requestAnimationFrame(frame);
        setMode('idle');
        scheduleIdle();
        blinkLoop();
        clearTimeout(bootTimer);
        bootTimer = setTimeout(function () {
            if (!started || mode === 'sleep') return;
            setMood('wow', 1400);
            say('\u6211\u662f\u5c0f\u5a49\uff0c\u4e00\u7897\u70ed\u6c14\u817e\u817e\u7684\u5c0f\u7c73\u996d\uff5e');
        }, 1800);
    }

    function stop() {
        started = false;
        cancelAnimationFrame(rafId);
        clearTimeout(idleTimer);
        clearTimeout(sleepTimer);
        clearTimeout(blinkTimer);
        clearTimeout(sayTimer);
        clearTimeout(greetTimer);
        clearTimeout(bootTimer);
    }

    function blinkLoop() {
        clearTimeout(blinkTimer);
        blinkTimer = setTimeout(function () {
            if (mode !== 'sleep' && started) {
                pet.classList.add('is-blink');
                setTimeout(function () { pet.classList.remove('is-blink'); }, 120);
            }
            blinkLoop();
        }, 2400 + Math.random() * 4200);
    }

    /* ---------------- 眼神跟随（整张脸微微跟着鼠标） ---------------- */
    var faces = [];
    var lookRaf = 0;
    var pendingLook = null;

    function cacheFace() {
        faces = [];
        var nodes = sprite.querySelectorAll('.xw-face');
        for (var i = 0; i < nodes.length; i++) faces.push(nodes[i]);
    }

    function applyLook() {
        if (!pendingLook) return;
        var lx = pendingLook[0], ly = pendingLook[1];
        pendingLook = null;
        for (var i = 0; i < faces.length; i++) {
            faces[i].style.transform = 'translate(' + lx.toFixed(2) + 'px,' + ly.toFixed(2) + 'px)';
        }
    }

    function lookAt(cx, cy) {
        var rect = pet.getBoundingClientRect();
        if (!rect.width) return;
        var px = rect.left + rect.width / 2;
        var py = rect.top + rect.height * 0.45;
        var dx = cx - px, dy = cy - py;
        var lx = Math.max(-3, Math.min(3, dx / 110));
        var ly = Math.max(-2.2, Math.min(2.2, dy / 150));
        pendingLook = [lx, ly];
        if (!lookRaf) lookRaf = requestAnimationFrame(function () { lookRaf = 0; applyLook(); });
    }

    /* ---------------- 拖拽 / 点击 ---------------- */
    var drag = { active: false, moved: false, ox: 0, oy: 0, sx: 0, sy: 0 };

    pet.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        drag.active = true;
        drag.moved = false;
        drag.sx = e.clientX;
        drag.sy = e.clientY;
        var rect = pet.getBoundingClientRect();
        drag.ox = e.clientX - rect.left;
        drag.oy = e.clientY - rect.top;
        try { pet.setPointerCapture(e.pointerId); } catch (err) {}
        lastInteract = Date.now();
        if (mode === 'sleep') toIdle();
        e.stopPropagation();
    });

    pet.addEventListener('pointermove', function (e) {
        if (!drag.active) return;
        var moved = Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy);
        if (!drag.moved && moved > 5) {
            drag.moved = true;
            setMode('drag');
        }
        if (!drag.moved) return;
        x = e.clientX - drag.ox;
        y = window.innerHeight - groundOffset - H - (e.clientY - drag.oy);
        if (x < 0) x = 0;
        if (x > maxX) x = maxX;
        if (y < 0) y = 0;
        if (y > maxY) y = maxY;
        render();
    });

    function endDrag(e) {
        if (!drag.active) return;
        drag.active = false;
        try { pet.releasePointerCapture(e.pointerId); } catch (err) {}
        if (!drag.moved) { interact(); return; }
        /* 松手即停靠：停在当前高度，不再下落 */
        perch = y;
        savePosition();
        toIdle();
    }

    pet.addEventListener('pointerup', endDrag);
    pet.addEventListener('pointercancel', endDrag);

    pet.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            interact();
        }
    });

    /* 右键唤出删除键（触屏长按同效），平时不显示 × */
    var menuTimer = 0, pressTimer = 0;

    function openMenu() {
        pet.classList.add('is-menu');
        clearTimeout(menuTimer);
        menuTimer = setTimeout(closeMenu, 5000);
    }

    function closeMenu() {
        clearTimeout(menuTimer);
        pet.classList.remove('is-menu');
    }

    pet.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        openMenu();
    });

    pet.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        clearTimeout(pressTimer);
        pressTimer = setTimeout(openMenu, 550);
    });

    ['pointerup', 'pointercancel'].forEach(function (t) {
        pet.addEventListener(t, function () { clearTimeout(pressTimer); });
    });

    pet.addEventListener('pointermove', function () {
        if (drag.moved) clearTimeout(pressTimer);
    });

    document.addEventListener('pointerdown', function (e) {
        if (!pet.contains(e.target)) closeMenu();
    }, true);

    hideBtn.setAttribute('title', '\u9690\u85cf\u5c0f\u5a49');

    hideBtn.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    hideBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeMenu();
        hidePet();
    });

    chip.addEventListener('click', showPet);
    chip.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPet(); }
    });

    /* ---------------- 显示 / 隐藏 ---------------- */
    function hidePet() {
        lsSet(HIDE_KEY, '1');
        stop();
        layer.style.display = 'none';
        chip.classList.add('is-show');
    }

    function showPet() {
        lsSet(HIDE_KEY, '0');
        if (!layer.parentNode) document.body.appendChild(layer);
        layer.style.display = '';
        chip.classList.remove('is-show');
        measure();
        start();
        say('\u6211\u56de\u6765\u5566\uff5e');
    }

    /* ---------------- 全局监听 ---------------- */
    document.addEventListener('mousemove', function (e) {
        if (!started || document.hidden) return;
        lookAt(e.clientX, e.clientY);
    }, { passive: true });

    document.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches[0]) lookAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    window.addEventListener('resize', function () { measure(); });

    window.addEventListener('hashchange', function () {
        setTimeout(function () {
            if (!started) return;
            say(pickLine());
            if (mode === 'sleep') toIdle();
            updateContent();
        }, 420);
        setTimeout(function () {
            if (started) updateContent();
        }, 1300);
    });

    if (reduceMQ.addEventListener) {
        reduceMQ.addEventListener('change', function (e) { reduce = e.matches; });
    }

    document.addEventListener('visibilitychange', function () {
        if (!document.hidden) lastTs = 0;
    });

    /* ---------------- 启动 ---------------- */
    function init() {
        document.body.appendChild(layer);
        document.body.appendChild(chip);
        measure();
        loadPosition();
        cacheFace();
        if (lsGet(HIDE_KEY) === '1') {
            layer.style.display = 'none';
            chip.classList.add('is-show');
            return;
        }
        start();
        updateContent();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
