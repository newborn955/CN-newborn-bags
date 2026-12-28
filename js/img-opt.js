/* ============================================================
   图片增强：把 images/xxx.png 升级成 <picture> + WebP 多档 srcset
   · 数据来自 js/img-manifest.js（由 tools/optimize-images.py 生成）
   · 补 width / height，避免图片加载时页面跳动（CLS）
   · 原图不动：PNG 仍是兜底，浏览器不支持 WebP 时自动回退
   ============================================================ */
(function () {
    'use strict';

    var META = window.IMG_META || {};
    var DEFAULT_SIZES = '(max-width: 700px) 100vw, 420px';
    var SIZES_MAP = [
        ['.carousel-visual', '100vw'],
        ['.detail-hero-image', '(max-width: 1200px) 100vw, 1152px'],
        ['.recipe-image', '(max-width: 700px) 100vw, 420px'],
        ['.history-image', '140px'],
        ['.post-images', '(max-width: 700px) 50vw, 320px']
    ];

    function metaOf(src) {
        // 文件名里可能带中文（例如「超写实美食摄影_…png」），所以不用 \w
        var m = /(?:^|\/)images\/(.+?)\.png(?:\?.*)?$/.exec(src || '');
        return (m && META[m[1]]) ? META[m[1]] : null;
    }

    function sizesFor(img) {
        for (var i = 0; i < SIZES_MAP.length; i++) {
            if (img.closest(SIZES_MAP[i][0])) return SIZES_MAP[i][1];
        }
        return DEFAULT_SIZES;
    }

    function upgrade(img) {
        if (!img || img.dataset.imgopt) return;
        var meta = metaOf(img.getAttribute('src'));
        img.dataset.imgopt = '1';
        if (!meta || !meta.v || !meta.v.length) return;

        if (!img.getAttribute('width')) img.setAttribute('width', meta.w);
        if (!img.getAttribute('height')) img.setAttribute('height', meta.h);
        if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');

        var parent = img.parentElement;
        if (parent && parent.tagName === 'PICTURE') return; // 已经处理过

        var srcset = meta.v.map(function (v) { return v.f + ' ' + v.w + 'w'; }).join(', ');
        var pic = document.createElement('picture');
        pic.className = 'img-opt-picture';
        var source = document.createElement('source');
        source.type = 'image/webp';
        source.srcset = srcset;
        source.sizes = sizesFor(img);
        pic.appendChild(source);
        parent.insertBefore(pic, img);
        pic.appendChild(img);
    }

    function sweep(root) {
        var list = (root || document).querySelectorAll('img:not([data-imgopt])');
        for (var i = 0; i < list.length; i++) upgrade(list[i]);
    }

    var pending = false;
    function schedule() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(function () {
            pending = false;
            sweep(document.getElementById('app') || document);
        });
    }

    function boot() {
        sweep(document);
        // 头像 / 帖子图等异步插入的图片也要处理
        var app = document.getElementById('app');
        if (app && window.MutationObserver) {
            new MutationObserver(schedule).observe(app, { childList: true, subtree: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }
})();
