/* Bedhead bh-case, generated from /elements/bh-case. Do not edit; run npm run build. */
(()=>{var z=`/* Work overview (<bh-work>, prefix .bhw-) and the case study template (<bh-case>, prefix .bhc2-). */
.bhw { overflow-x: clip; }
.bhw section { position: relative; }
.bhw-head { display: grid; gap: 12px; margin-bottom: clamp(32px, 4vw, 56px); }
.bhw-head > * { margin: 0; }
.bhw-k { font-family: var(--bh-body); font-weight: 500; font-size: .74rem; letter-spacing: .18em; text-transform: uppercase; color: var(--bh-mauve); }

/* Hero + filters */
.bhw-hero { padding: calc(var(--bh-header-h) + clamp(56px, 8vw, 112px)) 0 clamp(56px, 7vw, 96px); text-align: center;
  background: radial-gradient(50% 70% at 50% 0%, rgba(244, 123, 177, .2), transparent 70%), var(--bh-aubergine); }
.bhw-hero-inner { display: grid; gap: 20px; justify-items: center; }
.bhw-hero-inner > * { margin: 0; }
.bhw-title { font-size: clamp(2.8rem, 1.2rem + 5vw, 6.4rem); line-height: .98; }
.bhw-title .bh-italic { display: block; color: var(--bh-rose); }
.bhw-lede { max-width: 52ch; color: rgba(255, 251, 238, .8); }
.bhw-filters { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 8px !important; }
.bhw-filters button { padding: 9px 16px; border-radius: 999px; font: 500 .88rem var(--bh-body); color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); cursor: pointer; transition: background .25s, color .25s; }
.bhw-filters button:hover { background: rgba(255, 251, 238, .1); }
.bhw-filters button[aria-pressed="true"] { background: var(--bh-rose); color: var(--bh-aubergine); box-shadow: none; }

/* Grid */
.bhw-list { padding: clamp(64px, 8vw, 112px) 0; }
.bhw-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(20px, 3vw, 40px); }
.bhw-item[hidden] { display: none; }
.bhw-item.is-feature { grid-column: 1 / -1; }
.bhw-card { display: grid; height: 100%; border-radius: 28px; overflow: hidden; background: #fff; color: var(--bh-aubergine); box-shadow: 0 0 0 1px rgba(25, 8, 40, .07), 0 40px 80px -60px rgba(25, 8, 40, .5); transition: transform .5s var(--bh-ease), box-shadow .5s var(--bh-ease); }
.bhw-card:hover { transform: translateY(-6px); box-shadow: 0 0 0 1px rgba(25, 8, 40, .1), 0 50px 90px -50px rgba(25, 8, 40, .55); }
.bhw-card-media { display: block; aspect-ratio: 16 / 10; overflow: hidden; background: var(--bh-pearl); }
.bhw-card-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .9s var(--bh-ease); }
.bhw-card:hover .bhw-card-media img { transform: scale(1.04); }
.bhw-item.is-feature .bhw-card { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); }
.bhw-item.is-feature .bhw-card-media { aspect-ratio: auto; min-height: 420px; }
.bhw-card-body { display: grid; gap: 10px; align-content: start; padding: clamp(22px, 2.6vw, 36px); }
.bhw-item.is-feature .bhw-card-body { align-content: center; }
.bhw-client { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.9rem, 1.3rem + 1.6vw, 3rem); line-height: 1; }
.bhw-item.is-feature .bhw-client { font-size: clamp(2.4rem, 1.4rem + 2.6vw, 4rem); }
.bhw-line { color: var(--bh-graphite); }
.bhw-stat { font-size: .92rem; color: var(--bh-graphite); }
.bhw-stat b { font-family: var(--bh-display); font-weight: 600; font-size: 1.6rem; color: var(--bh-aubergine); margin-right: 4px; }
.bhw-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.bhw-tags span { padding: 5px 11px; border-radius: 999px; font-size: .78rem; background: var(--bh-blush); }
.bhw-go { display: inline-flex; align-items: center; gap: .5em; margin-top: 4px; font-weight: 500; transition: gap .3s var(--bh-ease); }
.bhw-card:hover .bhw-go, .bhc2-next-link:hover .bhw-go { gap: .9em; }

/* Sites */
.bhw-sites { padding: clamp(80px, 10vw, 140px) 0; }
.bhw-site-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 12px; }
.bhw-site-list a { display: grid; grid-template-columns: 1fr auto; column-gap: 12px; padding: 20px 22px; border-radius: 18px; background: #fff; color: var(--bh-aubergine); box-shadow: 0 0 0 1px rgba(25, 8, 40, .07); transition: box-shadow .3s, transform .3s var(--bh-ease); }
.bhw-site-list a:hover { transform: translateY(-3px); box-shadow: 0 0 0 1px rgba(25, 8, 40, .12), 0 20px 40px -24px rgba(25, 8, 40, .4); }
.bhw-site-list strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.35rem; }
.bhw-site-list span:not(.bh-sr) { grid-column: 1; font-size: .88rem; color: var(--bh-graphite); }
.bhw-site-list .bh-arrow { grid-column: 2; grid-row: 1 / span 2; align-self: center; }
.bhw-more { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: clamp(32px, 4vw, 48px) 0 0; font-size: .92rem; }
.bhw-more > span:first-child { margin-right: 6px; font-family: var(--bh-body); font-weight: 500; font-size: .76rem; letter-spacing: .18em; text-transform: uppercase; color: var(--bh-mauve); }
.bhw-tag { padding: 6px 12px; border-radius: 999px; background: #fff; box-shadow: 0 0 0 1px rgba(25, 8, 40, .1); color: var(--bh-aubergine); }

/* CTA */
.bhw-cta { padding: clamp(96px, 12vw, 160px) 0; text-align: center; background: radial-gradient(50% 80% at 50% 100%, rgba(244, 123, 177, .16), transparent 70%), var(--bh-aubergine); }
.bhw-cta-inner { display: grid; gap: 20px; justify-items: center; }
.bhw-cta .bh-display { margin: 0; max-width: 18ch; }
.bhw-cta .bh-lede { margin: 0; max-width: 48ch; }
.bhw-cta-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 8px; }

/* \u2500\u2500 Case study \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bhc2-hero { min-height: min(92svh, 860px); display: grid; align-items: end; padding: calc(var(--bh-header-h) + 40px) 0 clamp(48px, 7vw, 96px); overflow: hidden; }
.bhc2-hero-bg { position: absolute; inset: 0; z-index: 0; }
.bhc2-hero-bg img { width: 100%; height: 100%; object-fit: cover; }
.bhc2-hero-bg::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(25, 8, 40, .55) 0%, rgba(25, 8, 40, .15) 35%, rgba(25, 8, 40, .7) 70%, var(--bh-aubergine) 100%); }
.bhc2-hero-inner { position: relative; z-index: 1; display: grid; gap: 16px; }
.bhc2-hero-inner > * { margin: 0; }
.bhc2-hero .bh-crumbs { color: rgba(255, 251, 238, .7); }
.bhc2-title { color: var(--bh-vanilla); text-shadow: 0 10px 40px rgba(25, 8, 40, .5); }
.bhc2-lede { max-width: 46ch; color: rgba(255, 251, 238, .88); }
.bhc2-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 28px; }

.bhc2-story { padding: clamp(88px, 11vw, 150px) 0; }
.bhc2-story-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, .8fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
.bhc2-story-title { margin: 12px 0 20px; }
.bhc2-story-text { margin: 0; font-size: calc(var(--bh-fs-body) * 1.06); max-width: 60ch; }
.bhc2-scope { padding: clamp(20px, 2.4vw, 32px); border-radius: 22px; background: #fff; box-shadow: 0 0 0 1px rgba(25, 8, 40, .07); }
.bhc2-scope-k { margin: 0 0 14px; font-family: var(--bh-body); font-weight: 500; font-size: .78rem; letter-spacing: .2em; text-transform: uppercase; color: var(--bh-mauve); }
.bhc2-scope ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.bhc2-scope li { padding: 6px 12px; border-radius: 999px; font-size: .84rem; color: var(--bh-aubergine); background: var(--bh-blush); }

.bhc2-stats { padding: clamp(48px, 6vw, 80px) 0; }
.bhc2-stats ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; text-align: center; }
.bhc2-stats li { display: grid; gap: 6px; }
.bhc2-stats strong { font-family: var(--bh-display); font-weight: 600; font-size: clamp(2.2rem, 1.5rem + 2.2vw, 3.8rem); line-height: 1; color: var(--bh-aubergine); }
.bhc2-stats span { font-size: .92rem; color: var(--bh-graphite); }

.bhc2-work { padding: clamp(88px, 11vw, 150px) 0; }
.bhc2-work .bh-wrap { display: grid; gap: clamp(72px, 9vw, 128px); }
.bhc2-sec { display: grid; gap: 24px; }
.bhc2-sec-title { margin: 0; font-family: var(--bh-display); font-weight: 400; font-size: var(--bh-fs-h2); font-variant: small-caps; text-transform: lowercase; letter-spacing: .1em; color: var(--bh-vanilla); }
.bhc2-gallery { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 18px); }
.bhc2-gallery li.is-wide { grid-column: span 2; }
.bhc2-zoom { position: relative; display: block; width: 100%; height: 100%; aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden; background: #2a1b33; cursor: zoom-in; }
.bhc2-gallery li.is-wide .bhc2-zoom { aspect-ratio: auto; min-height: 100%; }
.bhc2-zoom img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--bh-ease); }
.bhc2-zoom img.is-contain { object-fit: contain; padding: 6%; }
.bhc2-zoom:hover img { transform: scale(1.03); }
.bhc2-zoom-hint { position: absolute; right: 12px; bottom: 12px; padding: 6px 12px; border-radius: 999px; font-size: .76rem; color: var(--bh-vanilla); background: rgba(25, 8, 40, .7); opacity: 0; transition: opacity .3s; }
.bhc2-zoom:hover .bhc2-zoom-hint, .bhc2-zoom:focus-visible .bhc2-zoom-hint { opacity: 1; }
.bhc2-zoom:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 4px; }

/* Devices: a browser window whose long screenshot scrolls on hover, and a phone. */
.bhc2-devices { display: grid; grid-template-columns: minmax(0, 1fr) minmax(160px, 240px); gap: clamp(20px, 3vw, 48px); align-items: end; }
.bhc2-devices figure { margin: 0; }
.bhc2-laptop { border-radius: 14px; overflow: hidden; background: #f4f1f4; box-shadow: 0 50px 100px -40px rgba(0, 0, 0, .7); }
.bhc2-laptop-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; background: #e9e4ea; }
.bhc2-laptop-bar i { width: 10px; height: 10px; border-radius: 50%; background: #cfc6d2; }
.bhc2-laptop-bar span { margin-left: 10px; padding: 3px 12px; border-radius: 999px; background: #fff; font-size: .72rem; color: var(--bh-graphite); }
.bhc2-laptop .bhc2-screen { height: clamp(280px, 34vw, 480px); overflow: hidden; background: #fff; }
.bhc2-laptop .bhc2-screen img { width: 100%; height: auto; transition: transform 6s ease-in-out; }
.bhc2-laptop:hover .bhc2-screen img { transform: translateY(calc(-100% + clamp(280px, 34vw, 480px))); }
.bhc2-phone { padding: 10px; border-radius: 36px; background: #111; box-shadow: 0 40px 80px -30px rgba(0, 0, 0, .7), inset 0 0 0 2px #2b2b2b; }
.bhc2-phone .bhc2-screen { aspect-ratio: 9 / 19.5; border-radius: 26px; overflow: hidden; background: #fff; }
.bhc2-phone .bhc2-screen img { width: 100%; height: 100%; object-fit: cover; object-position: top; }

.bhc2-social { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
.bhc2-social img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; border-radius: 12px; }
.bhc2-videos { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); align-items: start; }
.bhc2-videos li.is-wide { grid-column: span 2; }
.bhc2-videos video { width: 100%; height: auto; aspect-ratio: 16 / 9; border-radius: 16px; background: #0d0612; object-fit: cover; }
.bhc2-videos li.is-portrait video { aspect-ratio: 9 / 16; }
.bhc2-embed { border-radius: 22px; overflow: hidden; background: radial-gradient(60% 80% at 50% 30%, rgba(244, 123, 177, .25), transparent 70%), #24102f; box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .12); }
.bhc2-embed--spin { aspect-ratio: 16 / 10; }
.bhc2-embed--book { aspect-ratio: 16 / 10; }
.bhc2-embed iframe { display: block; width: 100%; height: 100%; border: 0; }
.bhc2-embed-load { display: grid; place-content: center; justify-items: center; gap: 8px; width: 100%; height: 100%; padding: 24px; text-align: center; color: var(--bh-vanilla); cursor: pointer; }
.bhc2-embed-load strong { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.4rem, 1rem + 1.2vw, 2.2rem); }
.bhc2-embed-load span { color: rgba(255, 251, 238, .7); font-size: .92rem; }
.bhc2-embed-load .bhc2-embed-k { padding: 5px 12px; border-radius: 999px; background: var(--bh-rose); color: var(--bh-aubergine); font-weight: 500; font-size: .78rem; }
.bhc2-embed-load:hover strong { text-decoration: underline; text-underline-offset: 6px; }
.bhc2-embed-load:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: -6px; }
.bhc2-embed-alt { margin: 0; }

.bhc2-next { padding: clamp(64px, 8vw, 112px) 0; }
.bhc2-next-link { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 64px); align-items: center; color: var(--bh-aubergine); }
.bhc2-next-media { display: block; aspect-ratio: 16 / 10; border-radius: 24px; overflow: hidden; background: var(--bh-pearl); }
.bhc2-next-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .9s var(--bh-ease); }
.bhc2-next-link:hover .bhc2-next-media img { transform: scale(1.04); }
.bhc2-next-body { display: grid; gap: 10px; }
.bhc2-next-body strong { font-family: var(--bh-display); font-weight: 600; font-size: clamp(2.4rem, 1.4rem + 3vw, 4.4rem); line-height: 1; }
.bhc2-next-body > span:not(.bh-eyebrow):not(.bhw-go) { color: var(--bh-graphite); }

.bhc2-lightbox { padding: 24px; margin: 0; border: 0; width: 100%; height: 100%; max-width: none; max-height: none; background: transparent; }
.bhc2-lightbox[open] { display: grid; place-items: center; }
.bhc2-lightbox::backdrop { background: rgba(13, 6, 18, .88); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.bhc2-lb-img { max-width: 100%; max-height: calc(100svh - 48px); border-radius: 12px; box-shadow: 0 40px 100px rgba(0, 0, 0, .6); }
.bhc2-lb-close { position: fixed; top: 18px; right: 18px; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: rgba(255, 251, 238, .12); color: var(--bh-vanilla); cursor: pointer; }
.bhc2-lb-close svg { width: 20px; height: 20px; }

@media (max-width: 900px) {
  .bhw-grid, .bhw-item.is-feature .bhw-card, .bhc2-story-grid, .bhc2-next-link { grid-template-columns: 1fr; }
  .bhw-item.is-feature .bhw-card-media { min-height: 0; aspect-ratio: 16 / 10; }
  .bhc2-stats ul { grid-template-columns: 1fr 1fr; row-gap: 32px; }
  .bhc2-gallery, .bhc2-videos { grid-template-columns: 1fr 1fr; }
  .bhc2-social { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bhc2-devices { grid-template-columns: 1fr; justify-items: center; }
  .bhc2-phone { width: 200px; }
  .bhc2-laptop { width: 100%; }
}
@media (max-width: 600px) {
  .bhc2-gallery, .bhc2-videos { grid-template-columns: 1fr; }
  .bhc2-gallery li.is-wide, .bhc2-videos li.is-wide { grid-column: auto; }
  .bhc2-gallery li.is-wide .bhc2-zoom { aspect-ratio: 4 / 3; }
}
@media (prefers-reduced-motion: reduce) { .bhc2-laptop:hover .bhc2-screen img { transform: none; } .bhc2-laptop .bhc2-screen { overflow: auto; } }

/* \u2500\u2500 Course case studies (PranaSleep): film, path, sort the shopper, explorer, flip cards \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bhc2-sec-intro { margin: 0; max-width: 62ch; color: rgba(255, 251, 238, .78); }
[hidden].bhc2-path-panel, [hidden].bhc2-exp-panel, [hidden].bhc2-exp-a { display: none !important; }

/* Film */
.bhc2-film { position: relative; margin: 0; border-radius: 24px; overflow: hidden; background: #000; box-shadow: 0 60px 120px -60px rgba(0, 0, 0, .8); }
.bhc2-film-v { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; background: #000; }
.bhc2-film-sound { position: absolute; right: 16px; bottom: 16px; min-height: 44px; padding: 0 18px; border-radius: 999px; font: 500 .88rem/1 var(--bh-body); color: var(--bh-aubergine); background: var(--bh-vanilla); cursor: pointer; }
.bhc2-film-sound[aria-pressed="true"] { right: auto; left: 16px; top: 16px; bottom: auto; }
.bhc2-film-sound:hover { background: var(--bh-rose); }
.bhc2-film figcaption { position: absolute; left: 18px; bottom: 20px; max-width: 60%; font: 400 italic 1rem/1.3 var(--bh-display); color: var(--bh-vanilla); text-shadow: 0 1px 12px rgba(0, 0, 0, .6); pointer-events: none; }
.bhc2-film-sound[aria-pressed="true"] + figcaption { display: none; }

/* Path: chapters as a stepper */
.bhc2-path { display: grid; gap: 22px; }
.bhc2-path-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; position: relative; }
.bhc2-path-steps button { width: 100%; display: grid; gap: 8px; justify-items: start; padding: 16px; border-radius: 16px; text-align: left; cursor: pointer;
  font: 600 1.1rem/1.15 var(--bh-display); color: rgba(255, 251, 238, .75); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .16); transition: background .3s var(--bh-ease), color .3s var(--bh-ease); }
.bhc2-path-steps button:hover { color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .4); }
.bhc2-path-steps button[aria-selected="true"] { background: var(--bh-rose); color: var(--bh-aubergine); box-shadow: none; }
.bhc2-path-n { font: 400 .8rem/1 var(--bh-body); letter-spacing: .1em; opacity: .8; }
.bhc2-path-panel { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px 40px; padding: clamp(22px, 3vw, 34px); border-radius: 20px; background: rgba(255, 251, 238, .05); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .1); }
.bhc2-path-panel + .bhc2-path-panel { margin-top: 10px; }
.bhc2-path-line { grid-column: 1 / -1; margin: 0; font: 400 italic clamp(1.2rem, 1rem + .6vw, 1.6rem)/1.3 var(--bh-display); color: var(--bh-vanilla); }
.bhc2-path-lessons { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; counter-reset: l; }
.bhc2-path-lessons li { counter-increment: l; display: flex; gap: 10px; color: rgba(255, 251, 238, .82); }
.bhc2-path-lessons li::before { content: counter(l, decimal-leading-zero); font-size: .78rem; color: var(--bh-rose); padding-top: .2em; }
.bhc2-path-act { margin: 0; align-self: start; display: grid; gap: 6px; padding: 16px 18px; border-radius: 14px; background: rgba(244, 123, 177, .12); color: var(--bh-vanilla); font-weight: 500; }
.bhc2-path-act span { font: 400 .74rem/1 var(--bh-body); letter-spacing: .16em; text-transform: uppercase; color: var(--bh-rose); }

/* Sort the shopper */
.bhc2-sort { display: grid; gap: 22px; }
.bhc2-sort-cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.bhc2-sort-card { width: 100%; height: 100%; padding: 16px 18px; border-radius: 16px; text-align: left; cursor: grab; font: 400 italic 1.05rem/1.35 var(--bh-display); color: var(--bh-aubergine); background: var(--bh-vanilla);
  box-shadow: 0 18px 30px -22px rgba(0, 0, 0, .7); transition: transform .3s var(--bh-ease), box-shadow .3s var(--bh-ease), opacity .4s var(--bh-ease); }
.bhc2-sort-card:hover { transform: translateY(-3px); }
.bhc2-sort-card[aria-pressed="true"] { transform: translateY(-4px) scale(1.02); box-shadow: 0 0 0 3px var(--bh-rose), 0 24px 40px -24px rgba(0, 0, 0, .8); }
.bhc2-sort-card.is-wrong { animation: bhc2Shake .45s var(--bh-ease); box-shadow: 0 0 0 3px #e0567f; background: #fde3ee; }
@keyframes bhc2Shake { 20% { transform: translateX(-6px); } 40% { transform: translateX(6px); } 60% { transform: translateX(-4px); } 80% { transform: translateX(3px); } }
.bhc2-sort-cards li.is-done { display: none; }
.bhc2-sort-key { font-style: normal; font-family: var(--bh-body); font-size: .8rem; color: var(--bh-mauve); }
.bhc2-sort.is-live .bhc2-sort-key { display: none; }
.bhc2-sort-bins { display: none; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.bhc2-sort.is-live .bhc2-sort-bins { display: grid; }
.bhc2-sort-bin { display: grid; align-content: start; gap: 10px; min-height: 160px; padding: 18px; border-radius: 18px; text-align: left; cursor: pointer; color: var(--bh-vanilla);
  border: 1.5px dashed rgba(255, 251, 238, .3); transition: border-color .3s var(--bh-ease), background .3s var(--bh-ease); }
.bhc2-sort-bin strong { font: 600 1.3rem/1.1 var(--bh-display); }
.bhc2-sort-count { font-size: .8rem; color: rgba(255, 251, 238, .6); }
.bhc2-sort.is-picking .bhc2-sort-bin, .bhc2-sort-bin.is-over { border-color: var(--bh-rose); background: rgba(244, 123, 177, .08); }
.bhc2-sort-bin.is-hit { animation: bhc2Pop .5s var(--bh-ease); }
@keyframes bhc2Pop { 40% { background: rgba(244, 123, 177, .22); } }
.bhc2-sort-in { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.bhc2-sort-in li { padding: 8px 10px; border-radius: 10px; background: rgba(255, 251, 238, .08); font: 400 italic .9rem/1.3 var(--bh-display); color: rgba(255, 251, 238, .9); animation: bhc2In .45s var(--bh-ease); }
@keyframes bhc2In { from { opacity: 0; transform: translateY(-8px); } }
.bhc2-sort-status { margin: 0; min-height: 1.5em; font-weight: 500; color: var(--bh-vanilla); }
.bhc2-sort.is-done .bhc2-sort-status { color: var(--bh-rose); }
.bhc2-sort-reset { justify-self: start; color: var(--bh-vanilla); cursor: pointer; }
.bhc2-sort-reset[hidden] { display: none; }
.bhc2-sort-card:focus-visible, .bhc2-sort-bin:focus-visible, .bhc2-path-steps button:focus-visible, .bhc2-exp button:focus-visible, .bhc2-word:focus-visible, .bhc2-film-sound:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }

/* Explorer: collection tabs, a render, and need \u2192 feature */
.bhc2-exp { display: grid; gap: 22px; }
.bhc2-exp-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.bhc2-exp-tabs button { min-height: 44px; padding: 0 20px; border-radius: 999px; cursor: pointer; font: 500 .95rem/1 var(--bh-body); color: rgba(255, 251, 238, .8); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); transition: background .3s var(--bh-ease), color .3s var(--bh-ease); }
.bhc2-exp-tabs button[aria-selected="true"] { background: var(--c); color: #fff; box-shadow: none; }
.bhc2-exp-panel { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; padding: clamp(22px, 3vw, 40px); border-radius: 24px;
  background: radial-gradient(70% 70% at 25% 50%, color-mix(in srgb, var(--c) 26%, transparent), transparent 70%), rgba(255, 251, 238, .04); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .1); }
.bhc2-exp-panel + .bhc2-exp-panel { margin-top: 10px; }
.bhc2-exp-media { margin: 0; -webkit-mask-image: linear-gradient(to right, #000 72%, transparent 98%); mask-image: linear-gradient(to right, #000 72%, transparent 98%); } /* the course art is cropped at its right edge */
.bhc2-exp-media img { display: block; width: 100%; height: auto; filter: drop-shadow(0 40px 50px rgba(0, 0, 0, .55)); animation: bhc2Float 7s ease-in-out infinite; }
@keyframes bhc2Float { 50% { transform: translateY(-10px); } }
.bhc2-exp-body { display: grid; gap: 14px; }
.bhc2-exp-k { margin: 0; font: 400 italic 1.2rem/1 var(--bh-display); color: var(--bh-vanilla); }
.bhc2-exp-needs { display: flex; flex-wrap: wrap; gap: 8px; }
.bhc2-exp-needs button { min-height: 40px; padding: 0 14px; border-radius: 999px; cursor: pointer; font: 500 .86rem/1 var(--bh-body); color: rgba(255, 251, 238, .85); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); }
.bhc2-exp-needs button[aria-pressed="true"] { background: var(--bh-vanilla); color: var(--bh-aubergine); box-shadow: none; }
.bhc2-exp-answers { margin: 0; min-height: 150px; }
.bhc2-exp-a { display: grid; gap: 8px; padding: 20px 22px; border-radius: 18px; background: var(--bh-vanilla); color: var(--bh-aubergine); box-shadow: inset 4px 0 0 var(--c); animation: bhc2In .45s var(--bh-ease); }
.bhc2-exp-a + .bhc2-exp-a { margin-top: 8px; }
.bhc2-exp-a dt { font: 500 .74rem/1 var(--bh-body); letter-spacing: .14em; text-transform: uppercase; color: var(--bh-mauve); }
.bhc2-exp-a dd { margin: 0; display: grid; gap: 4px; }
.bhc2-exp-a strong { font: 600 1.35rem/1.15 var(--bh-display); }
.bhc2-exp-a span { color: var(--bh-graphite); }

/* Flip cards: the language of the floor */
.bhc2-words-wrap { display: grid; gap: 22px; }
.bhc2-words { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.bhc2-word { position: relative; display: block; width: 100%; aspect-ratio: 4 / 3; perspective: 900px; cursor: pointer; }
.bhc2-word-f, .bhc2-word-b { position: absolute; inset: 0; display: grid; border-radius: 18px; padding: 18px; backface-visibility: hidden; -webkit-backface-visibility: hidden; transition: transform .7s var(--bh-ease); text-align: left; }
.bhc2-word-f { place-items: end start; background: linear-gradient(150deg, #2c1240, #120518); box-shadow: inset 0 0 0 1px rgba(244, 123, 177, .25); }
.bhc2-word-f span { font: 600 clamp(1.4rem, 1rem + 1vw, 2rem)/1 var(--bh-display); color: var(--bh-vanilla); }
.bhc2-words li:nth-child(3n+1) .bhc2-word-f span { color: #f6b44a; }
.bhc2-word-b { align-content: center; gap: 8px; background: var(--bh-vanilla); color: var(--bh-graphite); font-size: .95rem; line-height: 1.4; transform: rotateY(180deg); }
.bhc2-word-b strong { font: 600 1.15rem/1.1 var(--bh-display); color: var(--bh-aubergine); }
.bhc2-word[aria-pressed="true"] .bhc2-word-f { transform: rotateY(-180deg); }
.bhc2-word[aria-pressed="true"] .bhc2-word-b { transform: rotateY(0); }
.bhc2-word:hover .bhc2-word-f { box-shadow: inset 0 0 0 1.5px var(--bh-rose); }

@media (max-width: 900px) {
  .bhc2-path-steps { grid-template-columns: repeat(5, minmax(150px, 1fr)); overflow-x: auto; scrollbar-width: none; }
  .bhc2-path-panel, .bhc2-exp-panel { grid-template-columns: 1fr; }
  .bhc2-sort-cards { grid-template-columns: 1fr 1fr; }
  .bhc2-words { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .bhc2-sort-cards, .bhc2-sort-bins { grid-template-columns: 1fr; }
  .bhc2-sort-bin { min-height: 0; }
  .bhc2-film figcaption { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .bhc2-exp-media img { animation: none; }
  .bhc2-word-f, .bhc2-word-b { transition: none; }
  .bhc2-sort-card.is-wrong, .bhc2-sort-bin.is-hit, .bhc2-sort-in li, .bhc2-exp-a { animation: none; }
}

/* \u2500\u2500 Concept Instagram feed (Suave, Elva\xE9) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bhc2-feed { display: grid; gap: 18px; }
.bhc2-feed-head { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.bhc2-feed-av { flex: none; width: 56px; height: 56px; border-radius: 50%; padding: 2.5px; background: conic-gradient(from 210deg, #f6b44a, var(--bh-rose), #a855f7, #f6b44a); }
.bhc2-feed-av span { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 50%; background: var(--bh-aubergine); border: 2.5px solid var(--bh-aubergine); font: 600 1.4rem/1 var(--bh-display); color: var(--bh-vanilla); }
.bhc2-feed-id { display: grid; gap: 2px; margin-right: auto; }
.bhc2-feed-id strong { font: 600 1.15rem/1.1 var(--bh-body); color: var(--bh-vanilla); }
.bhc2-feed-id span { font-size: .88rem; color: rgba(255, 251, 238, .6); }
.bhc2-feed-follow { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 999px; font: 500 .9rem/1 var(--bh-body); color: var(--bh-aubergine); background: var(--bh-vanilla); transition: background .3s var(--bh-ease); }
.bhc2-feed-follow:hover { background: var(--bh-rose); }
.bhc2-feed-follow svg { width: 18px; height: 18px; }
.bhc2-feed-tabs { display: flex; gap: 6px; }
.bhc2-feed-tabs button { min-height: 40px; padding: 0 16px; border-radius: 999px; cursor: pointer; font: 500 .88rem/1 var(--bh-body); color: rgba(255, 251, 238, .8); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); }
.bhc2-feed-tabs button[aria-pressed="true"] { background: var(--bh-vanilla); color: var(--bh-aubergine); box-shadow: none; }
.bhc2-feed-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.bhc2-feed-grid li[hidden] { display: none; }
.bhc2-post { position: relative; display: block; aspect-ratio: 1; overflow: hidden; border-radius: 6px; background: #241030; }
.bhc2-post img, .bhc2-post video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--bh-ease), opacity .4s var(--bh-ease); }
.bhc2-post video { opacity: 0; }
.bhc2-post.is-playing video { opacity: 1; }
.bhc2-post:hover img { transform: scale(1.05); }
.bhc2-post-k { position: absolute; top: 10px; right: 10px; width: 22px; height: 22px; color: #fff; filter: drop-shadow(0 1px 4px rgba(0, 0, 0, .5)); }
.bhc2-post-over { position: absolute; inset: auto 0 0; padding: 40px 14px 12px; font-size: .82rem; line-height: 1.35; color: #fff; background: linear-gradient(transparent, rgba(12, 4, 18, .85)); opacity: 0; transform: translateY(8px); transition: opacity .35s var(--bh-ease), transform .35s var(--bh-ease); display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.bhc2-post-over strong { display: block; font-weight: 700; }
.bhc2-post:hover .bhc2-post-over, .bhc2-post:focus-visible .bhc2-post-over { opacity: 1; transform: none; }
.bhc2-post:focus-visible, .bhc2-feed-tabs button:focus-visible, .bhc2-feed-follow:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }

/* Viewer */
.bhc2-feedview { width: min(1040px, 94vw); max-height: 90vh; padding: 0; border: 0; border-radius: 22px; overflow: hidden; background: var(--bh-aubergine); color: rgba(255, 251, 238, .85);
  display: none; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); }
.bhc2-feedview[open] { display: grid; }
.bhc2-feedview.is-reel { width: min(860px, 94vw); grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); }
.bhc2-feedview::backdrop { background: rgba(12, 4, 18, .72); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.bhc2-fv-media { display: grid; place-items: center; background: #000; min-height: 320px; }
.bhc2-fv-media img, .bhc2-fv-media video { display: block; width: 100%; max-height: 90vh; object-fit: contain; }
.bhc2-feedview.is-reel .bhc2-fv-media video { aspect-ratio: 9 / 16; max-height: 86vh; }
.bhc2-fv-side { display: grid; align-content: start; gap: 14px; padding: 56px 28px 28px; }
.bhc2-fv-side p { margin: 0; }
.bhc2-fv-who { font-size: .92rem; color: rgba(255, 251, 238, .7); }
.bhc2-fv-who strong { color: var(--bh-vanilla); margin-right: 4px; }
.bhc2-fv-cap { font: 400 italic 1.35rem/1.35 var(--bh-display); color: var(--bh-vanilla); }
.bhc2-fv-count { font-size: .8rem; letter-spacing: .1em; color: rgba(255, 251, 238, .5); }
.bhc2-fv-ig { justify-self: start; color: var(--bh-vanilla); }
.bhc2-fv-prev, .bhc2-fv-next, .bhc2-fv-close { position: absolute; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; cursor: pointer; color: var(--bh-aubergine); background: var(--bh-vanilla); font-size: 1.6rem; line-height: 1; box-shadow: 0 10px 24px -10px rgba(0, 0, 0, .6); }
.bhc2-fv-close { top: 12px; right: 12px; }
.bhc2-fv-close svg { width: 18px; height: 18px; }
.bhc2-fv-prev { left: 12px; top: 50%; transform: translateY(-50%); }
.bhc2-fv-next { right: 12px; top: 50%; transform: translateY(-50%); }
.bhc2-fv-prev:hover, .bhc2-fv-next:hover, .bhc2-fv-close:hover { background: var(--bh-rose); }
.bhc2-feedview button:focus-visible, .bhc2-fv-ig:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }
@media (max-width: 900px) { .bhc2-feed-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 700px) {
  .bhc2-feedview, .bhc2-feedview.is-reel { grid-template-columns: 1fr; overflow-y: auto; }
  .bhc2-fv-side { padding: 20px; }
  .bhc2-feed-grid { gap: 3px; }
  .bhc2-post-over { display: none; }
}
/* Live profile: Instagram's own embed, loaded on request */
.bhc2-feed-live { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; padding: 20px 22px; border-radius: 18px; background: rgba(255, 251, 238, .05); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .12); }
.bhc2-feed-live-copy { display: grid; gap: 4px; flex: 1 1 320px; }
.bhc2-feed-live-copy strong { font: 600 1.2rem/1.1 var(--bh-display); color: var(--bh-vanilla); }
.bhc2-feed-live-copy span { font-size: .88rem; color: rgba(255, 251, 238, .65); }
.bhc2-feed-load { min-height: 44px; padding: 0 20px; border-radius: 999px; cursor: pointer; font: 500 .9rem/1 var(--bh-body); color: var(--bh-aubergine); background: var(--bh-vanilla); }
.bhc2-feed-load:hover { background: var(--bh-rose); }
.bhc2-feed-load:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }
.bhc2-feed-live-alt { color: var(--bh-vanilla); }
.bhc2-feed-embed { display: grid; justify-items: center; padding: 8px 0; }
.bhc2-feed-embed iframe { border-radius: 12px !important; }
.bhc2-feed-embed { display: none; }
.bhc2-feed-embed.is-in { display: grid; }
.bhc2-feed-load:disabled { opacity: .7; cursor: progress; }
`;var x={_note:"Content for /case-studies (elements/bh-work) and the case study template (elements/bh-case, one Wix page per slug). Stories, stats, services and media come from the live case studies page (bedhead-website.replit.app/casestudies.html, PROJECT_DATA), Nov 27 2026; Suave is new. Stats are as published on the live site and need owner confirmation before launch.",overview:{seo:{title:"Case studies | Bedhead Marketing",description:"Mattress and bedding brand work by Bedhead: SlumberCool, Tumble, Elva\xE9, Suave, N\xFCWave, Qube, Mattress Lab and PranaSleep. Brand identity, 3D assets, websites, campaigns, retail launches and RSA training."},hero:{eyebrow:"Work",titleLines:["Real brands.","Real results."],lede:"Eight brands, from component suppliers to retailers. Here\u2019s what we made and what it did."},filters:[["all","All work"],["manufacturer","Mattress brands"],["bedding","Bedding"],["supplier","Suppliers"],["retailer","Retailers"]],sites:{eyebrow:"Live and selling",title:"Sites we\u2019ve built.",more:["Sherwood Bedding","Encore Beds","Encore Exclusive","Big Mattress Outlet","5 Little Monkeys","Capital Bedding","Sandman Bedding","MD Mattress","Texas Pocket Springs"]},cta:{title:"Ready to write yours?",body:"Strategy, identity, assets and launch, all under one roof.",primary:{label:"Start a project",href:"/contact"},secondary:{label:"See services",href:"/services"}}},order:["slumbercool","tumble","elvae","suave","nuwave","qube","mattress-lab","pranasleep"],cases:{slumbercool:{slug:"slumbercool",client:"SlumberCool",type:"Brand transformation",category:"manufacturer",line:"A dated identity rebuilt from the ground up, ready to compete online and on the floor.",image:"https://static.wixstatic.com/media/d12b1c_1638a42b24cf4aa9a5afe62cf37f5391~mv2.png",story:"SlumberCool came to Bedhead with a dated identity struggling to compete in an increasingly digital mattress market. We rebuilt their brand from the ground up \u2014 positioning, visual identity, packaging, and digital presence \u2014 delivering a modern brand that converts online and commands the retail floor.",stats:[["4\xD7","Brand Awareness"],["6 mo","Full Rebrand"],["$2.4M+","Revenue Influenced"],["40+","Assets Delivered"]],services:["Brand Strategy","Visual Identity","Package Design","Website Design","Campaign Creative","Photography Direction","Amazon Setup","Amazon Ads","Social Media","Paid Social","SEO","Consultation","Pricing Strategy","Promotionals","Sourcing"],live:null,sections:[{type:"devices",title:"Digital experience",phone:"https://static.wixstatic.com/media/d12b1c_98496d5ae6ea446aacee3cd82d1faa8c~mv2.png",laptop:"https://static.wixstatic.com/media/d12b1c_7c479f07d1344bcba373f66a44e75595~mv2.png",laptopLabel:"Amazon brand page"},{type:"gallery",title:"Brand assets",items:[{src:"https://static.wixstatic.com/media/d12b1c_d9e49f245ac7406c8633ec3633e0ffd7~mv2.png",alt:"SlumberCool graphic assets",wide:!0},{src:"https://static.wixstatic.com/media/d12b1c_7f440630947b43a6ade8595626b46128~mv2.png",alt:"SlumberCool logo",contain:!0,bg:"#190828"}]},{type:"book",title:"Brand presentation",src:"https://designrr.page/?id=492000&token=2488375599&type=FP&h=4702"}],heroImage:"https://static.wixstatic.com/media/d12b1c_1638a42b24cf4aa9a5afe62cf37f5391~mv2.png"},tumble:{slug:"tumble",client:"Tumble",type:"3D assets & campaign",category:"bedding",line:"A bold performance bedding product finally gets a visual language to match.",image:"https://static.wixstatic.com/media/d12b1c_3c1ce3b8230d4223b503de30ce10ca89~mv2.jpg",story:"Tumble entered the performance bedding space with a bold product \u2014 but no visual language to match. Bedhead built an immersive 3D asset library and multi-platform campaign system that drove engagement and positioned them as a category leader from day one.",stats:[["180%","Engagement Lift"],["12","3D Assets Built"],["4","Platform Campaign"],["3\xD7","ROAS Achieved"]],services:["3D Asset Creation","Social Media Campaign","Video Production","Retail Display Design","Performance Ads","Brand Positioning","Amazon","Photoshoot","Logo / Brand","Packaging","Website","Consultation"],live:{label:"View site",href:"https://www.tumblebedding.com/"},sections:[{type:"devices",title:"Website, desktop and mobile",phone:"https://static.wixstatic.com/media/d12b1c_e9e8393abb0b4b1e89766f2360411381~mv2.png",laptop:"https://static.wixstatic.com/media/d12b1c_3c1ce3b8230d4223b503de30ce10ca89~mv2.jpg",laptopLabel:"tumblebedding.com"},{type:"gallery",title:"Packaging and Amazon",items:[{src:"https://static.wixstatic.com/media/d12b1c_5346a2513edd4a90b30ec60ff5327a68~mv2.png",alt:"Tumble package development",contain:!0,bg:"#ffffff"},{src:"https://static.wixstatic.com/media/d12b1c_ca1cb2e04fe6415b87625f8dc3f489d9~mv2.png",alt:"Tumble amazon home page",contain:!1,bg:""}]},{type:"social",title:"Social media assets",items:["https://static.wixstatic.com/media/d12b1c_996e9e2a870044168bdc5ebf76fc6e7b~mv2.png","https://static.wixstatic.com/media/d12b1c_eb0904c75ef84134b4cc369adbb7aba9~mv2.png","https://static.wixstatic.com/media/d12b1c_e0db1e018a5041949d4d16ca85e420d7~mv2.png","https://static.wixstatic.com/media/d12b1c_28f12edd0ced4cf39c8a6294b051af4f~mv2.png","https://static.wixstatic.com/media/d12b1c_83c0d75caf8d462a80a389dfffd6ec11~mv2.png","https://static.wixstatic.com/media/d12b1c_9d2ae1e6227b46bf8ff3e10bfb9102f3~mv2.png","https://static.wixstatic.com/media/d12b1c_d8a22bd10da54f5fb91edd23767060ce~mv2.png","https://static.wixstatic.com/media/d12b1c_a0259eab0f8d4d50b25bb886375c0464~mv2.png","https://static.wixstatic.com/media/d12b1c_0d2331920136495a89f501e7a6322665~mv2.jpg","https://static.wixstatic.com/media/d12b1c_1797967c02e743f784412276273d9374~mv2.jpg","https://static.wixstatic.com/media/d12b1c_8f4e0407366c4a418d9f1b3085d4fc44~mv2.jpg","https://static.wixstatic.com/media/d12b1c_1344af091eb3428b839d73659a2a075f~mv2.jpg","https://static.wixstatic.com/media/d12b1c_543e1d77419e437ea6769d453ee86885~mv2.jpg","https://static.wixstatic.com/media/d12b1c_be67b726444a463db4f10975ba22fcd7~mv2.jpg","https://static.wixstatic.com/media/d12b1c_68aac82f17d045ea99465210e7524f2d~mv2.jpg","https://static.wixstatic.com/media/d12b1c_8daae1a2cb59424ab81532305349ca83~mv2.jpg","https://static.wixstatic.com/media/d12b1c_adec10d91ceb4ac68c7cc13593b6e5f4~mv2.jpg","https://static.wixstatic.com/media/d12b1c_009bca6cc9aa41b8ad313d19d53514de~mv2.jpg","https://static.wixstatic.com/media/d12b1c_54a6e928c75242ae9257fc26e3c5b04b~mv2.jpg","https://static.wixstatic.com/media/d12b1c_0592225db4034f2787ab3c34714572de~mv2.jpg","https://static.wixstatic.com/media/d12b1c_b29d8536bfc24a169dabb45f48f346a3~mv2.jpg","https://static.wixstatic.com/media/d12b1c_df9ec33287594a5c8edd0a8805c8e2d3~mv2.png","https://static.wixstatic.com/media/d12b1c_82540e5f0eeb4c45b9b27860cf7f81de~mv2.jpg","https://static.wixstatic.com/media/d12b1c_848fcadaf27c4e859f3c42644dd74b1d~mv2.jpg","https://static.wixstatic.com/media/d12b1c_2a59889f06454740bf8c71beb289a0ee~mv2.jpg","https://static.wixstatic.com/media/d12b1c_596ad423e6c948f09bc2cb12b3a03bf8~mv2.jpg","https://static.wixstatic.com/media/d12b1c_cafba405cc8e4259ac56fa1e57b2cbbd~mv2.jpg","https://static.wixstatic.com/media/d12b1c_6b34a248a54446538cb6ced0065ba24b~mv2.jpg","https://static.wixstatic.com/media/d12b1c_baa514a50c9d4cedb36472dc9dcc60e7~mv2.jpg","https://static.wixstatic.com/media/d12b1c_2dcfadaaaf434166ab4879b055a981ec~mv2.jpg","https://static.wixstatic.com/media/d12b1c_6101c0eda1b1458995f080e5c9c81c5a~mv2.png","https://static.wixstatic.com/media/d12b1c_2c10c48304c848cfa4ad1d9fb85c832b~mv2.png","https://static.wixstatic.com/media/d12b1c_683a2a8de4a34f3597a323e63e87e76d~mv2.png","https://static.wixstatic.com/media/d12b1c_c4161698f96540908d7c25a3422cc73b~mv2.png","https://static.wixstatic.com/media/d12b1c_7cc03ea78b414d0882040acb61294d7a~mv2.png","https://static.wixstatic.com/media/d12b1c_1b2ab7b3e10148a885fd5e85ded97670~mv2.png","https://static.wixstatic.com/media/d12b1c_f481084248a341b99b992a26bd5c2867~mv2.png","https://static.wixstatic.com/media/d12b1c_8431110f969644ddb27fa0025f0df803~mv2.png","https://static.wixstatic.com/media/d12b1c_a3253f542c4f407586a4114c16e857fe~mv2.png","https://static.wixstatic.com/media/d12b1c_b02c55b57cc64a6ebcd26e003de604d3~mv2.png","https://static.wixstatic.com/media/d12b1c_06abfc2fcc414ce69825cdcbc768e870~mv2.png","https://static.wixstatic.com/media/d12b1c_5a6b372d073f448c8d2dbd820b6a51c7~mv2.png"]},{type:"spin",title:"360\xB0 interactive pillow",src:"https://becausemarketing.sirv.com/Spins/Tumble%20Pillows/tumble%20renders%20with%20overlay/tumble%20render%20w%20overlay.spin",note:"Drag to turn the pillow."},{type:"videos",title:"Commercials and reels",items:[{src:"https://video.wixstatic.com/video/d12b1c_079c69a5f56d4bba9db0b0bc83b1ce5e/1080p/mp4/file.mp4",poster:"https://static.wixstatic.com/media/d12b1c_6101c0eda1b1458995f080e5c9c81c5a~mv2.png",label:"Tumble video 1"},{src:"https://video.wixstatic.com/video/d12b1c_101020cfb90840f4bbb72c22d0b46447/1080p/mp4/file.mp4",poster:"",label:"Tumble video 2"},{src:"https://video.wixstatic.com/video/d12b1c_e8ff949f51c94f59821a72034e94b8a1/1080p/mp4/file.mp4",poster:"",label:"Tumble video 3"}]}],heroImage:"https://static.wixstatic.com/media/d12b1c_3c1ce3b8230d4223b503de30ce10ca89~mv2.jpg"},elvae:{slug:"elvae",client:"Elva\xE9",type:"Luxury brand launch",category:"manufacturer",line:"A Canadian luxury mattress brand, launched as the refined choice in sleep.",image:"https://static.wixstatic.com/media/d12b1c_b355e396b370442eb246666f7ad0690e~mv2.jpg",story:"Elva\xE9 is a premium Canadian mattress brand built for the luxury sleep market. Bedhead created a complete brand identity system \u2014 from naming language and typographic hierarchy to a refined digital presence \u2014 positioning Elva\xE9 as the definitive luxury choice in sleep.",stats:[["Full","Brand System"],["200+","Visual Assets"],["Web+","Digital Launch"],["2026","Market Entry"]],services:["Brand Identity","Luxury Positioning","Website Design","Consultation","Pricing Strategy","Product Design","Photoshoot","Style Guide","Go-to-Market Strategy","Presentation Materials"],live:{label:"View site",href:"https://www.elvaesleep.com/"},sections:[{type:"gallery",title:"Photoshoot and 3D imagery",items:[{src:"https://static.wixstatic.com/media/d12b1c_96edfd5eca554f49a23c29cb9deebbe1~mv2.png",alt:"Elva\xE9 photoshoot image 1"},{src:"https://static.wixstatic.com/media/d12b1c_fe80171ff47345d4ba7fbd364db63561~mv2.jpg",alt:"Elva\xE9 photoshoot image 2"},{src:"https://static.wixstatic.com/media/d12b1c_0fd5f5b0335947f5979db2c469ddcb9e~mv2.jpg",alt:"Elva\xE9 photoshoot image 3"},{src:"https://static.wixstatic.com/media/d12b1c_4c801740e2dc4f49be8451ce1fface9b~mv2.jpg",alt:"Elva\xE9 photoshoot image 4"},{src:"https://static.wixstatic.com/media/d12b1c_4ee45657d80f49f7ae14037f042ce61d~mv2.png",alt:"Elva\xE9 photoshoot image 5"},{src:"https://static.wixstatic.com/media/d12b1c_2626134ae9fd4c3395bc977031251c65~mv2.jpg",alt:"Elva\xE9 photoshoot image 6"},{src:"https://static.wixstatic.com/media/d12b1c_a73ebc7c3c0a457ebaa2b6c32a650a41~mv2.jpg",alt:"Elva\xE9 photoshoot image 7"},{src:"https://static.wixstatic.com/media/d12b1c_74be380e53554de2a01351b65f11df5e~mv2.jpg",alt:"Elva\xE9 photoshoot image 8"},{src:"https://static.wixstatic.com/media/d12b1c_7e2f82a7ced04d53b3f8c8d9f43b48d4~mv2.jpg",alt:"Elva\xE9 photoshoot image 9"},{src:"https://static.wixstatic.com/media/d12b1c_0dafa41c11114fddaa56a7280391553a~mv2.jpg",alt:"Elva\xE9 photoshoot image 10"},{src:"https://static.wixstatic.com/media/d12b1c_d43f7a12e48f43d2b72aee9ea7258688~mv2.jpg",alt:"Elva\xE9 photoshoot image 11"},{src:"https://static.wixstatic.com/media/d12b1c_6383558473e7458f8789f74c1de3df1b~mv2.jpg",alt:"Elva\xE9 photoshoot image 12"},{src:"https://static.wixstatic.com/media/dd8b5d_5d9496385d0f436bbed2114c9985f4ee~mv2.jpg",alt:"Elva\xE9 photoshoot image 13"},{src:"https://static.wixstatic.com/media/d12b1c_19fe275ff57a427ca8cb4090320b59c2~mv2.png",alt:"Elva\xE9 photoshoot image 14"},{src:"https://static.wixstatic.com/media/d12b1c_4cfd48c0c0ba45208e92bc9891f80e51~mv2.jpg",alt:"Elva\xE9 photoshoot image 15"},{src:"https://static.wixstatic.com/media/d12b1c_36a88a64989f48fd9d3ce4e017b2c12d~mv2.png",alt:"Elva\xE9 photoshoot image 16"},{src:"https://static.wixstatic.com/media/d12b1c_c49d556d5d0c4988bc6f6a62ecd6fb7a~mv2.png",alt:"Elva\xE9 3D imagery"}]},{type:"feed",title:"From the feed",handle:"elvaemattress",name:"Elva\xE9",profile:"https://www.instagram.com/elvaemattress/",mark:"\xE9",note:"A selection from the account we run: the photoshoot, the 3D imagery and the launch pieces, as they live on Instagram. Tap any post.",items:[{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_96edfd5eca554f49a23c29cb9deebbe1~mv2.png",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_fe80171ff47345d4ba7fbd364db63561~mv2.jpg",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"work/elvae-lookbook-art-of-rest.jpg",alt:"Elva\xE9 lookbook, packaging and collection"},{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_0fd5f5b0335947f5979db2c469ddcb9e~mv2.jpg",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_4c801740e2dc4f49be8451ce1fface9b~mv2.jpg",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"work/elvae-packaging.jpg",alt:"Elva\xE9 lookbook, packaging and collection"},{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_4ee45657d80f49f7ae14037f042ce61d~mv2.png",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_2626134ae9fd4c3395bc977031251c65~mv2.jpg",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"work/elvae-lookbook-innerflex.jpg",alt:"Elva\xE9 lookbook, packaging and collection"},{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_a73ebc7c3c0a457ebaa2b6c32a650a41~mv2.jpg",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"https://static.wixstatic.com/media/d12b1c_74be380e53554de2a01351b65f11df5e~mv2.jpg",alt:"Elva\xE9 photoshoot and 3D imagery"},{type:"photo",src:"work/elvae-collection-lineup.jpg",alt:"Elva\xE9 lookbook, packaging and collection"}],embed:"https://www.instagram.com/elvaemattress/"},{type:"gallery",title:"Launch materials",items:[{src:"work/elvae-lookbook-innerflex.jpg",alt:"Elva\xE9 InnerFlex Core lookbook spread",wide:!0},{src:"work/elvae-packaging.jpg",alt:"Elva\xE9 packaging"},{src:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit"},{src:"work/elvae-website.jpg",alt:"Elva\xE9 website",wide:!0}]},{type:"book",title:"Brand book",src:"https://designrr.page/?id=496566&token=3408010692&type=FP&h=9910"}],heroImage:"https://static.wixstatic.com/media/d12b1c_b355e396b370442eb246666f7ad0690e~mv2.jpg"},suave:{slug:"suave",client:"Suave",type:"Brand, web, TV & social",category:"manufacturer",line:"Brand, website, TV and social for a mattress brand that speaks to its customers in English and Spanish.",image:"work/suave-pattern.jpg",story:"Suave needed one look and one story everywhere shoppers meet the brand: on the floor, online, on TV and in the feed. Bedhead built the brand system and pattern, the website, a TV spot and social campaign, and a 3D film that shows the mattress being made, layer by layer.",stats:[],services:["Brand Design","Art Direction","Pattern Design","Website","TV Commercial","Social Campaign","3D Film","Photography Direction"],live:{label:"View site",href:"https://www.suavemattress.com/"},sections:[{type:"videos",title:"Films",items:[{src:"suave-up-close.mp4",poster:"suave-up-close.jpg",label:"Suave 3D film: the mattress being made",wide:!0},{src:"reel/full/suave-see-it-everywhere.mp4",poster:"reel/suave-see-it-everywhere.jpg",label:"Suave \u201CSee it everywhere\u201D social video",portrait:!0}]},{type:"feed",title:"From the feed",handle:"suavemattress",name:"Suave Mattress",profile:"https://www.instagram.com/suavemattress/",mark:"S",note:"A selection from the account we run: creator reels from real Suave sleepers, and the brand\u2019s photography. Tap any post.",items:[{type:"reel",src:"https://suavemattress.com/cdn/shop/videos/c/vp/d6d80feabf5d446e9c4e36f50ca61568/d6d80feabf5d446e9c4e36f50ca61568.HD-1080p-2.5Mbps-95221009.mp4",poster:"https://suavemattress.com/cdn/shop/files/David_Instagram_Reel.mov.00_00_36_16.Still003.jpg?width=720",by:"David",place:"Round Rock, TX",caption:"I actually look forward to getting into bed now. It sleeps so much cooler than our old mattress.",alt:"David from Round Rock, TX on a Suave mattress"},{type:"photo",src:"work/suave-lifestyle.jpg",alt:"Suave lifestyle photography"},{type:"reel",src:"https://suavemattress.com/cdn/shop/videos/c/vp/cfc24e2bd3ca4efd8cd8a49d48ffc786/cfc24e2bd3ca4efd8cd8a49d48ffc786.HD-1080p-2.5Mbps-94864623.mp4",poster:"https://suavemattress.com/cdn/shop/files/Celeste_-_Instagram_Reel.mov.00_00_51_17.Still002.jpg?width=720",by:"Celeste",place:"Round Rock, TX",caption:"The kids\u2019 room had everything except the most important thing: the bed.",alt:"Celeste from Round Rock, TX on a Suave mattress"},{type:"photo",src:"https://suavemattress.com/cdn/shop/t/4/assets/suave-menu-moderno-close.webp?width=1200",alt:"Close-up of the Moderno pattern"},{type:"reel",src:"https://suavemattress.com/cdn/shop/videos/c/vp/bdb74b33c96d49bbb38dc1e51d50eb8c/bdb74b33c96d49bbb38dc1e51d50eb8c.HD-1080p-2.5Mbps-94821604.mp4",poster:"https://suavemattress.com/cdn/shop/files/Cynthia_Instagram_Reel.mov.00_00_00_00.Still001.jpg?width=720",by:"Cynthia",place:"San Antonio, TX",caption:"The selector matched us with the Moderno Hybrid Luxe Plush. Soft, supportive, and cool.",alt:"Cynthia from San Antonio, TX on a Suave mattress"},{type:"photo",src:"https://suavemattress.com/cdn/shop/files/d12b1c_a9272d65d3924ccf95d68c1c9ac04dfd_mv2.jpg?width=1200",alt:"A Suave mattress in a bedroom"},{type:"reel",src:"https://suavemattress.com/cdn/shop/videos/c/vp/1a097da3ec5d49049d89ecee50eba044/1a097da3ec5d49049d89ecee50eba044.HD-1080p-2.5Mbps-94821606.mp4",poster:"https://suavemattress.com/cdn/shop/files/Vivianna_-_Instagram_Reel.mov.00_00_38_21.Still002.jpg?width=720",by:"Viviana",place:"Houston, TX",caption:"We just moved, used Sleep Select, and it finally feels like home.",alt:"Viviana from Houston, TX on a Suave mattress"},{type:"photo",src:"https://suavemattress.com/cdn/shop/t/4/assets/suave-menu-couple.webp",alt:"A couple on a Suave bed"},{type:"reel",src:"https://suavemattress.com/cdn/shop/videos/c/vp/bbaa6912d56745b2bf2ffa671fdc139d/bbaa6912d56745b2bf2ffa671fdc139d.HD-1080p-2.5Mbps-94821603.mp4",poster:"https://suavemattress.com/cdn/shop/files/Angela_-_Instagram_Reel.mov.00_00_55_06.Still002.jpg?width=720",by:"Angela",place:"San Antonio, TX",caption:"I actually look forward to getting into bed now. It sleeps so much cooler than our old mattress.",alt:"Angela from San Antonio, TX on a Suave mattress"},{type:"photo",src:"https://suavemattress.com/cdn/shop/t/4/assets/suave-menu-stitch-last.webp?width=1200",alt:"How it\u2019s made: the last stitch"},{type:"reel",src:"https://suavemattress.com/cdn/shop/videos/c/vp/74fd32a6b91a4b76806ef24d3b384687/74fd32a6b91a4b76806ef24d3b384687.HD-1080p-2.5Mbps-94821605.mp4",poster:"https://suavemattress.com/cdn/shop/files/Rudy_-_Instagram_Reel.mov.00_00_04_27.Still002.jpg?width=720",by:"Rudy",place:"San Antonio, TX",caption:"Life with my Suave mattress went from 90 problems to zero.",alt:"Rudy from San Antonio, TX on a Suave mattress"},{type:"photo",src:"https://suavemattress.com/cdn/shop/t/4/assets/suave-menu-eleva.webp?width=1200",alt:"The Eleva adjustable base"}]},{type:"gallery",title:"Brand, TV and social",items:[{src:"work/suave-pattern.jpg",alt:"Suave Moderno mattress pattern",wide:!0},{src:"work/suave-lifestyle.jpg",alt:"Suave lifestyle photography"},{src:"work/suave-tv-commercial.jpg",alt:"Suave TV commercial"},{src:"work/suave-social.jpg",alt:"Suave social media content"}]}],_note:"Suave copy is new (no case study on the old site); confirm with the owner.",heroImage:"work/suave-pattern.jpg"},nuwave:{slug:"nuwave",client:"N\xFCWave",type:"Supplier launch",category:"supplier",line:"A natural latex supplier introduced to North America as the category authority.",image:"https://static.wixstatic.com/media/d12b1c_a7b571b4c575465a962d18e7d20aca4f~mv2.jpg",story:"N\xFCWave is pioneering the natural latex foam category in North America. Bedhead delivered a complete brand identity, consumer-facing website, and digital launch strategy \u2014 establishing N\xFCWave as the trusted authority in natural latex sleep from the very first day.",stats:[["0\u21921","Brand Built"],["Full","Web + Digital"],["#1","Category Entry"],["100%","Launch Ready"]],services:["Tradeshow Display","Presentation Materials","Video Documentary","Sales Support","Trademarking","Graphic Design","Brand Development","Sales Materials","3D Imagery","Website","Social Media Management"],live:{label:"View site",href:"https://www.nuwavelatex.com/"},sections:[{type:"gallery",title:"Brand imagery",items:[{src:"https://static.wixstatic.com/media/d12b1c_36fd30ead6a04de4baf23a64021dfc33~mv2.png",alt:"N\xFCWave brand image 1",wide:!0},{src:"https://static.wixstatic.com/media/d12b1c_d6589ba261e5461885d0f656315f8700~mv2.png",alt:"N\xFCWave brand image 2",wide:!1},{src:"https://static.wixstatic.com/media/d12b1c_daebb3d0cbe94b929d3b34c263f46888~mv2.png",alt:"N\xFCWave brand image 3",wide:!1}]},{type:"videos",title:"Documentary and campaign video",items:[{src:"https://video.wixstatic.com/video/d12b1c_c0f25c79e7c34da2a1c43e4e40408cb3/1080p/mp4/file.mp4",label:"N\xFCWave documentary"},{src:"https://video.wixstatic.com/video/d12b1c_6b90ca864f0741c180a398f3edcb2979/720p/mp4/file.mp4",label:"N\xFCWave campaign video"},{src:"https://video.wixstatic.com/video/d12b1c_953d077402e245239f7a7ae77a967ea8/1080p/mp4/file.mp4",label:"N\xFCWave video 3"},{src:"https://video.wixstatic.com/video/d12b1c_18bc3f637c0d4d1e81215d80de0fcfd1/480p/mp4/file.mp4",label:"N\xFCWave video 4"}]}],heroImage:"https://static.wixstatic.com/media/d12b1c_30ce584e1d1c4c448818e38c699f3888~mv2.jpg"},qube:{slug:"qube",client:"Qube",type:"Manufacturer startup",category:"supplier",line:"Patented GelShell\u2122 technology translated into bold, retail-ready storytelling.",image:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg",story:"Qube\u2122 entered the advanced mattress category armed with patented GelShell\u2122 technology and 3D airflow engineering \u2014 but needed a brand that could translate that innovation into bold, retail-ready storytelling. Bedhead built the complete brand identity, retail positioning, and campaign creative system from the ground up.",stats:[["Full","Brand System"],["Retail","Ready"],["Multi","Campaign"],["Tech","Storytelling"]],services:["Brand Identity","Product Positioning","Retail Marketing","Website Design","Campaign Creative","Tech Storytelling","Training Launch","Presentation Materials"],live:null,sections:[{type:"gallery",title:"Brand and campaign",items:[{src:"https://static.wixstatic.com/media/d12b1c_6752ed37eacb4a67a02c0feecdf390c4~mv2.jpg",alt:"Qube GelShell cooling airflow campaign visual",wide:!0},{src:"https://static.wixstatic.com/media/d12b1c_225612016f074237bbaaa7c175e85e98~mv2.png",alt:"Qube logo",contain:!0,bg:"#190828"}]}],heroImage:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg"},"mattress-lab":{slug:"mattress-lab",client:"Mattress Lab",type:"Retail rebrand",category:"retailer",line:"Moon Tree Sleep renamed, rebuilt and relaunched, and the growth that followed.",image:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png",story:"Mattress Lab started as Moon Tree Sleep and Mattress, a good store with a great visionary and ready for growth. Bedhead advised on updating name, rebuilt the brand from scratch, and launched a new digital and merchandising strategy. The growth that followed has been incredible. New brand. New website. New merchandising. New customers. Big time results!",stats:[["Full","Rebrand"],["New","Website"],["Growth","Strategy"],["More","Customers"]],services:["Brand Renaming","Brand Identity","Website Design","Merchandising Strategy","SEO Growth","Digital Launch","Consultation","Promotions","Graphic Design"],live:{label:"View site",href:"https://www.shopmattresslab.com/"},sections:[{type:"gallery",title:"Brand, website and search",items:[{src:"https://static.wixstatic.com/media/d12b1c_79900b241d7649fe97f5bd694d07bae3~mv2.png",alt:"Mattress Lab search growth dashboard",wide:!0},{src:"https://static.wixstatic.com/media/d12b1c_80405a6fa4a24255b241dbc065279104~mv2.png",alt:"Mattress Lab logo",contain:!0,bg:"#ffffff"}]}],heroImage:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png"},pranasleep:{slug:"pranasleep",client:"PranaSleep",type:"RSA training course",category:"manufacturer",line:"A narrated LMS course that teaches every retail associate Talalay, PranaWrap\xAE and three collections, the same way in every store.",storyTitle:"A narrated LMS course for every retail associate.",image:"work/pranasleep/film-dharma.jpg",story:"PranaSleep makes natural Talalay latex mattresses in three collections: Dharma, Asha and Karma. The story behind them, from the materials to the patents, was getting lost between the factory and the floor. Bedhead built a 33-minute narrated course that teaches retail sales associates the brand, the three kinds of shoppers it\u2019s for, what\u2019s inside every bed, and how to match the right collection to the guest in front of them. It ships as a SCORM package, so it runs in any LMS with completions, scores and answers tracked.",stats:[["88","Slides"],["33 min","Narrated course"],["29","Lessons"],["20","Tracked activities"]],services:["Instructional design","Course writing","Voice narration","Interactive activities","Product knowledge","Knowledge checks","SCORM packaging","LMS deployment"],live:null,heroImage:"work/pranasleep/film-dharma.jpg",sections:[{type:"film",title:"The course opens with the brand",src:"work/pranasleep/brand-film.mp4",poster:"work/pranasleep/film-end.jpg",caption:"PranaSleep\u2019s brand film, the first thing every associate sees."},{type:"path",title:"How the course moves",chapters:[{name:"The brand",line:"Who PranaSleep is and what it promises.",lessons:["Introduction","PranaSleep","The PranaSleep difference","The PranaSleep promise"],activity:"Word scramble: the core values"},{name:"The shopper",line:"The three kinds of guests PranaSleep is for, and what they say.",lessons:["Customer needs","Customer types","The PranaSleep process"],activity:"Sort the comments by shopper"},{name:"What\u2019s inside",line:"The materials and the patents behind every bed.",lessons:["Behind the brand","Components","Talalay deep dive","The heart of PranaSleep","Brand comparison"],activity:"Knowledge check quiz"},{name:"The collections",line:"Three distinct paths, and the foundations under them.",lessons:["Three distinct paths","Dharma","Asha","Karma","Comparison matrix","Foundation comparison matrix"],activity:"Match each need to the feature that solves it"},{name:"On the floor",line:"Introducing PranaSleep to a guest and closing with confidence.",lessons:["Navigating to PranaSleep","Introducing PranaSleep","Benefits","Tell us how we did"],activity:"Benefits activity"}]},{type:"sorter",title:"Try it: sort the shopper",intro:"One of the course\u2019s activities. Every comment comes from a real kind of shopper. Put each one with the guest who would say it.",bins:[{id:"health",name:"Health-minded"},{id:"earth",name:"Earth-minded"},{id:"quality",name:"Quality-minded"}],cards:[["earth","Do you have anything made with organic materials?"],["quality","I\u2019d rather invest once in something that will last 10 years than replace it every few."],["health","I have allergies, so I\u2019m trying to avoid synthetic foams."],["quality","Where are your mattresses manufactured?"],["earth","I\u2019m really trying to reduce my carbon footprint, even in the products I buy."],["health","My chiropractor said I need better spinal alignment at night."],["health","I don\u2019t like off-gassing smells. They give me headaches."],["quality","Is this made in the U.S. or overseas?"],["earth","I want something that\u2019s better for the environment, even if it costs more."]]},{type:"explorer",title:"Every need has an answer",intro:"In the course, associates match what a guest needs to the feature that solves it, collection by collection. Pick a collection, then a need.",needs:[["hot","Sleeps too hot"],["quality","Wants it to last"],["support","Needs pressure relief"],["alignment","Needs better alignment"],["sustainable","Wants it sustainable"]],collections:[{id:"dharma",name:"Dharma",color:"#a21caf",img:"work/pranasleep/dharma.webp",answers:{hot:["TENCEL\u2122-infused PranaCool cover","Helps regulate body temperature."],quality:["High-density Everlast Foam base","Increases lifespan and shape retention."],support:["Performance Talalay latex","Relieves pressure."],alignment:["EuroSlat foundation with adjustable firmness zones","Supports the natural curves of the spine."],sustainable:["GOTS organic wool","Responsible materials."]}},{id:"asha",name:"Asha",color:"#1d9bd1",img:"work/pranasleep/asha.webp",answers:{hot:["Graphite-infused Talalay latex","Pulls heat away from the body."],quality:["Classic Talalay latex core","Resilient and long-lasting."],support:["Classic Talalay in ultra-firm and soft latex","Cradles pressure points."],alignment:["Reinforced lumbar zone and a firm latex core","Supports the midsection to promote a neutral spine."],sustainable:["Organic cotton canvas and a New Zealand wool quilt","Natural and renewable."]}},{id:"karma",name:"Karma",color:"#e8701e",img:"work/pranasleep/karma.webp",answers:{hot:["Open-cell Talalay latex and a PranaCool cover","Promotes airflow."],quality:["Double PranaWrap\xAE edge","Reinforces the mattress\u2019s structure and prevents sagging."],support:["Zoned Talalay comfort with copper-infused latex","Added relief for the back and hips."],alignment:["Zoned latex and an 8\u2033 firm body comfort coil system","Aligns the spine with support from head to toe."],sustainable:["Talalay latex tapped from rubber trees","Sustainable sourcing."]}},{id:"karma-hybrid",name:"Karma Hybrid",color:"#e8701e",img:"work/pranasleep/karma-hybrid.webp",answers:{hot:["PranaCool\u2122 cover and open-cell Talalay","Enhances airflow and cooling for more comfortable sleep."],quality:["PranaWrap\xAE edge support","Reinforces structure, improves durability and helps prevent sagging."],support:["Hybrid coil system and Talalay comfort layers","Deep support with pressure relief across the entire body."],alignment:["Talalay and an 8\u2033 hybrid coil system","Responsive support and stability to help keep the spine aligned."],sustainable:["Natural Talalay","Renewable materials for a cleaner, more sustainable sleep environment."]}}]},{type:"words",title:"The language of the floor",intro:"The course gives associates the words for what makes PranaSleep different. Tap a card to turn it over.",cards:[["Talalay","A natural sap from rubber trees, used to make Talalay latex."],["Prana","An ancient Sanskrit word for the life-force energy that brings health, wellness and vitality. Sleep promotes its flow."],["PranaWrap\xAE","A patented continuous perimeter wrap: more sleeping surface, more durability, consistent comfort and firmer support."],["Copper-infused Talalay","Zoned comfort that adds relief for the back and hips."],["Graphite-infused Talalay","Pulls heat away from the body."],["PranaCool\u2122","A TENCEL\u2122-infused cover that helps regulate body temperature."],["New Zealand wool","A natural, renewable quilt over organic cotton canvas."],["Five U.S. patents","PranaSleep holds five U.S. patents: a true commitment to innovation."]]},{type:"gallery",title:"Built from the product up",items:[{src:"work/pranasleep/exploded.webp",alt:"PranaSleep mattress, layers fanned open",contain:!0,wide:!0},{src:"work/pranasleep/bed.webp",alt:"A made-up PranaSleep Dharma bed",contain:!0},{src:"work/pranasleep/euroslat.webp",alt:"EuroSlat foundation, lifted to show its slats",contain:!0},{src:"work/pranasleep/adjustable-base.webp",alt:"PranaSleep adjustable base with wooden slats",contain:!0},{src:"work/pranasleep/film-karma.jpg",alt:"A Karma mattress in a bedroom, from the brand film"}]}]}}};var M=`/* Bedhead design system: shared base for every custom element.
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
`;var r=(e="")=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");var w='<svg class="bh-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function D(e,t,s,c="fill"){if(!/static\.wixstatic\.com\/media\//.test(e))return e;let a=e.split("/").pop().replace(/~mv2/,"");return`${e}/v1/${c}/w_${Math.round(t)},h_${Math.round(s)},al_c,q_85,usm_0.66_1.00_0.01,enc_auto/${a}`}function G(e,t,s,c="fill"){return[1,1.5,2].map(a=>`${D(e,t*a,s*a,c)} ${Math.round(t*a)}w`).join(", ")}var Y=()=>typeof window!="undefined"&&window.BH_MEDIA_BASE||"",P=e=>/static\.wixstatic\.com\/media\//.test(e);function j(e,t,s,c="fill"){return P(e)?D(e,t,s,c):/^(https?:)?\//.test(e)?e:k(Y(),e)}function v({src:e,alt:t="",w:s,h:c,sizes:a="100vw",cls:i="",mode:o="fill",eager:h=!1,lazy:l=!0,pos:b=""}){let m=P(e)?` srcset="${r(G(e,s,c,o))}" sizes="${a}"`:"",f=b?` style="object-position:${r(b)}"`:"";return`<img class="${i}" src="${r(j(e,s,c,o))}"${m} width="${s}" height="${c}" alt="${r(t)}"${f} ${h?'fetchpriority="high"':l?'loading="lazy"':""} decoding="async">`}var K=[["IvyPresto Display",300,"normal","ivypresto-display-300.woff2"],["IvyPresto Display",400,"normal","ivypresto-display-400.woff2"],["IvyPresto Display",400,"italic","ivypresto-display-400-italic.woff2"],["IvyPresto Display",600,"normal","ivypresto-display-600.woff2"],["IvyPresto Display",600,"italic","ivypresto-display-600-italic.woff2"],["Museo Sans",300,"normal","museo-sans-300.woff2"],["Museo Sans",300,"italic","museo-sans-300-italic.woff2"],["Museo Sans",500,"normal","museo-sans-500.woff2"],["Museo Sans",700,"normal","museo-sans-700.woff2"]];function q(e){if(typeof document!="undefined"){if(!document.getElementById("bh-base")){let t=document.createElement("style");t.id="bh-base",t.textContent=M,document.head.appendChild(t)}if(e&&!document.getElementById("bh-fonts")){let t=e.endsWith("/")?e:e+"/",s=document.createElement("style");s.id="bh-fonts",s.textContent=K.map(([c,a,i,o])=>`@font-face{font-family:"${c}";src:url("${t}${o}") format("woff2");font-weight:${a};font-style:${i};font-display:swap}`).join(`
`),document.head.appendChild(s)}}}function B(e,t){if(typeof document=="undefined"||document.getElementById(e))return;let s=document.createElement("style");s.id=e,s.textContent=t,document.head.appendChild(s)}var R=e=>e.getAttribute("font-base")||typeof window!="undefined"&&window.BH_FONT_BASE||"",W=e=>e.getAttribute("media-base")||typeof window!="undefined"&&window.BH_MEDIA_BASE||"",k=(e,t)=>/^https?:\/\//.test(t)?t:(e?e.replace(/\/?$/,"/"):"")+t,T=()=>typeof window!="undefined"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;var oe=x.overview,Q=e=>/^https?:/.test(e)?' target="_blank" rel="noopener"':"";var F=e=>`
  <section class="bhw-cta bh-dark" data-bh-theme="dark" aria-labelledby="bhw-cta-title">
    <div class="bh-wrap bhw-cta-inner" data-bh-reveal>
      <h2 class="bh-display" id="bhw-cta-title">${r(e.title)}</h2>
      <p class="bh-lede">${r(e.body)}</p>
      <div class="bhw-cta-actions">
        <a class="bh-btn bh-btn--onDark" href="${e.primary.href}">${r(e.primary.label)} ${w}</a>
        <a class="bh-btn bh-btn--ghost" href="${e.secondary.href}"${Q(e.secondary.href)}>${r(e.secondary.label)}</a>
      </div>
    </div>
  </section>`;var y=x.order;var U=e=>e.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""),Z=(e,t,s,c)=>{let a=`<h2 class="bhc2-sec-title" data-bh-reveal>${r(e.title)}</h2>`;if(e.type==="gallery")return`${a}
      <ul class="bhc2-gallery">${e.items.map((i,o)=>`
        <li class="${i.wide?"is-wide":""}" data-bh-reveal style="--d:${o%3*.08}s">
          <button class="bhc2-zoom" type="button" aria-haspopup="dialog" data-full="${r(j(i.src,2e3,1400,"fit"))}" data-alt="${r(i.alt)}"${i.bg?` style="background:${r(i.bg)}"`:""}>
            ${v({src:i.src,alt:i.alt,w:i.wide?1400:800,h:i.wide?800:640,sizes:i.wide?"(max-width: 900px) 92vw, 62vw":"(max-width: 900px) 92vw, 31vw",mode:i.contain?"fit":"fill",cls:i.contain?"is-contain":""})}
            <span class="bhc2-zoom-hint" aria-hidden="true">View larger</span>
          </button>
        </li>`).join("")}
      </ul>`;if(e.type==="devices")return`${a}
      <div class="bhc2-devices" data-bh-reveal>
        <figure class="bhc2-laptop"><div class="bhc2-laptop-bar" aria-hidden="true"><i></i><i></i><i></i><span>${r(e.laptopLabel||"")}</span></div>
          <div class="bhc2-screen">${v({src:e.laptop,alt:`${t.client} ${e.laptopLabel||"website"} on desktop`,w:1400,h:2400,sizes:"(max-width: 900px) 92vw, 60vw",mode:"fit"})}</div>
          <figcaption class="bh-sr">${r(e.laptopLabel||"Desktop")}, scrolls on hover</figcaption></figure>
        <figure class="bhc2-phone"><div class="bhc2-screen">${v({src:e.phone,alt:`${t.client} on mobile`,w:600,h:1300,sizes:"240px",mode:"fit"})}</div></figure>
      </div>`;if(e.type==="social")return`${a}
      <ul class="bhc2-social">${e.items.map((i,o)=>`<li data-bh-reveal style="--d:${o%6*.04}s">${v({src:i,alt:`${t.client} social post ${o+1}`,w:480,h:480,sizes:"(max-width: 600px) 45vw, 16vw"})}</li>`).join("")}</ul>`;if(e.type==="videos")return`${a}
      <ul class="bhc2-videos">${e.items.map(i=>`
        <li class="${i.wide?"is-wide":""}${i.portrait?" is-portrait":""}" data-bh-reveal>
          <video controls playsinline preload="none"${i.poster?` poster="${r(k(c,i.poster))}"`:""} src="${r(k(c,i.src))}" aria-label="${r(i.label)}"></video>
        </li>`).join("")}</ul>`;if(e.type==="spin"||e.type==="book")return`${a}
      <div class="bhc2-embed bhc2-embed--${e.type}" data-bh-reveal>
        <button class="bhc2-embed-load" type="button" data-src="${r(e.src)}" data-title="${r(`${t.client}: ${e.title}`)}">
          <span class="bhc2-embed-k">${e.type==="spin"?"360\xB0":"Flipbook"}</span>
          <strong>${e.type==="spin"?"Load the interactive view":`Open the ${r(e.title.toLowerCase())}`}</strong>
          ${e.note?`<span>${r(e.note)}</span>`:""}
        </button>
      </div>
      ${e.type==="book"?`<p class="bhc2-embed-alt"><a class="bh-link" href="${r(e.src)}" target="_blank" rel="noopener">Open it in a new tab ${w}</a></p>`:""}`;if(e.type==="feed"){let i='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 9h16M9 4l3 5M15 4l3 5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 12.5v5l4.5-2.5z" fill="currentColor"/></svg>',o='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',h=e.items.filter(l=>l.type==="reel").length;return`${a}
      <div class="bhc2-feed" data-bh-reveal data-handle="${r(e.handle)}" data-profile="${r(e.profile)}">
        <header class="bhc2-feed-head">
          <span class="bhc2-feed-av" aria-hidden="true"><span>${r(e.mark)}</span></span>
          <span class="bhc2-feed-id"><strong>@${r(e.handle)}</strong><span>${r(e.name)}</span></span>
          <a class="bhc2-feed-follow" href="${r(e.profile)}" target="_blank" rel="noopener">${o}Follow on Instagram<span class="bh-sr"> (opens in a new tab)</span></a>
        </header>
        <p class="bhc2-sec-intro">${r(e.note)}</p>
        ${h?'<div class="bhc2-feed-tabs" role="group" aria-label="Filter posts"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="reel" aria-pressed="false">Reels</button><button type="button" data-f="photo" aria-pressed="false">Photos</button></div>':""}
        <ul class="bhc2-feed-grid">${e.items.map((l,b)=>`
          <li data-type="${l.type}"><a class="bhc2-post" href="${r(e.profile)}" target="_blank" rel="noopener" data-i="${b}" aria-label="${r(l.type==="reel"?`Reel: ${l.by}, ${l.place}`:l.alt)}">
            ${v({src:l.type==="reel"?l.poster:l.src,alt:"",w:600,h:600,sizes:"(max-width: 600px) 46vw, (max-width: 900px) 30vw, 22vw"})}
            ${l.type==="reel"?`<video muted loop playsinline preload="none" data-src="${r(l.src)}" aria-hidden="true"></video><span class="bhc2-post-k">${i}</span>`:""}
            <span class="bhc2-post-over">${l.type==="reel"?`<strong>${r(l.by)}</strong> \u201C${r(l.caption)}\u201D`:r(l.alt)}</span>
          </a></li>`).join("")}
        </ul>
        ${e.embed?`
        <div class="bhc2-feed-live" data-embed="${r(e.embed)}">
          <div class="bhc2-feed-live-copy"><strong>Live on Instagram</strong><span>The account as it is right now, through Instagram\u2019s own embed. Loads only when you ask (Instagram may set cookies).</span></div>
          <button class="bhc2-feed-load" type="button">Load the live profile</button>
          <a class="bh-link bhc2-feed-live-alt" href="${r(e.profile)}" target="_blank" rel="noopener">Open @${r(e.handle)} on Instagram ${w}<span class="bh-sr"> (opens in a new tab)</span></a>
        </div>`:""}
        <script type="application/json" class="bhc2-feed-data">${JSON.stringify(e.items.map(l=>({t:l.type,src:l.type==="reel"?l.src:j(l.src,1600,1600,"fit"),poster:l.poster||"",by:l.by||"",place:l.place||"",caption:l.caption||"",alt:l.alt}))).replace(/</g,"\\u003c")}<\/script>
      </div>`}if(e.type==="film")return`${a}
      <figure class="bhc2-film" data-bh-reveal>
        <video class="bhc2-film-v" muted loop playsinline preload="none" poster="${r(k(c,e.poster))}" data-src="${r(k(c,e.src))}" aria-label="${r(e.caption||e.title)}"></video>
        <button class="bhc2-film-sound" type="button" aria-pressed="false">Play with sound</button>
        ${e.caption?`<figcaption>${r(e.caption)}</figcaption>`:""}
      </figure>`;if(e.type==="path")return`${a}
      <div class="bhc2-path" data-bh-reveal>
        <ol class="bhc2-path-steps" role="tablist" aria-label="Course chapters">${e.chapters.map((i,o)=>`
          <li><button type="button" role="tab" id="bhc2-ch-${o}" aria-controls="bhc2-chp-${o}" aria-selected="${o?"false":"true"}" tabindex="${o?"-1":"0"}"><span class="bhc2-path-n">${String(o+1).padStart(2,"0")}</span><span>${r(i.name)}</span></button></li>`).join("")}
        </ol>
        ${e.chapters.map((i,o)=>`
        <div class="bhc2-path-panel" role="tabpanel" id="bhc2-chp-${o}" aria-labelledby="bhc2-ch-${o}"${o?" data-later":""}>
          <p class="bhc2-path-line">${r(i.line)}</p>
          <ul class="bhc2-path-lessons">${i.lessons.map(h=>`<li>${r(h)}</li>`).join("")}</ul>
          <p class="bhc2-path-act"><span>Activity</span>${r(i.activity)}</p>
        </div>`).join("")}
      </div>`;if(e.type==="sorter")return`${a}
      <div class="bhc2-sort" data-bh-reveal>
        <p class="bhc2-sec-intro">${r(e.intro)}</p>
        <ul class="bhc2-sort-cards" aria-label="Customer comments">${e.cards.map(([i,o],h)=>`
          <li><button class="bhc2-sort-card" type="button" draggable="true" data-bin="${i}" data-i="${h}" aria-pressed="false">\u201C${r(o)}\u201D<span class="bhc2-sort-key"> \xB7 ${r(e.bins.find(l=>l.id===i).name)}</span></button></li>`).join("")}
        </ul>
        <div class="bhc2-sort-bins">${e.bins.map(i=>`
          <button class="bhc2-sort-bin" type="button" data-bin="${i.id}" aria-describedby="bhc2-sort-status"><strong>${r(i.name)}</strong><span class="bhc2-sort-count">0 / 3</span><ul class="bhc2-sort-in" aria-label="${r(i.name)} comments"></ul></button>`).join("")}
        </div>
        <p class="bhc2-sort-status" id="bhc2-sort-status" aria-live="polite">Choose a comment to start.</p>
        <button class="bhc2-sort-reset bh-link" type="button" hidden>Try again</button>
      </div>`;if(e.type==="explorer"){let i=e.needs;return`${a}
      <div class="bhc2-exp" data-bh-reveal>
        <p class="bhc2-sec-intro">${r(e.intro)}</p>
        <div class="bhc2-exp-tabs" role="tablist" aria-label="Collections">${e.collections.map((o,h)=>`<button type="button" role="tab" aria-selected="${h?"false":"true"}" tabindex="${h?"-1":"0"}" data-i="${h}" style="--c:${r(o.color)}">${r(o.name)}</button>`).join("")}</div>
        ${e.collections.map((o,h)=>`
        <div class="bhc2-exp-panel" role="tabpanel" aria-label="${r(o.name)}" style="--c:${r(o.color)}"${h?" data-later":""}>
          <figure class="bhc2-exp-media">${v({src:o.img,alt:`${o.name} mattress, layers fanned open`,w:900,h:860,sizes:"(max-width: 900px) 86vw, 42vw",mode:"fit"})}</figure>
          <div class="bhc2-exp-body">
            <p class="bhc2-exp-k">If the guest\u2026</p>
            <div class="bhc2-exp-needs" role="group" aria-label="Guest needs">${i.map(([l,b],m)=>`<button type="button" data-need="${l}" aria-pressed="${m?"false":"true"}">${r(b)}</button>`).join("")}</div>
            <dl class="bhc2-exp-answers">${i.map(([l,b],m)=>`
              <div class="bhc2-exp-a" data-need="${l}"${m?" data-later":""}><dt>${r(b)}</dt><dd><strong>${r(o.answers[l][0])}</strong><span>${r(o.answers[l][1])}</span></dd></div>`).join("")}
            </dl>
          </div>
        </div>`).join("")}
      </div>`}return e.type==="words"?`${a}
      <div class="bhc2-words-wrap" data-bh-reveal>
        <p class="bhc2-sec-intro">${r(e.intro)}</p>
        <ul class="bhc2-words">${e.cards.map(([i,o],h)=>`
          <li><button class="bhc2-word" type="button" aria-pressed="false" style="--n:${h}"><span class="bhc2-word-f"><span>${r(i)}</span></span><span class="bhc2-word-b"><strong>${r(i)}</strong>${r(o)}</span></button></li>`).join("")}
        </ul>
      </div>`:""};function N(e=y[0],{mediaBase:t=""}={}){let s=x.cases[e];if(!s)return"";let c=y.indexOf(e),a=x.cases[y[(c+1)%y.length]];return`
<div class="bh bhw bhc2" data-case="${r(e)}">
  <section class="bhc2-hero bh-dark" data-bh-theme="dark" aria-labelledby="bhc2-title">
    <div class="bhc2-hero-bg">${v({src:s.heroImage,alt:"",w:1920,h:1080,sizes:"100vw",eager:!0})}</div>
    <div class="bh-wrap bhc2-hero-inner">
      <ol class="bh-crumbs" aria-label="Breadcrumb"><li><a href="/case-studies">Work</a></li><li><span aria-current="page">${r(s.client)}</span></li></ol>
      <p class="bh-eyebrow" data-bh-reveal>${String(c+1).padStart(2,"0")} \xB7 ${r(s.type)}</p>
      <h1 class="bh-mega bhc2-title" id="bhc2-title">${r(s.client)}</h1>
      <p class="bh-lede bhc2-lede" data-bh-reveal>${r(s.line)}</p>
      <div class="bhc2-actions" data-bh-reveal>
        ${s.live?`<a class="bh-btn bh-btn--onDark" href="${r(s.live.href)}" target="_blank" rel="noopener">Visit ${r(U(s.live.href))} ${w}<span class="bh-sr"> (opens in a new tab)</span></a>`:""}
        <a class="bh-link" href="#the-work">See the work ${w}</a>
      </div>
    </div>
  </section>

  <section class="bhc2-story bh-light" data-bh-theme="light" aria-labelledby="bhc2-story-title">
    <div class="bh-wrap bhc2-story-grid">
      <div data-bh-reveal>
        <p class="bh-eyebrow">The story</p>
        <h2 class="bh-h1 bhc2-story-title" id="bhc2-story-title">${r(s.storyTitle||s.line)}</h2>
        <p class="bh-body bhc2-story-text">${r(s.story)}</p>
      </div>
      <aside class="bhc2-scope" data-bh-reveal aria-label="Scope of work">
        <p class="bhc2-scope-k">Scope of work</p>
        <ul>${s.services.map(i=>`<li>${r(i)}</li>`).join("")}</ul>
      </aside>
    </div>
  </section>

  ${s.stats.length?`
  <section class="bhc2-stats bh-alt" data-bh-theme="light" aria-label="Results">
    <div class="bh-wrap"><ul>${s.stats.map(([i,o],h)=>`<li data-bh-reveal style="--d:${h*.08}s"><strong>${r(i)}</strong><span>${r(o)}</span></li>`).join("")}</ul></div>
  </section>`:""}

  <section class="bhc2-work bh-dark" id="the-work" data-bh-theme="dark" aria-label="The work">
    <div class="bh-wrap">
      ${s.sections.map((i,o)=>`<div class="bhc2-sec bhc2-sec--${i.type}">${Z(i,s,o,t)}</div>`).join("")}
    </div>
  </section>

  <section class="bhc2-next bh-light" data-bh-theme="light" aria-label="Next case study">
    <a class="bh-wrap bhc2-next-link" href="/case-studies/${a.slug}">
      <span class="bhc2-next-media">${v({src:a.image,alt:"",w:900,h:560,sizes:"(max-width: 900px) 92vw, 40vw"})}</span>
      <span class="bhc2-next-body"><span class="bh-eyebrow">Next case study</span><strong>${r(a.client)}</strong><span>${r(a.line)}</span><span class="bhw-go">Read it ${w}</span></span>
    </a>
  </section>

  ${F({title:`Want results like ${s.client}?`,body:"Tell us what you\u2019re launching, fixing or growing.",primary:{label:"Start a project",href:"/contact"},secondary:{label:"All case studies",href:"/case-studies"}})}

  ${s.sections.some(i=>i.type==="feed")?`<dialog class="bhc2-feedview" aria-label="Post viewer">
    <div class="bhc2-fv-media"></div>
    <div class="bhc2-fv-side">
      <p class="bhc2-fv-who"></p>
      <p class="bhc2-fv-cap"></p>
      <p class="bhc2-fv-count" aria-live="polite"></p>
      <a class="bhc2-fv-ig bh-link" target="_blank" rel="noopener">View on Instagram ${w}<span class="bh-sr"> (opens in a new tab)</span></a>
    </div>
    <button class="bhc2-fv-prev" type="button" aria-label="Previous post">\u2039</button>
    <button class="bhc2-fv-next" type="button" aria-label="Next post">\u203A</button>
    <button class="bhc2-fv-close" type="button" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </dialog>`:""}

  <dialog class="bhc2-lightbox" aria-label="Image viewer">
    <button class="bhc2-lb-close" type="button" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    <img class="bhc2-lb-img" alt="">
  </dialog>
</div>`}function O(e,{selector:t="[data-bh-reveal]"}={}){e.classList.add("is-motion");let s=[...e.querySelectorAll(t)],c=new IntersectionObserver(i=>{i.forEach(o=>{o.isIntersecting&&(o.target.classList.add("is-in"),c.unobserve(o.target))})},{rootMargin:"0px 0px -8% 0px"});s.forEach(i=>c.observe(i));let a=setTimeout(()=>s.forEach(i=>i.classList.add("is-in")),6e3);return()=>{c.disconnect(),clearTimeout(a)}}var C=class extends HTMLElement{static get observedAttributes(){return["page"]}connectedCallback(){this._ready||(this._ready=!0,q(R(this)),B("bh-work-css",z),this.draw())}attributeChangedCallback(){this._ready&&this.draw()}disconnectedCallback(){this.offReveals&&this.offReveals(),this.filmIO&&this.filmIO.disconnect(),this.feedIO&&this.feedIO.disconnect()}draw(){this.offReveals&&this.offReveals();let t=y.includes(this.getAttribute("page"))?this.getAttribute("page"):y[0];this.innerHTML=N(t,{mediaBase:W(this)});let s=this.querySelector(".bhc2");T()?s.classList.add("is-static"):this.offReveals=O(s),this.setupLightbox(),this.setupEmbeds(),this.still=T(),this.setupFilm(),this.querySelectorAll(".bhc2-path").forEach(c=>this.setupTabs(c,'.bhc2-path-steps [role="tab"]',".bhc2-path-panel")),this.querySelectorAll(".bhc2-exp").forEach(c=>this.setupExplorer(c)),this.querySelectorAll(".bhc2-sort").forEach(c=>this.setupSorter(c)),this.querySelectorAll(".bhc2-feed").forEach(c=>this.setupFeed(c)),this.querySelectorAll(".bhc2-word").forEach(c=>c.addEventListener("click",()=>c.setAttribute("aria-pressed",String(c.getAttribute("aria-pressed")!=="true"))))}setupFilm(){let t=this.querySelector(".bhc2-film-v");if(!t)return;let s=this.querySelector(".bhc2-film-sound"),c=()=>{t.src||(t.src=t.dataset.src)};s.addEventListener("click",()=>{c();let a=s.getAttribute("aria-pressed")!=="true";s.setAttribute("aria-pressed",String(a)),s.textContent=a?"Mute":"Play with sound",t.muted=!a,t.controls=a,a&&(t.currentTime=0,t.play().catch(()=>{}))}),this.filmIO=new IntersectionObserver(([a])=>{a.isIntersecting?(!this.still||s.getAttribute("aria-pressed")==="true")&&(c(),t.play().catch(()=>{})):t.pause()},{threshold:.25}),this.filmIO.observe(t)}setupFeed(t){let s=JSON.parse(t.querySelector(".bhc2-feed-data").textContent),c=[...t.querySelectorAll(".bhc2-post")],a=this.querySelector(".bhc2-feedview"),i=a.querySelector(".bhc2-fv-media"),o=0,h=!1;this.feedIO=new IntersectionObserver(([n])=>{h=n.isIntersecting,h||c.forEach(p=>{let g=p.querySelector("video");g&&g.pause()})},{rootMargin:"10% 0px"}),this.feedIO.observe(t);let l=()=>c.filter(n=>!n.closest("li").hidden);c.forEach(n=>{let p=n.querySelector("video");if(p&&!this.still){let g=()=>{h&&(p.src||(p.src=p.dataset.src),n.classList.add("is-playing"),p.play().catch(()=>{}))},u=()=>{n.classList.remove("is-playing"),p.pause()};n.addEventListener("mouseenter",g),n.addEventListener("focus",g),n.addEventListener("mouseleave",u),n.addEventListener("blur",u)}n.addEventListener("click",g=>{g.preventDefault(),a._from=n,a._step=m,f(+n.dataset.i)})});let b=n=>{o=n;let p=s[n];i.innerHTML=p.t==="reel"?`<video src="${p.src}" poster="${p.poster}" controls autoplay playsinline loop></video>`:`<img src="${p.src}" alt="${p.alt.replace(/"/g,"&quot;")}">`,a.querySelector(".bhc2-fv-who").innerHTML=`<strong>@${t.dataset.handle}</strong>${p.by?` \xB7 ${p.by}, ${p.place}`:""}`,a.querySelector(".bhc2-fv-cap").textContent=p.caption?`\u201C${p.caption}\u201D`:p.alt;let g=l().map(u=>+u.dataset.i);a.querySelector(".bhc2-fv-count").textContent=`${g.indexOf(n)+1} of ${g.length}`,a.querySelector(".bhc2-fv-ig").href=t.dataset.profile,a.classList.toggle("is-reel",p.t==="reel")},m=n=>{let p=l().map(g=>+g.dataset.i);b(p[(p.indexOf(o)+n+p.length)%p.length])},f=n=>{b(n),a.open||a.showModal()};a._wired||(a._wired=!0,a.querySelector(".bhc2-fv-prev").addEventListener("click",()=>a._step(-1)),a.querySelector(".bhc2-fv-next").addEventListener("click",()=>a._step(1)),a.querySelector(".bhc2-fv-close").addEventListener("click",()=>a.close()),a.addEventListener("click",n=>{n.target===a&&a.close()}),a.addEventListener("keydown",n=>{n.key==="ArrowRight"?a._step(1):n.key==="ArrowLeft"&&a._step(-1)}),a.addEventListener("close",()=>{i.innerHTML="",a._from&&a._from.focus({preventScroll:!0})})),a._step=m;let d=t.querySelector(".bhc2-feed-live");d&&d.querySelector(".bhc2-feed-load").addEventListener("click",()=>{let n=d.dataset.embed,p=document.createElement("div");p.className="bhc2-feed-embed",p.innerHTML=`<blockquote class="instagram-media" data-instgrm-permalink="${n}?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14" style="background:#fff;border:0;border-radius:12px;margin:0 auto;max-width:540px;min-width:326px;width:100%;padding:0"><a href="${n}" target="_blank" rel="noopener">View @${t.dataset.handle} on Instagram</a></blockquote>`;let g=d.querySelector(".bhc2-feed-load");g.disabled=!0,g.textContent="Loading\u2026",d.after(p);let u=E=>{E||p.remove(),g.remove(),d.querySelector(".bhc2-feed-live-copy span").textContent="Instagram\u2019s embed couldn\u2019t load here (a browser or privacy setting may be blocking it). The profile is one tap away."},S=()=>{d.isConnected&&d.remove(),p.classList.add("is-in")},_=()=>{if(!window.instgrm)return u();window.instgrm.Embeds.process();let E=0,L=!1,A=setInterval(()=>{let I=p.querySelector("iframe");if(I&&I.getBoundingClientRect().height>120){clearInterval(A),S();return}++E===48&&!L&&(L=!0,u(!0)),E>240&&clearInterval(A)},250)};if(window.instgrm)return _();let $=document.createElement("script");$.src="https://www.instagram.com/embed.js",$.async=!0,$.onload=_,$.onerror=u,document.head.appendChild($)}),t.querySelectorAll(".bhc2-feed-tabs button").forEach(n=>n.addEventListener("click",()=>{t.querySelectorAll(".bhc2-feed-tabs button").forEach(p=>p.setAttribute("aria-pressed",String(p===n))),t.querySelectorAll(".bhc2-feed-grid li").forEach(p=>{p.hidden=n.dataset.f!=="all"&&p.dataset.type!==n.dataset.f})}))}setupTabs(t,s,c,a){let i=[...t.querySelectorAll(s)],o=[...t.querySelectorAll(c)],h=(l,b)=>{i.forEach((m,f)=>{m.setAttribute("aria-selected",String(f===l)),m.tabIndex=f===l?0:-1}),o.forEach((m,f)=>{m.hidden=f!==l,m.removeAttribute("data-later")}),b&&i[l].focus(),a&&a(l)};return i.forEach((l,b)=>{l.addEventListener("click",()=>h(b)),l.addEventListener("keydown",m=>{let f={ArrowRight:b+1,ArrowLeft:b-1,Home:0,End:i.length-1}[m.key];f!==void 0&&(m.preventDefault(),h((f+i.length)%i.length,!0))})}),h(0),h}setupExplorer(t){let s=t.querySelector(".bhc2-exp-needs button").dataset.need,c=()=>t.querySelectorAll(".bhc2-exp-panel").forEach(a=>{a.querySelectorAll(".bhc2-exp-needs button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.need===s))),a.querySelectorAll(".bhc2-exp-a").forEach(i=>{i.hidden=i.dataset.need!==s,i.removeAttribute("data-later")})});t.querySelectorAll(".bhc2-exp-needs button").forEach(a=>a.addEventListener("click",()=>{s=a.dataset.need,c()})),this.setupTabs(t,'.bhc2-exp-tabs [role="tab"]',".bhc2-exp-panel",c)}setupSorter(t){t.classList.add("is-live");let s=[...t.querySelectorAll(".bhc2-sort-card")],c=[...t.querySelectorAll(".bhc2-sort-bin")],a=t.querySelector(".bhc2-sort-status"),i=t.querySelector(".bhc2-sort-reset"),o=null,h=0,l=0,b=d=>{o=d&&o!==d?d:null,s.forEach(n=>n.setAttribute("aria-pressed",String(n===o))),t.classList.toggle("is-picking",!!o),a.textContent=o?"Now choose the shopper who would say it.":"Choose a comment."},m=(d,n)=>{if(!(!d||d.disabled))if(h++,d.dataset.bin===n.dataset.bin){l++;let p=document.createElement("li");p.textContent=d.firstChild.textContent,n.querySelector(".bhc2-sort-in").appendChild(p);let g=n.querySelectorAll(".bhc2-sort-in li").length;n.querySelector(".bhc2-sort-count").textContent=`${g} / 3`,n.classList.remove("is-hit"),n.offsetWidth,n.classList.add("is-hit"),d.disabled=!0,d.closest("li").classList.add("is-done"),b(null);let u=s.filter(_=>!_.disabled);u.length?a.textContent=`Right: that\u2019s ${n.querySelector("strong").textContent.toLowerCase()}. ${u.length} to go.`:(a.textContent=`All sorted: ${l} of ${h} on the first try${h===l?". Perfect.":"."} That\u2019s how associates learn to hear what a guest really wants.`,i.hidden=!1,t.classList.add("is-done"));let S=u[0];S&&document.activeElement===n&&S.focus()}else d.classList.remove("is-wrong"),d.offsetWidth,d.classList.add("is-wrong"),a.textContent="Not quite. Listen for what this guest cares about most, and try again."};s.forEach(d=>{d.addEventListener("click",()=>b(d)),d.addEventListener("dragstart",n=>{o=d,n.dataTransfer.setData("text/plain",d.dataset.i),n.dataTransfer.effectAllowed="move"})}),c.forEach(d=>{d.addEventListener("click",()=>{o?m(o,d):a.textContent="Choose a comment first."}),d.addEventListener("dragover",n=>{n.preventDefault(),d.classList.add("is-over")}),d.addEventListener("dragleave",()=>d.classList.remove("is-over")),d.addEventListener("drop",n=>{n.preventDefault(),d.classList.remove("is-over"),m(s[+n.dataTransfer.getData("text/plain")],d)})}),i.addEventListener("click",()=>{h=l=0,s.forEach(d=>{d.disabled=!1,d.closest("li").classList.remove("is-done"),d.classList.remove("is-wrong")}),c.forEach(d=>{d.querySelector(".bhc2-sort-in").innerHTML="",d.querySelector(".bhc2-sort-count").textContent="0 / 3"}),t.classList.remove("is-done"),i.hidden=!0,b(null),s[0].focus()});let f=t.querySelector(".bhc2-sort-cards");[...f.children].sort(()=>Math.random()-.5).forEach(d=>f.appendChild(d))}setupLightbox(){let t=this.querySelector(".bhc2-lightbox"),s=t.querySelector(".bhc2-lb-img"),c=null;this.querySelectorAll(".bhc2-zoom").forEach(a=>a.addEventListener("click",()=>{c=a,s.src=a.dataset.full,s.alt=a.dataset.alt,t.showModal()})),t.querySelector(".bhc2-lb-close").addEventListener("click",()=>t.close()),t.addEventListener("click",a=>{a.target===t&&t.close()}),t.addEventListener("close",()=>{s.removeAttribute("src"),c&&c.focus({preventScroll:!0})})}setupEmbeds(){this.querySelectorAll(".bhc2-embed-load").forEach(t=>t.addEventListener("click",()=>{let s=document.createElement("iframe");s.src=t.dataset.src,s.title=t.dataset.title,s.loading="lazy",s.allow="fullscreen",s.setAttribute("allowfullscreen",""),t.replaceWith(s),s.focus()}))}};customElements.get("bh-case")||customElements.define("bh-case",C);})();
