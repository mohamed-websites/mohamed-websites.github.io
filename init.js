(function(){
  var l = 'fi';
  try { l = localStorage.getItem('mp-lang') === 'en' ? 'en' : 'fi'; } catch (e) {}
  document.documentElement.setAttribute('data-lang', l);
  document.documentElement.lang = l;
})();
