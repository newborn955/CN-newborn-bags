-- 味你而来 · 美食社区 数据库 schema
-- 在 Supabase 控制台的 SQL Editor 中一次性执行本文件。

create extension if not exists "pgcrypto";

-- 帖子（含“分享帖”与“美食评价帖”：评价帖带 dish 与 rating）
create table if not exists public.posts (
    id          uuid primary key default gen_random_uuid(),
    author_id   text    not null,
    author_name text    not null,
    title       text    not null,
    content     text    not null,
    images      text[]  not null default '{}',
    dish        text,                       -- 关联菜名（评价帖使用）
    rating      smallint check (rating is null or rating between 1 and 5),
    created_at  timestamptz not null default now()
);
create index if not exists posts_created_at_idx on public.posts (created_at desc);
create index if not exists posts_dish_idx      on public.posts (dish);

-- 评论（parent_id 用于“回复”）
create table if not exists public.comments (
    id          uuid primary key default gen_random_uuid(),
    post_id     uuid not null references public.posts (id) on delete cascade,
    author_id   text not null,
    author_name text not null,
    parent_id   uuid references public.comments (id) on delete cascade,
    content     text not null,
    created_at  timestamptz not null default now()
);
create index if not exists comments_post_id_idx on public.comments (post_id, created_at);

-- 点赞（用户对帖子/评论各只能点一次）
create table if not exists public.likes (
    id          uuid primary key default gen_random_uuid(),
    user_id     text not null,
    target_type text not null check (target_type in ('post', 'comment')),
    target_id   uuid not null,
    created_at  timestamptz not null default now(),
    unique (user_id, target_type, target_id)
);
create index if not exists likes_target_idx on public.likes (target_type, target_id);

-- 行级安全：公开可读；匿名可写；删除/修改通过 SECURITY DEFINER 函数校验作者身份
alter table public.posts    enable row level security;
alter table public.comments enable row level security;
alter table public.likes    enable row level security;

drop policy if exists "posts_select"    on public.posts;
create policy "posts_select"    on public.posts    for select using (true);
drop policy if exists "posts_insert"    on public.posts;
create policy "posts_insert"    on public.posts    for insert with check (true);

drop policy if exists "comments_select" on public.comments;
create policy "comments_select" on public.comments for select using (true);
drop policy if exists "comments_insert" on public.comments;
create policy "comments_insert" on public.comments for insert with check (true);

drop policy if exists "likes_select"   on public.likes;
create policy "likes_select"   on public.likes   for select using (true);
drop policy if exists "likes_insert"   on public.likes;
create policy "likes_insert"   on public.likes   for insert with check (true);
drop policy if exists "likes_delete"   on public.likes;
create policy "likes_delete"   on public.likes   for delete using (true);

-- 删除校验：仅作者可删自己的帖子 / 评论
create or replace function public.delete_post(post_id uuid, author_id text)
returns void language plpgsql security definer as $$
begin
    delete from public.posts where id = post_id and posts.author_id = delete_post.author_id;
end; $$;

create or replace function public.delete_comment(comment_id uuid, author_id text)
returns void language plpgsql security definer as $$
begin
    delete from public.comments where id = comment_id and comments.author_id = delete_comment.author_id;
end; $$;

-- 存储桶（在 Supabase 控制台手动创建）：
--   名称：post-images   类型：public
--   策略：public 可读；anon 角色可 insert（写入帖子配图）
