/* ==========================================================================
   傅山 · 页脚浏览量计数  visit.js
   --------------------------------------------------------------------------
   全站 15 个页面共用。基于 Vercount（兼容不蒜子 busuanzi_* 标签）：
   - 计数条默认隐藏，只有服务成功返回数字时才显示；断网或服务不可用时
     不会留下「加载中」或空白数字，完全不影响离线阅读。
   - 仅在线上 http(s) 环境加载计数服务；本地 file:// 打开时不发请求。
   - 国内加速端点优先，失败自动回退到全球端点。
   如需更换计数服务，只改这一个文件即可。
   ========================================================================== */
(function () {
  var foot = document.querySelector('.foot');
  if (!foot) return;

  var box = document.createElement('div');
  box.className = 'visit';
  box.innerHTML =
    '<span class="visit-item" id="busuanzi_container_site_pv">本站总访问量 <b id="busuanzi_value_site_pv"></b> 次</span>' +
    '<span class="visit-item" id="busuanzi_container_site_uv"><i class="visit-dot"></i>本站访客数 <b id="busuanzi_value_site_uv"></b> 人</span>' +
    '<span class="visit-item" id="busuanzi_container_page_pv"><i class="visit-dot"></i>本页阅读量 <b id="busuanzi_value_page_pv"></b> 次</span>';
  foot.appendChild(box);

  if (!/^https?:$/.test(location.protocol)) return;

  function load(url, fallback) {
    var s = document.createElement('script');
    s.async = true;
    s.src = url;
    if (fallback) {
      s.onerror = function () { load(fallback, null); };
    }
    document.head.appendChild(s);
  }
  load('https://cn.vercount.one/js', 'https://events.vercount.one/js');
})();
