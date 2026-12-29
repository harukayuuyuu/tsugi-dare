// 「次は、誰に届ける？」の入口。アプリの URL を端末に覚えて、開くだけ。
// 合言葉はここでは聞かない（アプリの側で確かめる）。記録も URL も、このファイルには書かない
(function () {
  'use strict';
  var KEY = 'tsugidare.url', ONCE = 'tsugidare.opened';
  var FORM = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,}\/exec$/;
  var $ = function (id) { return document.getElementById(id); };
  function read(box, k) { try { return box().getItem(k) || ''; } catch (e) { return ''; } }
  function write(box, k, v) { try { if (v) box().setItem(k, v); else box().removeItem(k); return true; } catch (e) { return false; } }
  var local = function () { return window.localStorage; }, session = function () { return window.sessionStorage; };
  function saved() { var u = read(local, KEY); return FORM.test(u) ? u : ''; }

  function show(setup) {
    var u = saved();
    if (!u) setup = true;
    $('open').hidden = setup; $('setup').hidden = !setup;
    $('go').href = u || '#'; $('forget').hidden = !u; $('error').hidden = true;
    $('url').value = '';
  }
  function fail(text) { $('error').textContent = text; $('error').hidden = false; $('url').focus(); }

  $('save').addEventListener('click', function () {
    var u = $('url').value.trim();
    if (!FORM.test(u)) return fail('URL の形が違います。https://script.google.com/macros/s/ で始まり、/exec で終わるものを入れてください。');
    if (!write(local, KEY, u)) return fail('この端末には保存できませんでした。シークレットモードを終わらせてから、もう一度ためしてください。');
    show(false);
  });
  $('url').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('save').click(); });
  $('change').addEventListener('click', function () { show(true); $('url').focus(); });
  $('forget').addEventListener('click', function () { write(local, KEY, ''); show(true); });

  show(false);
  // アイコンから開いたときは、そのままアプリへ進む。アプリから戻ってきたときは進まない（戻れなくなるため）
  if (saved() && !read(session, ONCE)) {
    if (write(session, ONCE, '1')) window.location.assign(saved());
  }
})();
