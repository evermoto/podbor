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
  // Horoshop switches sizes without reloading (new URL + new product block) → draw the block again
  var t = 0;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(run, 150); })
    .observe(document.documentElement, {childList: true, subtree: true});
  window.addEventListener('popstate', function () { setTimeout(run, 150); });
  if (!run()) document.addEventListener('DOMContentLoaded', run);
})();
