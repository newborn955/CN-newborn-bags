// 站点运行配置
// 要开启「全站共享」的美食社区，请在这里填入你的 Supabase 项目信息：
//   1) 打开 https://supabase.com 免费创建项目
//   2) Project Settings -> Data API 复制 Project URL 与 anon public key
//   3) 在 SQL Editor 执行本仓库 supabase/schema.sql
//   4) Storage 中创建名为 post-images 的 public 桶（用于帖子图片）
// 若留空，则社区自动回退为「本地预览模式」（数据只存本机浏览器，别人看不到）。
window.APP_CONFIG = {
    SUPABASE_URL: '',
    SUPABASE_ANON_KEY: ''
};
