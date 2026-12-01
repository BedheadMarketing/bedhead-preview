/* Bedhead bh-services, generated from /elements/bh-services. Do not edit; run npm run build. */
(()=>{var fe=`/* Services overview (<bh-services>) and the service template (<bh-service>). Prefix .bhs-. */
.bhs { overflow-x: clip; }
.bhs section { position: relative; }
.bhs-head { display: grid; gap: 12px; margin-bottom: clamp(36px, 5vw, 64px); }
.bhs-head > * { margin: 0; }
.bhs-head--center { text-align: center; justify-items: center; }
.bhs-head--split { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 16px; }
.bhs-head--split > div { display: grid; gap: 12px; }
.bhs-head--split > div > * { margin: 0; }
.bhs-n { font-family: var(--bh-display); color: var(--bh-rose); letter-spacing: .06em; }
.bhs-for { font-family: var(--bh-body); font-weight: 500; font-size: .74rem; letter-spacing: .18em; text-transform: uppercase; color: var(--bh-mauve); }
.bh-dark .bhs-for { color: var(--bh-rose); }

/* Overview hero */
.bhs-hero { padding: calc(var(--bh-header-h) + clamp(56px, 8vw, 120px)) 0 clamp(72px, 9vw, 128px); text-align: center;
  background: radial-gradient(50% 70% at 50% 0%, rgba(244, 123, 177, .2), transparent 70%), var(--bh-aubergine); }
.bhs-hero-inner { display: grid; gap: 20px; justify-items: center; }
.bhs-hero-inner > * { margin: 0; }
.bhs-title { margin: 0; font-size: clamp(2.6rem, 1.2rem + 4.6vw, 6rem); line-height: 1; }
.bhs-title .bh-italic { display: block; color: var(--bh-rose); }
.bhs-lede { max-width: 58ch; color: rgba(255, 251, 238, .8); }

/* Journeys */
.bhs-journeys, .bhs-caps, .bhs-how, .bhs-why, .bhs-work, .bhs-faq { padding: clamp(88px, 11vw, 150px) 0; }
.bhs-j-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(16px, 2.4vw, 32px); }
.bhs-j { display: grid; grid-template-rows: auto 1fr; border-radius: 28px; overflow: hidden; background: #fff; color: var(--bh-aubergine); box-shadow: 0 0 0 1px rgba(25, 8, 40, .07), 0 40px 80px -60px rgba(25, 8, 40, .5); transition: transform .5s var(--bh-ease), box-shadow .5s var(--bh-ease); }
.bhs-j:hover { transform: translateY(-6px); box-shadow: 0 0 0 1px rgba(25, 8, 40, .1), 0 50px 90px -50px rgba(25, 8, 40, .55); }
.bhs-j-media { display: block; aspect-ratio: 16 / 10; overflow: hidden; background: var(--bh-pearl); }
.bhs-j-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--bh-ease); }
.bhs-j:hover .bhs-j-media img { transform: scale(1.04); }
.bhs-j-body { display: grid; gap: 10px; align-content: start; padding: clamp(22px, 2.6vw, 36px); }
.bhs-j-name { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.8rem, 1.3rem + 1.4vw, 2.7rem); line-height: 1.05; }
.bhs-j-line { color: var(--bh-graphite); }
.bhs-j-steps { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
.bhs-j-steps span { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px 6px 6px; border-radius: 999px; font-size: .82rem; background: var(--bh-blush); }
.bhs-j-steps i { display: grid; place-items: center; min-width: 26px; height: 26px; padding: 0 6px; border-radius: 999px; font-style: normal; font-family: var(--bh-display); font-size: .78rem; background: var(--bh-aubergine); color: var(--bh-vanilla); }
.bhs-j-go { display: inline-flex; align-items: center; gap: .5em; font-weight: 500; transition: gap .3s var(--bh-ease); }
.bhs-j:hover .bhs-j-go { gap: .9em; }

/* Capabilities */
.bhs-caps-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: clamp(16px, 2vw, 28px); }
.bhs-cap { position: relative; display: grid; gap: 8px; height: 100%; padding-bottom: 8px; color: var(--bh-aubergine); }
.bhs-cap-media { display: block; aspect-ratio: 4 / 3; margin-bottom: 10px; border-radius: 20px; overflow: hidden; background: var(--bh-pearl); }
.bhs-cap-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--bh-ease); }
.bhs-cap-media img.is-contain { object-fit: contain; padding: 6%; }
.bhs-cap:hover .bhs-cap-media img { transform: scale(1.05); }
.bhs-cap strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.45rem; line-height: 1.1; padding-right: 32px; }
.bhs-cap > span:not(.bhs-cap-media) { color: var(--bh-graphite); font-size: .98rem; }
.bhs-cap .bh-arrow { position: absolute; right: 0; top: calc(75% * 0 + 0px); width: 22px; height: 22px; display: none; }

/* Channels */
.bhs-channels { padding: clamp(88px, 11vw, 150px) 0; }
.bhs-ch-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.4fr); gap: clamp(32px, 5vw, 80px); align-items: start; }
.bhs-ch-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0 clamp(20px, 3vw, 40px); }
.bhs-ch-list li { display: grid; grid-template-columns: 2.4rem 1fr; row-gap: 2px; padding: 18px 0; border-top: 1px solid rgba(255, 251, 238, .14); }
.bhs-ch-list .bhs-n { grid-row: span 2; padding-top: 2px; font-size: .9rem; }
.bhs-ch-list strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.25rem; color: var(--bh-vanilla); }
.bhs-ch-list li > span:last-child { font-size: .92rem; color: rgba(255, 251, 238, .7); }

/* How we work */
.bhs-how .bh-body { margin: 0 auto; }
.bhs-models { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 28px); align-items: stretch; }
.bhs-model { position: relative; display: grid; gap: 12px; align-content: start; padding: clamp(24px, 2.6vw, 36px); border-radius: 24px; background: #fff; color: var(--bh-graphite); box-shadow: 0 0 0 1px rgba(25, 8, 40, .08); }
.bhs-model.is-popular { background: var(--bh-aubergine); color: rgba(255, 251, 238, .8); box-shadow: 0 40px 80px -40px rgba(25, 8, 40, .6); }
.bhs-model h3 { margin: 0; font-family: var(--bh-display); font-weight: 600; font-size: 2rem; color: var(--bh-aubergine); }
.bhs-model.is-popular h3 { color: var(--bh-vanilla); }
.bhs-model p { margin: 0; }
.bhs-model-line { font-family: var(--bh-display); font-style: italic; font-size: 1.15rem; color: var(--bh-aubergine); }
.bhs-model.is-popular .bhs-model-line { color: var(--bh-rose); }
.bhs-model ul { list-style: none; margin: 4px 0 8px; padding: 14px 0 0; border-top: 1px solid currentColor; border-color: rgba(127, 120, 135, .25); display: grid; gap: 8px; font-size: .95rem; }
.bhs-model li { position: relative; padding-left: 18px; }
.bhs-model li::before { content: ""; position: absolute; left: 0; top: .55em; width: 7px; height: 7px; border-radius: 50%; background: var(--bh-rose); }
.bhs-model .bh-btn { justify-self: start; margin-top: auto; }
.bhs-model.is-popular .bh-btn--primary { background: var(--bh-vanilla); color: var(--bh-aubergine); }
.bhs-pop { position: absolute; top: -12px; left: clamp(24px, 2.6vw, 36px); padding: 4px 12px; border-radius: 999px; font-size: .75rem; font-weight: 500; background: var(--bh-rose); color: var(--bh-aubergine); }

/* CTA */
.bhs-cta { padding: clamp(96px, 12vw, 160px) 0; text-align: center; background: radial-gradient(50% 80% at 50% 100%, rgba(244, 123, 177, .16), transparent 70%), var(--bh-aubergine); }
.bhs-cta-inner { display: grid; gap: 20px; justify-items: center; }
.bhs-cta .bh-display { margin: 0; max-width: 16ch; }
.bhs-cta .bh-lede { margin: 0; max-width: 48ch; }
.bhs-cta-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 8px; }

/* \u2500\u2500 Service template \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.bhs-phero { padding: calc(var(--bh-header-h) + clamp(32px, 4vw, 56px)) 0 clamp(72px, 9vw, 120px); overflow: hidden;
  background: radial-gradient(55% 70% at 85% 35%, rgba(244, 123, 177, .18), transparent 70%), var(--bh-aubergine); }
.bhs-phero-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(32px, 5vw, 80px); align-items: center; }
.bhs-phero-copy { display: grid; gap: 20px; }
.bhs-phero-copy > * { margin: 0; }
.bhs-phero .bh-crumbs { color: rgba(255, 251, 238, .6); }
.bhs-phero .bhs-title { font-size: clamp(2.6rem, 1.2rem + 4.2vw, 5.4rem); }
.bhs-facts { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.bhs-facts li { padding: 7px 14px; border-radius: 999px; font-size: .85rem; color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); }
.bhs-phero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 28px; }
.bhs-phero-media { margin: 0; }
.bhs-phero-media img { width: 100%; height: auto; aspect-ratio: 9 / 10; object-fit: cover; border-radius: 28px; box-shadow: 0 0 0 1px rgba(244, 123, 177, .25), 0 60px 110px -50px rgba(0, 0, 0, .8); }

.bhs-why-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
.bhs-why header { display: grid; gap: 12px; position: sticky; top: calc(var(--bh-header-h) + 24px); }
.bhs-why header > * { margin: 0; }
.bhs-why-body { display: grid; gap: 28px; }
.bhs-why-body .bh-body { margin: 0; font-size: calc(var(--bh-fs-body) * 1.05); }
.bhs-why-points { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.bhs-why-points li { display: grid; grid-template-columns: 2.6rem 1fr; row-gap: 4px; padding: 20px 22px; border-radius: 18px; background: #fff; box-shadow: 0 0 0 1px rgba(25, 8, 40, .07); }
.bhs-why-points .bhs-n { grid-row: span 2; padding-top: 3px; }
.bhs-why-points strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.3rem; color: var(--bh-aubergine); }
.bhs-why-points li > span:last-child { color: var(--bh-graphite); }

.bhs-phases { padding: clamp(96px, 12vw, 160px) 0; }
.bhs-ph-note { font-size: .9rem; color: rgba(255, 251, 238, .6); }
.bhs-ph-grid { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: clamp(32px, 5vw, 72px); align-items: start; }
.bhs-ph-index { position: sticky; top: calc(var(--bh-header-h) + 32px); display: grid; grid-template-columns: 2px 1fr; gap: 20px; }
.bhs-ph-index ol { grid-column: 2; grid-row: 1; list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.bhs-ph-index a { display: flex; align-items: baseline; gap: 12px; padding: 10px 0; font-family: var(--bh-display); font-size: 1.35rem; color: rgba(255, 251, 238, .45); transition: color .3s var(--bh-ease); }
.bhs-ph-index a:hover { color: rgba(255, 251, 238, .8); }
.bhs-ph-index a[aria-current] { color: var(--bh-vanilla); }
.bhs-ph-n { min-width: 2.2ch; font-size: .85rem; letter-spacing: .08em; color: var(--bh-rose); }
.bhs-ph-bar { grid-column: 1; grid-row: 1; position: relative; background: rgba(255, 251, 238, .14); border-radius: 2px; }
.bhs-ph-bar i { position: absolute; inset: 0; background: var(--bh-rose); transform-origin: top; transform: scaleY(0); }
.bhs.is-static .bhs-ph-bar i { transform: none; }
.bhs-ph-list { display: grid; gap: clamp(80px, 10vw, 140px); }
.bhs-ph { display: grid; gap: clamp(20px, 2.4vw, 32px); scroll-margin-top: calc(var(--bh-header-h) + 24px); }
.bhs-ph-media { margin: 0; aspect-ratio: 16 / 9; border-radius: 24px; overflow: hidden; background: var(--fit-bg, #2a1b33); }
.bhs-ph-media img { width: 100%; height: 100%; object-fit: cover; }
.bhs-ph-media.is-contain img { object-fit: contain; }
.bhs-ph-copy { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 8px clamp(24px, 4vw, 56px); align-items: start; }
.bhs-ph-copy > * { margin: 0; }
.bhs-ph-k { grid-column: 1; font-family: var(--bh-body); font-weight: 500; font-size: .78rem; letter-spacing: .2em; text-transform: uppercase; color: var(--bh-rose); }
.bhs-ph-name { grid-column: 1; font-family: var(--bh-display); font-weight: 600; font-size: clamp(2.4rem, 1.6rem + 2.4vw, 4rem); line-height: 1; color: var(--bh-vanilla); }
.bhs-ph-line { grid-column: 1; font-family: var(--bh-display); font-style: italic; font-size: 1.3rem; color: rgba(255, 251, 238, .85); }
.bhs-ph-body { grid-column: 2; grid-row: 1 / span 3; color: rgba(255, 251, 238, .78); }
.bhs-chips { grid-column: 1 / -1; list-style: none; padding: 0; margin-top: 12px !important; display: flex; flex-wrap: wrap; gap: 8px; }
.bhs-chips li { padding: 7px 14px; border-radius: 999px; font-size: .86rem; color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .22); }

.bhs-proof { padding: clamp(56px, 7vw, 88px) 0; }
.bhs-proof-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; text-align: center; }
.bhs-proof-list li { display: grid; gap: 6px; }
.bhs-proof-list strong { font-family: var(--bh-display); font-weight: 600; font-size: clamp(2.4rem, 1.6rem + 2.4vw, 4rem); line-height: 1; color: var(--bh-aubergine); }
.bhs-proof-list span { font-size: .92rem; color: var(--bh-graphite); }

.bhs-work-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(16px, 2vw, 28px); }
.bhs-case { display: grid; gap: 8px; color: var(--bh-aubergine); }
.bhs-case-media { display: block; aspect-ratio: 4 / 3.3; margin-bottom: 8px; border-radius: 20px; overflow: hidden; background: var(--bh-pearl); }
.bhs-case-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--bh-ease); }
.bhs-case:hover .bhs-case-media img { transform: scale(1.05); }
.bhs-case strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.5rem; line-height: 1.1; }
.bhs-case > span:last-child { font-size: .95rem; color: var(--bh-graphite); }

.bhs-faq-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
.bhs-faq header { display: grid; gap: 12px; }
.bhs-faq header > * { margin: 0; }
.bhs-qs { border-top: 1px solid rgba(25, 8, 40, .14); }
.bhs-q { border-bottom: 1px solid rgba(25, 8, 40, .14); }
.bhs-q summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 22px 0; cursor: pointer; list-style: none; font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.15rem, 1rem + .5vw, 1.45rem); color: var(--bh-aubergine); }
.bhs-q summary::-webkit-details-marker { display: none; }
.bhs-q summary i { position: relative; flex: none; width: 32px; height: 32px; border-radius: 50%; color: var(--bh-aubergine); box-shadow: inset 0 0 0 1px rgba(25, 8, 40, .2); transition: background .25s; }
.bhs-q summary i::before, .bhs-q summary i::after { content: ""; position: absolute; left: 50%; top: 50%; width: 12px; height: 1.5px; margin: -.75px 0 0 -6px; background: currentColor; }
.bhs-q summary i::after { transform: rotate(90deg); transition: transform .35s var(--bh-ease); }
.bhs-q[open] summary i { background: var(--bh-rose); box-shadow: none; }
.bhs-q[open] summary i::after { transform: none; }
.bhs-q summary:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 4px; }
.bhs-q p { margin: 0 0 24px; max-width: 60ch; color: var(--bh-graphite); }

@media (max-width: 1000px) {
  .bhs-work-grid { grid-template-columns: 1fr 1fr; }
  .bhs-models { grid-template-columns: 1fr; max-width: 560px; margin: 0 auto; }
  .bhs-model.is-popular { order: -1; }
}
@media (max-width: 900px) {
  .bhs-j-grid, .bhs-ch-grid, .bhs-phero-grid, .bhs-why-grid, .bhs-faq-grid { grid-template-columns: 1fr; }
  .bhs-why header { position: static; }
  .bhs-ph-grid { grid-template-columns: 1fr; }
  .bhs-ph-index { display: none; }
  .bhs-ph-copy { grid-template-columns: 1fr; }
  .bhs-ph-body { grid-column: 1; grid-row: auto; }
  .bhs-proof-list { grid-template-columns: 1fr 1fr; row-gap: 36px; }
  .bhs-phero-media { max-width: 520px; }
}
@media (max-width: 600px) {
  .bhs-ch-list, .bhs-work-grid { grid-template-columns: 1fr; }
}

/* Gallery (3D & Photo Studio) */
.bhs-gallery { padding: clamp(96px, 12vw, 160px) 0; }
.bhs-g-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); }
.bhs-g-item.is-wide { grid-column: span 2; }
.bhs-g-item figure { position: relative; margin: 0; aspect-ratio: 4 / 3; border-radius: 20px; overflow: hidden; background: #2a1b33; }
.bhs-g-item.is-wide figure { aspect-ratio: auto; height: 100%; min-height: 100%; }
.bhs-g-item img, .bhs-g-item video { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .8s var(--bh-ease); }
.bhs-g-item img.is-contain { object-fit: contain; padding: 4%; }
.bhs-g-item:hover img, .bhs-g-item:hover video { transform: scale(1.03); }
.bhs-g-item figcaption { position: absolute; left: 12px; bottom: 12px; padding: 6px 12px; border-radius: 999px; font-size: .8rem; font-weight: 500; color: var(--bh-vanilla); background: rgba(25, 8, 40, .72); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
@media (max-width: 900px) { .bhs-g-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 600px) { .bhs-g-grid { grid-template-columns: 1fr; } .bhs-g-item.is-wide { grid-column: auto; } .bhs-g-item.is-wide figure { aspect-ratio: 4 / 3; } }

/* Sites we've built (Websites & Digital Marketing) */
.bhs-sites { padding: clamp(88px, 11vw, 150px) 0; }
.bhs-s-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: clamp(16px, 2vw, 28px); }
.bhs-site { display: grid; gap: 6px; color: var(--bh-aubergine); }
.bhs-site strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.45rem; }
.bhs-site > span:last-child { display: inline-flex; align-items: center; gap: .4em; font-size: .92rem; color: var(--bh-graphite); }
.bhs-site:hover .bhs-case-media img { transform: scale(1.05); }
.bhs-s-more { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: clamp(36px, 4vw, 56px) 0 0; font-size: .92rem; color: var(--bh-graphite); }
.bhs-s-more > span:first-child { margin-right: 6px; font-family: var(--bh-body); font-weight: 500; font-size: .76rem; letter-spacing: .18em; text-transform: uppercase; color: var(--bh-mauve); }
.bhs-s-tag { padding: 6px 12px; border-radius: 999px; background: #fff; box-shadow: 0 0 0 1px rgba(25, 8, 40, .1); color: var(--bh-aubergine); }

/* Stunning Imagery (3D studio page): a pinned full-screen film the scroll scrubs through. Moved from the home page. */
.bhs-imagery .bh-stage { display: flex; align-items: center; }
.bhs-im-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.bhs-im-shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(25, 8, 40, .86) 0%, rgba(25, 8, 40, .5) 42%, rgba(25, 8, 40, 0) 70%), linear-gradient(0deg, rgba(25, 8, 40, .7), transparent 35%); }
.bhs-im-copy { position: relative; display: grid; gap: 20px; justify-items: start; padding-top: var(--bh-header-h); }
.bhs-im-copy > * { margin: 0; }
.bhs-im-copy .bh-mega { max-width: 7ch; font-size: clamp(3rem, 1.4rem + 6.4vw, 8.5rem); }
.bhs-im-copy .bh-lede { color: rgba(255, 251, 238, .82); }
.bhs-im-copy .bhs-chips { margin-top: 0 !important; }
.bhs-im-ui { position: absolute; left: 0; right: 0; bottom: clamp(24px, 5vh, 48px); display: flex; align-items: center; gap: 20px; margin-inline: auto; }
.bhs-im-play { all: unset; box-sizing: border-box; min-height: 44px; display: inline-flex; align-items: center; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(255, 251, 238, .35); color: var(--bh-vanilla); font: 500 .875rem/1 var(--bh-body); letter-spacing: .06em; cursor: pointer; }
.bhs-im-play:hover { background: rgba(255, 251, 238, .12); }
.bhs-im-play:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }
.bhs-im-scrub { flex: 1; height: 2px; background: rgba(255, 251, 238, .2); }
.bhs-im-scrub i { display: block; height: 100%; background: var(--bh-rose); transform: scaleX(var(--p, 0)); transform-origin: left; }
@media (max-width: 720px) {
  .bhs-imagery { --len: 2.2 !important; }
  .bhs-im-shade { background: linear-gradient(0deg, rgba(25, 8, 40, .92) 10%, rgba(25, 8, 40, .4) 60%, rgba(25, 8, 40, .2)); }
  .bhs-imagery .bh-stage { align-items: flex-end; padding-bottom: 96px; }
}
.bhs.is-static .bhs-imagery { height: auto; }
.bhs.is-static .bhs-imagery .bh-stage { position: relative; height: auto; min-height: 100svh; }
.bhs.is-static .bhs-im-ui { display: none; }
`;var we={_note:"Content for /services (elements/bh-services) and the service-page template (elements/bh-service, one Wix page per key in 'pages'). Copy built from the live Services page, the brand story (\xA77) and the sales deck; not owner-approved final copy.",overview:{seo:{title:"Services | Bedhead Marketing for mattress and bedding brands",description:"Product launches for manufacturers, brands and suppliers; retail growth for mattress retailers. Brand development, 3D and photo, websites and digital marketing, interactive experiences and sales training, from one industry team."},hero:{eyebrow:"Services",titleLines:["From first concept","to the sales floor."],lede:"Strategy, brand, 3D assets, websites, advertising and sales training, built by people who have sold mattresses. Two journeys cover most of what our clients need; every capability is also available on its own."},journeys:{eyebrow:"Two journeys",title:"Pick the road you\u2019re on.",items:[{key:"product-launch",name:"Product Launch Journey",for:"For manufacturers, brands and suppliers",line:"From concept to sell-through: product, assets, launch and activation.",steps:["Product","Assets","Launch","Activation"],href:"/services/product-launch",img:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg",alt:"Qube mattress shown in an exploded 3D layer view"},{key:"retail-growth",name:"Retail Growth Journey",for:"For retailers",line:"Brand and digital, merchandising, people and M&A transitions for stores that want to sell like nobody else.",steps:["Brand & digital","Merchandising","People","M&A & transitions"],href:"/services/retail-growth",img:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png",alt:"Mattress Lab retail brand"}]},flow:{_note:"Who we serve: the isometric ecosystem on the Services overview (elements/shared/flow.js). Platform art is the owner's (Wix media); 'crop' is the visible area in source pixels [x,y,w,h], 'box' the placement in the 1600\xD7900 stage [x,y,w]. Roads are drawn between anchors ([platform, fx, fy] as fractions of its box, or ['hub']) with a 'bend' in px. The Retailers \u2192 Homes road ends at the home's front steps. Lines from the hub carry dots outward to every platform.",eyebrow:"Who we serve",titleLines:["See how it all","moves."],hint:"Hover or tap any business or road to see how Bedhead helps.",truck:{src:"https://static.wixstatic.com/media/d12b1c_5a2fb56fa96d444f9eb8c3f12663d48e~mv2.png",crop:[118,51,1300,940],alt:"Bedhead delivery truck"},tiles:[{key:"investors",label:"Investors",src:"https://static.wixstatic.com/media/d12b1c_6c5cc1d2aacb4fb4b206b466412eed16~mv2.png",crop:[62,163,1131,990],box:[706,110,188],promise:"See the landscape before you buy. We help you understand the category, the brands and the retail realities from the inside.",does:["Category and competitive landscape","Brand and product due diligence","Integration and go-to-market planning"],cta:"Book a consultation",href:"/contact?model=consulting&who=investor",z:2},{key:"suppliers",label:"Suppliers",src:"https://static.wixstatic.com/media/d12b1c_276bc7a5676040588a84c3aa9fd3c80a~mv2.png",crop:[94,145,1347,775],box:[242,250,262],promise:"Turn component innovation into something manufacturers want to build with.",does:["Component and technology storytelling","Trade-show and sell-in materials","Launches aimed at manufacturers"],cta:"See supplier work",href:"/case-studies/nuwave",z:2},{key:"marketplaces",label:"Marketplaces",src:"https://static.wixstatic.com/media/d12b1c_24bc9f539c00464f8d3fbbc1c5bccb1c~mv2.png",crop:[28,171,1193,1010],box:[1126,239,202],promise:"Sell bedding where shoppers already shop. We source the products, design the listings and advise on the category.",does:["Product sourcing","Listing and graphic design","Category consulting"],cta:"Talk to us",href:"/contact?who=marketplace",z:2},{key:"manufacturers",label:"Manufacturers",src:"https://static.wixstatic.com/media/d12b1c_0b821062449248fdbeb267f3e236a67f~mv2.png",crop:[31,102,1470,860],box:[223,527,300],promise:"You built a better product. Let\u2019s make sure the world can see it and the floor can sell it.",does:["Product and brand development","3D, photo and launch assets","Retail activation and sales training"],cta:"See the launch journey",href:"/services/product-launch",z:6},{key:"retailers",label:"Retailers",src:"https://static.wixstatic.com/media/d12b1c_bfcc8a5bb0834250abd0bcec9e93e46b~mv2.png",crop:[83,129,1403,796],box:[657,660,285],promise:"Your stores should feel like nobody else\u2019s, and your team should sell like it.",does:["Store brand and identity","Merchandising and pricing strategy","Sales training and LMS"],cta:"See the retail journey",href:"/services/retail-growth",z:10},{key:"homes",label:"Homes",box:[1099,524,255],promise:"Where every promise gets kept. Everything we build points here: a shopper who sleeps better and tells their friends.",does:["Delivery and unboxing experience","Reviews and referrals","Email and loyalty"],cta:"See digital marketing",href:"/services/digital-marketing",src:"https://static.wixstatic.com/media/d12b1c_0b56854b5ef3442c9a0727f47a411f0d~mv2.png",crop:[39,242,1177,837],z:6}],hub:{x:800,y:455,size:120,title:"Bedhead, in the middle of it all.",body:"We\u2019ve worked on every platform here, so we help each one hand off to the next: the story, the assets, the floor and the follow-through.",cta:"Talk to us",href:"/contact"},routes:[{key:"supply",from:"suppliers",to:"manufacturers",truck:!0,title:"Components to the factory",body:"We help suppliers win the build: component storytelling, sell-in decks and trade-show assets that make manufacturers choose you.",cta:"See supplier work",href:"/case-studies/nuwave",truckZ:4,a:["suppliers",.5,.94],b:["manufacturers",.335,.085],bend:42},{key:"floor",from:"manufacturers",to:"retailers",truck:!0,title:"Product to the sales floor",body:"Line reviews, POP and displays, and RSA training, so the floor can explain the bed and sell it.",cta:"See the launch journey",href:"/services/product-launch",truckZ:8,a:["manufacturers",.86,.84],b:["retailers",.06,.62],bend:22},{key:"online",from:"manufacturers",to:"marketplaces",truck:!0,title:"Product to the online shelf",body:"3D assets, listings and A+ content, plus sourcing and category consulting for marketplace sellers.",cta:"See 3D & photo",href:"/services/3d-studio",truckZ:1,a:["manufacturers",.74,.1],b:["marketplaces",.04,.58],bend:-90},{key:"doorstep",from:"marketplaces",to:"homes",truck:!0,title:"Click to doorstep",body:"Ads that find the shopper, listings that convert, and packaging and unboxing that protect the sale.",cta:"See digital marketing",href:"/services/digital-marketing",truckZ:4,a:["marketplaces",.5,.95],b:["homes",.7,.08],bend:-42},{key:"bedroom",from:"retailers",to:"homes",truck:!0,title:"Showroom to bedroom",body:"Delivery experiences, follow-up email and reviews that bring customers back and send their friends.",cta:"See retail growth",href:"/services/retail-growth",truckZ:12,a:["retailers",.8,.6],b:["homes",.24,.83],bend:18},{key:"capital",from:"hub",to:"investors",truck:!1,title:"Capital meets category",body:"Due diligence, competitive landscape and go-to-market plans, before and after the deal.",cta:"Book a consultation",href:"/contact?model=consulting&who=investor",a:["hub"],b:["investors",.5,.93],bend:0}],life:{cart:[1262,276]},_layers:"Layering: platforms nearer the front sit higher (tile z). Each road's trucks sit at their own layer (truckZ): supply above suppliers/below manufacturers; floor above manufacturers/below retailers; bedroom above retailers and homes (it parks on the retail loading dock); doorstep above marketplaces/below homes; online below both.",truckLength:65},caps:{eyebrow:"Capabilities",title:"Everything a mattress needs to sell.",items:[{name:"Brand & Product Development",line:"Positioning, identity, naming, packaging and product concepting.",href:"/services/brand-development",img:"work/elvae-lookbook-art-of-rest.jpg",alt:"Elva\xE9 lookbook spread"},{name:"3D & Photo Studio",line:"Silhouettes, digibuns, exploded views, room scenes, animation and photo.",href:"/services/3d-studio",img:"https://static.wixstatic.com/media/d12b1c_75a302b52b8b452c9f304603b994b16a~mv2.png",alt:"Exploded 3D render of a hybrid mattress, layer by layer",contain:"radial-gradient(120% 90% at 50% 40%, #fffbee 0%, #f1e6dc 70%, #e4d6cc 100%)"},{name:"Websites & Digital Marketing",line:"Websites, marketplaces, SEO, paid media, social and email.",href:"/services/digital-marketing",img:"https://static.wixstatic.com/media/d12b1c_84351ae5bed044bba8a6cfe7e19889c1~mv2.png",alt:"The Elva\xE9 website shown on an iMac",contain:"linear-gradient(160deg, #31152f, #ead7ce)"},{name:"Interactive Experiences",line:"Virtual rooms, configurators, needs assessments and 360\xB0 spins.",href:"/custom-experiences",img:"work/interactive-showroom.jpg",alt:"Virtual showroom walkthrough"},{name:"Sales Training",line:"Sales process, product knowledge and LMS, on site or virtual. 40,000+ RSAs trained.",href:"/training",img:"work/elvae-on-the-floor.jpg",alt:"Elva\xE9 sales training on the floor"}]},channels:{eyebrow:"Advertising & media",title:"Every channel shoppers use.",items:[["Display","Targeted banner and programmatic ads"],["CTV & OTT","Streaming TV on Roku, Hulu, Fire TV and more"],["Direct print","Mailers and postcards to targeted households"],["Paid social","Instagram, Facebook, TikTok and more"],["Email retargeting","Automated follow-ups to interested shoppers"],["In-store POP","Displays and signage that move the floor"],["Landing pages","Pages built to capture leads and sales"],["Analytics","Reporting and ROI across every channel"]]},cta:{title:"Not sure where to start?",body:"Tell us what you\u2019re launching, fixing or growing. We\u2019ll recommend the shortest road.",primary:{label:"Start a project",href:"/contact"},secondary:{label:"See our work",href:"/case-studies"}}},pages:{"product-launch":{seo:{title:"Product Launch Journey | Bedhead Marketing",description:"Launch a mattress, bedding or component product from concept to sell-through: product development, 3D assets, websites and advertising, retail activation and sales training."},crumb:"Product Launch Journey",hero:{eyebrow:"For manufacturers, brands and suppliers",title:"The Product Launch Journey",lede:"You built a better product. We make sure the world can see it and the floor can sell it, from the first concept to the last conversation on the sales floor.",img:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg",alt:"Qube mattress shown in an exploded 3D layer view",facts:["4 phases","One team, concept to sell-through","50+ brands activated"]},why:{eyebrow:"Why launches stall",title:"Great products die in the gap between the factory and the floor.",body:"The engineering is right, but the story isn\u2019t. The assets don\u2019t show what\u2019s inside. The website, the marketplace listing and the showroom all say something different. And the people selling it were never taught why it matters. We close every one of those gaps, in order.",points:[["The story","Positioning and naming built into the product, not bolted on after."],["The proof","3D and photo that make the inside of the bed visible."],["The floor","Training and tools so every RSA can explain it in a sentence."]]},phases:{eyebrow:"The journey",title:"Four phases. One team.",note:"Shown throughout: the Elva\xE9 launch.",items:[{n:"I",name:"Product",line:"Concept it, source it, price it, package it.",body:"We start where the product starts. We pressure-test the concept against the market, source and re-source components, guide prototypes, set a pricing strategy that leaves room at retail, and develop packaging that sells on the shelf and survives the truck.",items:["Product concepting","Component sourcing and re-sourcing","Prototyping","Pricing strategy","Package development","Naming and positioning"],image:"work/elvae-collection-lineup.jpg",alt:"Elva\xE9 mattress collection lineup"},{n:"II",name:"Assets",line:"Make what\u2019s inside impossible to miss.",body:"Our 3D and photo studio turns specs into pictures shoppers understand: silhouettes, digibuns and exploded views, environments and composite scenes, animation and cinemagraphs, plus the spec cards, step-up charts, decks and manuals the trade needs.",items:["3D silhouettes and digibuns","Exploded views","3D environments","Composite 3D and photo","Animation and cinemagraphs","Spec and step-up cards","Carousel images","Pitch decks and manuals"],image:"work/elvae-lookbook-innerflex.jpg",alt:"Elva\xE9 InnerFlex Core 3D lookbook spread",fit:"contain",bg:"linear-gradient(#191719 50%, #2f2a2e 50%)"},{n:"III",name:"Launch",line:"Take it to market, online and in-store.",body:"We put the product everywhere shoppers look: a website that explains it, marketplace listings that convert, POP and displays for the floor, promo graphics for every event, and advertising across paid social, search, display, streaming TV, out-of-home and print.",items:["Website design","Third-party marketplaces","EDI setup","POP and displays","Promo graphics","Paid social and PPC","Display, CTV/OTT and DOOH","SEO and email"],image:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen"},{n:"IV",name:"Activation",line:"Make it sell through.",body:"A launch isn\u2019t done when the product ships; it\u2019s done when it sells. We train the trainers, run in-store demos and launch events, build the LMS courses, and shape the sales process so every associate can explain why this bed is right for this sleeper.",items:["Train the trainer","In-store demos","LMS course build","Product launches at retail","Events","Sales process","Fulfillment support"],image:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit for the sales floor"}],jump:"See the four phases"},proof:[["40,000+","retail sales associates trained"],["50+","brands activated"],["200+","bedding companies served"],["2025","Best Marketing Partner"]],work:{eyebrow:"Launches we\u2019ve run",title:"See the journey in action.",slugs:["elvae","qube","nuwave","tumble"]},faq:[["Do we have to do all four phases?","No. Many clients start mid-journey, for example with assets for a product that\u2019s already built, or activation for one that isn\u2019t selling through. We\u2019ll recommend where to start."],["We\u2019re a component supplier. Is this for us?","Yes. Suppliers use the same journey, aimed at manufacturers: technology storytelling, sell-in materials and trade-show assets that make your component the one they want to build with."],["How long does a launch take?","It depends on where you start and how many phases you need. We\u2019ll give you a timeline with the plan, after the first conversation."],["Can you work with our in-house team?","Yes. We often take the industry-specific pieces, like 3D assets, product storytelling and sales training, alongside the teams you already have."]],cta:{title:"Launching something?",body:"Tell us where the product is today. We\u2019ll map the journey from there.",primary:{label:"Plan a launch",href:"/contact?model=project&who=manufacturer"},secondary:{label:"All services",href:"/services"}},faqTitle:"Questions about the journey."},"retail-growth":{seo:{title:"Retail Growth Journey | Bedhead Marketing for mattress retailers",description:"Grow a mattress store: rebrand and digital marketing, merchandising and pricing strategy, sales training and LMS, and conversions of acquired locations, from a team with experience across 2,000+ retail locations."},crumb:"Retail Growth Journey",hero:{eyebrow:"For retailers",title:"The Retail Growth Journey",lede:"Your stores should feel like nobody else\u2019s, and your team should sell like it. We\u2019ve run the floors, bought the product and converted the locations, so we know where growth actually comes from.",img:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png",alt:"Mattress Lab retail brand across screens and print",facts:["2,000+ retail locations of experience","7+ franchise markets","40,000+ RSAs trained"]},why:{eyebrow:"Why stores plateau",title:"Every store says the same five things. Shoppers stop listening.",body:"Up to 60% off. Free delivery. Best price guaranteed. When every banner promises the same deal, shoppers choose on price and drive. Growth comes from the things a competitor can\u2019t copy by Monday: a brand people remember, a floor that makes the choice easy, and associates who can explain why one bed is right for one sleeper.",points:[["A brand worth choosing","A name, look and voice that make your store the destination."],["A floor that sells","Assortment, pricing and layout that guide shoppers to yes."],["People who close","A sales process and training that lift the whole team."]]},phases:{eyebrow:"The journey",title:"Four ways we grow a retailer.",jump:"See the four focuses",k:"Focus",items:[{n:"I",name:"Brand & digital",line:"Be the store they remember.",body:"A rebrand or a refresh, carried through everything a shopper sees: signage, website, local search, social, email and advertising. We make sure the store they find online is the store they walk into.",items:["Rebrand or refresh","Website","Local SEO","Social and email","Advertising","Promotional calendars"],image:"https://static.wixstatic.com/media/d12b1c_79900b241d7649fe97f5bd694d07bae3~mv2.png",alt:"Search growth dashboard for a mattress retailer"},{n:"II",name:"Merchandising",line:"Make the floor do the selling.",body:"Our merchants have bought for the biggest mattress retailer in the country. We review gaps and overlaps in your assortment, build pricing and promotional strategy, plan floor layout and wayfinding, and design the POP and signage that tell the story at every bed.",items:["Product selection and placement","Gaps and overlaps review","Pricing and promo strategy","Floor layout and wayfinding","POP and signage"],image:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit: signage and point-of-purchase for the sales floor"},{n:"III",name:"People",line:"Train a team that closes.",body:"A custom sales process, product knowledge, attachment, closing and negotiation, and leadership training, delivered on site, virtually and through an LMS. Secret shops show where the gaps are and whether the training stuck.",items:["Custom sales process","Product knowledge","Attachment and add-ons","Closing and negotiation","Leadership training","RSA secret shops","LMS"],image:"work/elvae-on-the-floor.jpg",alt:"Sales training on the floor: why it matters"},{n:"IV",name:"M&A & transitions",line:"Convert new locations without losing momentum.",body:"Buying stores is the easy part. We help convert acquired locations: properties, people and vendor partners; signage and rebrand rollouts; onboarding, culture and retention, drawing on experience across more than 2,000 locations.",items:["Location conversions","Signage and rebrand rollout","Onboarding and training","Culture and retention","Vendor transitions"],image:"work/interactive-showroom.jpg",alt:"A mattress showroom floor"}]},proof:[["2,000+","retail locations of experience"],["40,000+","retail sales associates trained"],["7+","franchise markets"],["$1B+","in annual buying led by our merchants"]],work:{eyebrow:"Retail work",title:"Stores we\u2019ve helped grow.",slugs:["mattress-lab","elvae","slumbercool"]},faqTitle:"Questions retailers ask.",faq:[["We have one store. Is this for us?","Yes. We work with single-store owners and multi-state chains. A small store usually starts with brand, local search and sales training."],["Can you train our team without a rebrand?","Yes. Each focus stands on its own. Many retailers start with People: a sales process, product knowledge and secret shops."],["Do you work with our vendors\u2019 programs?","Yes. We\u2019ve worked on both sides of the vendor relationship, and we can build training and merchandising around the brands you carry."],["We just acquired locations. How fast can you help?","Tell us the timeline in the form. Conversions are time-sensitive, and we\u2019ll plan around your opening dates."]],cta:{title:"Ready to grow your stores?",body:"Tell us how many locations you run and what\u2019s holding them back.",primary:{label:"Talk retail growth",href:"/contact?who=retailer"},secondary:{label:"All services",href:"/services"}}},"brand-development":{seo:{title:"Brand & Product Development | Bedhead Marketing",description:"Mattress and bedding brand strategy, identity, naming, product concepting, private brands and packaging, from a team that has developed 50+ custom private brands."},crumb:"Brand & Product Development",hero:{eyebrow:"For manufacturers, brands and retailers",title:"Brand & Product Development",lede:"We dig into your market position, your competitors and the people you sell to, then build a brand and a product line that stand apart on the floor and convert online.",img:"work/elvae-brand-wheel.jpg",alt:"Elva\xE9 brand wheel: the brand\u2019s values, voice and personality",facts:["50+ custom private brands developed","Strategy to packaging","Built for the floor and the feed"]},why:{eyebrow:"Why brands blur",title:"Most mattress brands describe the same bed in the same words.",body:"Cooling, pressure relief, support, luxury. When every brand claims the same benefits, none of them own one. A strong brand starts before the logo: a clear position, a reason to believe that comes from the product itself, and a name and look that make it easy to remember and easy to sell.",points:[["Position","Find the gap competitors left open, and own it."],["Proof","Build the reason to believe into the product."],["Presence","A name, look and package that sell without a salesperson."]]},phases:{eyebrow:"What we do",title:"From strategy to the shelf.",jump:"See what\u2019s included",k:"Part",items:[{n:"I",name:"Strategy",line:"Know where you can win.",body:"Market positioning, competitor gap analysis and audience research, distilled into a unique selling proposition and a go-to-market plan your whole team can repeat.",items:["Market positioning","Competitor gap analysis","Audience insight","USP development","Go-to-market strategy"],image:"work/elvae-brand-wheel.jpg",alt:"Elva\xE9 brand wheel"},{n:"II",name:"Identity",line:"Look and sound like nobody else.",body:"Logo and visual identity, typography and color, brand voice and tone, and the style guide that keeps it consistent across every store, site and supplier.",items:["Logo and visual identity","Brand voice and tone","Style guide","Brand guidelines flipbook"],image:"work/elvae-lookbook-art-of-rest.jpg",alt:"Elva\xE9 lookbook spread: the art of rest"},{n:"III",name:"Product",line:"Design the line, not just the label.",body:"Product concepting, naming, collection architecture and step-up stories, and private brands for retailers. Our team has developed more than 50 custom private brands.",items:["Product concepting","Naming","Collection and step-up architecture","Private brands","Component guidance"],image:"work/elvae-collection-lineup.jpg",alt:"Elva\xE9 mattress collection lineup"},{n:"IV",name:"Packaging",line:"Sell from the shelf and the box.",body:"Packaging design and development for mattresses, pillows and accessories: structure, graphics and the unboxing moment, built to survive shipping and stand out in store.",items:["Package design","Package development","Unboxing experience","Retail-ready displays"],image:"work/elvae-packaging.jpg",alt:"Elva\xE9 packaging"}]},proof:[["50+","custom private brands developed"],["200+","bedding companies served"],["200+","years of combined industry experience"],["2025","Best Marketing Partner"]],work:{eyebrow:"Brands we\u2019ve built",title:"Identity work in the wild.",slugs:["slumbercool","elvae","nuwave","mattress-lab"]},faqTitle:"Questions about brand work.",faq:[["Do you only rebrand, or can you start from scratch?","Both. We\u2019ve launched new brands from a name on a napkin, and refreshed brands with decades of history."],["Can you develop a private brand for our stores?","Yes. Private brands are a specialty: our team has developed more than 50, from naming and collection architecture to packaging."],["Do you design the product itself?","We concept and position products and guide component choices. Engineering and manufacturing stay with you or your factory partners."],["What do we get at the end?","A brand strategy, an identity system with a style guide, and the files your team and partners need to use it."]],cta:{title:"Building a brand?",body:"Tell us what you make and who it\u2019s for. We\u2019ll show you where it can win.",primary:{label:"Start a brand project",href:"/contact?model=project"},secondary:{label:"All services",href:"/services"}}},"3d-studio":{seo:{title:"3D & Photo Studio for mattresses and bedding | Bedhead Marketing",description:"Technical visualization, silhouettes, digibuns, exploded views, CGI room scenes, environmentals, animation, cinemagraphs and video for mattress and bedding brands."},crumb:"3D & Photo Studio",hero:{eyebrow:"For manufacturers, brands and suppliers",title:"3D & Photo Studio",lede:"Product visuals built for every channel: the website, the sales floor, the trade show and the feed. All from one studio that knows what\u2019s inside the bed.",img:"https://static.wixstatic.com/media/d12b1c_31041670ccaa40f091a625cb7a44bdeb~mv2.jpg",alt:"Technical cut-away of a mattress showing every layer",facts:["Technical to cinematic","Stills, spins and motion","One studio, every channel"]},imagery:{eyebrow:"3D & photo studio",title:"Stunning Imagery",body:"Photoreal 3D, photography and animation that show what\u2019s inside a mattress and why it matters.",capabilities:["Silhouettes","Digibuns & exploded views","Environments","Animated scenes"],video:"stunning-imagery-scrub.mp4",poster:"stunning-imagery-poster.jpg"},why:{eyebrow:"Why 3D",title:"Shoppers can\u2019t see inside a mattress. We can show them.",body:"The coils, foams and fabrics that make a bed worth its price are hidden under the cover. Photography alone can\u2019t show them. 3D can: cut-aways, exploded layers and animation turn a spec sheet into a reason to buy, and the same models keep paying off in every room scene, ad and spin that follows.",points:[["See inside","Exploded views and cut-aways that explain the build."],["Build once","One model becomes stills, spins, scenes and motion."],["Ship faster","No sample, set or shoot needed for every new SKU."]]},phases:{eyebrow:"What we make",title:"Every asset your product needs.",jump:"See what we make",k:"Part",items:[{n:"I",name:"Technical",line:"Explain the build.",body:"Technical visualization, cut-aways and exploded views that show every layer, plus spec and step-up cards that compare models at a glance.",items:["Technical visualization","Cut-aways","Exploded views","Spec and step-up cards"],image:"https://static.wixstatic.com/media/d12b1c_31041670ccaa40f091a625cb7a44bdeb~mv2.jpg",alt:"Technical cut-away of a mattress showing every layer",fit:"contain",bg:"#ffffff"},{n:"II",name:"Product",line:"Hero the product.",body:"Clean silhouettes for every listing, high-impact digibuns that peel the bed open, and interactive 3D and 360\xB0 spins shoppers can turn themselves.",items:["Silhouettes","Digibuns","Interactive 3D","360\xB0 spins","Carousel images"],image:"https://static.wixstatic.com/media/d12b1c_d52350b9931a4a1abb322ff1ae43b7da~mv2.png",alt:"Digibun: a mattress peeled open layer by layer",fit:"contain",bg:"#000000"},{n:"III",name:"Scenes",line:"Put it in the room.",body:"CGI room scenes and environmentals that place the bed anywhere, from a showroom to a mountain meadow, and photo shoots and composites when the real thing is better.",items:["CGI room scenes","Environmentals","Photo shoots","Composite 3D and photo"],image:"https://static.wixstatic.com/media/d12b1c_4a4385b36de248b880195760b5df6544~mv2.jpg",alt:"CGI bedroom scene with a Purple mattress"},{n:"IV",name:"Motion",line:"Make it move.",body:"Product animation, motion graphics, cinemagraphs and produced video for sites, social, streaming TV and the screens on your sales floor.",items:["Product animation","Motion graphics","Cinemagraphs","Video production"],image:"reel/inteligrid-layers.jpg",alt:"IntelliGrid mattress 3D animation exploding into its comfort layers"}]},gallery:{eyebrow:"From the studio",title:"A few things we\u2019ve made.",items:[{type:"video",src:"https://video.wixstatic.com/video/d12b1c_6af0ad2a9bac4933aa29602699418f7a/1080p/mp4/file.mp4",alt:"Motion graphics for a mattress product",label:"Dynamic motion",wide:!0},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_e339a7b21b0347a0a928c2814db744be~mv2.jpg",alt:"Bodipedic mattress silhouette render",label:"Clean silhouettes"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_4a4385b36de248b880195760b5df6544~mv2.jpg",alt:"CGI bedroom scene with a Purple mattress",label:"CGI room scenes"},{type:"video",src:"https://video.wixstatic.com/video/d12b1c_5391d69ab45a4ef798ea7bca8893dbdc/720p/mp4/file.mp4",alt:"Cinemagraph loop of a bedroom scene",label:"Immersive loops"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_6db3a5c9120b4b56a76b8e37c5592212~mv2.jpg",alt:"A mattress rendered in a mountain meadow",label:"Environmentals"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_d52350b9931a4a1abb322ff1ae43b7da~mv2.png",alt:"Digibun: a mattress peeled open layer by layer",label:"High-impact digibuns",fit:"contain",bg:"#000000"},{type:"video",src:"https://video.wixstatic.com/video/d12b1c_657c298d23844ca0aaedabfe8f3d15fd/720p/mp4/file.mp4",alt:"Produced mattress video",label:"High-end production",wide:!0},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_adf9b8c1e9054d6198c5259689a90f71~mv2.png",alt:"Nectar cooling pillow packaging design",label:"Premium packaging",fit:"contain",bg:"#121215"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_ad4e129e3f1e4429a172f2448a99703f~mv2.png",alt:"Mattress specification cards for three models",label:"Technical spec cards",fit:"contain",bg:"#0b0b0c"},{type:"video",src:"https://video.wixstatic.com/video/d12b1c_eddbf01279b44dfca45e8de239fc7daf/720p/mp4/file.mp4",alt:"Kingsdown promotional unboxing video",label:"Promotional content"}]},proof:[["10","signature films in our reel"],["200+","bedding companies served"],["50+","brands activated"],["2025","Best Marketing Partner"]],work:{eyebrow:"Studio work",title:"See it in a launch.",slugs:["tumble","qube","suave","elvae"]},faqTitle:"Questions about the studio.",faq:[["Do you need a physical sample?","Usually not. We build from your specs, CAD files and fabric swatches. A sample helps us match materials exactly when it\u2019s available."],["Can we reuse the 3D models?","Yes. Once a model is built, it becomes new stills, spins, scenes and animation without starting over."],["Do you do live-action photo and video too?","Yes. We shoot when a real room or real people tell the story better, and composite 3D into photography when it helps."],["What file formats do we get?","Web- and print-ready stills, video in the sizes each channel needs, and interactive files for spins and 3D viewers."]],cta:{title:"Need assets for a product?",body:"Tell us what you\u2019re launching and where it needs to show up.",primary:{label:"Start an asset project",href:"/contact?model=project"},secondary:{label:"All services",href:"/services"}}},"digital-marketing":{seo:{title:"Websites & Digital Marketing for mattress brands and retailers | Bedhead Marketing",description:"Websites, marketplaces, SEO, paid social, PPC, display, streaming TV, email and social for mattress and bedding brands and retailers."},crumb:"Websites & Digital Marketing",hero:{eyebrow:"For brands and retailers",title:"Websites & Digital Marketing",lede:"Sites that explain the product and close the sale, and the search, social, email and advertising that bring the right shoppers to them.",img:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen",facts:["Websites to streaming TV","Built for mattress shoppers","Measured to the sale"]},why:{eyebrow:"Why digital underperforms",title:"Mattress shoppers research for weeks. Most sites lose them in seconds.",body:"Shoppers compare dozens of beds online before they visit a store or buy. Generic templates and generic ads can\u2019t explain why one mattress costs more than another, so shoppers bounce to the cheapest option. We build the site around the product story, then use search, social and advertising to keep you in front of them until they\u2019re ready.",points:[["Explain","Pages that show what\u2019s inside and why it matters."],["Find","Search, local and marketplace visibility where shoppers look."],["Follow","Ads and email that stay with shoppers until they buy."]]},phases:{eyebrow:"What we do",title:"From first search to final sale.",jump:"See what we do",k:"Part",items:[{n:"I",name:"Websites",line:"A store that never closes.",body:"Website design and build, e-commerce, landing pages, product finders and third-party marketplace listings, all telling the same product story you tell on the floor.",items:["Website design and build","E-commerce","Landing pages","Product finders","Marketplace listings"],image:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen"},{n:"II",name:"Search",line:"Be the answer.",body:"SEO and local SEO for stores, content that answers what sleepers actually ask, and structured data so search engines and AI assistants can describe you correctly.",items:["SEO","Local SEO","Content","Structured data and AI search","Analytics"],image:"https://static.wixstatic.com/media/d12b1c_79900b241d7649fe97f5bd694d07bae3~mv2.png",alt:"Search growth dashboard for a mattress retailer"},{n:"III",name:"Advertising",line:"Show up everywhere shoppers are.",body:"Paid social, PPC, display and programmatic, streaming TV, digital out-of-home and direct print, planned together and reported in one place.",items:["Paid social","PPC","Display and programmatic","CTV and OTT","DOOH","Direct print"],image:"work/suave-tv-commercial.jpg",alt:"Suave TV commercial"},{n:"IV",name:"Social & email",line:"Keep the conversation going.",body:"Social content and strategy, influencer and creator programs, and email that welcomes, retargets and brings customers back.",items:["Social content and strategy","Influencer and creator programs","Email and retargeting","Reporting"],image:"work/suave-social.jpg",alt:"Suave social media content"}]},sites:{eyebrow:"Sites we\u2019ve built",title:"Live and selling.",slugs:["tumble","elvae","suave","nuwave","mattress-lab"],moreLabel:"Also built",more:["Sherwood Bedding","Encore Beds","Encore Exclusive","Big Mattress Outlet","5 Little Monkeys","Capital Bedding","Sandman Bedding","MD Mattress","Texas Pocket Springs"]},proof:[["14+","industry websites built"],["200+","bedding companies served"],["8","advertising channels"],["2025","Best Marketing Partner"]],work:{eyebrow:"Digital work",title:"Campaigns and launches.",slugs:["suave","tumble","nuwave","slumbercool"]},faqTitle:"Questions about digital.",faq:[["Do you build on a specific platform?","We recommend the platform that fits your business, including Wix, Shopify and WordPress, and build so your team can update it."],["Can you take over our existing ads?","Yes. We start with an audit of what\u2019s running, keep what works and rebuild what doesn\u2019t."],["Do you handle marketplace listings?","Yes. We write and design listings for third-party marketplaces and keep them consistent with your site."],["How do you report results?","One report across channels, tied to the numbers you care about: leads, store visits and sales."]],cta:{title:"Ready for more from digital?",body:"Tell us what you\u2019re running today and what you want it to do.",primary:{label:"Talk digital",href:"/contact?model=retainer"},secondary:{label:"All services",href:"/services"}}}}};var xe={seo:{title:"Bedhead Marketing | Mattress & Bedding Industry Marketing Agency",description:"Bedhead is a mattress expert-led growth agency for suppliers, manufacturers and retailers: product and brand development, 3D product imagery, websites, advertising and retail sales training."},hero:{eyebrow:"Mattress expert-led growth agency",title:"Waking up the bedding industry.",lede:"Product, brand, 3D, digital and sales training, built only for mattress and bedding companies.",primary:{label:"Start a project",href:"/contact"},secondary:{label:"See the work",href:"#work"},imageAlt:"A 3D-rendered Elva\xE9 mattress showroom designed by Bedhead",titleLines:["Waking up the","bedding industry."],video:{desktop:"hero-showroom-desktop.mp4",mobile:"hero-showroom-mobile.mp4"},poster:{desktop:"hero-showroom-poster-desktop.jpg",mobile:"hero-showroom-poster-mobile.jpg"}},brandLine:{words:["We","help","bedding","brands","grow!"],eyebrow:"Our work",link:{label:"See the work",href:"#work"},tiles:[{video:"reel/springair-copper-color.mp4",poster:"reel/springair-copper-color.jpg",alt:"Spring Air Copper mattress film: copper fibers woven into the sleep surface",label:"Spring Air Copper \xB7 Launch film",href:"#work",w:960,h:540,x:15,y:25,s:20,z:0,r:-2,m:1,mx:24,my:27,ms:44,full:"reel/full/springair-copper-color.mp4"},{video:"reel/suave-see-it-everywhere.mp4",poster:"reel/suave-see-it-everywhere.jpg",alt:"Suave \u201CSee it everywhere\u201D social video: a mom falls asleep on a Suave mattress",label:"Suave \xB7 Social campaign",href:"/case-studies/suave",w:540,h:960,x:86,y:27,s:9.5,z:0,r:2,m:1,mx:80,my:27,ms:24,full:"reel/full/suave-see-it-everywhere.mp4"},{video:"reel/inteligrid-layers.mp4",poster:"reel/inteligrid-layers.jpg",alt:"IntelliGrid mattress 3D animation exploding into its comfort layers",label:"IntelliGrid \xB7 3D features animation",href:"#work",w:960,h:540,x:84,y:75,s:21,z:0,r:1.5,m:1,mx:74,my:80,ms:46,full:"reel/full/inteligrid-layers.mp4"},{video:"reel/tumble-pillow.mp4",poster:"reel/tumble-pillow.jpg",alt:"Tumble pillow explainer: six chambers from soft to firm",label:"Tumble \xB7 Pillow explainer",href:"#work",w:960,h:540,x:15,y:76,s:19,z:0,r:1.5,m:1,mx:26,my:81,ms:44,full:"reel/full/tumble-pillow.mp4"},{video:"reel/performasleep-topper.mp4",poster:"reel/performasleep-topper.jpg",alt:"PerformaSleep mattress topper video: a hand pressing the cool-to-the-touch surface",label:"PerformaSleep \xB7 Topper video",href:"#work",w:960,h:540,x:36,y:89,s:12,z:0,r:-2,full:"reel/full/performasleep-topper.mp4"},{video:"reel/springair-rest-easy.mp4",poster:"reel/springair-rest-easy.jpg",alt:"Spring Air Copper film: copper woven into the yarn, a woman sleeping soundly",label:"Spring Air Copper \xB7 Rest easy",href:"#work",w:960,h:540,x:64,y:89,s:13,z:0,r:2,full:"reel/full/springair-rest-easy.mp4"},{video:"reel/skechers-comfort-tech.mp4",poster:"reel/skechers-comfort-tech.jpg",alt:"Skechers comfort technology film: from running shoe cushioning to the mattress",label:"Skechers \xB7 Comfort technology film",href:"#work",w:960,h:540,x:51,y:30,s:19,z:2300,r:-3,m:1,mx:35,my:21,ms:56,full:"reel/full/skechers-comfort-tech.mp4"},{video:"reel/springair-natuverex.mp4",poster:"reel/springair-natuverex.jpg",alt:"Spring Air Copper film: NatuVerex copper threads and the finished mattress",label:"Spring Air Copper \xB7 NatuVerex",href:"#work",w:960,h:540,x:81,y:73,s:21,z:1950,r:3,m:1,mx:65,my:79,ms:58,full:"reel/full/springair-natuverex.mp4"},{video:"reel/tumble-topper.mp4",poster:"reel/tumble-topper.jpg",alt:"Tumble topper ad: targeted support where it matters most",label:"Tumble \xB7 Topper ad",href:"#work",w:960,h:540,x:19,y:48,s:16,z:1650,r:-2,m:1,mx:16,my:51,ms:48,full:"reel/full/tumble-topper.mp4"},{video:"reel/springair-why-copper.mp4",poster:"reel/springair-why-copper.jpg",alt:"Spring Air Copper film: why copper, from raw ore to the bedroom",label:"Spring Air Copper \xB7 Why copper",href:"#work",w:960,h:540,x:81,y:32,s:17,z:1350,r:2.5,m:1,mx:72,my:25,ms:50,full:"reel/full/springair-why-copper.mp4"}],italic:[4],breaks:[2,4]},problem:{cliches:["Up to 60% off","Gel memory foam","Free pillows","We\u2019re sleep experts","Free delivery","Best price guaranteed","Ask about financing","365-day comfort guarantee"],statement:"Everyone sounds the same.",answer:"We help you prove you\u2019re not."},proof:{eyebrow:"Operators first",title:"By mattress people, for mattress people.",stats:[{value:200,suffix:"+",label:"years in the mattress business"},{value:4e4,suffix:"+",label:"sales associates trained"},{value:200,suffix:"+",label:"bedding companies served"},{value:2e3,suffix:"+",label:"retail locations of experience"}],teamLink:{label:"Meet the team",href:"/about"},line:"Our industry is different. Outsiders don\u2019t get it, and its nuances take decades to learn. Most agencies spend your budget learning on the job. We built Bedhead because we\u2019d already done the job.",titleLines:["By mattress people,","For mattress people."],done:{lead:"We\u2019ve",items:["made mattresses","created intellectual property for the industry","designed mattress brands","worked the showroom floor","merchandised billions of dollars of product","sourced components","walked factory floors","run the promotions","designed store layouts","built pricing strategies","built collections","optimized shipping","trained the salespeople"]}},journey:{eyebrow:"The product launch journey",title:"From first concept to the last conversation on the floor.",phases:[{n:"I",name:"Product",line:"Concept it, source it, price it, package it.",items:["Product concepting","Component sourcing","Prototyping","Pricing strategy","Package development"],image:"work/elvae-collection-lineup.jpg",alt:"Elva\xE9 mattress collection lineup"},{n:"II",name:"Assets",line:"Make what\u2019s inside impossible to miss.",items:["3D silhouettes & digibuns","3D environments","Animation & cinemagraphs","Spec & step-up cards","Pitch decks"],image:"work/elvae-lookbook-innerflex.jpg",alt:"Elva\xE9 InnerFlex Core 3D lookbook spread",fit:{mode:"contain",bg:"linear-gradient(#191719 50%, #2f2a2e 50%)"}},{n:"III",name:"Launch",line:"Take it to market, online and in-store.",items:["Websites & marketplaces","Advertising & CTV","SEO & email","POP & displays","Promo graphics"],image:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen"},{n:"IV",name:"Activation",line:"Make it sell through.",items:["Train the trainer","In-store demos","LMS build","Launch events","Sales process"],image:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit for the sales floor"}],link:{label:"Explore the journey",href:"/services/product-launch"}},work:{eyebrow:"Recent brands that",title:"Woke up with Bedhead.",items:[{slug:"slumbercool",client:"SlumberCool",type:"Brand transformation",line:"A dated identity rebuilt from the ground up, ready to compete online and on the floor.",image:"https://static.wixstatic.com/media/d12b1c_1638a42b24cf4aa9a5afe62cf37f5391~mv2.png",w:475,h:380},{slug:"tumble",client:"Tumble",type:"3D assets & campaign",line:"A bold performance bedding product finally gets a visual language to match.",image:"https://static.wixstatic.com/media/d12b1c_3c1ce3b8230d4223b503de30ce10ca89~mv2.jpg",w:2400,h:1452,live:{label:"View site",href:"https://www.tumblebedding.com/"}},{slug:"elvae",client:"Elva\xE9",type:"Luxury brand launch",line:"A Canadian luxury mattress brand, launched as the refined choice in sleep.",image:"work/elvae-lookbook-art-of-rest.jpg",w:6800,h:4536,live:{label:"View site",href:"https://www.elvaesleep.com/"}},{slug:"suave",client:"Suave",type:"Brand, web, TV & social",line:"Brand, website, TV and social for a mattress brand that speaks to its customers in English and Spanish.",image:"work/suave-pattern.jpg",w:1800,h:1012,live:{label:"View site",href:"https://www.suavemattress.com/"}},{slug:"nuwave",client:"N\xFCWave",type:"Supplier launch",line:"A natural latex supplier introduced to North America as the category authority.",image:"https://static.wixstatic.com/media/d12b1c_a7b571b4c575465a962d18e7d20aca4f~mv2.jpg",w:1122,h:1403,live:{label:"View site",href:"https://www.nuwavelatex.com/"}},{slug:"qube",client:"Qube",type:"Manufacturer startup",line:"Patented GelShell\u2122 technology translated into bold, retail-ready storytelling.",image:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg",w:3200,h:1800},{slug:"mattress-lab",client:"Mattress Lab",type:"Retail rebrand",line:"Moon Tree Sleep renamed, rebuilt and relaunched, and the growth that followed.",image:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png",w:2500,h:1552,live:{label:"View site",href:"https://www.shopmattresslab.com/"}}],link:{label:"All case studies",href:"/case-studies"}},upClose:{eyebrow:"Bedhead helps you show",title:"Why your brand matters.",line:"We know which details sell a mattress. Then we make them impossible to miss.",lineBreakBefore:"Then we",lineAccent:"impossible to miss.",client:"Suave \xB7 3D film, art direction and brand design",video:"suave-up-close.mp4",poster:"suave-up-close.jpg",alt:"3D film of a Suave mattress being made: cut, shaped, layered, branded, stitched and finished",chapters:[{t:0,label:"Cut"},{t:.45,label:"Shaped"},{t:3.5,label:"Layered"},{t:5.1,label:"Branded"},{t:7.2,label:"Stitched"},{t:8.6,label:"Finished"},{t:10.2,label:"Felt"}],link:{label:"Let Bedhead tell it!",href:"/contact"},ask:"Is your brand story being told properly?"},studio:{eyebrow:"3D & photo studio",title:"Every asset your product needs.",line:"Product visuals maximize impact on every channel: the website, the sales floor, the trade show and the feed.",link:{label:"Learn more here",href:"/services/3d-studio"},items:[{label:"Technical visualization",caption:"Technical visuals",type:"img",src:"https://static.wixstatic.com/media/d12b1c_31041670ccaa40f091a625cb7a44bdeb~mv2.jpg",fit:"contain",bg:"#ffffff",alt:"Technical cut-away of a mattress showing every layer",line:"Cutaways that show every layer and why it\u2019s there.",group:0},{label:"Silhouettes",caption:"Clean silhouettes",type:"img",src:"https://static.wixstatic.com/media/d12b1c_e339a7b21b0347a0a928c2814db744be~mv2.jpg",alt:"Bodipedic mattress silhouette render",line:"Clean product shots for every listing and line sheet.",group:0},{label:"Digibuns",caption:"High-impact digibuns",type:"img",src:"https://static.wixstatic.com/media/d12b1c_d52350b9931a4a1abb322ff1ae43b7da~mv2.png",fit:"contain",bg:"#000000",alt:"Digibun: a mattress peeled open layer by layer",line:"The layer stack, rendered for the feed and the floor.",group:0},{label:"Room scenes",caption:"CGI room scenes",type:"img",src:"https://static.wixstatic.com/media/d12b1c_4a4385b36de248b880195760b5df6544~mv2.jpg",alt:"CGI bedroom scene with a Purple mattress",line:"CGI bedrooms, styled for the shopper you\u2019re after.",group:1},{label:"Environmentals",caption:"Environmentals",type:"img",src:"https://static.wixstatic.com/media/d12b1c_6db3a5c9120b4b56a76b8e37c5592212~mv2.jpg",alt:"A mattress rendered in a mountain meadow",line:"Your bed anywhere: a meadow, a beach, a mood.",group:1},{label:"Interactive 3D",hint:"Spin the room",caption:"360\xB0 dollhouse view: drag to spin",type:"spin",src:"https://becausemarketing.sirv.com/Hotspots/Snooze/Longer%20Spin/Snooze_14s_202509100606_epfsl/Snooze%20Dollhouse.spin",alt:"Interactive 360\xB0 dollhouse view of a bedroom",line:"A room the shopper can spin and explore.",group:1},{label:"Motion graphics",caption:"Dynamic motion",type:"video",src:"https://video.wixstatic.com/video/d12b1c_6af0ad2a9bac4933aa29602699418f7a/1080p/mp4/file.mp4",alt:"Motion graphics for a mattress product",line:"Features explained in seconds, in motion.",group:2},{label:"Cinemagraphs",caption:"Immersive loops",type:"video",src:"https://video.wixstatic.com/video/d12b1c_5391d69ab45a4ef798ea7bca8893dbdc/720p/mp4/file.mp4",alt:"Cinemagraph loop of a bedroom scene",line:"Still images with one living detail, made to loop.",group:2},{label:"Video production",caption:"High-end production",type:"video",src:"https://video.wixstatic.com/video/d12b1c_657c298d23844ca0aaedabfe8f3d15fd/720p/mp4/file.mp4",alt:"Produced mattress video",line:"Brand films and spots, from script to final cut.",group:2},{label:"Packaging",caption:"Premium packaging",type:"img",src:"https://static.wixstatic.com/media/d12b1c_adf9b8c1e9054d6198c5259689a90f71~mv2.png",fit:"contain",bg:"#121215",alt:"Nectar cooling pillow packaging design",line:"Boxes and bags that sell from the shelf.",group:3},{label:"Promotional materials",caption:"Promotional content",type:"video",src:"https://video.wixstatic.com/video/d12b1c_eddbf01279b44dfca45e8de239fc7daf/720p/mp4/file.mp4",alt:"Kingsdown promotional unboxing video",line:"Unboxings, launches and promo content.",group:3},{label:"Specification cards",caption:"Technical spec cards",type:"img",src:"https://static.wixstatic.com/media/d12b1c_ad4e129e3f1e4429a172f2448a99703f~mv2.png",fit:"contain",bg:"#0b0b0c",alt:"Mattress specification cards for three models",line:"The specs, clear enough to sell from.",group:3}],groups:["Show what\u2019s inside","Set the scene","Make it move","Help it sell"],_note:'Grouped index (index.js setupStudio): items run in group order; each has a one-line "line" (drafts for owner review) and its group index.'},how:{eyebrow:"How we work",title:"Three ways to work with us.",line:"Every engagement is run by people who\u2019ve worked inside the industry. Pick the shape that fits.",models:[{id:"project",name:"Project",line:"Defined scope, clear deliverables.",desc:"Ideal for brand launches, campaigns and asset packages.",features:["Defined timeline and budget","A dedicated project team","Full creative ownership"],cta:{label:"Plan a project",href:"/contact?model=project"}},{id:"retainer",name:"Retainer",popular:"Most popular",line:"An ongoing partnership for steady growth.",desc:"Monthly strategy, content and performance, from a team that already knows your brand.",features:["A monthly allocation of hours","Priority scheduling","Strategic reporting"],cta:{label:"Talk about a retainer",href:"/contact?model=retainer"}},{id:"consulting",name:"Consulting",line:"Expert guidance when you need direction.",desc:"For internal teams that need a plan, and investors sizing up a company or category.",features:["Strategic workshops","Market analysis","An actionable roadmap"],cta:{label:"Book a consultation",href:"/contact?model=consulting"}}]},trust:{eyebrow:"Trusted across the category",title:"Suppliers. Manufacturers. Retailers.",award:{year:"2025",name:"Best Marketing Partner",by:"Voted by the 3,300+ members of the Mattress Industry Network",video:"award-2025.mp4",poster:"award-2025.jpg",alt:"The 2025 Best Marketing Partner plaque from the Mattress Industry Network, presented to Bedhead"},logos:[["Tempur-Pedic","d12b1c_b941970c72ef4133975e6577df55005e"],["Purple","d12b1c_eb48e1a0d0a849be88ffb10960482e98"],["Serta","d12b1c_ab7c26f139ab4f51822369850196b6c5"],["Stearns & Foster","d12b1c_d6dd8ddf2b47483895ffdacb6350e237"],["Kingsdown","d12b1c_04264464eb7f411c89e8deffb6a5537b"],["Spring Air","d12b1c_aa319e0bafa54aa5be5b420256d273cf"],["King Koil","d12b1c_a5feae2e3f22430a8661039c51072413"],["Corsicana","d12b1c_389bcacc42ab418a96a2644a4bb041a9"],["Restonic","d12b1c_fc18893b0164413c9c4f9224548668ec"],["Englander","d12b1c_afe28578575849bbbf6a8ae85eaa7728"],["Nectar","d12b1c_b5d3a02c34df47a2b2b547292ee5c0eb"],["Carpenter","d12b1c_86da0a64a7a14ba18201260de4e3f546"],["FXI","d12b1c_6500030daef345a7b75f448c61dc7c66"],["Hickory Springs","d12b1c_a7c3bb43eafd44679cdecca3fecb1fa6"],["Talalay Global","d12b1c_7aec1cf4f7f24c9f8855d5cf766f321f"],["Airweave","d12b1c_0bfffba612f34121a2ce50f327beff4c"],["Mattress Firm","d12b1c_511e06d7308e4ec5b227d2d552e06d97"],["City Furniture","d12b1c_8368f5089f4b490c90feb455b1aecbab"],["Ashley","d12b1c_1df9d72bd15c4f45987e61bf2072938a"],["Nebraska Furniture Mart","d12b1c_c276b910151744cead1d14630d4b37f8"],["Haverty\u2019s","d12b1c_41ce6c1af6be4958bb373d39d0853112"],["Bloomingdale\u2019s","d12b1c_b75c46aec61c4e8aa347d90ed1b9e43d"],["Sam\u2019s Club","d12b1c_95f9e4a1a0084e2e9c84e84288dc3295"],["Costco","d12b1c_59dc86a8a001496c9cf24b3395a6335a"],["Jerome\u2019s","d12b1c_8064e389e2af4943909b24ac440a05ea"],["Mattress Warehouse","d12b1c_4ddce3449510454d86ab6d1fb2f42ca9"],["Badcock Furniture","d12b1c_269b3b521c344f088833bda8aa61d995"],["Mathis Home","d12b1c_f5163d4ea4e14384b45f68789433a392"],["Sleep City","d12b1c_1ebf7379575a48d5a0c41adf9e6ddb5d"],["Bedzzz Express","d12b1c_554b4fa7b3b54e23981be34f04ad05a9"],["Sleepy\u2019s","d12b1c_01408414b94e4e989ddea0c088938a09"],["Diamond Mattress","d12b1c_903f524b4f804506aaab2c63201ede29"]],more:"and 60+ more brands across the category"},cta:{eyebrow:"Let\u2019s talk",title:"Ready to wake up your brand?",body:"Tell us what you\u2019re launching, fixing or growing, and we\u2019ll set up a conversation with the right people on our team.",actions:[{label:"Start a project",href:"/contact",kind:"primary"},{label:"Join the Bedhead Network",href:"https://www.bedheadnetwork.com",kind:"secondary",note:"Free for mattress industry professionals"},{label:"Follow Bedhead on LinkedIn",href:"https://www.linkedin.com/company/bedhead/",kind:"secondary"}]}};var ye=`/* Bedhead design system: shared base for every custom element.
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
`;var ve=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Bedhead"><title>Bedhead</title><path fill="currentColor" d="M362.89,235.12c.76,9.48,1.52,18.94,2.28,28.38-2.76-1.14-4.37-3.33-7.36-3.17,0-.29-15.63,76.05-33.25,104.91.02-25.4.05-50.8.07-76.2,0-6.24-3.46-10.21-8.61-12.2-55.44-21.26-176.42-19.08-232.05.7-4.71,1.69-7.4,6.14-7.39,11.54.03,25.8.07,51.61.1,77.42-20.17-12.46-32.17-97.31-32.17-96.99-.64-2.71-7.93-1.71-9.89-1.77,2.81-20.41,6.5-40.13,14.06-59.43-1.8.32-3.61.64-5.41.96.54-13.29,6.69-24.44,15.36-34.31-1.98-8.58,20.16-30.76,26.66-28.38-3.27-17.52-2.14-35.11,4.96-52.01,3.15,6.61,5.19,12.52,10.92,16.48,4.91-19.97,13.26-38.03,24.83-55.63,2.42,6.86,4.85,13.76,7.27,20.68,5.64-15.28,19.53-33.34,30.98-41.97.18,9.51-2.17,16.65-.27,24.73,11.8-14.2,24.75-25.75,40.6-33.84-.49,6.19-8.78,19.22-2.43,26.79,3.95,4.72,10.3,6.2,15.99,6.22,0-.05,13.74-34.9,15.95-24.12,3.04,14.76,18.13,22.56,28.69,32.65,19.13,18.19,39.1,26.7,54.64,40.37,11.42,10.04,20.69,22.87,23.45,37.74.67,3.64,1.95,3.78,3.82,6.2,6.32,8.17,9.42,17.98,13.11,27.29,6.42,16.17,8.52,32.26,7.24,49.49-.2,2.63-1.11,5.52-2.13,7.5ZM193.01,362.99v-36.8c0-6.68-5-12.16-11.11-12.25-26.46-.35-52.91-1.48-79.25-3.39-6.08-.43-11.05,4.42-11.05,10.84v47.09c-.06.68,67.63,6.98,90.31,6.5,6.11.13,11.11-5.31,11.11-11.99ZM298.11,310.5c-26.34,1.92-52.79,3.06-79.25,3.43-6.11.08-11.11,5.57-11.11,12.25,0,12.27,0,24.54,0,36.8,0,6.68,5,12.11,11.11,11.98,30.17-.64,60.31-2.84,90.3-6.57v-47.06c0-6.41-4.97-11.26-11.05-10.82Z"/></svg>
`;var o=(e="")=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),He=e=>e.replace(/<title>.*?<\/title>/,"").replace('role="img" aria-label="Bedhead"','aria-hidden="true" focusable="false"');var re=(e="")=>He(ve).replace("<svg ",`<svg class="${e}" `),W='<svg class="bh-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function ke(e,d,c,b="fill"){if(!/static\.wixstatic\.com\/media\//.test(e))return e;let m=e.split("/").pop().replace(/~mv2/,"");return`${e}/v1/${b}/w_${Math.round(d)},h_${Math.round(c)},al_c,q_85,usm_0.66_1.00_0.01,enc_auto/${m}`}function Ge(e,d,c,b="fill"){return[1,1.5,2].map(m=>`${ke(e,d*m,c*m,b)} ${Math.round(d*m)}w`).join(", ")}var Ne=()=>typeof window!="undefined"&&window.BH_MEDIA_BASE||"",Se=e=>/static\.wixstatic\.com\/media\//.test(e);function Ye(e,d,c,b="fill"){return Se(e)?ke(e,d,c,b):/^(https?:)?\//.test(e)?e:Ze(Ne(),e)}function ie({src:e,alt:d="",w:c,h:b,sizes:m="100vw",cls:r="",mode:g="fill",eager:j=!1,lazy:u=!0,pos:n=""}){let t=Se(e)?` srcset="${o(Ge(e,c,b,g))}" sizes="${m}"`:"",l=n?` style="object-position:${o(n)}"`:"";return`<img class="${r}" src="${o(Ye(e,c,b,g))}"${t} width="${c}" height="${b}" alt="${o(d)}"${l} ${j?'fetchpriority="high"':u?'loading="lazy"':""} decoding="async">`}var Ue=[["IvyPresto Display",300,"normal","ivypresto-display-300.woff2"],["IvyPresto Display",400,"normal","ivypresto-display-400.woff2"],["IvyPresto Display",400,"italic","ivypresto-display-400-italic.woff2"],["IvyPresto Display",600,"normal","ivypresto-display-600.woff2"],["IvyPresto Display",600,"italic","ivypresto-display-600-italic.woff2"],["Museo Sans",300,"normal","museo-sans-300.woff2"],["Museo Sans",300,"italic","museo-sans-300-italic.woff2"],["Museo Sans",500,"normal","museo-sans-500.woff2"],["Museo Sans",700,"normal","museo-sans-700.woff2"]];function $e(e){if(typeof document!="undefined"){if(!document.getElementById("bh-base")){let d=document.createElement("style");d.id="bh-base",d.textContent=ye,document.head.appendChild(d)}if(e&&!document.getElementById("bh-fonts")){let d=e.endsWith("/")?e:e+"/",c=document.createElement("style");c.id="bh-fonts",c.textContent=Ue.map(([b,m,r,g])=>`@font-face{font-family:"${b}";src:url("${d}${g}") format("woff2");font-weight:${m};font-style:${r};font-display:swap}`).join(`
`),document.head.appendChild(c)}}}function ee(e,d){if(typeof document=="undefined"||document.getElementById(e))return;let c=document.createElement("style");c.id=e,c.textContent=d,document.head.appendChild(c)}var je=e=>e.getAttribute("font-base")||typeof window!="undefined"&&window.BH_FONT_BASE||"",Me=e=>e.getAttribute("media-base")||typeof window!="undefined"&&window.BH_MEDIA_BASE||"",Ze=(e,d)=>/^https?:\/\//.test(d)?d:(e?e.replace(/\/?$/,"/"):"")+d,se=()=>typeof window!="undefined"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;var Pe=(e,[d,c,b,m],r)=>`${e}/v1/crop/x_${d},y_${c},w_${b},h_${m}/fill/w_${r},h_${Math.round(r*m/b)},al_c,q_85,enc_auto/${e.split("/").pop().replace(/~mv2/,"")}`,Te=(e,d)=>{let c=t=>{let[l,w,x]=t.box;return{x:l,y:w,w:x,h:x*t.crop[3]/t.crop[2]}},b=Object.fromEntries(e.tiles.map(t=>[t.key,c(t)])),m=t=>Math.round(t*10)/10,r=(t,l)=>{if(t[0]!=="hub"){let $=b[t[0]];return[$.x+$.w*t[1],$.y+$.h*t[2]]}let w=l[0]-e.hub.x,x=l[1]-e.hub.y,k=Math.hypot(w,x)||1,f=e.hub.size*.42;return[e.hub.x+w/k*f,e.hub.y+x/k*f]},g=(t,l,w=0)=>{let x=t[0]==="hub"?r(t,r(l,[e.hub.x,e.hub.y])):r(t),k=l[0]==="hub"?r(l,x):r(l),f=k[0]-x[0],$=k[1]-x[1],F=Math.hypot(f,$)||1,D=-$/F,P=f/F,q=[x[0]+f/3+D*w,x[1]+$/3+P*w],M=[x[0]+2*f/3+D*w,x[1]+2*$/3+P*w];return`M ${m(x[0])} ${m(x[1])} C ${m(q[0])} ${m(q[1])} ${m(M[0])} ${m(M[1])} ${m(k[0])} ${m(k[1])}`};e.routes.forEach(t=>{t.d=g(t.a,t.b,t.bend)});let j=e.tiles.filter(t=>!e.routes.some(l=>l.a[0]==="hub"&&l.b[0]===t.key)),u=e.truck,n=e.truckLength||74;return`
  <!-- 5b \xB7 The ecosystem: the same story as the planets, told as a working industry. flow.js runs it. -->
  <section class="bhx-flow bh-dark" data-bh-theme="dark" aria-labelledby="bhx-flow-title">
    <div class="bh-wrap bhx-flow-head">
      <p class="bh-eyebrow">${o(e.eyebrow)}</p>
      <h2 class="bh-display bhx-flow-title" id="bhx-flow-title">${o(e.titleLines[0])} <span class="bh-italic">${o(e.titleLines[1])}</span></h2>
      <p class="bhx-flow-hint">${o(e.hint)}</p>
    </div>
    <div class="bhx-flow-view">
      <div class="bhx-flow-stage">
        <div class="bhx-flow-world">
          <svg class="bhx-flow-roads" viewBox="0 0 1600 900" aria-hidden="true" focusable="false">
            <defs><filter id="bhx-flow-glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter></defs>
            ${j.map(t=>{let l=g(["hub"],[t.key,.5,.55],0);return`<g class="bhx-flow-spoke" data-spoke="${t.key}"><path class="bhx-flow-spoke-line" d="${l}"/><path class="bhx-flow-spoke-dash" d="${l}"/></g>`}).join("")}
            ${e.routes.map(t=>`<g class="bhx-flow-road" data-route="${t.key}" data-from="${t.from}" data-to="${t.to}"><path class="bhx-flow-road-glow" d="${t.d}" filter="url(#bhx-flow-glow)"/><path class="bhx-flow-road-line" id="bhx-road-${t.key}" d="${t.d}"/><path class="bhx-flow-road-dash" d="${t.d}"/></g>`).join("")}
          </svg>
          ${e.tiles.map(t=>{let l=c(t);return`
          <button type="button" class="bhx-flow-tile" data-tile="${t.key}" aria-controls="bhx-flow-panel" style="left:${l.x}px;top:${l.y}px;width:${l.w}px;height:${Math.round(l.h)}px;z-index:${t.z}">
            <img src="${o(Pe(t.src,t.crop,900))}" alt="" width="${l.w}" height="${Math.round(l.h)}" loading="lazy" decoding="async">
            <span class="bhx-flow-label">${o(t.label)}</span>
          </button>`}).join("")}
          <button type="button" class="bhx-flow-hub" data-tile="hub" aria-controls="bhx-flow-panel" aria-label="Bedhead: how we connect it all" style="left:${e.hub.x-e.hub.size/2}px;top:${e.hub.y-e.hub.size/2}px;width:${e.hub.size}px;height:${e.hub.size}px">
            ${re("bhx-flow-hub-icon")}
          </button>
          ${e.routes.map(t=>`<button type="button" class="bhx-flow-roadbtn" data-route="${t.key}" aria-controls="bhx-flow-panel" aria-label="${o(t.title)}">${re("bhx-flow-roadbtn-icon")}</button>`).join("")}
          ${e.routes.filter(t=>t.truck).map(t=>`<img class="bhx-flow-truck" data-route="${t.key}" data-z="${t.truckZ}" style="z-index:${t.truckZ}" src="${o(Pe(u.src,u.crop,240))}" alt="" width="${n}" height="${Math.round(n*u.crop[3]/u.crop[2])}" decoding="async">`).join("")}
          <div class="bhx-flow-life" aria-hidden="true">
            <span class="bhx-ping" style="left:${e.life.cart[0]}px;top:${e.life.cart[1]}px"></span><span class="bhx-chip" style="left:${e.life.cart[0]}px;top:${e.life.cart[1]-38}px">+1 order</span>
          </div>
        </div>
      </div>
      <div class="bhx-flow-float" id="bhx-flow-panel" aria-live="polite">
        <div class="bhx-flow-card" data-card="hub" hidden><p class="bhx-eco-for">Bedhead</p><h3 class="bhx-eco-name">${o(e.hub.title)}</h3><p class="bhx-eco-promise">${o(e.hub.body)}</p><a class="bh-btn bh-btn--onDark bhx-eco-cta" href="${e.hub.href}">${o(e.hub.cta)} ${W}</a></div>
        ${e.tiles.map(t=>`<div class="bhx-flow-card" data-card="${t.key}" hidden><p class="bhx-eco-for">For ${o(t.label.toLowerCase())}</p><h3 class="bhx-eco-name">${o(t.label)}</h3><p class="bhx-eco-promise">${o(t.promise)}</p><ul class="bhx-eco-does">${t.does.map(l=>`<li>${o(l)}</li>`).join("")}</ul><a class="bh-btn bh-btn--onDark bhx-eco-cta" href="${t.href}">${o(t.cta)} ${W}</a></div>`).join("")}
        ${e.routes.map(t=>{let l=k=>k==="hub"?"Bedhead":e.tiles.find(f=>f.key===k).label,w=l(t.from),x=l(t.to);return`<div class="bhx-flow-card" data-card="r-${t.key}" hidden><p class="bhx-eco-for">${o(w)} \u2192 ${o(x)}</p><h3 class="bhx-eco-name">${o(t.title)}</h3><p class="bhx-eco-promise">${o(t.body)}</p><a class="bh-btn bh-btn--onDark bhx-eco-cta" href="${t.href}">${o(t.cta)} ${W}</a></div>`}).join("")}
      </div>
    </div>
  </section>
`};var Je=we.overview,Ke=e=>/^https?:/.test(e)?' target="_blank" rel="noopener"':"";function Ee(e=Je,{mediaBase:d=""}={}){let{hero:c,journeys:b,flow:m,caps:r,channels:g,cta:j}=e,u=xe.how;return`
<div class="bh bhs">
  <section class="bhs-hero bh-dark" data-bh-theme="dark" aria-labelledby="bhs-title">
    <div class="bh-wrap bhs-hero-inner">
      <p class="bh-eyebrow" data-bh-reveal>${o(c.eyebrow)}</p>
      <h1 class="bh-display bhs-title" id="bhs-title">${o(c.titleLines[0])} <span class="bh-italic">${o(c.titleLines[1])}</span></h1>
      <p class="bh-lede bhs-lede" data-bh-reveal>${o(c.lede)}</p>
    </div>
  </section>

  <section class="bhs-journeys bh-light" data-bh-theme="light" aria-labelledby="bhs-j-title">
    <div class="bh-wrap">
      <header class="bhs-head" data-bh-reveal><p class="bh-eyebrow">${o(b.eyebrow)}</p><h2 class="bh-h1" id="bhs-j-title">${o(b.title)}</h2></header>
      <div class="bhs-j-grid">
        ${b.items.map((n,t)=>`
        <a class="bhs-j" href="${n.href}" data-bh-reveal style="--d:${t*.12}s">
          <span class="bhs-j-media">${ie({src:n.img,alt:n.alt,w:900,h:640,sizes:"(max-width: 900px) 92vw, 46vw"})}</span>
          <span class="bhs-j-body">
            <span class="bhs-for">${o(n.for)}</span>
            <strong class="bhs-j-name">${o(n.name)}</strong>
            <span class="bhs-j-line">${o(n.line)}</span>
            <span class="bhs-j-steps">${n.steps.map((l,w)=>`<span><i>${["I","II","III","IV"][w]}</i>${o(l)}</span>`).join("")}</span>
            <span class="bhs-j-go">Explore the journey ${W}</span>
          </span>
        </a>`).join("")}
      </div>
    </div>
  </section>

  ${m?Te(m,d):""}

  <section class="bhs-caps bh-alt" data-bh-theme="light" aria-labelledby="bhs-c-title">
    <div class="bh-wrap">
      <header class="bhs-head" data-bh-reveal><p class="bh-eyebrow">${o(r.eyebrow)}</p><h2 class="bh-h1" id="bhs-c-title">${o(r.title)}</h2></header>
      <ul class="bhs-caps-grid">
        ${r.items.map((n,t)=>`
        <li data-bh-reveal style="--d:${t%3*.1}s">
          <a class="bhs-cap" href="${n.href}">
            <span class="bhs-cap-media"${n.contain?` style="background:${o(n.contain)}"`:""}>${ie({src:n.img,alt:n.alt,w:640,h:480,sizes:"(max-width: 600px) 92vw, 30vw",mode:n.contain?"fit":"fill",cls:n.contain?"is-contain":""})}</span>
            <strong>${o(n.name)}</strong>
            <span>${o(n.line)}</span>
            ${W}
          </a>
        </li>`).join("")}
      </ul>
    </div>
  </section>

  <section class="bhs-channels bh-dark" data-bh-theme="dark" aria-labelledby="bhs-ch-title">
    <div class="bh-wrap bhs-ch-grid">
      <header class="bhs-head" data-bh-reveal><p class="bh-eyebrow">${o(g.eyebrow)}</p><h2 class="bh-h1" id="bhs-ch-title">${o(g.title)}</h2></header>
      <ol class="bhs-ch-list">
        ${g.items.map(([n,t],l)=>`<li data-bh-reveal style="--d:${l%4*.06}s"><span class="bhs-n">${String(l+1).padStart(2,"0")}</span><strong>${o(n)}</strong><span>${o(t)}</span></li>`).join("")}
      </ol>
    </div>
  </section>

  <section class="bhs-how bh-light" data-bh-theme="light" aria-labelledby="bhs-how-title">
    <div class="bh-wrap">
      <header class="bhs-head bhs-head--center" data-bh-reveal><p class="bh-eyebrow">${o(u.eyebrow)}</p><h2 class="bh-h1" id="bhs-how-title">${o(u.title)}</h2><p class="bh-body">${o(u.line)}</p></header>
      <ul class="bhs-models">
        ${u.models.map((n,t)=>`
        <li class="bhs-model${n.popular?" is-popular":""}" data-bh-reveal style="--d:${t*.1}s">
          ${n.popular?`<span class="bhs-pop">${o(n.popular)}</span>`:""}
          <h3>${o(n.name)}</h3>
          <p class="bhs-model-line">${o(n.line)}</p>
          <p>${o(n.desc)}</p>
          <ul>${n.features.map(l=>`<li>${o(l)}</li>`).join("")}</ul>
          <a class="bh-btn ${n.popular?"bh-btn--primary":"bh-btn--ghost"}" href="${n.cta.href}">${o(n.cta.label)} ${W}</a>
        </li>`).join("")}
      </ul>
    </div>
  </section>

  ${Qe(j)}
</div>`}var Qe=e=>`
  <section class="bhs-cta bh-dark" data-bh-theme="dark" aria-labelledby="bhs-cta-title">
    <div class="bh-wrap bhs-cta-inner" data-bh-reveal>
      <h2 class="bh-display" id="bhs-cta-title">${o(e.title)}</h2>
      <p class="bh-lede">${o(e.body)}</p>
      <div class="bhs-cta-actions">
        <a class="bh-btn bh-btn--onDark" href="${e.primary.href}">${o(e.primary.label)} ${W}</a>
        <a class="bh-btn bh-btn--ghost" href="${e.secondary.href}"${Ke(e.secondary.href)}>${o(e.secondary.label)}</a>
      </div>
    </div>
  </section>`;var ze=`/* The ecosystem (flow.js). The world is 1600\xD7900 design px, centred and scaled to fit .bhx-flow-stage; everything
   inside it is positioned in design px. Trucks are 3D (truck3d.js) when WebGL is available, flat images otherwise. */
.bhx-flow { position: relative; box-sizing: border-box; height: 100vh; height: 100svh; min-height: 600px; display: flex; flex-direction: column; padding: calc(var(--bh-header-h) + clamp(4px, 1.2vh, 14px)) 0 clamp(8px, 1.5vh, 18px); overflow: hidden;
  background: radial-gradient(55% 60% at 55% 55%, rgba(244, 123, 177, .12), transparent 70%), radial-gradient(40% 40% at 0% 100%, rgba(182, 175, 192, .08), transparent 70%), var(--bh-aubergine); }
.bhx-flow-head { display: grid; gap: 10px; justify-items: center; text-align: center; }
.bhx-flow-head > * { margin: 0; }
.bhx-flow-title { font-size: clamp(1.9rem, .9rem + 2.6vw, 3.6rem); line-height: 1.04; color: var(--bh-vanilla); }
.bhx-flow-title .bh-italic { color: var(--bh-rose); }
.bhx-flow-hint { font-size: .78rem; letter-spacing: .16em; text-transform: uppercase; color: rgba(255, 251, 238, .55); }
.bhx-flow-view { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; margin-top: clamp(4px, 1vh, 12px); }
.bhx-flow-stage { position: relative; flex: 1; width: 100%; min-height: 0; overflow: hidden; }
.bhx-flow-world { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; transform-origin: 0 0; }

/* Roads */
.bhx-flow-roads { position: absolute; inset: 0; width: 1600px; height: 900px; overflow: visible; pointer-events: none; }
/* Lines from Bedhead out to each platform, with dots flowing outward from the hub. */
.bhx-flow-spoke-line { fill: none; stroke: rgba(244, 123, 177, .22); stroke-width: 1.5; transition: stroke .35s; }
.bhx-flow-spoke-dash { fill: none; stroke: rgba(255, 251, 238, .7); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 1 16; animation: bhx-flow-dash 1.8s linear infinite; }
.bhx-flow-spoke.is-on .bhx-flow-spoke-line { stroke: rgba(244, 123, 177, .7); }
.bhx-flow.is-picking .bhx-flow-spoke:not(.is-on) { opacity: .35; }
.bhx-flow-road { cursor: pointer; }
.bhx-flow-road-glow { fill: none; stroke: rgba(244, 123, 177, .22); stroke-width: 16; stroke-linecap: round; pointer-events: stroke; transition: stroke .35s; }
.bhx-flow-road-line { fill: none; stroke: rgba(244, 123, 177, .55); stroke-width: 3; stroke-linecap: round; transition: stroke .35s, stroke-width .35s; }
.bhx-flow-road-dash { fill: none; stroke: rgba(255, 251, 238, .85); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1 18; animation: bhx-flow-dash 1.6s linear infinite; }
@keyframes bhx-flow-dash { to { stroke-dashoffset: -19; } }
.bhx-flow-road.is-on .bhx-flow-road-line { stroke: var(--bh-rose); stroke-width: 4.5; }
.bhx-flow-road.is-on .bhx-flow-road-glow { stroke: rgba(244, 123, 177, .5); }
.bhx-flow.is-picking .bhx-flow-road:not(.is-on) { opacity: .35; }

/* Platforms */
.bhx-flow-tile { position: absolute; padding: 0; border: 0; background: none; cursor: pointer; transition: transform .45s var(--bh-ease), filter .45s var(--bh-ease), opacity .45s var(--bh-ease); filter: drop-shadow(0 18px 24px rgba(0, 0, 0, .35)); }
.bhx-flow-tile img, .bhx-flow-tile svg { display: block; width: 100%; height: 100%; }
.bhx-flow-tile:hover, .bhx-flow-tile.is-on, .bhx-flow-tile:focus-visible { transform: translateY(-8px); filter: drop-shadow(0 0 26px rgba(244, 123, 177, .55)) drop-shadow(0 24px 30px rgba(0, 0, 0, .4)); }
.bhx-flow.is-picking .bhx-flow-tile:not(.is-on):not(:hover), .bhx-flow.is-picking .bhx-flow-hub:not(.is-on):not(:hover) { opacity: .45; }
.bhx-flow-tile:focus-visible { outline: 3px solid var(--bh-vanilla); outline-offset: 6px; border-radius: 24px; }
.bhx-flow-label { position: absolute; left: 50%; top: -30px; translate: -50% 0; white-space: nowrap; font-family: var(--bh-display); font-weight: 600; font-size: 22px; color: var(--bh-vanilla); text-shadow: 0 2px 14px rgba(25, 8, 40, .9); pointer-events: none; }
.bhx-flow-tile[data-tile="manufacturers"] .bhx-flow-label { top: auto; bottom: -32px; }
.bhx-flow-tile[data-tile="retailers"] .bhx-flow-label, .bhx-flow-tile[data-tile="homes"] .bhx-flow-label { top: auto; bottom: -32px; }

/* The Bedhead hub */
.bhx-flow-hub { position: absolute; z-index: 5; display: grid; place-items: center; padding: 0; border: 0; border-radius: 50%; cursor: pointer;
  background: radial-gradient(circle at 42% 36%, rgba(255, 214, 232, .3), transparent 40%), radial-gradient(circle, rgba(244, 123, 177, .55), rgba(244, 123, 177, .16) 50%, transparent 72%);
  transition: transform .45s var(--bh-ease), opacity .45s; }
.bhx-flow-hub::before { content: ""; position: absolute; inset: -30%; border-radius: 50%; background: radial-gradient(circle, rgba(244, 123, 177, .22), transparent 62%); animation: bhx-eco-breathe 5s ease-in-out infinite; pointer-events: none; }
.bhx-flow-hub:hover, .bhx-flow-hub.is-on { transform: scale(1.06); }
.bhx-flow-hub:focus-visible { outline: 3px solid var(--bh-vanilla); outline-offset: 6px; }
.bhx-flow-hub-icon { position: relative; z-index: 1; width: 52%; height: auto; color: var(--bh-vanilla); fill: currentColor; filter: drop-shadow(0 0 18px rgba(244, 123, 177, .7)); }

/* Road dots (keyboard stops and touch targets) */
/* Road markers: a small white Bedhead on a soft rose glow, with the pulsing ring. */
.bhx-flow-roadbtn { position: absolute; z-index: 14; display: grid; place-items: center; width: 34px; height: 34px; margin: -17px 0 0 -17px; padding: 0; border: 0; border-radius: 50%; cursor: pointer;
  background: radial-gradient(circle, rgba(244, 123, 177, .55) 0 40%, rgba(244, 123, 177, .18) 62%, transparent 72%); transition: transform .3s var(--bh-ease); }
.bhx-flow-roadbtn::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; border: 2px solid rgba(244, 123, 177, .5); animation: bhx-flow-ping 2.4s ease-out infinite; pointer-events: none; }
.bhx-flow-roadbtn-icon { position: relative; width: 20px; height: auto; color: #fff; fill: currentColor; filter: drop-shadow(0 0 4px rgba(244, 123, 177, .9)); }
.bhx-flow-roadbtn:hover, .bhx-flow-roadbtn[aria-pressed="true"] { transform: scale(1.18); }
.bhx-flow-roadbtn[aria-pressed="true"] { background: radial-gradient(circle, rgba(244, 123, 177, .85) 0 42%, rgba(244, 123, 177, .3) 64%, transparent 74%); }
.bhx-flow-roadbtn:focus-visible { outline: 3px solid var(--bh-vanilla); outline-offset: 4px; }

/* Trucks */
.bhx-flow-truck { position: absolute; left: 0; top: 0; height: auto; pointer-events: none; will-change: transform; filter: drop-shadow(0 8px 8px rgba(0, 0, 0, .45)); transition: filter .35s; }
.bhx-flow-truck.is-on { filter: drop-shadow(0 0 12px rgba(244, 123, 177, .9)) drop-shadow(0 8px 8px rgba(0, 0, 0, .45)); }
.bhx-flow.is-picking .bhx-flow-truck:not(.is-on) { opacity: .5; }

/* Signs of life */
.bhx-flow-life { position: absolute; inset: 0; z-index: 14; pointer-events: none; }
.bhx-flow-life > * { position: absolute; }
.bhx-ping { width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: var(--bh-rose); box-shadow: 0 0 14px 4px rgba(244, 123, 177, .7); }
.bhx-ping::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; border: 2px solid var(--bh-rose); animation: bhx-flow-ping 2.2s ease-out infinite; }
@keyframes bhx-flow-ping { from { transform: scale(.6); opacity: 1; } to { transform: scale(3.2); opacity: 0; } }
.bhx-chip { padding: 4px 10px; border-radius: 999px; font: 600 15px var(--bh-body); white-space: nowrap; color: var(--bh-aubergine); background: var(--bh-vanilla); box-shadow: 0 6px 14px rgba(0, 0, 0, .3); animation: bhx-chip 4.4s ease-out infinite; opacity: 0; }
@keyframes bhx-chip { 0% { transform: translate(-50%, 0); opacity: 0; } 15% { opacity: 1; } 70% { opacity: 1; } 100% { transform: translate(-50%, -46px); opacity: 0; } }
/* The card: opens beside whatever is hovered or picked (flow.js places it); docked under the map on phones. */
.bhx-flow-float { position: absolute; left: 0; top: 0; z-index: 30; width: min(460px, calc(100% - 24px)); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .25s var(--bh-ease), visibility .25s; }
.bhx-flow-float.is-on { opacity: 1; visibility: visible; pointer-events: auto; }
/* A pointer from the card down to the item (or up, when the card has to open below it). */
.bhx-flow-float::after { content: ""; position: absolute; left: var(--ax, 50%); bottom: -7px; width: 14px; height: 14px; margin-left: -7px; background: #1f0c2e; transform: rotate(45deg); box-shadow: 1px 1px 0 rgba(255, 251, 238, .14); }
.bhx-flow-float.is-below::after { bottom: auto; top: -7px; box-shadow: -1px -1px 0 rgba(255, 251, 238, .14); }
/* Compact card: heading on the left with the button beside it, then the line and the chips across the full width. */
.bhx-flow-card { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 16px; row-gap: 4px; align-items: center; padding: 14px 18px 16px; border-radius: 16px; background: #1f0c2e; box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .14), 0 24px 50px -24px rgba(0, 0, 0, .75); animation: bhx-eco-in .3s var(--bh-ease); }
.bhx-flow-card[hidden] { display: none; }
.bhx-flow-card .bhx-eco-for { grid-column: 1; font-size: .66rem; }
.bhx-flow-card .bhx-eco-name { grid-column: 1; font-size: clamp(1.1rem, .95rem + .4vw, 1.35rem); }
.bhx-flow-card .bhx-eco-cta { grid-column: 2; grid-row: 1 / span 2; min-height: 36px; padding: .5em 1em; font-size: .8rem; }
.bhx-flow-card .bhx-eco-promise { grid-column: 1 / -1; margin-top: 4px; font-size: .86rem; line-height: 1.45; }
.bhx-flow-card .bhx-eco-does { grid-column: 1 / -1; margin: 4px 0 0; gap: 5px; }
.bhx-flow-card .bhx-eco-does li { padding: 3px 9px; font-size: .72rem; }

/* Paused off screen; still with reduced motion */
.bhx-flow.is-paused *, .bhx-flow.is-paused *::before, .bhx-flow.is-paused *::after { animation-play-state: paused !important; }
.bhx.is-static .bhx-flow-life, .bhx.is-static .bhx-flow-road-dash, .bhx.is-static .bhx-flow-spoke-dash { display: none; }
.bhx.is-static .bhx-flow-roadbtn::after, .bhx.is-static .bhx-flow-hub::before { animation: none; }

/* Phones: the map pans sideways (drag or swipe); the panel sits under it. */
@media (max-width: 760px) {
  .bhx-flow-view { overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
  .bhx-flow-view::-webkit-scrollbar { display: none; }
  .bhx-flow { height: auto; min-height: 100svh; }
  .bhx-flow-view { flex: none; }
  .bhx-flow-stage { flex: none; width: 760px; height: 428px; min-height: 0; }
  .bhx-flow-float::after { display: none; }
  .bhx-flow-float { position: sticky; left: 12px; width: calc(100vw - 24px); margin: 12px 0 0; transform: none !important; }
  .bhx-flow-float:not(.is-on) { display: none; }
  .bhx-flow-hint::after { content: " Swipe the map to explore."; }
}

/* 3D trucks: each truck is drawn into its own small canvas (truck3d.js), layered between the two platforms of its road
   (platform z by depth, truck z per road, set from home.json \u2192 flow). Once running, the flat trucks hide. */
.bhx-flow-truck3d { position: absolute; left: 0; top: 0; pointer-events: none; will-change: transform; }
.bhx-flow.has-3d .bhx-flow-truck { display: none; }
.bhx-flow.is-picking .bhx-flow-truck3d:not(.is-on) { opacity: .5; }
`;var Ce=`/* The planets: Who we serve as a small solar system (shared/planets.js). Used on About; Home loads it too for the
   card text styles and glow animations the ecosystem cards share (.bhx-eco-for/name/promise/does/cta, bhx-eco-in, bhx-eco-breathe). */
/* 5 \xB7 Who we serve: a pinned scene you fly through (shared/planets.js). The title is centred over the system in the
   system; the card follows the focused node.
   ecosystem.js places nodes with transforms and sets --fade (0..1) from their distance. */
.bhx-eco .bh-stage { isolation: isolate; touch-action: pan-y; user-select: none; -webkit-user-select: none;
  background: radial-gradient(55% 50% at 50% 62%, rgba(244, 123, 177, .12), transparent 70%), radial-gradient(40% 40% at 10% 90%, rgba(200, 209, 217, .06), transparent 70%), var(--bh-aubergine); }
.bhx-eco-stage.is-dragging { cursor: grabbing; }
.bhx-eco-space { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.bhx-eco-head { position: absolute; left: 50%; top: calc(var(--bh-header-h, 96px) + clamp(4px, 1.5vh, 20px)); width: min(1100px, calc(100% - 32px)); margin-left: max(-550px, calc(-50% + 16px)); z-index: 3000; text-align: center; display: grid; gap: 12px; justify-items: center; pointer-events: none; will-change: opacity, transform; }
.bhx-eco-head .bh-eyebrow { margin: 0; }
.bhx-eco-title { margin: 0; font-size: clamp(1.7rem, .8rem + 2.3vw, 3.3rem); line-height: 1.05; color: var(--bh-vanilla); white-space: nowrap; }
@media (max-width: 700px) { .bhx-eco-title { white-space: normal; } }
.bhx-eco-title .bh-italic { color: var(--bh-rose); }
.bhx-eco-line { margin: 0; max-width: 56ch; color: rgba(255, 251, 238, .78); }
/* The sun: Bedhead at the centre of it all, a glowing orb with a slow-breathing corona. */
.bhx-eco-sun { position: absolute; left: 0; top: 0; width: clamp(140px, 13vw, 200px); aspect-ratio: 1; display: grid; place-items: center; border-radius: 50%; pointer-events: none; opacity: var(--fade, 1);
  background: radial-gradient(circle at 42% 36%, rgba(255, 214, 232, .32), transparent 40%), radial-gradient(circle, rgba(244, 123, 177, .5), rgba(244, 123, 177, .16) 48%, rgba(244, 123, 177, .04) 64%, transparent 72%); }
.bhx-eco-sun::before { content: ""; position: absolute; inset: 14%; border-radius: 50%; box-shadow: 0 0 0 1px rgba(244, 123, 177, .45), 0 0 80px 18px rgba(244, 123, 177, .3), inset 0 0 40px rgba(244, 123, 177, .25); animation: bhx-eco-breathe 4.5s ease-in-out infinite; }
.bhx-eco-sun::after { content: ""; position: absolute; inset: -38%; border-radius: 50%; background: radial-gradient(circle, rgba(244, 123, 177, .16), transparent 62%); animation: bhx-eco-breathe 6s ease-in-out infinite reverse; }
@keyframes bhx-eco-breathe { 50% { transform: scale(1.08); opacity: .7; } }
.bhx-eco-sun-icon { position: relative; z-index: 1; width: 56%; height: auto; color: var(--bh-vanilla); fill: currentColor; filter: drop-shadow(0 0 22px rgba(244, 123, 177, .7)) drop-shadow(0 0 2px rgba(255, 251, 238, .6)); }
.bhx-sun-bubble { position: absolute; inset: 6%; border-radius: 50%; overflow: hidden; isolation: isolate;
  background: radial-gradient(circle closest-side, rgba(255, 251, 238, .02) 55%, rgba(255, 251, 238, .08) 85%, rgba(255, 251, 238, .16) 100%);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, .28), 0 0 30px 4px rgba(255, 255, 255, .08); }
.bhx-sun-bubble .bhx-bubble { background: radial-gradient(circle closest-side, transparent 76%, rgba(255, 255, 255, .12) 90%, rgba(255, 255, 255, .38) 100%); }
.bhx-eco-nodes { list-style: none; margin: 0; padding: 0; position: absolute; inset: 0; pointer-events: none; }
.bhx-eco-node { position: absolute; left: 0; top: 0; will-change: transform; opacity: var(--fade, 1); transition: filter .35s var(--bh-ease); }
.bhx-eco-moon.is-dim { opacity: calc(var(--fade, 1) * .3); }
.bhx-eco-planet.is-dim { opacity: calc(var(--fade, 1) * .6); }
.bhx-eco-node button { pointer-events: auto; position: relative; display: block; padding: 0; border: 0; background: none; color: var(--bh-vanilla); font: inherit; cursor: pointer; }
.bhx-eco-stage.is-dragging .bhx-eco-node button { cursor: grabbing; }
.bhx-eco-label { position: absolute; left: 50%; top: calc(100% + 8px); translate: -50% 0; font-size: .8rem; font-weight: 600; letter-spacing: .02em; white-space: nowrap; text-shadow: 0 1px 10px rgba(25, 8, 40, .9); }
/* Planets are soap bubbles. Clear in the middle, where the photo bulges slightly (a magnified copy fades out from the
   centre, like looking through a lens); soft on-palette colour (Rose Bloom, lilac, violet, white) drifting in uneven
   patches that strengthen toward the edge rather than a ring; a gentle rim light; and the SVG reflections
   (.bhx-bubble: crescents, window highlights, sparkles). Gradients use closest-side so 100% is the rim. */
.bhx-eco-disc { position: relative; display: block; width: clamp(72px, 6.8vw, 104px); aspect-ratio: 1; border-radius: 50%; overflow: hidden; isolation: isolate;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, .22), 0 0 24px 2px rgba(255, 255, 255, .1), 0 0 44px 8px rgba(244, 123, 177, .22); transition: box-shadow .3s var(--bh-ease); }
.bhx-eco-disc img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.bhx-eco-disc .bhx-bulge { z-index: 1; transform: scale(1.24); -webkit-mask: radial-gradient(circle closest-side, #000 30%, rgba(0, 0, 0, .6) 52%, transparent 74%); mask: radial-gradient(circle closest-side, #000 30%, rgba(0, 0, 0, .6) 52%, transparent 74%); }
/* The colour film: drifting patches, faint in the middle and fuller toward the rim. Two layers turn at different speeds. */
.bhx-eco-disc::before, .bhx-eco-disc::after, .bhx-sun-bubble::before, .bhx-sun-bubble::after { content: ""; position: absolute; inset: 0; z-index: 3; border-radius: 50%; pointer-events: none;
  -webkit-mask: radial-gradient(circle closest-side, transparent 28%, rgba(0, 0, 0, .35) 60%, rgba(0, 0, 0, .85) 88%, #000 100%); mask: radial-gradient(circle closest-side, transparent 28%, rgba(0, 0, 0, .35) 60%, rgba(0, 0, 0, .85) 88%, #000 100%); }
.bhx-eco-disc::before, .bhx-sun-bubble::before { opacity: .75;
  background:
    radial-gradient(48% 34% at 14% 68%, rgba(244, 123, 177, .75), transparent 72%),
    radial-gradient(40% 30% at 86% 30%, rgba(190, 150, 240, .7), transparent 72%),
    radial-gradient(34% 26% at 62% 92%, rgba(255, 251, 238, .55), transparent 72%),
    radial-gradient(30% 24% at 34% 8%, rgba(214, 186, 255, .55), transparent 72%);
  animation: bhx-bubble-swirl 18s linear infinite; }
.bhx-eco-disc::after, .bhx-sun-bubble::after { opacity: .5; mix-blend-mode: screen;
  background:
    radial-gradient(36% 26% at 80% 76%, rgba(244, 123, 177, .8), transparent 72%),
    radial-gradient(30% 22% at 22% 24%, rgba(255, 255, 255, .7), transparent 72%),
    radial-gradient(34% 24% at 50% 4%, rgba(182, 140, 230, .7), transparent 72%);
  animation: bhx-bubble-swirl 27s linear infinite reverse; }
@keyframes bhx-bubble-swirl { to { transform: rotate(360deg); } }
/* Rim light and a very light edge shade, under the reflections. */
.bhx-bubble { position: absolute; inset: 0; z-index: 4; width: 100%; height: 100%; border-radius: 50%; pointer-events: none;
  background:
    radial-gradient(circle closest-side, transparent 78%, rgba(255, 255, 255, .14) 90%, rgba(255, 255, 255, .42) 100%),
    radial-gradient(circle closest-side, transparent 62%, rgba(25, 8, 40, .16) 86%, rgba(25, 8, 40, .26) 100%); }
.bhx-eco-planet .bhx-eco-label { font-family: var(--bh-display); font-size: .9rem; }
.bhx-eco-planet button[aria-pressed="true"] .bhx-eco-disc, .bhx-eco-planet button:hover .bhx-eco-disc { box-shadow: 0 0 0 3px var(--bh-rose), 0 0 46px 10px rgba(244, 123, 177, .5); }
.bhx-eco-dot { display: block; width: 12px; height: 12px; border-radius: 50%; background: var(--bh-silver, #C8D1D9); box-shadow: 0 0 12px 2px rgba(200, 209, 217, .45); transition: background .3s, box-shadow .3s; }
.bhx-eco-moon .bhx-eco-label { font-size: .72rem; font-weight: 400; color: rgba(255, 251, 238, .82); }
.bhx-eco-moon.is-lit .bhx-eco-dot, .bhx-eco-moon button:hover .bhx-eco-dot { background: var(--bh-rose); box-shadow: 0 0 16px 4px rgba(244, 123, 177, .6); }
.bhx-eco-moon.is-lit .bhx-eco-label { color: var(--bh-vanilla); }
.bhx-eco-moon button[aria-pressed="true"] .bhx-eco-dot { background: var(--bh-vanilla); box-shadow: 0 0 0 3px var(--bh-rose), 0 0 20px 6px rgba(244, 123, 177, .6); }
.bhx-eco-node button:focus-visible { outline: none; }
.bhx-eco-node button:focus-visible .bhx-eco-disc, .bhx-eco-node button:focus-visible .bhx-eco-dot { outline: 3px solid var(--bh-vanilla); outline-offset: 4px; }
/* The card that follows the focused node. */
.bhx-eco-float { position: absolute; left: 0; top: 0; z-index: 3100; width: min(380px, calc(100% - 32px)); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .3s var(--bh-ease), visibility .3s; will-change: transform; }
.bhx-eco-float.is-on { opacity: 1; visibility: visible; pointer-events: auto; }
.bhx-eco-card { display: grid; gap: 10px; align-content: start; padding: clamp(18px, 1.8vw, 24px); border-radius: 20px; background: rgba(25, 8, 40, .72); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .14), 0 30px 60px -30px rgba(0, 0, 0, .6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); animation: bhx-eco-in .35s var(--bh-ease); }
.bhx-eco-card[hidden] { display: none; }
@keyframes bhx-eco-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.bhx-eco-for { margin: 0; font-family: var(--bh-body); font-weight: 500; font-size: .72rem; letter-spacing: .2em; text-transform: uppercase; color: var(--bh-rose); }
.bhx-eco-name { margin: 0; font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.35rem, 1.1rem + .7vw, 1.8rem); line-height: 1.1; color: var(--bh-vanilla); }
.bhx-eco-promise { margin: 0; font-size: .98rem; color: rgba(255, 251, 238, .84); }
.bhx-eco-does { list-style: none; margin: 2px 0 4px; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.bhx-eco-does li { padding: 6px 12px; border-radius: 999px; font-size: .8rem; color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .22); }
.bhx-eco-with { margin: 0; font-size: .85rem; color: rgba(255, 251, 238, .66); }
.bhx-eco-cta { justify-self: start; }
.bhx-eco-hint { position: absolute; left: 50%; bottom: clamp(18px, 3.5vh, 32px); translate: -50% 0; z-index: 3000; margin: 0; font-size: .7rem; letter-spacing: .16em; text-transform: uppercase; color: rgba(255, 251, 238, .55); white-space: nowrap; pointer-events: none; transition: opacity .4s; }
@media (max-width: 700px) {
  .bhx-eco-head { gap: 8px; }
  .bhx-eco-line { font-size: .95rem; }
  .bhx-eco-moon .bhx-eco-label { display: none; } /* too tight for labels; the card names the picked one */
  .bhx-eco-disc { width: 62px; }
  .bhx-eco-planet .bhx-eco-label { font-size: .78rem; }
  .bhx-eco-sun { width: 104px; }
  .bhx-eco-float { width: calc(100% - 24px); }
  .bhx-eco-card { gap: 8px; padding: 16px; }
  .bhx-eco-does { display: none; }
  .bhx-eco-hint { display: none; }
}
.bhx.is-static .bhx-eco .bh-stage { height: 100svh; min-height: 560px; }
.bhx.is-static .bhx-eco-sun::before, .bhx.is-static .bhx-eco-sun::after, .bhx.is-static .bhx-eco-disc::before, .bhx.is-static .bhx-eco-disc::after, .bhx.is-static .bhx-sun-bubble::before, .bhx.is-static .bhx-sun-bubble::after, .bhx.is-static .bhx-eco-card { animation: none; }
`;var tt="https://cdn.jsdelivr.net/npm/three@0.160.0/+esm",at="https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js/+esm";var ne=30*(Math.PI/180),Ie=45*(Math.PI/180),ot=86,Z=190,J=150,De=e=>import(e);function Be({host:e,zs:d,src:c,length:b=ot}){let m=d.length,r,g,j,u,n,t=[],l,w,x,k,f,$=1,F=1,D=1,P=!1,q=0,M=(async()=>{let[y,{GLTFLoader:S}]=await Promise.all([De(tt),De(at)]);if(P)throw new Error("destroyed");r=y,l=document.createElement("canvas"),g=new r.WebGLRenderer({canvas:l,alpha:!0,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!0}),g.outputColorSpace=r.SRGBColorSpace,g.shadowMap.enabled=!0,g.shadowMap.type=r.PCFSoftShadowMap,g.setClearColor(0,0),j=new r.Scene,u=new r.OrthographicCamera(-1600/2,1600/2,900/2,-900/2,1,6e3);let h=2e3;u.position.set(h*Math.cos(ne)*Math.sin(Ie),h*Math.sin(ne),h*Math.cos(ne)*Math.cos(Ie)),u.lookAt(0,0,0),u.updateMatrixWorld(),j.add(new r.HemisphereLight(16774392,3809092,1.35));let C=new r.DirectionalLight(16773606,1.6);C.position.set(-500,900,300),C.castShadow=!0,C.shadow.mapSize.set(2048,2048),Object.assign(C.shadow.camera,{left:-1200,right:1200,top:1200,bottom:-1200,near:10,far:4e3}),C.shadow.radius=4,j.add(C),n=new r.Mesh(new r.PlaneGeometry(6e3,6e3),new r.ShadowMaterial({opacity:.28})),n.rotation.x=-Math.PI/2,n.receiveShadow=!0,j.add(n);let v=await new S().loadAsync(c);if(P)throw new Error("destroyed");let L=v.scene,N=new r.Box3().setFromObject(L),E=N.getSize(new r.Vector3),V=N.getCenter(new r.Vector3);L.position.set(-V.x,-N.min.y,-V.z),L.traverse(T=>{T.isMesh&&(T.castShadow=!0,T.receiveShadow=!1,T.material.metalness=0,T.material.roughness=.55)});let H=b/Math.max(E.x,E.z);for(let T=0;T<m;T++){let R=new r.Group,Y=new r.Group,Q=L.clone(!0);Y.add(Q),R.add(Y),R.scale.setScalar(H),j.add(R);let I=document.createElement("canvas");I.className="bhx-flow-truck3d",I.setAttribute("aria-hidden","true"),I.style.width=`${Z}px`,I.style.height=`${J}px`,I.style.zIndex=String(d[T]),e.appendChild(I),t.push({yaw:R,body:Y,out:I,ctx:I.getContext("2d"),heading:null,lean:0,phase:T*1.7})}w=new r.Raycaster,x=new r.Vector2,k=new r.Vector3,f=new r.Vector3,U()})(),G=()=>new r.Plane(new r.Vector3(0,1,0),0),B=null,A=(y,S,h)=>(x.set(y/1600*2-1,-(S/900)*2+1),w.setFromCamera(x,u),w.ray.intersectPlane(B||(B=G()),h)),U=()=>{g&&($=Math.min(window.devicePixelRatio||1,2),D=$*Math.max(.5,F),g.setPixelRatio(D),g.setSize(Z,J,!1),t.forEach(y=>{y.out.width=Math.round(Z*D),y.out.height=Math.round(J*D)}))},K=(y,S)=>Math.atan2(Math.sin(S-y),Math.cos(S-y));return{ready:M,setPixelScale(y){F=y,U()},update(y,S){g&&(q+=S,u.clearViewOffset(),y.forEach((h,C)=>{let v=t[C];if(v){if(A(h.x,h.y,k),v.yaw.position.copy(k),Math.hypot(h.tx-h.x,h.ty-h.y)>.3){A(h.tx,h.ty,f);let L=Math.atan2(-(f.z-k.z),f.x-k.x);v.heading===null&&(v.heading=L);let E=K(v.heading,L)*Math.min(1,S*(h.moving?6:2.2));v.heading+=E,v.lean+=((h.moving?-E/Math.max(S,.001)*.02:0)-v.lean)*Math.min(1,S*5)}v.yaw.rotation.y=v.heading||0,v.body.rotation.x=Math.max(-.08,Math.min(.08,v.lean)),v.body.position.y=h.moving?Math.sin(q*14+v.phase)*.035:0,v.x0=Math.round(h.x-Z/2),v.y0=Math.round(h.y-J*.62)}}),t.forEach(h=>{h.yaw.visible=!1}),t.forEach(h=>{h.x0!==void 0&&(h.yaw.visible=!0,u.setViewOffset(1600,900,h.x0,h.y0,Z,J),g.render(j,u),h.ctx.clearRect(0,0,h.out.width,h.out.height),h.ctx.drawImage(l,0,0,h.out.width,h.out.height),h.out.style.transform=`translate(${h.x0}px, ${h.y0}px)`,h.yaw.visible=!1)}),u.clearViewOffset())},setOn(y,S){t[y]&&t[y].out.classList.toggle("is-on",S)},destroy(){P=!0,g&&(g.dispose(),g.forceContextLoss()),t.forEach(y=>y.out.remove())}}}var Ae=1600,le=900,rt=120,it=70,st=1.8,nt="https://becausemarketing.sirv.com/Bedhead/bedhead-delivery-truck.glb";function Le(e,{still:d=!1}={}){let c=e.querySelector(".bhx-flow-view"),b=e.querySelector(".bhx-flow-stage"),m=e.querySelector(".bhx-flow-world"),r=e.querySelector(".bhx-flow-float"),g=[...r.querySelectorAll(".bhx-flow-card")],j=[...e.querySelectorAll(".bhx-flow-tile, .bhx-flow-hub")],u=[...e.querySelectorAll(".bhx-flow-road")],n=[...e.querySelectorAll(".bhx-flow-roadbtn")],t=[...e.querySelectorAll(".bhx-flow-spoke")],l=()=>window.innerWidth<760;n.forEach(a=>{let s=e.querySelector(`#bhx-road-${a.dataset.route}`),i=s.getPointAtLength(s.getTotalLength()/2);a.style.left=`${i.x}px`,a.style.top=`${i.y}px`});let w=[...e.querySelectorAll(".bhx-flow-truck")].map((a,s)=>{let i=e.querySelector(`#bhx-road-${a.dataset.route}`);return{el:a,path:i,len:i.getTotalLength(),u:d?.5:s*.37%1,dir:s%2?-1:1,wait:0,moving:!1,flip:!1}}),x=a=>{let s=a.u*a.len,i=a.path.getPointAtLength(s),p=a.path.getPointAtLength(Math.min(a.len,Math.max(0,s+a.dir*6)));return{x:i.x,y:i.y,tx:p.x,ty:p.y,moving:a.moving}},k=(a,s)=>{Math.abs(s.tx-s.x)>.3&&(a.flip=s.tx<s.x);let i=a.el.width,p=a.el.height;a.el.style.transform=`translate(${(s.x-i/2).toFixed(1)}px, ${(s.y-p*.78).toFixed(1)}px) scaleX(${a.flip?-1:1})`},f=null,$=!1,F=!1,D=a=>{for(let i of w){if(i.wait>0){i.wait-=a,i.moving=!1;continue}let p=i.u*i.len,z=i.len-p,O=Math.min(p,z),_=rt*Math.max(.18,Math.min(1,O/it));i.u+=i.dir*_*a/i.len,i.moving=!0,(i.u>=1||i.u<=0)&&(i.u=Math.min(1,Math.max(0,i.u)),i.dir*=-1,i.wait=st,i.moving=!1)}let s=w.map(x);$?f.update(s,a):w.forEach((i,p)=>k(i,s[p]))},P=1,q=()=>{P=Math.min(b.clientWidth/Ae,b.clientHeight/le),m.style.transform=`translate(${((b.clientWidth-Ae*P)/2).toFixed(1)}px, ${((b.clientHeight-le*P)*.2-le*P*.04).toFixed(1)}px) scale(${P.toFixed(4)})`,f&&f.setPixelScale(P),M&&K(M.el)},M=null,G=!1,B=0,A=0,U=a=>{let s=a&&a.startsWith("r-")?a.slice(2):null,i=a&&!s?a:null;e.classList.toggle("is-picking",!!a),j.forEach(p=>{let z=p.dataset.tile,O=z===i||s&&u.some(_=>_.dataset.route===s&&(_.dataset.from===z||_.dataset.to===z));p.classList.toggle("is-on",!!O),p.setAttribute("aria-pressed",String(z===i))}),u.forEach(p=>p.classList.toggle("is-on",!!a&&(p.dataset.route===s||i&&(p.dataset.from===i||p.dataset.to===i)||i==="hub"))),n.forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.route===s))),w.forEach((p,z)=>{let O=u.find(_=>_.dataset.route===p.el.dataset.route).classList.contains("is-on");p.el.classList.toggle("is-on",O),f&&$&&f.setOn(z,O)}),t.forEach(p=>p.classList.toggle("is-on",i==="hub"||p.dataset.spoke===i))},K=a=>{if(l()){r.style.transform="";return}let s=c.getBoundingClientRect(),i=a.getBoundingClientRect(),p=e.getBoundingClientRect(),z=r.offsetWidth,O=r.offsetHeight,_=16,We=parseFloat(getComputedStyle(e).getPropertyValue("--bh-header-h"))||112,me=i.left-s.left+i.width/2,ge=Math.max(12,Math.min(s.width-z-12,me-z/2)),oe=i.top-s.top-O-_,ue=oe<p.top-s.top+We+6;ue&&(oe=i.bottom-s.top+_),r.classList.toggle("is-below",ue),r.style.setProperty("--ax",`${Math.max(22,Math.min(z-22,me-ge)).toFixed(0)}px`),r.style.transform=`translate(${ge.toFixed(0)}px, ${oe.toFixed(0)}px)`},y=(a,s)=>{clearTimeout(B),clearTimeout(A),M={key:a,el:s},g.forEach(i=>{i.hidden=i.dataset.card!==a}),r.classList.add("is-on"),U(a),K(s)},S=()=>{clearTimeout(B),clearTimeout(A),M=null,r.classList.remove("is-on"),U(null)},h=(a,s)=>{clearTimeout(B),M&&M.key!==a?(clearTimeout(A),A=setTimeout(()=>{G||y(a,s)},260)):M||y(a,s)},C=()=>{clearTimeout(A),clearTimeout(B),B=setTimeout(()=>{G||S()},450)},v=(a,s,i=a)=>{a.addEventListener("pointerenter",p=>{p.pointerType==="mouse"&&h(s,i)}),a.addEventListener("pointerleave",p=>{p.pointerType==="mouse"&&C()}),a.addEventListener("focus",()=>y(s,i)),a.addEventListener("click",()=>y(s,i))};j.forEach(a=>v(a,a.dataset.tile)),n.forEach(a=>v(a,`r-${a.dataset.route}`)),u.forEach(a=>v(a,`r-${a.dataset.route}`,n.find(s=>s.dataset.route===a.dataset.route))),r.addEventListener("pointerenter",()=>{G=!0,clearTimeout(B),clearTimeout(A)}),r.addEventListener("pointerleave",()=>{G=!1,C()});let L=a=>{M&&!a.target.closest(".bhx-flow-float, .bhx-flow-tile, .bhx-flow-hub, .bhx-flow-roadbtn, .bhx-flow-road")&&S()},N=a=>{if(a.key==="Escape"&&M){let s=M.el;S(),s.focus({preventScroll:!0})}};document.addEventListener("pointerdown",L),e.addEventListener("keydown",N);let E=0,V=0,H=!1,T=a=>{E=0;let s=Math.min(.05,V?(a-V)/1e3:0);V=a,D(d?0:s),H&&!d&&(E=requestAnimationFrame(T))},R=()=>{E||(V=0,E=requestAnimationFrame(T))},Y=!1,Q=!1,I=()=>{H=Y&&!Q,e.classList.toggle("is-paused",!H),H&&R()},he=e.parentElement&&e.parentElement.classList.contains("bhx-stack")?e.nextElementSibling:null,X=he?new IntersectionObserver(([a])=>{Q=a.isIntersecting&&a.boundingClientRect.top<=1,I()},{rootMargin:"0px 0px -99% 0px"}):null;X&&X.observe(he);let ce=new IntersectionObserver(([a])=>{Y=a.isIntersecting,I(),H&&(F||(F=!0,f=Be({host:m,zs:w.map(s=>+s.el.dataset.z||1),src:nt,length:w.length?w[0].el.width:void 0}),f.ready.then(()=>{$=!0,e.classList.add("has-3d"),f.setPixelScale(P),R()}).catch(()=>{f=null})),R())},{rootMargin:"25% 0px"});ce.observe(e);let te=0,ae=!1,pe=()=>{ae||(clearTimeout(te),te=setTimeout(()=>{let a=e.getBoundingClientRect().top;Math.abs(a)<2||Math.abs(a)>window.innerHeight*.3||(ae=!0,window.scrollTo({top:window.scrollY+a,behavior:d?"auto":"smooth"}),setTimeout(()=>{ae=!1},700))},160))};window.addEventListener("scroll",pe,{passive:!0});let be=new ResizeObserver(q);return be.observe(b),q(),D(0),{destroy(){ce.disconnect(),be.disconnect(),X&&X.disconnect(),E&&cancelAnimationFrame(E),clearTimeout(B),clearTimeout(A),document.removeEventListener("pointerdown",L),window.removeEventListener("scroll",pe),clearTimeout(te),f&&f.destroy()}}}function _e(e,{selector:d="[data-bh-reveal]"}={}){e.classList.add("is-motion");let c=[...e.querySelectorAll(d)],b=new IntersectionObserver(r=>{r.forEach(g=>{g.isIntersecting&&(g.target.classList.add("is-in"),b.unobserve(g.target))})},{rootMargin:"0px 0px -8% 0px"});c.forEach(r=>b.observe(r));let m=setTimeout(()=>c.forEach(r=>r.classList.add("is-in")),6e3);return()=>{b.disconnect(),clearTimeout(m)}}var de=class extends HTMLElement{connectedCallback(){if(this._ready)return;this._ready=!0,$e(je(this)),ee("bh-services-css",fe),ee("bh-planets-css",Ce),ee("bh-flow-css",ze),this.innerHTML=Ee(void 0,{mediaBase:Me(this)});let d=this.querySelector(".bhs");se()?d.classList.add("is-static"):this.offReveals=_e(d);let c=this.querySelector(".bhx-flow");c&&(this.flow=Le(c,{still:se()}))}disconnectedCallback(){this.offReveals&&this.offReveals(),this.flow&&this.flow.destroy()}};customElements.get("bh-services")||customElements.define("bh-services",de);})();
