/* Bedhead bh-footer, generated from /elements/bh-footer. Do not edit; run npm run build. */
(()=>{var h=`bh-footer { display: block; }
.bhf { position: relative; isolation: isolate; padding: clamp(72px, 10vw, 140px) 0 32px; overflow: hidden; }
.bhf > .bh-wrap { position: relative; z-index: 1; }
/* The icon sits behind the content as a large, quiet watermark */
.bhf-bg-icon { position: absolute; z-index: 0; right: -6%; bottom: -14%; width: clamp(420px, 62vw, 980px); height: auto; color: var(--bh-vanilla); opacity: .05; pointer-events: none; }
.bhf-bg-icon path { fill: currentColor; }
.bhf-top { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 32px; padding-bottom: clamp(48px, 7vw, 96px); border-bottom: 1px solid var(--bh-line); }
.bhf-tag { font-size: clamp(2.25rem, 1.4rem + 3.6vw, 4.75rem); line-height: 1.02; }
.bhf-tag .bh-italic { color: var(--bh-rose); }
.bhf-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; padding: clamp(40px, 6vw, 72px) 0; }
.bhf-title { font-family: var(--bh-body); font-weight: 500; text-transform: uppercase; letter-spacing: .2em; font-size: var(--bh-fs-caption); color: var(--bh-rose); margin-bottom: 16px; }
.bhf-col ul { display: grid; gap: 10px; }
.bhf-col a { font-size: var(--bh-fs-small); color: rgba(255, 251, 238, .78); transition: color .25s var(--bh-ease); }
.bhf-col a:hover { color: var(--bh-vanilla); }
.bhf-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px 32px; padding-top: 28px; margin-top: clamp(48px, 8vw, 120px); border-top: 1px solid var(--bh-line); font-size: .875rem; color: rgba(255, 251, 238, .6); }
.bhf-sign { display: inline-flex; align-items: center; gap: 10px; }
.bhf-icon { width: 22px; height: 22px; color: var(--bh-rose); }
.bhf-icon path { fill: currentColor; }
.bhf-legal { display: inline-flex; gap: 20px; }
.bhf-legal a:hover { color: var(--bh-vanilla); }
@media (max-width: 720px) {
  .bhf-grid { grid-template-columns: 1fr 1fr; }
  .bhf-col:first-child { grid-column: 1 / -1; }
}
`;var b=`/* Bedhead design system: shared base for every custom element.
   Tokens follow Brand Style Guide v1.0 (Oct 2026). Everything is scoped to .bh so Wix's own styles are untouched. */

:root {
  --bh-aubergine: #190828;
  --bh-rose: #F47BB1;
  --bh-vanilla: #FFFBEE;
  --bh-silver: #C8D1D9;
  --bh-charcoal-plum: #2C2332;
  --bh-graphite: #4F4757;
  --bh-mauve: #8E8392;
  --bh-lilac: #B6AFC0;
  --bh-pearl: #EAE5E8;
  --bh-silver-mist: #DDE3E8;
  --bh-alabaster: #F4EFE8;
  --bh-blush: #F8F2F4;

  --bh-display: "IvyPresto Display", "Times New Roman", Times, serif;
  --bh-body: "Museo Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;

  /* Type scale: guide desktop sizes reached at ~1440px, eased down for phones */
  --bh-fs-mega: clamp(3.25rem, 1.2rem + 8.6vw, 10.5rem);
  --bh-fs-display: clamp(2.6rem, 1.4rem + 5vw, 6.25rem);
  --bh-fs-h1: clamp(2.5rem, 1.6rem + 3.2vw, 3.8125rem);
  --bh-fs-h2: clamp(1.25rem, 1.05rem + 0.9vw, 2.125rem);
  --bh-fs-h3: clamp(1.375rem, 1.1rem + 1vw, 1.875rem);
  --bh-fs-body: clamp(1.0625rem, 0.98rem + 0.3vw, 1.25rem);
  --bh-fs-small: clamp(0.9375rem, 0.9rem + 0.15vw, 1.0625rem);
  --bh-fs-caption: clamp(0.8125rem, 0.78rem + 0.2vw, 1.0625rem);
  --bh-fs-quote: clamp(1.375rem, 1.1rem + 0.9vw, 1.75rem);

  --bh-gutter: clamp(16px, 4vw, 56px);
  --bh-max: 1320px;
  --bh-radius: 16px;
  --bh-ease: cubic-bezier(.22, .61, .36, 1);
  --bh-header-h: 112px;
}

:where(.bh, .bh *, .bh *::before, .bh *::after) { box-sizing: border-box; }
.bh {
  display: block;
  font-family: var(--bh-body);
  font-weight: 300;
  font-size: var(--bh-fs-body);
  line-height: 1.5;
  color: var(--bh-graphite);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.bh :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; padding: 0; }
.bh :where(ul, ol) { list-style: none; }
:where(.bh) :where(img, video, svg) { display: block; max-width: 100%; }
:where(.bh) :where(a) { color: inherit; text-decoration: none; }
:where(.bh) :where(button) { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }

.bh-wrap { width: 100%; max-width: var(--bh-max); margin-inline: auto; padding-inline: var(--bh-gutter); }

/* Themes: light = Vanilla Silk canvas, dark = Midnight Aubergine */
.bh-light { background: var(--bh-vanilla); color: var(--bh-graphite); --bh-ink: var(--bh-aubergine); --bh-muted: var(--bh-graphite); --bh-line: rgba(25, 8, 40, .14); --bh-accent: var(--bh-aubergine); }
.bh-alt { background: var(--bh-alabaster); color: var(--bh-graphite); --bh-ink: var(--bh-aubergine); --bh-muted: var(--bh-graphite); --bh-line: rgba(25, 8, 40, .14); --bh-accent: var(--bh-aubergine); }
.bh-dark { background: var(--bh-aubergine); color: rgba(255, 251, 238, .78); --bh-ink: var(--bh-vanilla); --bh-muted: rgba(255, 251, 238, .72); --bh-line: rgba(255, 251, 238, .16); --bh-accent: var(--bh-rose); }

/* Type */
/* Eyebrows (the small label above a title) are Museo Sans in capitals, like the credit lines, on every page. */
.bh-eyebrow {
  font-family: var(--bh-body); font-weight: 500; font-size: clamp(.72rem, .69rem + .12vw, .8125rem);
  text-transform: uppercase; letter-spacing: .2em; line-height: 1.5;
  color: var(--bh-accent);
}
.bh-mega, .bh-display, .bh-h1 { font-family: var(--bh-display); font-weight: 600; color: var(--bh-ink); letter-spacing: -0.01em; }
.bh-mega { font-size: var(--bh-fs-mega); line-height: .95; }
.bh-display { font-size: var(--bh-fs-display); line-height: 1.02; }
.bh-h1 { font-size: var(--bh-fs-h1); line-height: 1.1; }
.bh-h2 { font-family: var(--bh-display); font-weight: 400; font-size: var(--bh-fs-h2); font-variant: small-caps; text-transform: lowercase; letter-spacing: .1em; line-height: 1.5; color: var(--bh-ink); }
.bh-h3 { font-family: var(--bh-display); font-weight: 400; font-style: italic; font-size: var(--bh-fs-h3); letter-spacing: .02em; line-height: 1.3; color: var(--bh-ink); }
.bh-italic { font-style: italic; font-weight: 400; }
.bh-lede { font-size: calc(var(--bh-fs-body) * 1.1); line-height: 1.5; color: var(--bh-muted); max-width: 40ch; }
.bh-body { color: var(--bh-muted); max-width: 62ch; }
.bh-quote { font-family: var(--bh-display); font-style: italic; font-size: var(--bh-fs-quote); letter-spacing: .02em; color: var(--bh-ink); }
.bh-sr { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Buttons and links */
.bh-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: .6em;
  min-height: 52px; padding: .85em 1.6em; border-radius: 999px;
  font-family: var(--bh-body); font-weight: 500; font-size: var(--bh-fs-small); letter-spacing: .02em; line-height: 1.2;
  transition: background-color .3s var(--bh-ease), color .3s var(--bh-ease), border-color .3s var(--bh-ease), transform .3s var(--bh-ease);
  border: 1px solid transparent; white-space: nowrap;
}
.bh-btn--primary { background: var(--bh-aubergine); color: var(--bh-vanilla); }
.bh-btn--primary:hover { background: var(--bh-charcoal-plum); }
.bh-dark .bh-btn--primary, .bh-btn--onDark { background: var(--bh-vanilla); color: var(--bh-aubergine); }
.bh-dark .bh-btn--primary:hover, .bh-btn--onDark:hover { background: #fff; }
.bh-btn--ghost { border-color: currentColor; color: var(--bh-ink); background: transparent; }
.bh-btn--ghost:hover { background: var(--bh-ink); color: var(--bh-aubergine); }
.bh-light .bh-btn--ghost:hover, .bh-alt .bh-btn--ghost:hover { color: var(--bh-vanilla); }
.bh-btn:active { transform: translateY(1px); }

.bh-link { display: inline-flex; align-items: center; gap: .5em; font-weight: 500; color: var(--bh-ink); border-bottom: 1px solid var(--bh-line); padding-bottom: .2em; transition: border-color .3s var(--bh-ease), gap .3s var(--bh-ease); }
.bh-link:hover { border-color: currentColor; gap: .8em; }
.bh-arrow { width: 1em; height: 1em; flex: none; }

.bh :focus-visible { outline: 2px solid var(--bh-rose); outline-offset: 4px; border-radius: 6px; }

/* Scroll scenes: a tall section with a sticky, viewport-sized stage */
.bh-scene { position: relative; height: calc(var(--len, 2) * 100vh); }
.bh-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }

@media (prefers-reduced-motion: reduce) {
  .bh *, .bh *::before, .bh *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}

/* Entrance reveals (shared/reveal.js). --d staggers siblings. */
.bh.is-motion [data-bh-reveal] { opacity: 0; transform: translateY(28px); transition: opacity 1s var(--bh-ease), transform 1s var(--bh-ease); transition-delay: var(--d, 0s); }
.bh.is-motion [data-bh-reveal].is-in { opacity: 1; transform: none; }

/* Breadcrumbs on inner pages */
.bh-crumbs { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; font-size: .85rem; color: var(--bh-muted); }
.bh-crumbs li + li::before { content: "/"; margin-right: 8px; opacity: .5; }
.bh-crumbs a { color: inherit; border-bottom: 1px solid transparent; transition: border-color .2s; }
.bh-crumbs a:hover { border-color: currentColor; }
.bh-crumbs [aria-current] { color: var(--bh-ink); }
`;var c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Bedhead"><title>Bedhead</title><path fill="currentColor" d="M362.89,235.12c.76,9.48,1.52,18.94,2.28,28.38-2.76-1.14-4.37-3.33-7.36-3.17,0-.29-15.63,76.05-33.25,104.91.02-25.4.05-50.8.07-76.2,0-6.24-3.46-10.21-8.61-12.2-55.44-21.26-176.42-19.08-232.05.7-4.71,1.69-7.4,6.14-7.39,11.54.03,25.8.07,51.61.1,77.42-20.17-12.46-32.17-97.31-32.17-96.99-.64-2.71-7.93-1.71-9.89-1.77,2.81-20.41,6.5-40.13,14.06-59.43-1.8.32-3.61.64-5.41.96.54-13.29,6.69-24.44,15.36-34.31-1.98-8.58,20.16-30.76,26.66-28.38-3.27-17.52-2.14-35.11,4.96-52.01,3.15,6.61,5.19,12.52,10.92,16.48,4.91-19.97,13.26-38.03,24.83-55.63,2.42,6.86,4.85,13.76,7.27,20.68,5.64-15.28,19.53-33.34,30.98-41.97.18,9.51-2.17,16.65-.27,24.73,11.8-14.2,24.75-25.75,40.6-33.84-.49,6.19-8.78,19.22-2.43,26.79,3.95,4.72,10.3,6.2,15.99,6.22,0-.05,13.74-34.9,15.95-24.12,3.04,14.76,18.13,22.56,28.69,32.65,19.13,18.19,39.1,26.7,54.64,40.37,11.42,10.04,20.69,22.87,23.45,37.74.67,3.64,1.95,3.78,3.82,6.2,6.32,8.17,9.42,17.98,13.11,27.29,6.42,16.17,8.52,32.26,7.24,49.49-.2,2.63-1.11,5.52-2.13,7.5ZM193.01,362.99v-36.8c0-6.68-5-12.16-11.11-12.25-26.46-.35-52.91-1.48-79.25-3.39-6.08-.43-11.05,4.42-11.05,10.84v47.09c-.06.68,67.63,6.98,90.31,6.5,6.11.13,11.11-5.31,11.11-11.99ZM298.11,310.5c-26.34,1.92-52.79,3.06-79.25,3.43-6.11.08-11.11,5.57-11.11,12.25,0,12.27,0,24.54,0,36.8,0,6.68,5,12.11,11.11,11.98,30.17-.64,60.31-2.84,90.3-6.57v-47.06c0-6.41-4.97-11.26-11.05-10.82Z"/></svg>
`;var n=(e="")=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),y=e=>e.replace(/<title>.*?<\/title>/,"").replace('role="img" aria-label="Bedhead"','aria-hidden="true" focusable="false"');var s=(e="")=>y(c).replace("<svg ",`<svg class="${e}" `),d='<svg class="bh-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';var x=[["IvyPresto Display",300,"normal","ivypresto-display-300.woff2"],["IvyPresto Display",400,"normal","ivypresto-display-400.woff2"],["IvyPresto Display",400,"italic","ivypresto-display-400-italic.woff2"],["IvyPresto Display",600,"normal","ivypresto-display-600.woff2"],["IvyPresto Display",600,"italic","ivypresto-display-600-italic.woff2"],["Museo Sans",300,"normal","museo-sans-300.woff2"],["Museo Sans",300,"italic","museo-sans-300-italic.woff2"],["Museo Sans",500,"normal","museo-sans-500.woff2"],["Museo Sans",700,"normal","museo-sans-700.woff2"]];function p(e){if(typeof document!="undefined"){if(!document.getElementById("bh-base")){let a=document.createElement("style");a.id="bh-base",a.textContent=b,document.head.appendChild(a)}if(e&&!document.getElementById("bh-fonts")){let a=e.endsWith("/")?e:e+"/",t=document.createElement("style");t.id="bh-fonts",t.textContent=x.map(([o,i,r,g])=>`@font-face{font-family:"${o}";src:url("${a}${g}") format("woff2");font-weight:${i};font-style:${r};font-display:swap}`).join(`
`),document.head.appendChild(t)}}}function m(e,a){if(typeof document=="undefined"||document.getElementById(e))return;let t=document.createElement("style");t.id=e,t.textContent=a,document.head.appendChild(t)}var f=e=>e.getAttribute("font-base")||typeof window!="undefined"&&window.BH_FONT_BASE||"";var k=[["Services",[["Product Launch Journey","/services/product-launch"],["Retail Growth Journey","/services/retail-growth"],["Brand & Product Development","/services/brand-development"],["3D & Photo Studio","/services/3d-studio"],["Websites & Digital Marketing","/services/digital-marketing"],["Interactive Experiences","/custom-experiences"]]],["Company",[["Work","/case-studies"],["Training","/training"],["About","/about"],["Insights","/blog"],["Contact","/contact"]]],["Resources",[["Bedhead Network","https://www.BedheadNetwork.com"],["Floorplanner Pro","https://www.bedheadiq.com"],["Market Intelligence","https://www.bedheadnetwork.com/market-intelligence"],["Podcasts","https://www.bedheadnetwork.com/podcasts"],["Events","https://www.bedheadnetwork.com/events"],["Bedhead University","/bedhead-university"],["LinkedIn","https://www.linkedin.com/company/bedhead/"]]]];function $(){let e=t=>/^https?:/.test(t)?' target="_blank" rel="noopener"':"",a=k.map(([t,o])=>`
    <div class="bhf-col"><h2 class="bhf-title">${n(t)}</h2><ul>${o.map(([i,r])=>`<li><a href="${r}"${e(r)}>${n(i)}</a></li>`).join("")}</ul></div>`).join("");return`
  <footer class="bh bh-dark bhf" data-bh-theme="dark">
    ${s("bhf-bg-icon")}
    <div class="bh-wrap">
      <div class="bhf-top">
        <p class="bhf-tag bh-display">Waking up<br><span class="bh-italic">the bedding industry.</span></p>
        <a class="bh-btn bh-btn--onDark" href="/contact">Start a project ${d}</a>
      </div>
      <div class="bhf-grid">${a}</div>
      <div class="bhf-bottom">
        <span class="bhf-sign">${s("bhf-icon")} Bedder marketing. Bedder design. Bedder technology.</span>
        <span>\xA9 ${new Date().getFullYear()} Bedhead Marketing</span>
        <span class="bhf-legal"><a href="/privacy">Privacy</a><a href="/terms-and-conditions">Terms</a><a href="/accessibility-statement">Accessibility</a></span>
      </div>
    </div>
  </footer>`}var l=class extends HTMLElement{connectedCallback(){this._ready||(this._ready=!0,p(f(this)),m("bh-footer-css",h),this.innerHTML=$())}};typeof customElements!="undefined"&&!customElements.get("bh-footer")&&customElements.define("bh-footer",l);})();
