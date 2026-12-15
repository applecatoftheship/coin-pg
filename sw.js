// Coin PG の裏方（サービスワーカー）
// ねらい：(1) 公開先を更新したら、次に開いた時に必ず新しい版になる　(2) 電波がない時は、前に読んだ版で遊べる
// やり方：つながっている時は毎回ネットから取り直し（取れたら控えを上書き）、取れない時だけ控えを使う
const CACHE = 'coinpg-20261215013011';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './vfx/fb_cloud_01.webp', './vfx/fb_explosion_01.webp', './vfx/fb_explosion_smoke_01.webp', './vfx/fb_fire_01.webp', './vfx/fb_wispy_smoke_01.webp', './vfx/kp_circle_02.webp', './vfx/kp_flare_01.webp', './vfx/kp_light_02.webp', './vfx/kp_smoke_03.webp', './vfx/kp_spark_01.webp', './vfx/kp_spark_02.webp', './vfx/kp_spark_04.webp', './vfx/kp_star_01.webp', './vfx/kp_trace_02.webp', './vfx/kp_twirl_01.webp', './vfx/ks_gas.webp', './vfx/ks_white_puff.webp', './vfx/leaf_sprite_0005.webp', './vfx/leaf_sprite_0012.webp', './vfx/rg_ui.webp', './vfx/rp_spotlight_1.webp', './vfx/sbs_noise.webp', './fonts/mpr-800.woff2', './fonts/mpr-900.woff2', './models/ph_fern_02.glb', './models/ph_moon_rock_02.glb', './models/ph_rock_09.glb'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).catch(() => {})); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, { cache: 'no-store' }).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))));
});
