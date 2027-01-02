/* EVERMOTO B2B: вибір кольору / візора / об'єму на картці товару */
(function () {
  var G = __DATA__;
  var ru, path, grp, cur, curSize, T, styled = 0, shownFor = '';
  function find() {
  ru = location.pathname.indexOf('/ru/') === 0;
  path = location.pathname.replace(/^\/ru/, '');
  grp = null; cur = null; curSize = null;
  for (var gi = 0; gi < G.length && !grp; gi++) G[gi].v.forEach(function (v) {
    for (var s in v.sizes) if (v.sizes[s][0] === path || v.sizes[s][0] === path.replace(/\/$/, '') || (v.alias || []).indexOf(path) >= 0 && !cur) { grp = G[gi]; cur = v; curSize = s; }
  });
  if (grp) T = {color: ['Колір', 'Цвет'], tint: ['Візор', 'Визор'], vol: ["Об'єм", 'Объем']}[grp.kind];
  }
  function run() {
    var old = document.querySelector('.ep-var');
    if (old && shownFor === location.pathname && document.body.contains(old)) return true;
    if (old) old.remove();
    find();
    if (!grp) return true;
    var all = [].slice.call(document.querySelectorAll('div,span,p,label,h3,h4,button,a'));
    var lab = all.filter(function (e) { return e.children.length === 0 && /^\s*(Розмір|Размер)\s*:?\s*$/.test(e.textContent); })[0];
    var block;
    if (lab) {
      block = lab; for (var i = 0; i < 4 && block.parentElement; i++) { if (block.parentElement.querySelectorAll('a,button,label').length > 2) { block = block.parentElement; break; } block = block.parentElement; }
    } else {
      var buy = document.querySelector('[class*="j-buy-button"]') || all.filter(function (e) { return /^\s*(Купити|Купить|В кошик\w*|В корзин\w*|Замовити швидко|Заказать быстро)\s*$/.test(e.textContent) && e.closest('button,a,.btn'); })[0];
      if (!buy) return false;
      block = buy.closest('button,a,.btn') || buy;
      // climb to the row that holds both the buy and the quick-order buttons
      for (var j = 0; j < 4 && block.parentElement && block.parentElement.querySelectorAll('.btn').length < 2; j++) block = block.parentElement;
      if (block.parentElement) block = block.parentElement;
    }
    var st = document.createElement('style');
    st.textContent = '.ep-var{margin:0 0 16px}.ep-var .t{font-size:15px;margin-bottom:8px}.ep-var .t b{font-weight:500}' +
      '.ep-var .l{display:flex;flex-wrap:wrap;gap:8px}.ep-var a{display:block;width:64px;height:64px;border:2px solid #e5e5e5;border-radius:6px;background:#fff center/contain no-repeat;text-decoration:none}' +
      '.ep-var a:hover{border-color:#999}.ep-var a.on{border-color:#000}.ep-var a.na{opacity:.45}' +
      '.ep-var.vol a{width:auto;height:auto;min-width:56px;padding:8px 12px;text-align:center;color:#000;font-size:14px;line-height:1.2}';
    if (!styled) { document.head.appendChild(st); styled = 1; }
    var w = document.createElement('div'); w.className = 'ep-var ' + grp.kind;
    var name = function (v) { return ru ? v.ru : v.ua; };
    w.innerHTML = '<div class="t">' + T[ru ? 1 : 0] + ': <b>' + name(cur) + '</b></div><div class="l">' + grp.v.map(function (v) {
      var has = !!v.sizes[curSize], s = has ? curSize : Object.keys(v.sizes)[0];
      var href = (ru ? '/ru' : '') + v.sizes[s][0];
      var tip = name(v) + (has || curSize === '-' ? '' : (ru ? ' — нет размера ' : ' — немає розміру ') + curSize);
      var cls = (v === cur ? 'on' : '') + (has || curSize === '-' ? '' : ' na');
      return grp.kind === 'vol'
        ? '<a href="' + href + '" class="' + cls + '">' + name(v) + '</a>'
        : '<a href="' + href + '" title="' + tip.replace(/"/g, '&quot;') + '" class="' + cls + '" style="background-image:url(' + v.img + ')"></a>';
    }).join('') + '</div>';
    block.parentNode.insertBefore(w, block);
    shownFor = location.pathname;
    return true;
  }
  // catalog: small swatches of the other colours under each product card
  var IDX = {};
  G.forEach(function (g, gi) { g.v.forEach(function (v, vi) {
    for (var s in v.sizes) IDX[v.sizes[s][0]] = [gi, vi, s];
    (v.alias || []).forEach(function (p) { IDX[p] = IDX[p] || [gi, vi, '-']; });
  }); });
  function cards() {
    var ru2 = location.pathname.indexOf('/ru/') === 0;
    [].forEach.call(document.querySelectorAll('.catalogCard-title a'), function (a) {
      var box = a.closest('.catalogCard-title'); if (!box || box.nextElementSibling && box.nextElementSibling.classList.contains('ep-mini')) return;
      var p = (a.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, '').replace(/^\/ru/, '').split('?')[0];
      var hit = IDX[p]; if (!hit) return;
      var g = G[hit[0]], me = g.v[hit[1]];
      var d = document.createElement('div'); d.className = 'ep-mini';
      var max = 6, list = g.v.slice(0, max);
      if (list.indexOf(me) < 0) list[max - 1] = me;
      d.innerHTML = list.map(function (v) {
        var s = v.sizes[hit[2]] ? hit[2] : Object.keys(v.sizes)[0];
        var nm = ru2 ? v.ru : v.ua;
        return g.kind === 'vol'
          ? '<a href="' + (ru2 ? '/ru' : '') + v.sizes[s][0] + '" class="t' + (v === me ? ' on' : '') + '">' + nm + '</a>'
          : '<a href="' + (ru2 ? '/ru' : '') + v.sizes[s][0] + '" title="' + nm.replace(/"/g, '&quot;') + '"' + (v === me ? ' class="on"' : '') + ' style="background-image:url(' + v.img + ')"></a>';
      }).join('') + (g.v.length > max ? '<span>+' + (g.v.length - max) + '</span>' : '');
      box.parentNode.insertBefore(d, box.nextSibling);
    });
  }
  var mst = document.createElement('style');
  mst.textContent = '.ep-mini{display:flex;flex-wrap:nowrap;gap:3px;justify-content:center;margin:6px 0 4px}' +
    '.ep-mini a{width:26px;height:26px;border:1px solid #e5e5e5;border-radius:4px;background:#fff center/contain no-repeat}' +
    '.ep-mini a.on{border-color:#000}.ep-mini a:hover{border-color:#888}' +
    '.ep-mini a.t{width:auto;height:auto;padding:2px 6px;font-size:12px;color:#000;text-decoration:none}' +
    '.ep-mini span{font-size:12px;color:#777;align-self:center}';
  document.head.appendChild(mst);
  var run0 = run; run = function () { try { cards(); } catch (e) {} return run0(); };
  // Horoshop switches sizes without reloading (new URL + new product block) → draw the block again
  var t = 0;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 150); })
    .observe(document.documentElement, {childList: true, subtree: true});
  window.addEventListener('popstate', function () { setTimeout(run, 150); });
  if (!run()) document.addEventListener('DOMContentLoaded', run);
})();
