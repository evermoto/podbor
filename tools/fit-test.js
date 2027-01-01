/* вкладка «Підходить на моделі» для товарів, де її немає в картці Хорошопа (дані ті самі, що й у штатній вкладці) */
(function () {
  if (window.__epFit) return; window.__epFit = 1;
  var ID = 'ep-fit-0', ru = location.pathname.indexOf('/ru/') === 0;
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
    var box = document.querySelector('.product__group--tabs'), nav = box && box.querySelector('.product-heading__nav');
    if (!nav || document.querySelector('.accordion-wrapper')) return;
    var tabs = [].slice.call(nav.querySelectorAll('.product-heading__tab')), t = document.createElement('a'), c = document.createElement('div');
    t.className = 'product-heading__tab'; t.href = '#' + ID;
    t.innerHTML = '<div class="product-heading__title">' + (ru ? 'Подходит на модели' : 'Підходить на моделі') + '</div>';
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
    c.addEventListener('click', function (e) {
      var h = e.target.closest('.accordion-header'); if (!h) return;
      h.classList.toggle('open'); e.stopPropagation();
    });
  }
  function start() {
    var sku = document.querySelector('meta[itemprop="sku"]');
    if (!sku || !sku.content || document.querySelector('.accordion-wrapper') || !document.querySelector('.product__group--tabs')) return;
    fetch('https://rozetka-photo.ktmparts.com.ua/site/index.php?productId=' + encodeURIComponent(sku.content)).then(function (r) { return r.json(); }).then(function (d) {
      var l = d && d.product && d.product.pdxoditNaModel; if (l && l.length) build(l);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
