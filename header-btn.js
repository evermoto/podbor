/* EVERMOTO: кнопка «Підбір» у шапці (десктоп і мобільна версія) */
(function () {
  var ru = location.pathname.indexOf('/ru/') === 0;
  var href = (ru ? '/ru' : '') + '/podbor/';
  var text = ru ? 'Подбор' : 'Підбір';
  var title = ru ? 'Подбор запчастей по мото' : 'Підбір запчастин по мото';
  var on = location.pathname.replace(/^\/ru/, '') === '/podbor/';
  var ico = function (w, h, sw) {
    return '<svg viewBox="0 0 64 40" width="' + w + '" height="' + h + '" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="28" r="9"/><circle cx="52" cy="28" r="9"/><path d="M12 28l12-14h12l8 14M30 14l-4-6h-6M36 14l6-4h6"/></svg>';
  };
  var css =
    '.ep-hbtn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 12px;margin-left:8px;flex:none;border-radius:5px;background:#ab0000;color:#fff!important;font:400 14px Arial,Helvetica,sans-serif;text-decoration:none!important;white-space:nowrap;vertical-align:middle;transition:background .15s}' +
    '.ep-hbtn:hover,.ep-hbtn.is-on{background:#840303}' +
    '@media(max-width:1000px){.ep-hbtn span{display:none}.ep-hbtn{padding:0 10px}}' +
    '.ep-mbtn{display:flex;align-items:center;justify-content:center;width:48px;height:48px;color:#ab0000!important;text-decoration:none!important}' +
    '.ep-mcat{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:48px;margin-top:8px;border:2px solid #ab0000;border-radius:5px;background:#fff;color:#ab0000!important;font:400 18px Arial,Helvetica,sans-serif;text-decoration:none!important;box-sizing:border-box}';
  function add() {
    if (document.querySelector('.ep-hbtn,.ep-mbtn')) return true;
    var nav = document.querySelector('.header__section--catalog-menu');
    var cart = document.querySelector('.header__right .header__button--cart');
    if (!nav && !cart) return false;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    if (nav) {               // desktop: next to «Каталог»
      var a = document.createElement('a');
      a.className = 'ep-hbtn' + (on ? ' is-on' : ''); a.href = href; a.title = title;
      a.innerHTML = ico(24, 15, 4) + '<span>' + text + '</span>';
      nav.parentNode.insertBefore(a, nav.nextSibling);
      nav.parentNode.style.display = 'flex'; nav.parentNode.style.alignItems = 'center';
    } else {                 // mobile header: icon before the cart
      var w = document.createElement('div'); w.className = 'header__button';
      w.innerHTML = '<a class="ep-mbtn" href="' + href + '" title="' + title + '" aria-label="' + title + '">' + ico(30, 19, 4.5) + '</a>';
      cart.parentNode.insertBefore(w, cart);
    }
    var catBtn = document.querySelector('.catalog-navigation .btn--catalog-nav');
    if (catBtn) {            // mobile home: under «Каталог товарів»
      var m = document.createElement('a'); m.className = 'ep-mcat'; m.href = href;
      m.innerHTML = ico(30, 19, 4) + (ru ? 'Подбор запчастей по мото' : 'Підбір запчастин по мото');
      catBtn.parentNode.insertBefore(m, catBtn.nextSibling);
    }
    return true;
  }
  if (!add()) document.addEventListener('DOMContentLoaded', add);
})();

/* аналітика: копіювання тексту (артикул / назва) — ознака, що пішли порівнювати ціну */
(function () {
  if (window.__epCopy) return; window.__epCopy = 1;
  document.addEventListener('copy', function () {
    try {
      var sel = String(window.getSelection() || '').trim().replace(/\s+/g, ' ');
      if (!sel || sel.length > 200) return;
      var h1 = document.querySelector('h1'), prod = h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : '';
      var price = document.querySelector('.product-price__item, .product-price, [itemprop=price]');
      var data = {text: sel.slice(0, 100), page: location.pathname.slice(0, 100), product: prod.slice(0, 100), price: price ? price.textContent.trim().replace(/\s+/g, ' ').slice(0, 30) : ''};
      if (window.clarity) { window.clarity('event', 'copy_text'); for (var k in data) window.clarity('set', 'copy_' + k, data[k]); }
      if (window.gtag) window.gtag('event', 'copy_text', data);
    } catch (e) {}
  });
})();

/* вкладка «Підходить на моделі» для товарів, де її немає в картці Хорошопа (дані ті самі, що й у штатній вкладці) */
(function () {
  if (window.__epFit) return; window.__epFit = 1;
  var ID = 'ep-fit-0', ru = location.pathname.indexOf('/ru/') === 0, NAME = ru ? 'Подходит на модели' : 'Підходить на моделі';
  var CH = '<svg version="1.2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 8" width="14" height="8" class="chevron-down"><path d="m13 1l-6 6-6-6" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var yr = function (s) { return parseInt(s.slice(-5), 10) || 0; };
  function acc(n, name, body) {
    return '<div class="accordion"><button type="button" class="accordion-header" data-item="' + n + '">' + name + CH + '</button><div class="accordion-content"><div class="accordion-value">' + body + '</div></div></div>';
  }
  function html(list) {
    return list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).map(function (b) {
      return acc(1, b.name, (b.model || []).map(function (m) {
        return acc(2, m.name, (m.allModal || []).slice().sort(function (x, y) { return yr(x) - yr(y); }).map(function (t) {
          return '<ul class="accordion-value"><li class="accordion-content-item"><span class="circle">&#9675;</span> ' + t + '</li></ul>';
        }).join(' '));
      }).join(' '));
    }).join(' ');
  }
  function build(list) {
    if (document.querySelector('.accordion-wrapper')) return;
    var box = document.querySelector('.product__group--tabs'), nav = box && box.querySelector('.product-heading__nav');
    function toggle(e) {
      var h = e.target.closest('.accordion-header'); if (!h) return;
      h.classList.toggle('open'); e.stopPropagation();
    }
    if (!nav) {              // mobile: окремий блок після характеристик
      var ch = document.querySelector('.product__bottom .product__block--characteristics'), bot = document.querySelector('.product__bottom');
      if (!bot) return;
      var m = document.createElement('div'); m.className = 'product__block product__block--raw_2 j-product-block';
      m.innerHTML = '<div class="heading heading--l j-product-block-title">' + NAME + '</div><div><div class="text"><div class="accordion-wrapper">' + html(list) + '</div></div></div>';
      m.addEventListener('click', toggle);
      bot.insertBefore(m, ch ? ch.nextSibling : bot.firstChild);
      return;
    }
    var tabs = [].slice.call(nav.querySelectorAll('.product-heading__tab')), t = document.createElement('a'), c = document.createElement('div');
    t.className = 'product-heading__tab'; t.href = '#' + ID;
    t.innerHTML = '<div class="product-heading__title">' + NAME + '</div>';
    c.className = 'j-product-block__tab'; c.setAttribute('data-content-id', ID); c.style.display = 'none';
    c.innerHTML = '<div class="product__section"><div class="text"><div class="accordion-wrapper">' + html(list) + '</div></div></div>';
    var last = tabs[tabs.length - 1], blocks = box.querySelectorAll('.j-product-block__tab');
    nav.insertBefore(t, tabs.length > 1 ? last : null);
    if (blocks.length) blocks[blocks.length - 1].parentNode.insertBefore(c, blocks[blocks.length - 1]); else box.appendChild(c);
    function show(a) {
      var id = (a.getAttribute('href') || '').slice(1);
      [].forEach.call(nav.querySelectorAll('.product-heading__tab'), function (x) { x.classList.toggle('is-active', x === a); });
      [].forEach.call(box.querySelectorAll('.j-product-block__tab'), function (x) { x.style.display = x.getAttribute('data-content-id') === id ? '' : 'none'; });
    }
    t.addEventListener('click', function (e) { e.preventDefault(); show(t); });
    tabs.forEach(function (a) { a.addEventListener('click', function () { setTimeout(function () { show(a); }, 0); }); });
    c.addEventListener('click', toggle);
  }
  function start() {
    var sku = document.querySelector('meta[itemprop="sku"]');
    if (!sku || !sku.content || document.querySelector('.accordion-wrapper') || !document.querySelector('.product__group--tabs,.product__bottom')) return;
    fetch('https://rozetka-photo.ktmparts.com.ua/site/index.php?productId=' + encodeURIComponent(sku.content)).then(function (r) { return r.json(); }).then(function (d) {
      var l = d && d.product && d.product.pdxoditNaModel; if (l && l.length) build(l);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* приклад вибору кольору на картці: тільки шоломи Exklusiv Goliath */
(function () {
  if (!/\/motosholom-exklusiv-goliath/.test(location.pathname)) return;
  var s = document.createElement('script');
  s.src = 'https://evermoto.github.io/podbor/goliath-colors.js?v=2'; s.defer = true;
  document.head.appendChild(s);
})();
