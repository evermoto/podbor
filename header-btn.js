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
