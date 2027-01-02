/* EVERMOTO B2B: «Купити» без вікна кошика — товар додається, внизу коротке повідомлення */
(function () {
  if (window.__epCart) return; window.__epCart = 1;
  var ru = location.pathname.indexOf('/ru/') === 0, last = 0, busy = 0;
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.j-buy-button-add')) last = Date.now();
  }, true);
  var st = document.createElement('style');
  st.textContent = '.ep-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;background:#1f1f1f;color:#fff;' +
    'padding:12px 16px;border-radius:8px;font-size:15px;box-shadow:0 6px 20px rgba(0,0,0,.25);display:flex;gap:14px;align-items:center;' +
    'max-width:92vw;transition:opacity .3s}.ep-toast a{color:#fff;text-decoration:underline;cursor:pointer;white-space:nowrap}' +
    '.ep-toast.hide{opacity:0}';
  document.head.appendChild(st);
  var toast, timer;
  function show(count) {
    if (!toast) { toast = document.createElement('div'); toast.className = 'ep-toast'; document.body.appendChild(toast); }
    toast.innerHTML = '<span>✓ ' + (ru ? 'Товар добавлен в корзину' : 'Товар додано в кошик') + (count ? ' (' + count + ')' : '') + '</span>' +
      '<a>' + (ru ? 'Открыть корзину' : 'Відкрити кошик') + '</a>';
    toast.querySelector('a').onclick = function () {
      toast.classList.add('hide');
      var ic = document.querySelector('.j-basket-icon'); ic = ic && (ic.closest('a,button,[class*=basket]') || ic);
      last = 0; ic && ic.click();
    };
    toast.classList.remove('hide'); clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.add('hide'); }, 4000);
  }
  new MutationObserver(function () {
    if (!last || Date.now() - last > 8000 || busy) return;
    var pop = document.querySelector('.popup.__cart');
    if (!pop || !pop.offsetParent) return;
    busy = 1; last = 0;
    var cl = pop.querySelector('.popup-close'); cl && cl.click();
    setTimeout(function () {
      var b = document.querySelector('.j-basket-icon'); show(b && b.innerText.trim());
      busy = 0;
    }, 300);
  }).observe(document.documentElement, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style']});
})();
