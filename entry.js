// 前の入口。今は、新しいアプリ（app/）へ進むだけ
(function () {
  'use strict';
  // 前に端末へ残した、古いアプリの場所を消す
  try { window.localStorage.removeItem('tsugidare.url'); } catch (e) { /* 使えない端末では何もしない */ }
  try { window.sessionStorage.removeItem('tsugidare.opened'); } catch (e) { /* 何もしない */ }
  window.location.replace('app/');
})();
