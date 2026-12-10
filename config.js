// ウェブサイト版の設定（npm run build:site で site/config.js になる）。
// supabaseUrl・supabaseKey（anon の公開キー。秘密ではない）を入れると、ログイン同期が使える。空ならログインなしで動く。
// 手順は docs/publish-guide.md。
window.BUBU_CONFIG = {
  supabaseUrl: "https://movqyvyqyqsvolkewdqo.supabase.co",
  supabaseKey: "sb_publishable_aRcLwrcGn732Z8T1T-g3lA_KUeBNhEw",
  google: false, // Googleログインも出すときは true（Supabase 側で Google を有効にしてから）
  aboutUrl: "about.html"
};
