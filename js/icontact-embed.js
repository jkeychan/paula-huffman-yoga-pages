document.querySelectorAll('[data-embed-src]').forEach(function (el) {
  function load() {
    var script = document.createElement('script');
    script.src = el.dataset.embedSrc;
    el.appendChild(script);
  }
  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      io.disconnect();
      load();
    }
  }, { rootMargin: '600px 0px' });
  io.observe(el);
});
