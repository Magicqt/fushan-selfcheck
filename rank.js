/* ==========================================================================
   傅山 · 症状查询排行  rank.js
   --------------------------------------------------------------------------
   数据来源：云数据库 cond_view_events（匿名只写）/ cond_rank（聚合视图，只读）。
   - 只在应用自身发布域名下启用；GitHub Pages 与本地 file:// 下静默隐藏，
     完全不影响离线阅读（云数据面要求 Origin 精确匹配）。
   - 每次点击病种上报一次查询；排行栏读取 Top 6，点击条目可直接打开该病种。
   - 任何网络 / 权限失败都只降级为一行提示，不弹错、不阻塞自查流程。
   ========================================================================== */
(function () {
  var box = document.getElementById('rankBox');
  if (!box) return;

  // 来自已开通应用 publicConfig 的前端可用值（不含任何长期密钥）
  var cfg = {
    endpoint: 'https://fushan-selfcheck.app.workbuddy.host',
    oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
    publishableKey: 'wbpk_uDtS7adbKeugPMnPw3YPXJ_ySXrGVO58OdhiWs83v07gEHYB66WkLfE'
  };

  if (!/^https?:$/.test(location.protocol)) return;
  if (!/(^|\.)workbuddy\.(host|link|cn)$/.test(location.hostname)) return;

  var listEl = document.getElementById('rankList');
  var totalEl = document.getElementById('rankTotal');
  var footEl = document.getElementById('rankFoot');
  var cloud = null, rows = [];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function nameOf(id) {
    var cs = (window.D && window.D.conditions) || [];
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i].name;
    return '';
  }

  function show(msg) {
    box.hidden = false;
    totalEl.textContent = '';
    listEl.innerHTML = '<div class="rank-empty">' + esc(msg) + '</div>';
    footEl.textContent = '';
  }

  function render(data) {
    rows = (data || []).filter(function (r) { return nameOf(r.cond_id); });
    rows.sort(function (a, b) { return (Number(b.views) || 0) - (Number(a.views) || 0); });
    if (!rows.length) { show('还没有查询记录 · 选中一个病种后就会出现在这里'); return; }

    var total = 0;
    rows.forEach(function (r) { total += Number(r.views) || 0; });
    totalEl.textContent = '累计 ' + total + ' 次查询';

    var top = rows.slice(0, 6);
    var max = Number(top[0].views) || 1;
    var html = '';
    top.forEach(function (r, i) {
      var v = Number(r.views) || 0;
      var pct = Math.max(7, Math.round(v / max * 100));
      html += '<button type="button" class="rank-row" data-id="' + esc(r.cond_id) + '">' +
        '<span class="rank-no n' + (i + 1) + '">' + (i + 1) + '</span>' +
        '<span class="rank-name">' + esc(nameOf(r.cond_id)) + '</span>' +
        '<span class="rank-bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="rank-num">' + v + ' 次</span>' +
      '</button>';
    });
    box.hidden = false;
    listEl.innerHTML = html;
    footEl.textContent = '按全站访客的病种查询次数排序 · 点击条目可直接查看';
    [].forEach.call(listEl.querySelectorAll('.rank-row'), function (b) {
      b.onclick = function () {
        if (window.pickCondition) window.pickCondition(b.getAttribute('data-id'));
      };
    });
  }

  function load() {
    if (!cloud) return;
    try {
      var q = cloud.database.from('cond_rank')
        .select('cond_id, views').order('views', { ascending: false }).limit(200);
      Promise.resolve(q).then(function (res) {
        if (res && res.error) { show('排行数据暂不可用'); return; }
        render(res && res.data);
      }, function () { show('排行数据暂不可用'); });
    } catch (e) { show('排行数据暂不可用'); }
  }

  // 点击病种 → 上报一次查询，并即时在本地 +1（不等网络）
  window.__rankHit = function (id) {
    if (!id || !nameOf(id)) return;
    var found = false;
    rows.forEach(function (r) { if (r.cond_id === id) { r.views = (Number(r.views) || 0) + 1; found = true; } });
    if (!found) rows.push({ cond_id: id, views: 1 });
    render(rows);
    if (!cloud) return;
    try {
      var q = cloud.database.from('cond_view_events').insert({ cond_id: id });
      if (q && typeof q.then === 'function') q.then(function () {}, function () {});
    } catch (e) {}
  };

  // 本地化 SDK（IIFE，暴露 WorkBuddyCloud 全局），避免依赖外部 CDN
  var s = document.createElement('script');
  s.src = 'cloud-sdk.js';
  s.onload = function () {
    try {
      cloud = WorkBuddyCloud.createWorkBuddyCloud({
        endpoint: cfg.endpoint,
        oauthRelayBaseUrl: cfg.oauthRelayBaseUrl,
        publishableKey: cfg.publishableKey
      });
      load();
    } catch (e) { show('排行数据暂不可用'); }
  };
  s.onerror = function () { show('排行数据暂不可用'); };
  document.head.appendChild(s);
})();
