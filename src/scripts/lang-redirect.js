// Runs (blocking, in <head>) on the English home page only. A first-time visitor whose browser
// prefers another site language goes to that home page. Never on deep links, never after the
// visitor picked a language in the switcher (localStorage mb-lang), never when arriving from
// another page of this site. Googlebot sends en-US, so it always gets the English page.
(function () {
  try {
    var homes = JSON.parse(document.currentScript.dataset.homes);
    if (localStorage.getItem('mb-lang')) return;
    if (document.referrer.indexOf(location.origin + '/') === 0) return;
    var langs = navigator.languages || [navigator.language];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i]).slice(0, 2).toLowerCase();
      if (l === 'en') return;
      if (homes[l]) return location.replace(homes[l] + location.search + location.hash);
    }
  } catch {
    /* storage blocked or old browser: stay on the English page */
  }
})();
