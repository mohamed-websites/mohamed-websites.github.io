(function(){
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="description"]');
  var fiDesc = meta.getAttribute('content'), fiTitle = document.title;

  document.querySelectorAll('[data-aria-en]').forEach(function(el){ el.setAttribute('data-aria-fi', el.getAttribute('aria-label')); });
  document.querySelectorAll('img[data-alt-en]').forEach(function(el){ el.setAttribute('data-alt-fi', el.getAttribute('alt')); });

  var setLang = function(l){
    root.setAttribute('data-lang', l);
    root.lang = l;
    document.title = l === 'en' ? 'Mohamed · Websites for businesses' : fiTitle;
    meta.setAttribute('content', l === 'en' ? meta.getAttribute('data-en') : fiDesc);
    document.querySelectorAll('[data-set-lang]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.setLang === l)); });
    document.querySelectorAll('[data-aria-en]').forEach(function(el){ el.setAttribute('aria-label', el.getAttribute('data-aria-' + l)); });
    document.querySelectorAll('img[data-alt-en]').forEach(function(el){ el.setAttribute('alt', el.getAttribute('data-alt-' + l)); });
    document.querySelectorAll('img[data-swap]').forEach(function(img){ img.src = img.getAttribute('src').replace(/images\/(fi|en)\//, 'images/' + l + '/'); });
    try { localStorage.setItem('mp-lang', l); } catch (e) {}
  };
  document.querySelectorAll('[data-set-lang]').forEach(function(b){
    b.addEventListener('click', function(){ setLang(b.dataset.setLang); });
  });
  setLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'fi');

  var lb = document.getElementById('lb'), lbImg = document.getElementById('lb-img'), lbCap = document.getElementById('lb-cap');
  document.querySelectorAll('.shot').forEach(function(s){
    s.addEventListener('click', function(){
      var img = s.querySelector('img');
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbImg.className = img.naturalWidth < img.naturalHeight ? 'tall' : '';
      lbCap.textContent = s.getAttribute('data-cap-' + root.getAttribute('data-lang'));
      lb.showModal();
    });
  });
  lb.querySelector('.lb-x').addEventListener('click', function(){ lb.close(); });
  lb.addEventListener('click', function(e){ if (e.target === lb) lb.close(); });

  var bar = document.querySelector('.bar');
  var onScroll = function(){ bar.classList.toggle('scrolled', scrollY > 8); };
  addEventListener('scroll', onScroll, {passive: true}); onScroll();

  var floatBtn = document.querySelector('.float-call'), hero = document.querySelector('.hero'), contact = document.getElementById('yhteys');
  if ('IntersectionObserver' in window){
    var seen = new Map([[hero, true], [contact, false]]);
    new IntersectionObserver(function(es){
      es.forEach(function(e){ seen.set(e.target, e.isIntersecting); });
      floatBtn.classList.toggle('on', !seen.get(hero) && !seen.get(contact));
    }).observe(hero);
    var io2 = new IntersectionObserver(function(es){
      es.forEach(function(e){ seen.set(e.target, e.isIntersecting); });
      floatBtn.classList.toggle('on', !seen.get(hero) && !seen.get(contact));
    });
    io2.observe(contact);

    var reveal = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); reveal.unobserve(e.target); } });
    }, {rootMargin: '0px 0px -8% 0px'});
    document.querySelectorAll('.section .wrap > *, .split > *, .contact-in > *').forEach(function(el){ el.classList.add('rv'); reveal.observe(el); });
  }
})();
