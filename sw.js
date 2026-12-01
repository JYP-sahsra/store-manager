// 운영 종료(2026-12-01): 설치된 휴대폰의 이전 버전 service worker를 대체해 캐시를 지우고 스스로 해제한다.
// 이후 모든 요청은 네트워크(운영 종료 안내 화면)로 간다. 앱 원본 코드는 js/ 와 git 기록에 보관한다.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => clients.forEach((c) => c.navigate(c.url).catch(() => {}))),
  );
});
