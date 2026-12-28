/* 味你而来 · 美食社区模块
 * 功能：图文发帖分享、对某道菜评价打分、点赞、评论、回复。
 * 存储：配置了 Supabase 即为全站共享；未配置时自动回退到本机 localStorage（仅预览）。
 */
(function () {
    'use strict';

    var cfg = window.APP_CONFIG || {};
    var SUPABASE_URL = cfg.SUPABASE_URL || '';
    var SUPABASE_ANON_KEY = cfg.SUPABASE_ANON_KEY || '';
    var sb = (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase)
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
        : null;
    var USE_CLOUD = !!sb;

    var LS_POSTS = 'wnl_community_posts';
    var LS_COMMENTS = 'wnl_community_comments';
    var LS_LIKES = 'wnl_community_likes';
    var ANON_KEY = 'wnl_anon_id';

    function escapeHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function uid() { return 'id_' + Math.random().toString(36).slice(2) + Date.now().toString(36); }
    function getAnonId() {
        var id = null; try { id = localStorage.getItem(ANON_KEY); } catch (e) {}
        if (!id) { id = 'anon_' + Math.random().toString(36).slice(2) + Date.now().toString(36); try { localStorage.setItem(ANON_KEY, id); } catch (e) {} }
        return id;
    }
    function currentUser() { try { return window.getCurrentUser ? window.getCurrentUser() : null; } catch (e) { return null; } }
    function currentAuthor() {
        var u = currentUser();
        if (u && u.id) return { id: u.id, name: u.nickname || u.username || '美食家' };
        return { id: getAnonId(), name: '匿名美食家' };
    }
    function timeAgo(d) {
        var t = new Date(d).getTime(); if (isNaN(t)) return '';
        var s = Math.floor((Date.now() - t) / 1000);
        if (s < 60) return '刚刚';
        if (s < 3600) return Math.floor(s / 60) + ' 分钟前';
        if (s < 86400) return Math.floor(s / 3600) + ' 小时前';
        if (s < 2592000) return Math.floor(s / 86400) + ' 天前';
        return new Date(t).toLocaleDateString('zh-CN');
    }
    function renderStars(n) {
        n = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
        var s = ''; for (var i = 1; i <= 5; i++) s += (i <= n ? '★' : '☆');
        return '<span class="stars">' + s + '</span>';
    }
    function lsGet(key, def) { try { var r = localStorage.getItem(key); return r ? JSON.parse(r) : def; } catch (e) { return def; } }
    function lsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

    /* ---------- 存储抽象层 ---------- */
    function fetchAllPosts() {
        if (USE_CLOUD) return sb.from('posts').select('*').order('created_at', { ascending: false }).limit(300).then(function (r) { if (r.error) throw r.error; return r.data || []; });
        return Promise.resolve(lsGet(LS_POSTS, []));
    }
    function addPost(post) {
        if (USE_CLOUD) return sb.from('posts').insert([{ author_id: post.author_id, author_name: post.author_name, title: post.title, content: post.content, images: post.images || [], dish: post.dish || null, rating: post.rating || null }]).select().single().then(function (r) { if (r.error) throw r.error; return r.data; });
        var row = Object.assign({ id: uid(), created_at: new Date().toISOString() }, post);
        var arr = lsGet(LS_POSTS, []); arr.unshift(row); lsSet(LS_POSTS, arr); return Promise.resolve(row);
    }
    function fetchPost(id) {
        if (USE_CLOUD) return sb.from('posts').select('*').eq('id', id).maybeSingle().then(function (r) { if (r.error) throw r.error; return r.data; });
        return Promise.resolve(lsGet(LS_POSTS, []).filter(function (p) { return p.id === id; })[0] || null);
    }
    function deletePost(id, authorId) {
        if (USE_CLOUD) return sb.rpc('delete_post', { post_id: id, author_id: authorId }).then(function (r) { if (r.error) throw r.error; });
        lsSet(LS_POSTS, lsGet(LS_POSTS, []).filter(function (p) { return !(p.id === id && p.author_id === authorId); })); return Promise.resolve();
    }
    function fetchComments(postId) {
        if (USE_CLOUD) return sb.from('comments').select('*').eq('post_id', postId).order('created_at', { ascending: true }).then(function (r) { if (r.error) throw r.error; return r.data || []; });
        return Promise.resolve(lsGet(LS_COMMENTS, []).filter(function (c) { return c.post_id === postId; }));
    }
    function addComment(c) {
        if (USE_CLOUD) return sb.from('comments').insert([{ post_id: c.post_id, author_id: c.author_id, author_name: c.author_name, parent_id: c.parent_id || null, content: c.content }]).select().single().then(function (r) { if (r.error) throw r.error; return r.data; });
        var row = Object.assign({ id: uid(), created_at: new Date().toISOString() }, c);
        var arr = lsGet(LS_COMMENTS, []); arr.push(row); lsSet(LS_COMMENTS, arr); return Promise.resolve(row);
    }
    function deleteComment(id, authorId) {
        if (USE_CLOUD) return sb.rpc('delete_comment', { comment_id: id, author_id: authorId }).then(function (r) { if (r.error) throw r.error; });
        lsSet(LS_COMMENTS, lsGet(LS_COMMENTS, []).filter(function (c) { return !(c.id === id && c.author_id === authorId); })); return Promise.resolve();
    }
    function getLikes(type, ids) {
        if (!ids.length) return Promise.resolve({ counts: {}, liked: {} });
        var me = currentAuthor().id;
        if (USE_CLOUD) return sb.from('likes').select('target_id, user_id').eq('target_type', type).in('target_id', ids).then(function (r) {
            if (r.error) throw r.error; var counts = {}, liked = {}; (r.data || []).forEach(function (l) { counts[l.target_id] = (counts[l.target_id] || 0) + 1; if (l.user_id === me) liked[l.target_id] = true; }); return { counts: counts, liked: liked };
        });
        var arr = lsGet(LS_LIKES, []).filter(function (l) { return l.target_type === type && ids.indexOf(l.target_id) >= 0; });
        var counts = {}, liked = {}; arr.forEach(function (l) { counts[l.target_id] = (counts[l.target_id] || 0) + 1; if (l.user_id === me) liked[l.target_id] = true; });
        return Promise.resolve({ counts: counts, liked: liked });
    }
    function toggleLike(type, targetId) {
        var me = currentAuthor().id;
        if (USE_CLOUD) return sb.from('likes').select('id').eq('target_type', type).eq('target_id', targetId).eq('user_id', me).maybeSingle().then(function (r) {
            if (r.error) throw r.error;
            if (r.data) return sb.from('likes').delete().eq('id', r.data.id).then(function (d) { if (d.error) throw d.error; return false; });
            return sb.from('likes').insert([{ user_id: me, target_type: type, target_id: targetId }]).then(function (d) { if (d.error) throw d.error; return true; });
        });
        var arr = lsGet(LS_LIKES, []);
        var i = arr.findIndex(function (l) { return l.target_type === type && l.target_id === targetId && l.user_id === me; });
        if (i >= 0) { arr.splice(i, 1); lsSet(LS_LIKES, arr); return Promise.resolve(false); }
        arr.push({ id: uid(), user_id: me, target_type: type, target_id: targetId, created_at: new Date().toISOString() }); lsSet(LS_LIKES, arr); return Promise.resolve(true);
    }
    function uploadImages(files) {
        var urls = []; var chain = Promise.resolve();
        Array.prototype.forEach.call(files, function (file) {
            chain = chain.then(function () {
                if (USE_CLOUD) {
                    var ext = (file.name.split('.').pop() || 'png').toLowerCase();
                    var path = 'post-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
                    return sb.storage.from('post-images').upload(path, file, { upsert: false, cacheControl: '3600' }).then(function (r) {
                        if (r.error) { console.warn('图片上传失败', r.error); return null; }
                        return sb.storage.from('post-images').getPublicUrl(path).data.publicUrl;
                    });
                }
                return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.readAsDataURL(file); });
            }).then(function (u) { if (u) urls.push(u); });
        });
        return chain.then(function () { return urls; });
    }

    /* ---------- 样式注入 ---------- */
    function injectStyles() {
        if (document.getElementById('community-styles')) return;
        var css = [
            '.community-notice{background:#fff7ef;border:1px solid #f0d3b8;color:#a45a1e;padding:10px 14px;border-radius:10px;margin-bottom:18px;font-size:13px;}',
            '.community-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin:18px 0 22px;flex-wrap:wrap;}',
            '.community-head h1{font-size:26px;margin:0;}', '.community-sub{color:#777;margin:6px 0 0;font-size:14px;}',
            '.community-feed{display:grid;gap:18px;}',
            '.post-card{background:#fff;border-radius:16px;padding:18px 20px;box-shadow:0 4px 18px rgba(0,0,0,.06);transition:transform .15s;}',
            '.post-card:hover{transform:translateY(-2px);}', '.post-head{display:flex;align-items:center;gap:12px;margin-bottom:10px;position:relative;}',
            '.post-avatar{width:42px;height:42px;border-radius:50%;background:#e66a2c;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;flex:0 0 auto;}',
            '.post-avatar.sm{width:32px;height:32px;font-size:14px;}', '.post-author{font-weight:700;font-size:15px;}', '.post-author.sm{font-size:13px;}',
            '.post-time{color:#9a9a9a;font-size:12px;}', '.post-badge{position:absolute;right:0;top:0;background:#fff0e3;color:#e66a2c;font-size:12px;padding:3px 10px;border-radius:20px;}',
            '.post-title{font-size:18px;margin:4px 0 8px;}', '.post-rating{margin-bottom:6px;color:#f5a623;font-size:16px;}',
            '.post-content{color:#444;line-height:1.7;white-space:pre-wrap;word-break:break-word;margin:0 0 12px;}',
            '.post-images{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px;}', '.post-images img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;background:#f2f2f2;}',
            '.post-actions{display:flex;align-items:center;gap:18px;}', '.like-btn,.comment-link{background:none;border:none;cursor:pointer;color:#888;font-size:14px;padding:0;}',
            '.like-btn.liked{color:#e6455e;}', '.comment-link{color:#e66a2c;text-decoration:none;}', '.comment-link:hover{text-decoration:underline;}',
            '.composer-modal{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;}',
            '.composer{background:#fff;border-radius:16px;width:min(640px,100%);max-height:90vh;overflow:auto;padding:24px;}',
            '.composer h2{margin:0 0 14px;}', '.composer label{display:block;font-weight:600;margin:14px 0 6px;font-size:14px;}',
            '.composer input[type=text],.composer textarea{width:100%;border:1px solid #e2e2e2;border-radius:10px;padding:10px 12px;font:inherit;box-sizing:border-box;}',
            '.composer textarea{min-height:120px;resize:vertical;}', '.composer-rating{font-size:26px;color:#ddd;cursor:pointer;user-select:none;}',
            '.composer-rating span.on,.composer-rating span:hover{color:#f5a623;}', '.composer-preview{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;}',
            '.composer-preview img{width:72px;height:72px;object-fit:cover;border-radius:8px;}', '.composer-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:18px;}',
            '.cm-hint{color:#999;font-size:12px;margin-top:6px;}',
            '.comment{background:#fafafa;border-radius:12px;padding:12px 14px;margin-bottom:12px;}', '.comment .post-avatar{width:34px;height:34px;font-size:14px;}',
            '.comment-content{margin:8px 0;line-height:1.6;white-space:pre-wrap;word-break:break-word;}', '.comment-actions{display:flex;gap:14px;align-items:center;}',
            '.reply-btn{background:none;border:none;color:#e66a2c;cursor:pointer;font-size:13px;padding:0;}',
            '.replies{margin-top:10px;margin-left:18px;border-left:2px solid #eee;padding-left:12px;}',
            '.reply-form{margin-top:10px;}', '.reply-form textarea{width:100%;min-height:60px;border:1px solid #e2e2e2;border-radius:10px;padding:8px 10px;font:inherit;box-sizing:border-box;}',
            '.reply-form .composer-actions{margin-top:8px;}',
            '.post-detail-img{width:100%;max-height:420px;object-fit:cover;border-radius:14px;margin:8px 0 16px;background:#f2f2f2;}',
            '.dish-reviews{margin-top:8px;}', '.review-avg{color:#f5a623;font-size:15px;margin-left:10px;}', '.dish-review-list{margin-top:14px;}',
            '.review-item{background:#fff;border-radius:12px;padding:14px 16px;margin-bottom:12px;box-shadow:0 2px 10px rgba(0,0,0,.05);}',
            '.review-item .post-rating{margin-bottom:4px;}', '.review-item p{margin:6px 0 0;color:#444;line-height:1.6;white-space:pre-wrap;}',
            '.dish-reviews-actions{display:flex;align-items:center;gap:14px;margin:6px 0 4px;}'
        ].join('\n');
        var style = document.createElement('style'); style.id = 'community-styles'; style.textContent = css; document.head.appendChild(style);
    }

    /* ---------- 卡片渲染 ---------- */
    function postCard(p, likeCount, liked) {
        return '<article class="post-card" data-id="' + p.id + '">' +
            '<div class="post-head"><div class="post-avatar">' + escapeHtml((p.author_name || '?').slice(0, 1)) + '</div>' +
            '<div><div class="post-author">' + escapeHtml(p.author_name || '匿名') + '</div><div class="post-time">' + timeAgo(p.created_at) + '</div></div>' +
            (p.dish ? '<span class="post-badge">🍽️ ' + escapeHtml(p.dish) + '</span>' : '') + '</div>' +
            '<h3 class="post-title">' + escapeHtml(p.title) + '</h3>' +
            (p.rating ? '<div class="post-rating">' + renderStars(p.rating) + '</div>' : '') +
            '<p class="post-content">' + escapeHtml(p.content) + '</p>' +
            (p.images && p.images.length ? '<div class="post-images">' + p.images.slice(0, 4).map(function (src) { return '<img src="' + escapeHtml(src) + '" loading="lazy" alt="配图">'; }).join('') + '</div>' : '') +
            '<div class="post-actions"><button class="like-btn ' + (liked ? 'liked' : '') + '" data-id="' + p.id + '">♥ <span class="like-count">' + likeCount + '</span></button>' +
            '<a class="comment-link" href="#/post/' + p.id + '">💬 评论</a></div></article>';
    }
    function commentItem(c, replies, likes) {
        var lc = (likes.counts[c.id] || 0), lk = !!likes.liked[c.id];
        return '<div class="comment" data-id="' + c.id + '">' +
            '<div class="post-head"><div class="post-avatar sm">' + escapeHtml((c.author_name || '?').slice(0, 1)) + '</div>' +
            '<div><div class="post-author sm">' + escapeHtml(c.author_name || '匿名') + '</div><div class="post-time">' + timeAgo(c.created_at) + '</div></div></div>' +
            '<p class="comment-content">' + escapeHtml(c.content) + '</p>' +
            '<div class="comment-actions"><button class="like-btn sm ' + (lk ? 'liked' : '') + '" data-id="' + c.id + '">♥ <span class="like-count">' + lc + '</span></button>' +
            '<button class="reply-btn" data-id="' + c.id + '">回复</button></div>' +
            '<div class="reply-form" id="reply-' + c.id + '" style="display:none;"></div>' +
            (replies.length ? '<div class="replies">' + replies.map(function (r) { return commentItem(r, [], likes); }).join('') + '</div>' : '') + '</div>';
    }
    function renderCommentList(comments, likes) {
        if (!comments.length) return '<p class="empty-tip">还没有评论，来抢沙发～</p>';
        var top = comments.filter(function (c) { return !c.parent_id; });
        var byParent = {};
        comments.forEach(function (c) { if (c.parent_id) { (byParent[c.parent_id] = byParent[c.parent_id] || []).push(c); } });
        return top.map(function (c) { return commentItem(c, byParent[c.id] || [], likes); }).join('');
    }
    function bindLikeButtons(container) {
        container.querySelectorAll('.like-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var id = btn.dataset.id;
                toggleLike(btn.classList.contains('sm') && btn.closest('.comment') ? 'comment' : 'post', id).then(function (on) {
                    btn.classList.toggle('liked', on);
                    var span = btn.querySelector('.like-count');
                    span.textContent = (parseInt(span.textContent, 10) || 0) + (on ? 1 : -1);
                }).catch(function (e) { alert('操作失败：' + (e.message || e)); });
            });
        });
    }

    /* ---------- 社区首页 ---------- */
    function renderCommunity(app) {
        injectStyles();
        app.innerHTML = '<section class="community-page"><div class="container">' +
            (USE_CLOUD ? '' : '<div class="community-notice">当前未配置 Supabase，处于「本地预览模式」：帖子仅保存在你本机浏览器，别人看不到。配置后即为全站共享（详见 js/config.js）</div>') +
            '<div class="community-head"><div><h1>美食社区</h1><p class="community-sub">分享你做的菜、创作的美食，或给心仪的菜品打个分</p></div>' +
            '<button class="btn btn-primary" id="openComposerBtn">＋ 发帖分享</button></div>' +
            '<div id="communityFeed" class="community-feed"><div class="loading-tip">加载中…</div></div></div></section>';
        app.querySelector('#openComposerBtn').addEventListener('click', function () { openComposer(null, function () { loadFeed(app); }); });
        loadFeed(app);
    }
    function loadFeed(app, opts) {
        var feed = app.querySelector('#communityFeed'); if (!feed) return;
        feed.innerHTML = '<div class="loading-tip">加载中…</div>';
        fetchAllPosts().then(function (posts) {
            if (opts && opts.dish) posts = posts.filter(function (p) { return p.dish === opts.dish; });
            if (opts && opts.author) posts = posts.filter(function (p) { return p.author_id === opts.author; });
            if (opts && opts.q) { var q = String(opts.q).toLowerCase(); posts = posts.filter(function (p) { return (p.title + p.content).toLowerCase().indexOf(q) >= 0; }); }
            return getLikes('post', posts.map(function (p) { return p.id; })).then(function (lk) { return { posts: posts, lk: lk }; });
        }).then(function (res) {
            if (!res.posts.length) { feed.innerHTML = '<div class="empty-tip">还没有帖子，点击右上角“发帖分享”抢沙发吧～</div>'; return; }
            feed.innerHTML = res.posts.map(function (p) { return postCard(p, res.lk.counts[p.id] || 0, !!res.lk.liked[p.id]); }).join('');
            bindLikeButtons(feed);
        }).catch(function (e) { feed.innerHTML = '<div class="empty-tip">加载失败：' + escapeHtml(e.message || e) + '</div>'; });
    }

    /* ---------- 帖子详情 ---------- */
    function renderPostDetail(app, id) {
        injectStyles();
        app.innerHTML = '<div class="container"><div class="loading-tip">加载中…</div></div>';
        fetchPost(id).then(function (post) {
            if (!post) { app.innerHTML = '<div class="container"><div class="detail-card"><h2>帖子不存在</h2><p>该帖子可能已被删除。<a href="#/community">返回社区</a></p></div></div>'; return; }
            app.innerHTML = '<section class="section"><div class="container" style="max-width:760px;">' +
                '<a class="link-more" href="#/community">← 返回社区</a>' +
                '<div class="post-card" style="margin-top:14px;"><div class="post-head"><div class="post-avatar">' + escapeHtml((post.author_name || '?').slice(0, 1)) + '</div>' +
                '<div><div class="post-author">' + escapeHtml(post.author_name || '匿名') + '</div><div class="post-time">' + timeAgo(post.created_at) + '</div></div>' +
                (post.dish ? '<span class="post-badge">🍽️ ' + escapeHtml(post.dish) + '</span>' : '') + '</div>' +
                '<h3 class="post-title">' + escapeHtml(post.title) + '</h3>' +
                (post.rating ? '<div class="post-rating">' + renderStars(post.rating) + '</div>' : '') +
                (post.images && post.images.length ? post.images.map(function (src) { return '<img class="post-detail-img" src="' + escapeHtml(src) + '" alt="配图">'; }).join('') : '') +
                '<p class="post-content">' + escapeHtml(post.content) + '</p>' +
                '<div class="post-actions" style="margin-bottom:8px;"><button class="like-btn" id="postLike" data-id="' + post.id + '">♥ <span class="like-count">0</span></button>' +
                (currentAuthor().id === post.author_id ? '<button class="reply-btn" id="deletePost">删除</button>' : '') + '</div></div>' +
                '<div class="section-header" style="margin-top:22px;"><h2>评论</h2></div>' +
                '<div id="commentList"></div>' +
                '<div class="comment" style="margin-top:16px;"><textarea id="newComment" class="review-input" placeholder="写下你的评论…" style="width:100%;min-height:70px;"></textarea>' +
                '<div class="composer-actions"><button class="btn btn-primary" id="submitComment">发表评论</button></div></div></div></section>';
            fetchComments(post.id).then(function (comments) {
                return getLikes('comment', comments.map(function (c) { return c.id; })).then(function (lk) { return { comments: comments, lk: lk }; });
            }).then(function (res) {
                app.querySelector('#commentList').innerHTML = renderCommentList(res.comments, res.lk);
                bindCommentSection(app, post.id, res.comments);
            }).catch(function (e) { app.querySelector('#commentList').innerHTML = '<div class="empty-tip">评论加载失败：' + escapeHtml(e.message || e) + '</div>'; });
            getLikes('post', [post.id]).then(function (lk) { var b = app.querySelector('#postLike'); b.querySelector('.like-count').textContent = lk.counts[post.id] || 0; if (lk.liked[post.id]) b.classList.add('liked'); });
            if (app.querySelector('#postLike')) bindLikeButtons(app.querySelector('#postLike').parentNode);
            var del = app.querySelector('#deletePost');
            if (del) del.addEventListener('click', function () {
                if (!confirm('确定删除这篇帖子吗？')) return;
                deletePost(post.id, post.author_id).then(function () { location.hash = '#/community'; }).catch(function (e) { alert('删除失败：' + (e.message || e)); });
            });
        }).catch(function (e) { app.innerHTML = '<div class="container"><div class="detail-card"><h2>加载失败</h2><p>' + escapeHtml(e.message || e) + '</p></div></div>'; });
    }
    function bindCommentSection(app, postId, comments) {
        var submit = app.querySelector('#submitComment');
        if (submit) submit.addEventListener('click', function () {
            var ta = app.querySelector('#newComment'); var text = ta.value.trim();
            if (!text) { alert('评论内容不能为空'); return; }
            var a = currentAuthor();
            addComment({ post_id: postId, author_id: a.id, author_name: a.name, content: text }).then(function () { return fetchComments(postId); }).then(function (cs) {
                return getLikes('comment', cs.map(function (c) { return c.id; })).then(function (lk) { return { cs: cs, lk: lk }; });
            }).then(function (r) { app.querySelector('#commentList').innerHTML = renderCommentList(r.cs, r.lk); ta.value = ''; bindCommentSection(app, postId, r.cs); }).catch(function (e) { alert('评论失败：' + (e.message || e)); });
        });
        app.querySelectorAll('.reply-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var cid = btn.dataset.id; var box = app.querySelector('#reply-' + cid); if (!box) return;
                if (box.style.display !== 'none') { box.style.display = 'none'; box.innerHTML = ''; return; }
                box.style.display = 'block';
                box.innerHTML = '<textarea placeholder="回复 TA…" style="width:100%;min-height:56px;border:1px solid #e2e2e2;border-radius:10px;padding:8px 10px;font:inherit;box-sizing:border-box;"></textarea><div class="composer-actions"><button class="btn btn-primary btn-sm" data-send="' + cid + '">发送</button></div>';
                box.querySelector('[data-send]').addEventListener('click', function () {
                    var ta = box.querySelector('textarea'); var text = ta.value.trim();
                    if (!text) { alert('回复内容不能为空'); return; }
                    var a = currentAuthor();
                    addComment({ post_id: postId, author_id: a.id, author_name: a.name, parent_id: cid, content: text }).then(function () { return fetchComments(postId); }).then(function (cs) {
                        return getLikes('comment', cs.map(function (c) { return c.id; })).then(function (lk) { return { cs: cs, lk: lk }; });
                    }).then(function (r) { app.querySelector('#commentList').innerHTML = renderCommentList(r.cs, r.lk); bindCommentSection(app, postId, r.cs); }).catch(function (e) { alert('回复失败：' + (e.message || e)); });
                });
            });
        });
        bindLikeButtons(app.querySelector('#commentList'));
    }

    /* ---------- 菜品详情页的“社区评价”区块 ---------- */
    function mountDishReviews(app, dishName) {
        var el = app.querySelector('#dishReviews'); if (!el) return;
        el.innerHTML = '<div class="loading-tip">加载中…</div>';
        fetchAllPosts().then(function (posts) {
            var reviews = posts.filter(function (p) { return p.dish === dishName; });
            var avg = reviews.length ? (reviews.reduce(function (a, p) { return a + (p.rating || 0); }, 0) / reviews.length) : 0;
            var html = '<section class="section section-muted dish-reviews"><div class="container">' +
                '<div class="section-header"><h2>社区评价 · ' + escapeHtml(dishName) + '</h2>' +
                (reviews.length ? '<span class="review-avg">' + renderStars(Math.round(avg)) + ' ' + avg.toFixed(1) + '</span>' : '') + '</div>' +
                '<div class="dish-reviews-actions"><button class="btn btn-secondary" id="writeReviewBtn">写评价</button> <a class="link-more" href="#/community">去社区看看 →</a></div>' +
                '<div id="dishReviewList" class="dish-review-list">' +
                (reviews.length ? reviews.map(function (r) {
                    return '<div class="review-item" data-id="' + r.id + '"><div class="post-head"><div class="post-avatar sm">' + escapeHtml((r.author_name || '?').slice(0, 1)) + '</div>' +
                        '<div><div class="post-author sm">' + escapeHtml(r.author_name || '匿名') + '</div><div class="post-time">' + timeAgo(r.created_at) + '</div></div></div>' +
                        (r.rating ? '<div class="post-rating">' + renderStars(r.rating) + '</div>' : '') + '<p>' + escapeHtml(r.content) + '</p><a class="link-more" href="#/post/' + r.id + '">查看详情 →</a></div>';
                }).join('') : '<p class="empty-tip">还没有人评价这道菜，来当第一个吧～</p>') + '</div></div></section>';
            el.innerHTML = html;
            var wb = el.querySelector('#writeReviewBtn');
            if (wb) wb.addEventListener('click', function () { openComposer(dishName, function () { mountDishReviews(app, dishName); }); });
        }).catch(function () { el.innerHTML = ''; });
    }

    var composerEl = null, composerRating = 0, composerDone = null;
    function ensureComposer() {
        if (composerEl) return composerEl;
        var dishOpts = (window.recipeData || []).map(function (r) { return '<option value="' + escapeHtml(r.name) + '">'; }).join('');
        var u = currentUser();
        var modal = document.createElement('div'); modal.className = 'composer-modal'; modal.style.display = 'none';
        modal.innerHTML = '<div class="composer"><h2>发布到社区</h2>' +
            (u ? '<p class="cm-hint">将以「' + escapeHtml(u.nickname || u.username || '美食家') + '」的身份发布</p>' : '<p class="cm-hint">未登录，将以「匿名美食家」身份发布（右上角可登录绑定昵称）</p>') +
            '<label>标题</label><input type="text" id="cmTitle" maxlength="60" placeholder="例如：周末复刻的糖醋里脊，外酥里嫩！">' +
            '<label>关联菜品（选填，评价某道菜时填写）</label><input type="text" id="cmDish" list="dishOptions" maxlength="40" placeholder="输入菜名，可关联已有菜谱"><datalist id="dishOptions">' + dishOpts + '</datalist>' +
            '<label>评分（选填，关联菜品时建议打分）</label><div class="composer-rating" id="cmRating"><span data-v="1">★</span><span data-v="2">★</span><span data-v="3">★</span><span data-v="4">★</span><span data-v="5">★</span></div>' +
            '<label>内容</label><textarea id="cmContent" maxlength="2000" placeholder="说说这道菜的故事、做法心得，或你的真实评价～"></textarea>' +
            '<label>配图（选填，可多张）</label><input type="file" id="cmImages" accept="image/*" multiple><div class="composer-preview" id="cmPreview"></div>' +
            '<div class="composer-actions"><button class="btn btn-text" id="cmCancel">取消</button><button class="btn btn-primary" id="cmSubmit">发布</button></div></div>';
        document.body.appendChild(modal); composerEl = modal;
        var ratingBox = modal.querySelector('#cmRating');
        ratingBox.querySelectorAll('span').forEach(function (sp) {
            sp.addEventListener('click', function () { composerRating = parseInt(sp.dataset.v, 10); ratingBox.querySelectorAll('span').forEach(function (s) { s.classList.toggle('on', parseInt(s.dataset.v, 10) <= composerRating); }); });
        });
        modal.querySelector('#cmCancel').addEventListener('click', closeComposer);
        modal.addEventListener('click', function (e) { if (e.target === modal) closeComposer(); });
        modal.querySelector('#cmImages').addEventListener('change', function () {
            var prev = modal.querySelector('#cmPreview'); prev.innerHTML = '';
            Array.prototype.forEach.call(this.files, function (f) { var img = document.createElement('img'); img.src = URL.createObjectURL(f); prev.appendChild(img); });
        });
        modal.querySelector('#cmSubmit').addEventListener('click', submitComposer);
        return modal;
    }
    function openComposer(prefillDish, onDone) {
        injectStyles();
        var modal = ensureComposer();
        composerDone = onDone || null; composerRating = 0;
        modal.querySelector('#cmTitle').value = ''; modal.querySelector('#cmDish').value = prefillDish || '';
        modal.querySelector('#cmContent').value = ''; modal.querySelector('#cmPreview').innerHTML = '';
        modal.querySelector('#cmRating').querySelectorAll('span').forEach(function (s) { s.classList.remove('on'); });
        modal.style.display = 'flex';
    }
    function closeComposer() { if (composerEl) composerEl.style.display = 'none'; }
    function submitComposer() {
        if (!composerEl) return;
        var title = composerEl.querySelector('#cmTitle').value.trim();
        var content = composerEl.querySelector('#cmContent').value.trim();
        if (!title || !content) { alert('标题和内容都不能为空哦'); return; }
        var dish = composerEl.querySelector('#cmDish').value.trim();
        var files = composerEl.querySelector('#cmImages').files;
        var btn = composerEl.querySelector('#cmSubmit'); btn.disabled = true; btn.textContent = '发布中…';
        uploadImages(files).then(function (urls) {
            var a = currentAuthor();
            return addPost({ author_id: a.id, author_name: a.name, title: title, content: content, images: urls, dish: dish || null, rating: composerRating || null });
        }).then(function () {
            closeComposer(); btn.disabled = false; btn.textContent = '发布';
            if (typeof composerDone === 'function') composerDone();
        }).catch(function (e) { alert('发布失败：' + (e.message || e)); btn.disabled = false; btn.textContent = '发布'; });
    }
    window.CommunityApp = {
        renderCommunity: renderCommunity,
        renderPostDetail: renderPostDetail,
        mountDishReviews: mountDishReviews,
        openComposer: openComposer
    };
})();
