// Preview only (not part of the site). Sets what Wix would pass as attributes, adds the test modes, and routes the
// site's own links between the local preview pages so the header, footer and CTAs can be clicked through.
// Works from any folder: locally at /preview/… and on GitHub Pages at /bedhead-preview/preview/… (BASE is whatever
// comes before /preview/ in the address).
const BASE = location.pathname.replace(/\/preview\/.*$/, '');
window.BH_FONT_BASE = BASE + '/design/brand/fonts/';
window.BH_MEDIA_BASE = BASE + '/preview/media/';
if (/[?&]hold=1/.test(location.search)) window.BH_INTRO_HOLD = true;
if (/[?&]ring=1/.test(location.search)) window.BH_INTRO_RING = true; // intro: show the rose outline for comparison
if (/[?&]rm=1/.test(location.search)) {
  const real = window.matchMedia.bind(window);
  window.matchMedia = (q) => (/prefers-reduced-motion/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : real(q));
}
(() => {
  const ROUTES = { '/': '/preview/', '/about': '/preview/about.html', '/contact': '/preview/contact.html', '/services': '/preview/services.html', '/services/product-launch': '/preview/service.html?page=product-launch', '/services/retail-growth': '/preview/service.html?page=retail-growth', '/services/brand-development': '/preview/service.html?page=brand-development', '/services/3d-studio': '/preview/service.html?page=3d-studio', '/services/digital-marketing': '/preview/service.html?page=digital-marketing', '/case-studies': '/preview/work.html', '/training': '/preview/training.html', '/ask': '/preview/ask.html' };
  const keep = location.search.match(/[?&](rm|hold)=1/g) || [];
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="/"]');
    if (!a || e.defaultPrevented) return;
    const u = new URL(a.getAttribute('href'), location.origin);
    const path = u.pathname.replace(/\/$/, '') || '/';
    const cs = path.match(/^\/case-studies\/([\w-]+)$/);
    let to = ROUTES[path] || (cs && `/preview/case.html?page=${cs[1]}`);
    e.preventDefault();
    // Pages the preview doesn't include (Blog, Bedhead LMS…) open on the live site.
    if (!to) { location.href = 'https://www.bedheadmarketing.com' + u.pathname + u.search + u.hash; return; }
    to = BASE + to;
    const q = new URLSearchParams(u.search);
    keep.forEach((k) => q.set(k.slice(1, -2), '1'));
    const qs = q.toString();
    location.href = to + (qs ? (to.includes('?') ? '&' : '?') + qs : '') + u.hash;
  });
})();
