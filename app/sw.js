/* スマホの「共有」から受け取った文を、端末の中だけで画面に渡す係　作成：2026-12-30
 * 共有の送り先（./share）への POST をここで受け止め、外（GitHub）へは出さない。ほかの通信には何もしない */
const SHARE_BOX = 'tsugidare-share';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || url.pathname !== new URL('./share', self.location.href).pathname) return;
  e.respondWith((async () => {
    try {
      if (e.request.method === 'POST') {
        const f = await e.request.formData();
        const parts = ['title', 'text', 'url'].map((n) => f.get(n)).filter((v) => typeof v === 'string' && v.trim());
        const text = parts.filter((v, i) => !parts.some((w, j) => j !== i && w.includes(v) && (w.length > v.length || j < i))).join('\n').slice(0, 20000);
        const box = await caches.open(SHARE_BOX);
        await box.put('./shared', new Response(JSON.stringify({ text, at: Date.now() })));
      }
    } catch (err) { /* 受け取れなくても、アプリは開く */ }
    return Response.redirect(new URL('./', self.location.href).href, 303);
  })());
});
