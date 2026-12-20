/* EVERMOTO: кнопка «Підбір по мото» в шапці поруч із «Каталог» */
(function () {
  var ru = location.pathname.indexOf('/ru/') === 0;
  var href = (ru ? '/ru' : '') + '/podbor/';
  var text = ru ? 'Подбор' : 'Підбір';
  var title = ru ? 'Подбор запчастей по мото' : 'Підбір запчастин по мото';
  var ico = '<svg viewBox="0 0 64 40" width="24" height="15" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="28" r="9"/><circle cx="52" cy="28" r="9"/><path d="M12 28l12-14h12l8 14M30 14l-4-6h-6M36 14l6-4h6"/></svg>';
  function add() {
    if (document.querySelector('.ep-hbtn')) return true;
    var nav = document.querySelector('.header__section--catalog-menu');
    if (!nav) return false;
    var st = document.createElement('style');
    st.textContent = '.ep-hbtn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 12px;margin-left:8px;flex:none;border-radius:5px;background:#ab0000;color:#fff!important;font:400 14px Arial,Helvetica,sans-serif;text-decoration:none!important;white-space:nowrap;vertical-align:middle;transition:background .15s}' +
      '.ep-hbtn:hover,.ep-hbtn.is-on{background:#840303}' +
      '.header__section--catalog-menu{display:inline-block;vertical-align:middle}' +
      '@media(max-width:1000px){.ep-hbtn span{display:none}.ep-hbtn{padding:0 10px}}';
    document.head.appendChild(st);
    var a = document.createElement('a');
    a.className = 'ep-hbtn' + (location.pathname.replace(/^\/ru/, '') === '/podbor/' ? ' is-on' : '');
    a.href = href; a.title = title;
    a.innerHTML = ico + '<span>' + text + '</span>';
    nav.parentNode.insertBefore(a, nav.nextSibling);
    var col = nav.parentNode; col.style.display = 'flex'; col.style.alignItems = 'center';
    return true;
  }
  if (!add()) document.addEventListener('DOMContentLoaded', add);
})();
