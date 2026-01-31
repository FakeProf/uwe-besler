(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-label', nav.classList.contains('open') ? 'Menü schließen' : 'Menü öffnen');
  });
})();
