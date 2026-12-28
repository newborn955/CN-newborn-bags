/* ============================================================
   小婉 · 片头动画引擎
   - 舞台 1600×900，所有动效按时间 t 计算（无 CSS 动画 → 可逐帧导出）
   - 网页遮罩播放 / 独立页面播放 / ?t=2.3 定格取帧，三种用法同一套代码
   ============================================================ */
(function () {
    'use strict';

    var W = 1600, H = 900;
    var DUR = 6.2;
    var TITLE = '味你而来';
    var SUB = '让美食更近一步';
    var DISHES = [
        { src: 'images/wenchang-chicken.png' },
        { src: 'images/dongpo-pork.png' },
        { src: 'images/mapo-tofu.png' }
    ];
    var FROM = [[-460, 90], [40, -470], [470, 90]];

    /* ---------------- 工具 ---------------- */
    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
    function lerp(a, b, k) { return a + (b - a) * k; }
    function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
    function easeIn(x) { return x * x * x; }
    function easeInOut(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function backOut(x, s) {
        s = (s == null) ? 1.6 : s;
        var c = s + 1;
        return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
    }

    var state = null;

    /* ---------------- 构建 ---------------- */
    function build(host) {
        host.className = 'xi-scene';

        var svg = (window.__XW_SVG || '').replace(/xw/g, 'xi');

        var dots = '';
        for (var i = 0; i < 16; i++) {
            var l = (7 + i * 6.1) % 96, tp = (11 + i * 17.3) % 88;
            dots += '<span class="xi-dot" style="left:' + l.toFixed(1) + '%;top:' + tp.toFixed(1) + '%;"></span>';
        }

        var dishes = '';
        DISHES.forEach(function (d, idx) {
            dishes += '<div class="xi-dish" data-i="' + idx + '"><img src="' + d.src + '" alt=""></div>';
        });

        var grains = '';
        for (var g = 0; g < 9; g++) grains += '<span class="xi-grain" data-i="' + g + '"></span>';

        var chars = TITLE.split('').map(function (c) {
            return '<span class="xi-ch">' + c + '</span>';
        }).join('');

        host.innerHTML =
            '<div class="xi-bg"></div>' +
            '<div class="xi-dots">' + dots + '</div>' +
            '<div class="xi-dishes">' + dishes + '</div>' +
            '<div class="xi-cast"><div class="xi-mascot">' + svg + '</div></div>' +
            '<div class="xi-grains">' + grains + '</div>' +
            '<div class="xi-shine"></div>' +
            '<div class="xi-title"><div class="xi-chars">' + chars + '</div>' +
            '<div class="xi-sub">' + SUB + '</div></div>';

        state = {
            host: host,
            bg: host.querySelector('.xi-bg'),
            dots: [].slice.call(host.querySelectorAll('.xi-dot')),
            dishes: [].slice.call(host.querySelectorAll('.xi-dish')),
            mascot: host.querySelector('.xi-mascot'),
            body: host.querySelector('.xi-body'),
            dashes: host.querySelector('.xi-dashes'),
            grains: [].slice.call(host.querySelectorAll('.xi-grain')),
            chars: [].slice.call(host.querySelectorAll('.xi-ch')),
            sub: host.querySelector('.xi-sub'),
            shine: host.querySelector('.xi-shine')
        };

        return host;
    }

    /* ---------------- 按时间渲染一帧 ---------------- */
    function renderAt(t) {
        if (!state) return;
        var s = state, i;

        /* 背景：从放大状态落定 */
        var bp = seg(t, 0, 0.6);
        s.bg.style.opacity = String(easeOut(bp));
        s.bg.style.transform = 'scale(' + lerp(1.16, 1, easeOut(bp)).toFixed(4) + ')';

        /* 漂浮米粒 */
        for (i = 0; i < s.dots.length; i++) {
            var d = s.dots[i];
            var ap = seg(t, 0.15 + i * 0.03, 0.9 + i * 0.03);
            var ph = i * 1.7;
            d.style.opacity = String(ap * (0.16 + (i % 4) * 0.05));
            d.style.transform = 'translate3d(' + (Math.sin(ph + t * 0.9) * 26).toFixed(1) + 'px,' +
                (Math.cos(ph * 1.3 + t * 0.7) * 22 - t * (7 + (i % 5) * 3)).toFixed(1) + 'px,0) ' +
                'rotate(' + (Math.sin(ph + t) * 14).toFixed(1) + 'deg)';
        }

        /* 小婉：落下 */
        var drop = seg(t, 0.42, 1.22);
        var dropY = (1 - backOut(drop, 1.5)) * -680;

        /* 落地压扁 */
        var land = seg(t, 1.18, 1.52);
        var squash = Math.sin(land * Math.PI) * 0.16 * (1 - land * 0.4);

        /* 三次小跳 */
        var hopLift = 0, hopPhase = -1;
        var hops = [2.85, 3.15, 3.45];
        for (i = 0; i < hops.length; i++) {
            var hp = seg(t, hops[i], hops[i] + 0.3);
            if (hp > 0 && hp < 1) { hopLift = Math.sin(Math.PI * hp) * 112; hopPhase = i; }
        }

        /* 往左挪，给标题让位 */
        var shift = easeInOut(seg(t, 3.7, 4.25));
        var moveX = lerp(0, -170, shift);

        /* 待机呼吸 */
        var breathe = t > 1.2 ? Math.sin((t - 1.2) * 2.1) * 5 : 0;
        var tilt = seg(t, 2.05, 2.5) * -2.4 * (1 - seg(t, 3.1, 3.5));

        s.mascot.style.transform = 'translate3d(' + moveX.toFixed(1) + 'px,' +
            (dropY - hopLift + breathe).toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';

        if (s.body) {
            s.body.style.transform = 'scale(' + (1 + squash * 0.85).toFixed(4) + ',' +
                (1 - squash).toFixed(4) + ')';
        }

        /* 能量线：跳的时候胀一下 */
        if (s.dashes) {
            var dk = hopLift > 0 ? 1 + hopLift / 400 : 1;
            s.dashes.style.transform = 'scale(' + dk.toFixed(3) + ')';
        }

        /* 表情 */
        var drool = t > 2.1 && t < 2.78;
        var blink = (t > 1.9 && t < 2.02) || (t > 3.6 && t < 3.7) || (t > 5.4 && t < 5.5);
        var wow = t > 1.24 && t < 1.86;
        s.mascot.classList.toggle('xi-mood-drool', drool);
        s.mascot.classList.toggle('xi-mood-wow', wow);
        s.mascot.classList.toggle('xi-blink', blink);

        /* 菜品：飞入 → 停留 → 退到背景 */
        for (i = 0; i < s.dishes.length; i++) {
            var el = s.dishes[i];
            var t0 = 1.3 + i * 0.16;
            var p = seg(t, t0, t0 + 0.9);
            var k = backOut(p, 1.25);
            var out = easeIn(seg(t, 3.35 + i * 0.06, 4.05 + i * 0.06));
            var floatY = Math.sin(t * 1.6 + i * 2) * 7;
            var x = FROM[i][0] * (1 - k) + (i - 1) * 90 * out;
            var y = FROM[i][1] * (1 - k) + (-70 * out) + floatY;
            el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' +
                lerp(1, 0.74, out).toFixed(3) + ')';
            el.style.opacity = p <= 0 ? '0' : String((1 - out * 0.84).toFixed(3));
        }

        /* 米粒：每跳掉三颗 */
        for (i = 0; i < s.grains.length; i++) {
            var gr = s.grains[i];
            var hi = Math.floor(i / 3);
            var lane = i % 3;
            var gt0 = hops[hi] + 0.04 + lane * 0.05;
            var gp = seg(t, gt0, gt0 + 0.62);
            if (gp <= 0 || gp >= 1) { gr.style.opacity = '0'; continue; }
            var gx = 620 + 150 + moveX + (lane - 1) * 34 + (lane % 2 ? 34 : -34) * gp;
            var gy = 713 - 26 - 34 * easeOut(gp);
            gr.style.opacity = String((1 - gp).toFixed(3));
            gr.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0) rotate(' +
                (gp * 260).toFixed(0) + 'deg)';
        }

        /* 标题逐字上浮 */
        for (i = 0; i < s.chars.length; i++) {
            var cp = seg(t, 3.95 + i * 0.09, 4.52 + i * 0.09);
            s.chars[i].style.opacity = String(easeOut(cp).toFixed(3));
            s.chars[i].style.transform = 'translate3d(0,' +
                ((1 - backOut(cp, 1.2)) * 52).toFixed(1) + 'px,0)';
        }

        /* 副标题 */
        var sp = seg(t, 4.58, 5.02);
        s.sub.style.opacity = String(easeOut(sp).toFixed(3));
        s.sub.style.transform = 'translate3d(0,' + ((1 - easeOut(sp)) * 16).toFixed(1) + 'px,0)';

        /* 高光扫过标题 */
        var shp = seg(t, 4.95, 5.6);
        s.shine.style.opacity = (shp > 0 && shp < 1) ? '0.9' : '0';
        s.shine.style.transform = 'translate3d(' + lerp(-380, 1980, easeInOut(shp)).toFixed(1) + 'px,0,0) skewX(-14deg)';
    }

    /* ---------------- 播放 ---------------- */
    function play(host, opts) {
        opts = opts || {};
        var raf = 0, start = null, stopped = false;

        function tick(now) {
            if (stopped) return;
            if (start === null) start = now;
            var t = (now - start) / 1000;
            renderAt(Math.min(t, DUR));
            if (t < DUR) raf = requestAnimationFrame(tick);
            else if (opts.onEnd) opts.onEnd();
        }

        renderAt(0);
        raf = requestAnimationFrame(tick);

        return {
            stop: function () {
                stopped = true;
                if (raf) cancelAnimationFrame(raf);
            }
        };
    }

    /* ---------------- 按窗口缩放舞台（独立页面 / 预览用） ---------------- */
    function fit() {
        if (!state) return;
        var host = state.host;
        if (!host) return;
        var vw = window.innerWidth, vh = window.innerHeight;
        var k = Math.min(vw / W, vh / H);
        host.style.transform = 'scale(' + k + ')';
        host.style.left = Math.round((vw - W * k) / 2) + 'px';
        host.style.top = Math.round((vh - H * k) / 2) + 'px';
    }

    /* ---------------- 全站片头遮罩 ---------------- */
    function mountOverlay() {
        if (window.__xiMounted) return null;
        window.__xiMounted = true;

        var host = document.createElement('div');
        host.className = 'xi-overlay';

        var stage = document.createElement('div');
        host.appendChild(stage);

        var skip = document.createElement('button');
        skip.type = 'button';
        skip.className = 'xi-skip';
        skip.textContent = '跳过 ›';
        host.appendChild(skip);

        document.body.appendChild(host);
        document.documentElement.classList.add('xi-lock');

        build(stage);
        fit();
        window.addEventListener('resize', fit);

        var player = null, closed = false;

        function close() {
            if (closed) return;
            closed = true;
            if (player) player.stop();
            document.documentElement.classList.remove('xi-lock');
            host.classList.add('xi-out');
            setTimeout(function () {
                if (host.parentNode) host.parentNode.removeChild(host);
            }, 620);
            document.dispatchEvent(new CustomEvent('xi:intro-end'));
        }

        skip.addEventListener('click', close);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') close();
        });

        player = play(stage, { onEnd: close });
        return { close: close };
    }

    /* ---------------- 对外接口 ---------------- */
    window.XW_INTRO = {
        width: W,
        height: H,
        duration: DUR,
        build: build,
        renderAt: renderAt,
        play: play,
        fit: fit,
        mountOverlay: mountOverlay
    };

    /* ---------------- 自动挂载（除非 URL 带 ?nointro 或用户要求减少动效） ---------------- */
    function autoMount() {
        try {
            if (/[?&]nointro\b/.test(location.search)) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            if (document.body.classList.contains('xi-off')) return;
            mountOverlay();
        } catch (e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', autoMount);
    } else {
        autoMount();
    }
})();
