/* Bedhead bh-about, generated from /elements/bh-about. Do not edit; run npm run build. */
(()=>{var We=`/* <bh-about>. Prefix .bha-. Tokens and type come from shared/base.css. */
.bha { overflow-x: clip; }
.bha section { position: relative; }
.bha-h2 { margin: 0; }
.bha-head { display: grid; gap: 12px; margin-bottom: clamp(40px, 6vw, 80px); }
.bha-head .bh-eyebrow { margin: 0; }
.bha-head--split { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); align-items: end; gap: clamp(20px, 4vw, 64px); }
.bha-n { font-family: var(--bh-display); font-weight: 400; font-size: .8em; letter-spacing: .08em; color: var(--bh-rose); }

/* 1 \xB7 Hero */
.bha-hero { padding: calc(var(--bh-header-h) + clamp(40px, 6vw, 80px)) 0 clamp(64px, 8vw, 112px); overflow: hidden;
  background: radial-gradient(60% 70% at 85% 30%, rgba(244, 123, 177, .16), transparent 70%), var(--bh-aubergine); }
.bha-hero-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); gap: clamp(32px, 5vw, 80px); align-items: center; }
.bha-hero-copy { display: grid; gap: clamp(18px, 2vw, 26px); }
.bha-title { margin: 0; font-size: clamp(2.6rem, 1.2rem + 4.4vw, 5.6rem); line-height: 1; }
.bha-title .bha-line { display: block; }
.bha-title .bh-italic { color: var(--bh-rose); }
.bha-lede { max-width: 46ch; color: rgba(255, 251, 238, .8); }
.bha-jumps { display: flex; flex-wrap: wrap; gap: 8px; }
.bha-jumps a { padding: 9px 16px; border-radius: 999px; font-size: .88rem; font-weight: 500; color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); transition: background .25s var(--bh-ease), color .25s var(--bh-ease); }
.bha-jumps a:hover { background: var(--bh-vanilla); color: var(--bh-aubergine); }
.bha-hero-photo { position: relative; margin: 0; }
.bha-hero-photo img { width: 100%; height: auto; aspect-ratio: 760 / 900; object-fit: cover; border-radius: 999px 999px 28px 28px; box-shadow: 0 50px 90px -50px rgba(0, 0, 0, .8); }
.bha-hero-photo::before { content: ""; position: absolute; inset: -14px -14px 14px 14px; border-radius: 999px 999px 28px 28px; box-shadow: inset 0 0 0 1px rgba(244, 123, 177, .55); pointer-events: none; }

/* 2 \xB7 Story */
.bha-story { padding: clamp(96px, 12vw, 160px) 0; }
.bha-story .bha-head { text-align: center; justify-items: center; }
.bha-timeline { position: relative; list-style: none; margin: 0 auto; padding: 0; max-width: 1040px; display: grid; gap: clamp(56px, 8vw, 104px); }
.bha-rail { position: absolute; left: calc(180px + 24px); top: 10px; bottom: 10px; width: 2px; background: rgba(25, 8, 40, .1); }
.bha-rail i { position: absolute; inset: 0; background: var(--bh-rose); transform-origin: top; transform: scaleY(0); }
.bha.is-static .bha-rail i { transform: none; }
.bha-chapter { position: relative; display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 48px; align-items: start; }
.bha-chapter::before { content: ""; position: absolute; left: calc(180px + 24px - 7px); top: 18px; width: 16px; height: 16px; border-radius: 50%; background: var(--bh-vanilla); box-shadow: inset 0 0 0 2px rgba(25, 8, 40, .2); transition: background .4s var(--bh-ease), box-shadow .4s var(--bh-ease); }
.bha-chapter.is-past::before, .bha.is-static .bha-chapter::before { background: var(--bh-rose); box-shadow: 0 0 0 6px rgba(244, 123, 177, .2); }
.bha-year { margin: 0; text-align: right; font-family: var(--bh-display); font-weight: 600; font-size: clamp(2rem, 1.2rem + 2.2vw, 3.4rem); line-height: 1; color: var(--bh-aubergine); transition: color .4s var(--bh-ease); }
.bha-chapter:not(.is-past) .bha-year { color: var(--bh-lilac); }
.bha.is-static .bha-year { color: var(--bh-aubergine); }
.bha-chapter-body { display: grid; gap: 14px; padding-left: 8px; }
.bha-chapter-title { margin: 0; font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.5rem, 1.2rem + 1vw, 2.2rem); line-height: 1.1; color: var(--bh-aubergine); }
.bha-chapter-title .bha-n { margin-right: 6px; }
.bha-paths { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.bha-path { display: grid; gap: 8px; align-content: start; padding: 22px; border-radius: 18px; background: #fff; box-shadow: 0 0 0 1px rgba(25, 8, 40, .07), 0 24px 50px -36px rgba(25, 8, 40, .4); color: var(--bh-graphite); }
.bha-path p { margin: 0; }
.bha-path-who { font-family: var(--bh-display); font-style: italic; font-size: 1.3rem; color: var(--bh-aubergine); }
.bha-chapter-photo { margin: 8px 0 0; }
.bha-chapter-photo img { width: 100%; max-width: 560px; height: auto; aspect-ratio: 880 / 560; object-fit: cover; border-radius: 18px; }
.bha-quote { margin: clamp(72px, 10vw, 128px) auto 0; max-width: 22ch; text-align: center; }
.bha-quote p { margin: 0; font-family: var(--bh-display); font-style: italic; font-size: clamp(2rem, 1.2rem + 2.6vw, 3.6rem); line-height: 1.1; color: var(--bh-aubergine); }
.bha-quote p::before, .bha-quote p::after { color: var(--bh-rose); }
.bha-quote p::before { content: "\u201C"; }
.bha-quote p::after { content: "\u201D"; }

/* 3 \xB7 Mission */
.bha-mission { padding: clamp(110px, 14vw, 200px) 0; background: radial-gradient(50% 60% at 15% 80%, rgba(244, 123, 177, .12), transparent 70%), var(--bh-aubergine); }
.bha-mission .bh-wrap { display: grid; gap: clamp(28px, 4vw, 48px); }
.bha-mission .bh-eyebrow { margin: 0; }
.bha-belief-title { margin: 0; }
.bha-belief-title .bha-line { display: block; }
.bha-belief-title .bh-italic { color: var(--bh-rose); padding-left: clamp(0px, 10vw, 180px); }
.bha-belief-body { margin-left: auto; max-width: 52ch; color: rgba(255, 251, 238, .8); }
.bha-mission-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: clamp(32px, 5vw, 80px); margin-top: clamp(40px, 6vw, 88px); padding-top: clamp(40px, 5vw, 64px); border-top: 1px solid rgba(255, 251, 238, .14); }
.bha-statement { margin: 12px 0 0; font-family: var(--bh-display); font-size: clamp(1.6rem, 1.1rem + 1.4vw, 2.5rem); line-height: 1.2; color: var(--bh-vanilla); }
.bha-pillars { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.bha-pillars li { display: grid; grid-template-columns: auto 1fr; column-gap: 18px; row-gap: 4px; padding: 20px 22px; border-radius: 18px; box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .14); }
.bha-pillars .bha-n { grid-row: span 2; padding-top: 6px; }
.bha-pillars h3 { margin: 0; font-family: var(--bh-display); font-weight: 600; font-size: 1.4rem; color: var(--bh-vanilla); }
.bha-pillars p { margin: 0; color: rgba(255, 251, 238, .75); }

/* 4 \xB7 Team */
.bha-team { padding: clamp(96px, 12vw, 160px) 0; }
.bha-team .bha-head .bh-body { margin: 0; }
.bha-person { display: grid; width: 100%; text-align: left; cursor: pointer; color: var(--bh-aubergine); }
.bha-person:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 6px; border-radius: 24px; }
.bha-portrait { position: relative; display: block; aspect-ratio: 1; border-radius: 50%; overflow: hidden;
  background: radial-gradient(circle at 50% 38%, var(--bh-blush), #ecd9e1 62%, #e4cad6); transition: transform .5s var(--bh-ease), box-shadow .5s var(--bh-ease); }
.bha-portrait img { width: 100%; height: 100%; object-fit: contain; object-position: bottom; transition: transform .6s var(--bh-ease); }
.bha-person:hover .bha-portrait { box-shadow: 0 0 0 3px var(--bh-rose), 0 30px 60px -30px rgba(25, 8, 40, .5); }
.bha-person:hover .bha-portrait img { transform: scale(1.04); }
.bha-leaders { list-style: none; margin: 0 0 clamp(48px, 6vw, 80px); padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(20px, 3vw, 40px); }
.bha-leader .bha-person { grid-template-columns: minmax(140px, 240px) minmax(0, 1fr); gap: clamp(18px, 2.4vw, 32px); align-items: center; padding: clamp(18px, 2vw, 28px); border-radius: 28px; background: var(--bh-vanilla); box-shadow: 0 0 0 1px rgba(25, 8, 40, .07), 0 30px 60px -44px rgba(25, 8, 40, .45); }
.bha-person-text { display: grid; gap: 6px; }
.bha-tag { font-family: var(--bh-body); font-weight: 500; font-size: .78rem; letter-spacing: .18em; text-transform: uppercase; color: var(--bh-mauve); }
.bha-name { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.6rem, 1.2rem + 1vw, 2.2rem); line-height: 1.05; }
.bha-role { font-size: .95rem; color: var(--bh-graphite); }
.bha-bio-short { margin-top: 6px; font-size: .98rem; line-height: 1.5; color: var(--bh-graphite); }
.bha-more { display: inline-flex; align-items: center; gap: .5em; margin-top: 8px; font-weight: 500; font-size: .92rem; border-bottom: 1px solid rgba(25, 8, 40, .2); justify-self: start; padding-bottom: 2px; transition: gap .3s var(--bh-ease); }
.bha-person:hover .bha-more { gap: .8em; }
.bha-crew { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 190px), 1fr)); gap: clamp(24px, 3vw, 40px) clamp(16px, 2vw, 28px); }
.bha-person--sm { justify-items: center; text-align: center; gap: 4px; }
.bha-person--sm .bha-portrait { width: 100%; margin-bottom: 12px; }
.bha-person--sm .bha-name { font-size: 1.25rem; }
.bha-person--sm .bha-role { font-size: .85rem; }
.bha-teamwide { margin: clamp(48px, 6vw, 72px) 0 0; text-align: center; font-family: var(--bh-display); font-style: italic; font-size: clamp(1.2rem, 1rem + .6vw, 1.6rem); color: var(--bh-aubergine); }
/* Bio dialog */
.bha-bio { padding: 16px; margin: 0; border: 0; background: transparent; width: 100%; height: 100%; max-width: none; max-height: none; color: var(--bh-aubergine); overscroll-behavior: contain; }
.bha-bio[open] { display: grid; place-items: center; }
.bha-bio::backdrop { background: rgba(25, 8, 40, .58); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.bha-bio-panel { position: relative; width: min(880px, 100%); max-height: calc(100svh - 32px); overflow: auto; padding: clamp(28px, 4vw, 52px); border-radius: 28px; background: var(--bh-vanilla); box-shadow: 0 50px 100px -40px rgba(0, 0, 0, .6); font-family: var(--bh-body); font-weight: 300; }
.bha-bio-close { position: absolute; top: 14px; right: 14px; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; background: rgba(25, 8, 40, .06); cursor: pointer; }
.bha-bio-close svg { width: 20px; height: 20px; }
.bha-bio-card { display: grid; grid-template-columns: minmax(0, 240px) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); align-items: start; }
.bha-bio-card[hidden] { display: none; }
.bha-bio-photo img { width: 100%; height: auto; aspect-ratio: 1; object-fit: contain; border-radius: 50%; background: radial-gradient(circle at 50% 38%, var(--bh-blush), #ecd9e1 62%, #e4cad6); }
.bha-bio-body { display: grid; gap: 10px; }
.bha-bio-body .bh-eyebrow { margin: 0; color: var(--bh-mauve); }
.bha-bio-name { margin: 0; font-family: var(--bh-display); font-weight: 600; font-size: clamp(2rem, 1.4rem + 2vw, 3rem); line-height: 1; }
.bha-bio-title { margin: 0; color: var(--bh-graphite); }
.bha-bio-text { margin: 8px 0 0; line-height: 1.55; color: var(--bh-graphite); max-width: 48ch; }
.bha-bio-creds { list-style: none; margin: 6px 0 0; padding: 14px 0 0; border-top: 1px solid rgba(25, 8, 40, .1); display: grid; gap: 8px; font-size: .95rem; }
.bha-bio-creds li { position: relative; padding-left: 18px; }
.bha-bio-creds li::before { content: ""; position: absolute; left: 0; top: .55em; width: 7px; height: 7px; border-radius: 50%; background: var(--bh-rose); }
.bha-bio-links { display: flex; flex-wrap: wrap; gap: 18px; margin: 10px 0 0; }
.bha-bio-links:empty { display: none; }
.bha-bio-nav { display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 28px; }
.bha-bio-nav button { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(25, 8, 40, .2); cursor: pointer; }
.bha-bio-nav svg { width: 18px; height: 18px; }
.bha-bio-count { font-size: .85rem; color: var(--bh-graphite); min-width: 4ch; text-align: center; }

/* 5 \xB7 Recognition */
.bha-rec { padding: clamp(96px, 12vw, 160px) 0; }
.bha-rec-grid { display: grid; grid-template-columns: minmax(0, .7fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 96px); align-items: center; }
.bha-award { margin: 0; max-width: 380px; justify-self: center; }
.bha-award-video { width: 100%; height: auto; aspect-ratio: 9 / 16; object-fit: cover; border-radius: 24px; background: #0d0612; box-shadow: 0 0 0 1px rgba(244, 123, 177, .3), 0 60px 100px -50px rgba(244, 123, 177, .45); }
.bha-rec-copy { display: grid; gap: 16px; }
.bha-rec-copy .bh-eyebrow { margin: 0; }
.bha-rec-stats { display: flex; gap: clamp(28px, 4vw, 56px); margin: 12px 0 0; }
.bha-rec-stats div { display: grid; gap: 2px; }
.bha-rec-stats dt { order: 2; font-size: .8rem; letter-spacing: .14em; text-transform: uppercase; color: rgba(255, 251, 238, .6); }
.bha-rec-stats dd { margin: 0; font-family: var(--bh-display); font-weight: 600; font-size: clamp(2.2rem, 1.6rem + 1.6vw, 3.4rem); line-height: 1; color: var(--bh-rose); }
.bha-logos-title { margin: clamp(80px, 10vw, 128px) 0 28px; text-align: center; }
.bha-logos { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 112px), 1fr)); gap: 6px; }
.bha-logos li { display: grid; place-items: center; background: var(--bh-aubergine); }
.bha-logos img { width: 100%; max-width: 128px; height: auto; aspect-ratio: 1; mix-blend-mode: screen; opacity: .78; filter: grayscale(1) contrast(1.15); transition: opacity .3s var(--bh-ease); }
.bha-logos img:hover { opacity: 1; }
.bha-logos-more { margin: 24px 0 0; text-align: center; font-size: .9rem; color: rgba(255, 251, 238, .6); }

/* 6 \xB7 On Air + Network */
.bha-air { padding: clamp(88px, 10vw, 140px) 0; }
.bha-air-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(20px, 3vw, 40px); align-items: stretch; }
.bha-air-card { display: grid; gap: 16px; align-content: center; justify-items: start; }
.bha-air-card .bh-eyebrow, .bha-air-card .bh-body { margin: 0; }
.bha-net { position: relative; display: grid; gap: 8px; align-content: end; min-height: 280px; padding: clamp(24px, 3vw, 40px); border-radius: 28px; overflow: hidden; color: var(--bh-vanilla);
  background: radial-gradient(80% 80% at 100% 0%, rgba(244, 123, 177, .5), transparent 60%), var(--bh-aubergine); transition: transform .4s var(--bh-ease); }
.bha-net:hover { transform: translateY(-4px); }
.bha-net-k { font-family: var(--bh-body); font-weight: 500; font-size: .8rem; letter-spacing: .2em; text-transform: uppercase; color: var(--bh-rose); }
.bha-net strong { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.6rem, 1.2rem + 1vw, 2.2rem); line-height: 1.1; }
.bha-net span:not(.bha-net-k) { color: rgba(255, 251, 238, .75); }
.bha-net .bh-arrow { position: absolute; top: clamp(24px, 3vw, 40px); right: clamp(24px, 3vw, 40px); width: 28px; height: 28px; }

/* 7 \xB7 CTA */
.bha-cta { padding: clamp(96px, 12vw, 160px) 0; text-align: center; }
.bha-cta-inner { display: grid; gap: 20px; justify-items: center; }
.bha-cta .bh-display { margin: 0; max-width: 16ch; }
.bha-cta .bh-lede { margin: 0; max-width: none; }
.bha-cta-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 8px; }

/* Motion: reveals, and the two title lines arriving from opposite sides. */
.bha.is-motion [data-bh-reveal] { opacity: 0; transform: translateY(28px); transition: opacity 1s var(--bh-ease), transform 1s var(--bh-ease); transition-delay: var(--d, 0s); }
.bha.is-motion [data-bh-reveal].is-in { opacity: 1; transform: none; }
.bha.is-motion .bha-line { opacity: 0; transform: translateX(-6%); transition: opacity 1.1s var(--bh-ease), transform 1.1s var(--bh-ease); }
.bha.is-motion .bha-line + .bha-line { transform: translateX(6%); transition-delay: .15s; }
.bha.is-motion .bha-line.is-in { opacity: 1; transform: none; }

@media (max-width: 900px) {
  .bha-hero-grid, .bha-head--split, .bha-mission-grid, .bha-rec-grid, .bha-air-grid, .bha-leaders { grid-template-columns: 1fr; }
  .bha-hero-photo { max-width: 420px; }
  .bha-rail { left: 7px; }
  .bha-chapter { grid-template-columns: 1fr; gap: 10px; padding-left: 36px; }
  .bha-chapter::before { left: 0; top: 8px; }
  .bha-year { text-align: left; }
  .bha-chapter-body { padding-left: 0; }
  .bha-award { max-width: 280px; }
}
@media (max-width: 600px) {
  .bha-paths { grid-template-columns: 1fr; }
  .bha-leader .bha-person { grid-template-columns: 1fr; justify-items: center; text-align: center; }
  .bha-leader .bha-portrait { width: 70%; }
  .bha-more { justify-self: center; }
  .bha-crew { grid-template-columns: 1fr 1fr; }
  .bha-bio-card { grid-template-columns: 1fr; }
  .bha-bio-photo { width: 55%; }
}
.bha-year.is-range { font-size: clamp(1.3rem, .9rem + 1.1vw, 2rem); white-space: nowrap; padding-top: .35em; }
/* Seven people wrap as 4 + 3, centred, instead of leaving one or two stragglers. */
.bha-crew { display: flex; flex-wrap: wrap; justify-content: center; }
.bha-crew > li { flex: 0 1 calc((100% - 3 * clamp(16px, 2vw, 28px)) / 4); max-width: 230px; }
@media (max-width: 600px) { .bha-crew > li { flex-basis: calc(50% - 8px); } }
`;var Ve=`/* The planets: Who we serve as a small solar system (shared/planets.js). Used on About; Home loads it too for the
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
`;var V=Math.PI*2,fe=1.5,va=.05,z=.3,B=(t,i,e)=>Math.max(i,Math.min(e,t)),Ge=7.5,Ye=.3;function Ue(t,{still:i=!1}={}){let e=t.querySelector(".bhx-eco-stage"),l=e.querySelector(".bhx-eco-space"),p=e.querySelector(".bhx-eco-sun"),m=e.querySelector(".bhx-eco-float"),y=e.querySelector(".bhx-eco-head"),v=e.querySelector(".bhx-eco-hint"),g=[...e.querySelectorAll(".bhx-eco-planet")],x=[...e.querySelectorAll(".bhx-eco-moon")],I=[...m.querySelectorAll(".bhx-eco-card")],h=l.getContext("2d"),we=Object.fromEntries(g.map((r,o)=>[r.dataset.key,o])),n=r=>r/g.length*V-Math.PI/2,f=g.map((r,o)=>({el:r,kind:"p",id:`p${o}`,x:Math.cos(n(o)),y:0,z:Math.sin(n(o)),links:[]})),D=x.map((r,o)=>{let b=r.dataset.links.split(" ").map(j=>we[j]),c=o/x.length*V-Math.PI/2+.27,w=(o%2?1:-1)*(.38+.5*(o*7%5/4)),$=Math.sqrt(Math.max(.2,fe*fe-w*w));return{el:r,kind:"m",id:`m${o}`,x:Math.cos(c)*$,y:w,z:Math.sin(c)*$,links:b}});D.forEach(r=>r.links.forEach(o=>f[o].links.push(r)));let G={el:p,kind:"s",id:"sun",x:0,y:0,z:0},pe=[...f,...D],la=Object.fromEntries(pe.map(r=>[r.id,r])),da=[...f.map((r,o)=>({a:G,b:r,phase:o/f.length,speed:.32})),...D.flatMap((r,o)=>r.links.map((b,c)=>({a:f[b],b:r,phase:(o*.37+c*.23)%1,speed:.22+(o+c)%4*.03})))],_e=11,Y=()=>(_e=_e*16807%2147483647)/2147483647,ha=Array.from({length:420},()=>{let r=Y()*2-1,o=Y()*V,b=2.4+Math.pow(Y(),.7)*14,c=Math.sqrt(1-r*r);return{x:b*c*Math.cos(o),y:b*r*.8,z:b*c*Math.sin(o),a:.3+Y()*.6,rose:Y()<.12,tw:Y()*V}}),ca=5*Math.cos(.58),pa=5*Math.sin(.58),ba={phi:n(0)-.35,rho:ca,h:pa,tphi:0,trho:0,th:0,ov:1},_=0,q=0,re=1,ie=1,xe=0,oe=!1,se=0,ve=0,R=0,U=null,ke=null,H=null,ne=!1,O=0,be=0,J=0,me=0,$e=!1,Se=0,T=0,Me=null,Ce=()=>{_=e.clientWidth,q=e.clientHeight,oe=_<700,re=Math.min(window.devicePixelRatio||1,2),l.width=Math.round(_*re),l.height=Math.round(q*re),ie=Math.min(_/(2*fe+(oe?.35:1.1)),q*(oe?.56:.62)/(2*fe*.8))*5},Le=r=>q*(.5+r.ov*(oe?.1:.07)),ma=r=>{let o=r.phi+se*r.ov,b=r.tphi+se*r.ov,c={x:r.rho*Math.cos(o),y:r.h+ve*r.ov,z:r.rho*Math.sin(o)},w={x:r.trho*Math.cos(b),y:r.th,z:r.trho*Math.sin(b)},$=w.x-c.x,j=w.y-c.y,S=w.z-c.z,he=Math.hypot($,j,S);$/=he,j/=he,S/=he,c.x+=$*T,c.y+=j*T,c.z+=S*T;let d=-S,s=$,u=Math.hypot(d,s);d/=u,s/=u;let k=-s*j,F=s*$-d*S,A=d*j,M=Le(r);return E=>{let C=E.x-c.x,K=E.y-c.y,Z=E.z-c.z,ce=C*d+Z*s,W=C*k+K*F+Z*A,L=C*$+K*j+Z*S;return{cx:ce,cy:W,z:L,x:xe+ce*ie/L,y:M-W*ie/L}}},ga=r=>{if(!r)return null;let o=new Set([r.id]);return r.kind==="p"?r.links.forEach(b=>o.add(b.id)):r.links.forEach(b=>o.add(f[b].id)),o},ua=r=>{I.forEach(o=>{o.hidden=o.dataset.card!==r}),pe.forEach(o=>o.el.firstElementChild.setAttribute("aria-pressed",String(o.id===r))),m.classList.toggle("is-on",!!r)},Pe,le=()=>{Me=ba,xe=_/2;let r=ma(Me),b=T>.15?null:U||H||ke,c=la[b]||null;b!==Pe&&(Pe=b,ua(b));let w=ga(c),$=B(T/1.4,0,1);y.style.opacity=String(1-$),y.style.transform=`translateY(${(-40*$).toFixed(1)}px)`,v.style.opacity=String(1-$),e.style.opacity=String(1-B((T-Ge+1.2)/1.2,0,1));let j=new Map;for(let d of[G,...pe]){let s=r(d);j.set(d,s);let u=d.el;if(s.z<z){u.style.visibility="hidden";continue}u.style.visibility="";let k=Math.min((d.kind==="m"?1.8:d.kind==="s"?2.4:2.6)*(1+T*1.5),5/s.z),F=B((s.z-2)/6,0,1),A=B((s.z-z)/(d.kind==="s"?1.8:.6),0,1);u.style.transform=`translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${k.toFixed(3)})`,u.style.zIndex=String(Math.round(2e3-s.z*100)),u.style.setProperty("--fade",((1-F*(d.kind==="m"?.6:.2))*A).toFixed(3)),d!==G&&(u.classList.toggle("is-dim",!!w&&!w.has(d.id)),u.classList.toggle("is-lit",!!w&&w.has(d.id)))}let S=null;if(c){let d=j.get(c),s=m.offsetWidth,u=m.offsetHeight,k=d.z>=z,F=c.kind==="p"?c.el.querySelector(".bhx-eco-disc").offsetWidth:14,A=k?F*.5*Math.min(c.kind==="m"?1.8:2.6,5/d.z):0,M,E;if(oe||!k)M=(_-s)/2,E=q-u-76;else{M=d.x+A+40,M+s>_-24&&(M=d.x-A-40-s),M=B(M,24,_-s-24),E=B(d.y-u/2,104,q-u-84);let C=M>d.x;S={x0:d.x+(C?A+6:-A-6),y0:d.y,x1:C?M:M+s,y1:B(d.y,E+28,E+u-28)}}m.style.transform=`translate3d(${M.toFixed(1)}px, ${E.toFixed(1)}px, 0)`}h.setTransform(re,0,0,re,0,0),h.clearRect(0,0,_,q);for(let d of ha){let s=r(d);if(s.z<z||s.x<-4||s.x>_+4||s.y<-4||s.y>q+4)continue;let u=i?1:.6+.4*Math.sin(Se*1.3+d.tw),k=d.a*u*B(1.4-s.z/14,.15,1),F=B(2.2/s.z,.4,2.2);h.fillStyle=d.rose?`rgba(244,123,177,${k})`:`rgba(255,251,238,${k})`,h.beginPath(),h.arc(s.x,s.y,F,0,V),h.fill()}h.lineCap="round";let he=Le(Me);for(let d of da){let s=j.get(d.a),u=j.get(d.b);if(s.z<z&&u.z<z)continue;if(s.z<z||u.z<z){let[L,je]=s.z<z?[u,s]:[s,u],Oe=(L.z-z)/(L.z-je.z),fa=L.cx+(je.cx-L.cx)*Oe,ya=L.cy+(je.cy-L.cy)*Oe,Ne={x:xe+fa*ie/z,y:he-ya*ie/z,z};s.z<z?s=Ne:u=Ne}let k=!!w&&(d.a===G?w.has(d.b.id):c===d.a||c===d.b),F=B(((s.z+u.z)/2-2)/6,0,1),A=d.a===G?.34:.16,M=k?.85:w?A*.4:A*(1-F*.55);if(h.strokeStyle=k||d.a===G?`rgba(244,123,177,${M})`:`rgba(200,209,217,${M})`,h.lineWidth=k?1.6:1,h.beginPath(),h.moveTo(s.x,s.y),h.lineTo(u.x,u.y),h.stroke(),i)continue;let E=(d.phase+Se*d.speed*(k?1.6:1))%1,C=s.x+(u.x-s.x)*E,K=s.y+(u.y-s.y)*E,Z=Math.sin(E*Math.PI)*(k?1:w?.3:.7),ce=(k?9:6)*B(4/((s.z+u.z)/2),.7,1.8),W=h.createRadialGradient(C,K,0,C,K,ce);W.addColorStop(0,`rgba(255,214,232,${Z})`),W.addColorStop(.35,`rgba(244,123,177,${Z*.7})`),W.addColorStop(1,"rgba(244,123,177,0)"),h.fillStyle=W,h.beginPath(),h.arc(C,K,ce,0,V),h.fill()}S&&(h.strokeStyle="rgba(244,123,177,.6)",h.lineWidth=1,h.setLineDash([2,5]),h.beginPath(),h.moveTo(S.x0,S.y0),h.lineTo(S.x1,S.y1),h.stroke(),h.setLineDash([]),h.fillStyle="#F47BB1",h.beginPath(),h.arc(S.x1,S.y1,3,0,V),h.fill())},X=!1,Fe=r=>{J=0;let o=Math.min(.05,me?(r-me)/1e3:0);me=r,Se+=o;let b=0;if(!i){let c=t.getBoundingClientRect(),w=t.offsetHeight-window.innerHeight,$=w>0?B(-c.top/w,0,1):0;b=Ge*Math.pow(B(($-Ye)/(1-Ye),0,1),1.35)}T+=(b-T)*Math.min(1,o*7),Math.abs(b-T)<.001&&(T=b),X||(se+=R*o,R*=Math.pow(.04,o),!i&&!U&&!H&&(se+=va*o)),le(),$e&&!i&&(J=requestAnimationFrame(Fe))},Ie=()=>{J||(J=requestAnimationFrame(Fe))},N=()=>{i?le():Ie()},de=0,Be=0,ze=0,ge=0,De=r=>{r.button===0&&(r.target.closest(".bhx-eco-float")||(X=!0,de=0,Be=r.clientX,ze=r.clientY,ge=performance.now(),R=0,e.setPointerCapture(r.pointerId)))},qe=r=>{if(!X)return;let o=r.clientX-Be,b=r.clientY-ze,c=performance.now();de+=Math.abs(o)+Math.abs(b),se-=o*.006,ve=B(ve+b*.008,-1.8,2.2),R=-o*.006/Math.max(.008,(c-ge)/1e3),Be=r.clientX,ze=r.clientY,ge=c,de>6&&e.classList.add("is-dragging"),i&&le()},ue=()=>{X&&(X=!1,e.classList.remove("is-dragging"),performance.now()-ge>80&&(R=0),R=B(R,-3,3),N())};e.addEventListener("pointerdown",De),e.addEventListener("pointermove",qe),e.addEventListener("pointerup",ue),e.addEventListener("pointercancel",ue),pe.forEach(r=>{let o=r.el.firstElementChild;o.addEventListener("click",b=>{if(de>6){b.preventDefault(),de=0;return}ke=r.id,N()}),o.addEventListener("pointerenter",b=>{if(b.pointerType!=="mouse"||X)return;clearTimeout(be);let c=()=>{clearTimeout(O),U=r.id,H=r.id,N()};H&&H!==r.id?be=setTimeout(()=>{ne||c()},260):c()}),o.addEventListener("pointerleave",()=>{clearTimeout(be),U===r.id&&(U=null,clearTimeout(O),O=setTimeout(()=>{!ne&&H===r.id&&(H=null,N())},450),N())}),o.addEventListener("focus",()=>{o.matches(":focus-visible")&&(ke=r.id,N())})}),m.addEventListener("pointerenter",()=>{ne=!0,clearTimeout(O)}),m.addEventListener("pointerleave",()=>{ne=!1,clearTimeout(O),O=setTimeout(()=>{!ne&&!U&&(H=null,N())},300)});let He=new IntersectionObserver(([r])=>{$e=r.isIntersecting,$e&&(me=0,Ie())},{rootMargin:"10% 0px"});He.observe(t);let Re=new ResizeObserver(()=>{Ce(),le()});return Re.observe(e),Ce(),le(),{destroy(){He.disconnect(),Re.disconnect(),clearTimeout(O),clearTimeout(be),J&&cancelAnimationFrame(J),e.removeEventListener("pointerdown",De),e.removeEventListener("pointermove",qe),e.removeEventListener("pointerup",ue),e.removeEventListener("pointercancel",ue)}}}var Je={_note:"Content for the About page (elements/bh-about). Story copy from the live About page (content/about.md); not owner-approved final copy. 'belief' moved here from Home on Nov 27, 2026. 'planets' (the solar system) moved here from Home on Nov 27 2026, on trial.",belief:{eyebrow:"Our philosophy since 1998",line1:"Prescribed,",line2:"not pitched.",body:"Brandon Bain entered the industry as Mattress Firm\u2019s first intern, with a thesis that mattress retail should be prescriptive and consultative, not sales-pitch driven. When a brand can show why its product is right for this sleeper, it stops competing on discount. Everything we make is built to deliver that clarity, from the factory to the sales floor."},seo:{title:"About Bedhead | Mattress operators who mastered marketing",description:"Bedhead Marketing was founded in 2022 by Brandon Bain and Stephen Ferguson, two Mattress Firm veterans, to pair deep mattress retail experience with modern marketing. Meet the team and read the story."},hero:{eyebrow:"About Bedhead",titleLines:["Built by mattress operators","who mastered marketing."],lede:"We didn\u2019t stumble into mattresses. We came up on showroom floors, in buying offices and on factory floors, then learned to tell the story better than anyone selling it.",img:"https://static.wixstatic.com/media/d12b1c_f40dae0094c941718143059d85cbf1ac~mv2.png",alt:"Bedhead founders Brandon Bain and Stephen Ferguson",jumps:[["Our story","#story"],["Our mission","#mission"],["Our team","#team"],["Recognition","#recognition"]]},story:{eyebrow:"The founding story",title:"Twenty-four years in the making.",chapters:[{year:"1998",title:"The first intern",body:"Brandon Bain joins Mattress Firm as its first intern. He wins the program with a thesis: the mattress industry should be prescriptive and consultative, not driven by the sales pitch. That idea becomes the through-line of his career, and of Bedhead."},{year:"2004",title:"Side by side",body:"After graduating, Brandon returns to work alongside Stephen Ferguson. Together they operate at the top of retail performance and merchandising strategy, and co-manage the number-one store in the nation."},{year:"2004\u20132021",title:"Two paths",split:[{who:"Stephen",body:"Two decades inside Mattress Firm, from retail leadership to Director of Merchandising. He leads sourcing and private label, launches national product programs, walks factories across the U.S., Mexico and Asia, and becomes the company\u2019s voice of product."},{who:"Brandon",body:"Steps outside the industry: founds a network security company and exits in 2015, then launches Because Marketing in 2016 to master digital storytelling, brand strategy and conversion."}]},{year:"2022",title:"Bedhead",body:"In January 2022 they reunite and found Bedhead Marketing, with a simple vision: combine deep mattress retail experience with modern marketing execution.",img:"https://static.wixstatic.com/media/d12b1c_cb8b9cd56eb642738c1eeb573d2748d5~mv2.png",alt:"The Bedhead team together outdoors"},{year:"Today",title:"Built for one industry",body:"A full-stack agency for mattress and bedding only. We help manufacturers, retailers and suppliers move past generic sales language to product-driven, story-based marketing that converts, and we run the Bedhead Network for the people who work in this industry."}],quote:"Retail intelligence, translated into brand clarity."},mission:{eyebrow:"Our mission",statement:"Help every shopper see why a bed is right for them, and help every brand, store and salesperson show it.",pillars:[{title:"Prescribe",body:"Lead with the sleeper\u2019s needs, then show how the product meets them."},{title:"Prove",body:"Make the details that matter visible, in 3D, on the floor and online."},{title:"Equip",body:"Give the people who sell it the words, tools and training to close."}],_pillars_note:"Pillars are a draft built from the belief; the style guide's Mission, Vision & Values page is still a placeholder."},team:{eyebrow:"Our team",title:"The operators, merchants and creatives behind Bedhead.",line:"Leadership from the sales floor and the buying office, with specialists in product, components, creative, digital and technology.",teamwide:"Together: 200+ years in the mattress business, 2,000+ retail locations and 7+ franchise markets."},recognition:{eyebrow:"Recognition",title:"2025 Best Marketing Partner.",body:"Voted by the 3,300+ members of the Mattress Industry Network, for exceptional contribution to the industry.",logosTitle:"Trusted across the category"},onAir:{eyebrow:"Bedhead On Air",title:"Hear the story from us.",body:"Podcasts, market reviews and strategy conversations from the Bedhead team on the Bedhead Network.",cta:{label:"Listen on BedNet",href:"https://www.bedheadnetwork.com/podcasts"},network:{label:"Join the Bedhead Network",href:"https://www.bedheadnetwork.com",note:"Free for mattress industry professionals"}},cta:{title:"Work with people who\u2019ve done the job.",body:"Tell us what you\u2019re launching, fixing or growing.",primary:{label:"Start a project",href:"/contact"},secondary:{label:"Follow Bedhead on LinkedIn",href:"https://www.linkedin.com/company/bedhead/"}},planets:{eyebrow:"Who we serve",titleLines:["The whole mattress world,","connected."],line:"A mattress passes through a lot of hands between the factory and the bedroom. We\u2019ve worked in all of them, so we help every one pull in the same direction.",hint:"Drag to turn it. Hover any business or role.",planets:[{label:"Manufacturers & brands",short:"Manufacturers",promise:"You built a better product. Let\u2019s make sure the world can see it and the floor can sell it.",does:["Product and brand development","3D, photo and launch assets","Retail activation and sales training"],cta:"See the launch journey",href:"/services/product-launch",img:"who/manufacturers.jpg",alt:"A finished mattress on a factory conveyor line",key:"manufacturers"},{label:"Retailers",short:"Retailers",promise:"Your stores should feel like nobody else\u2019s, and your team should sell like it.",does:["Store brand and identity","Merchandising and pricing strategy","Sales training and LMS"],cta:"See the retail journey",href:"/services/retail-growth",img:"who/retailers.jpg",alt:"A sales associate helping a couple choose a mattress in a showroom",key:"retailers"},{label:"Suppliers",short:"Suppliers",promise:"Turn component innovation into something manufacturers want to build with.",does:["Component and technology storytelling","Trade-show and sell-in materials","Launches aimed at manufacturers"],cta:"See supplier work",href:"/case-studies/nuwave",img:"who/suppliers.jpg",alt:"Mattress components: foam layers, pocketed coils, fabric and fiber on a factory table",key:"suppliers"},{label:"Investors",short:"Investors",promise:"See the landscape before you buy. We help you understand the category, the brands and the retail realities from the inside.",does:["Category and competitive landscape","Brand and product due diligence","Integration and go-to-market planning"],cta:"Book a consultation",href:"/contact?model=consulting&who=investor",img:"who/investors.jpg",alt:"An investment team reviewing growth charts beside mattress material samples",key:"investors"},{label:"Third-party marketplaces",short:"Marketplaces",promise:"Sell bedding where shoppers already shop. We source the products, design the listings and advise on the category.",does:["Product sourcing","Listing and graphic design","Category consulting"],cta:"Talk to us",href:"/contact?who=marketplace",img:"who/marketplaces.jpg",alt:"A mattress marketplace on a laptop among shipping boxes and a boxed, rolled mattress",key:"marketplaces"}],moons:[{label:"Merchants",note:"Line reviews, assortment and pricing strategy from people who have sat in the buyer\u2019s chair.",links:["retailers","manufacturers"]},{label:"Retail sales associates",note:"Training that helps every RSA explain why a bed is right for the shopper in front of them. 40,000+ trained.",links:["retailers"]},{label:"1099 manufacturer reps",note:"Sell-in stories, product training and floor tools a rep can carry from store to store.",links:["manufacturers","retailers"]},{label:"Sales leaders",note:"Playbooks, incentives and coaching that lift a whole team, not just the top performers.",links:["retailers","manufacturers"]},{label:"Store managers",note:"Floor merchandising and local marketing that bring shoppers in and help the team close.",links:["retailers"]},{label:"Logistics & delivery",note:"Packaging and delivery moments that protect the sale after it\u2019s made.",links:["suppliers","manufacturers","retailers","marketplaces"]},{label:"Product developers",note:"Positioning, naming and a story built into the product before it\u2019s finished.",links:["manufacturers","suppliers"]},{label:"Sourcing",note:"Factory and component sourcing for brands and marketplace sellers.",links:["suppliers","marketplaces"]},{label:"E-commerce teams",note:"Websites, listings, search and paid media that convert online shoppers.",links:["retailers","marketplaces"]},{label:"Deal teams",note:"Category intelligence and brand diligence before and after the deal.",links:["investors"]},{label:"Owners & operators",note:"Strategy from people who have run the P&L in this industry.",links:["retailers","investors","manufacturers"]},{label:"Marketing teams",note:"Brand, content, 3D and campaigns that make a mattress easy to want.",links:["manufacturers","retailers","suppliers"]}]}};var Q={_source:"Live About page (bedhead-website.replit.app/about.html, shown on bedheadmarketing.com), Nov 26 2026. Credentials marked 'deck' come from the 2026 sales presentation. Updated Nov 26 2026: Brent Batterman removed (left the company); Nate Cangemi added; titles and bios elevated per owner.",leadership:[{id:"brandon",name:"Brandon Bain",title:"Co-Founder / CEO",tag:"Innovation & Vision",img:"https://static.wixstatic.com/media/d12b1c_993ff76564e74ad18e1b9df277f38f73~mv2.png",linkedin:"https://www.linkedin.com/in/brandonbain/",bednet:"https://www.bedheadnetwork.com/users/brandon.bain",bio:"Brandon sets Bedhead's vision and strategy, drawing on more than two decades in the mattress industry, from Mattress Firm's first intern to founder.",credentials_deck:["Mattress Firm's first intern (1998)","Co-managed the #1 store in the nation","Founded Because Marketing (2016)","Co-founded and exited a network security company","Worked with 200+ bedding companies","Patents including Hemp Foam\u2122 and modular mattress technology"]},{id:"stephen",name:"Stephen Ferguson",title:"Co-Founder / President",tag:"Leadership & Strategy",img:"https://static.wixstatic.com/media/d12b1c_c30743ad3b3d4835880af9f9c091b50b~mv2.png",linkedin:"https://www.linkedin.com/in/stephen-m-ferguson/",bednet:"https://www.bedheadnetwork.com/users/stephen.m.ferguson",bio:"Stephen leads operations and business development, bringing a merchant's eye from two decades of buying, merchandising and running stores.",credentials_deck:["21+ years in bedding","Mattress Firm merchant and $1B+ annual buyer","Launched the Free Base program","Led Bedzzz Express to 55 stores and Bedding Giant of the Year","Mattress Firm franchise owner","Top RSA with $10M+ in sales","Trained 40K+ RSAs","Patent holder"]}],team:[{id:"ray",name:"Ray Younkin",title:"Director, Production & Design",tag:"Design & 3D Production",img:"https://static.wixstatic.com/media/d12b1c_4214d6ed3f1349458fe46e0f8e17b38e~mv2.png",linkedin:"https://www.linkedin.com/in/rayyounkin/",bednet:"https://www.bedheadnetwork.com/users/ray.younkin",bio:"Ray leads production and design, bringing client products to life through high-fidelity design and 3D rendering."},{id:"patrick",name:"Patrick Hubbard",title:"Director, Creative",tag:"Creative Direction",img:"https://static.wixstatic.com/media/d12b1c_bbaa1f9d80004e61bc3727c26b0cd34c~mv2.png",linkedin:"https://www.linkedin.com/in/patrick-lee-hubbard/",bednet:"https://www.bedheadnetwork.com/users/patrick.hubbard",bio:"Patrick spent more than 14 years on the sales floor as a top RSA and in management, then oversaw Mattress Firm\u2019s largest content marketing program. A digital artist and writer, he holds a BFA from the University of Houston and an MFA in Photography & Image Making from the Paris College of Art, and hosts The Urbanaut Podcast on contemporary art and visual culture.",credentials_deck:["14+ years as a successful RSA and manager","Oversaw Mattress Firm\u2019s largest content marketing program","MFA, Photography & Image Making, Paris College of Art","BFA, University of Houston","Host of The Urbanaut Podcast"]},{id:"steve",name:"Steve Anderson",title:"EVP | Product Strategy",tag:"Product Strategy & Private Brands",img:"https://static.wixstatic.com/media/d12b1c_ed03c29c8cf348058fd84abf098ae0ea~mv2.png",linkedin:"https://www.linkedin.com/in/steve-anderson-7a659b66/",bednet:"https://www.bedheadnetwork.com/users/steve.anderson",bio:"Steve brings decades of retail and wholesale leadership to product development, private brands and retail strategy.",credentials_deck:["24 years in bedding and furniture","Represented 30%+ of Diamond Mattress wholesale business","Developed 50+ custom private brands","Patent holder"]},{id:"erica",name:"Erica Batterman",title:"Specialist, Social Media",tag:"Social & Community",img:"https://static.wixstatic.com/media/d12b1c_7e9db6d1422c48e9aa2349b66890149d~mv2.png",linkedin:"https://www.linkedin.com/in/erica-batterman-631a6514/",bednet:"https://www.bedheadnetwork.com/users/erica.batterman1",bio:"Erica is a social media influencer in her own right, and she runs Bedhead\u2019s influencer and content creator program. She leads social content and strategy for our clients, administers the Bedhead Network, owns her own business and is a regular podcast guest.",credentials_deck:["Social media influencer","Runs Bedhead\u2019s influencer and content creator program","Social content and strategy","Bedhead Network administrator","Business owner","Regular podcast guest"],links:[{label:"Her Story interview",href:"https://www.linkedin.com/posts/erica-batterman-631a6514_had-such-a-great-time-sharing-a-mini-glimpse-activity-7454636386722414592-NdJV"}]},{id:"napo",name:"Napo Ghonda",title:"Website & SEO",tag:"Web & Search",img:"https://static.wixstatic.com/media/d12b1c_f4ab639b037c415b936508d9d870ad32~mv2.png",linkedin:"https://www.linkedin.com/in/napojr/",bednet:"https://www.bedheadnetwork.com/users/napo.ghonda",bio:"Napo spearheads SEO, web development, advertising and e-commerce for Bedhead. Before Bedhead he spent nearly six years building Mattress Firm\u2019s website, rising from systems analyst to technical lead to lead web developer. He holds a BA in computer science and runs his own business.",credentials_deck:["Lead Web Developer, Mattress Firm (2009\u20132011)","Technical Lead, Mattress Firm (2007\u20132009)","Systems Analyst/Developer, Mattress Firm (2006\u20132007)","BA, Computer Science","Business owner"]},{id:"ben",name:"Ben Silverstein",title:"Technology",tag:"Technology & Automation",img:"https://static.wixstatic.com/media/d12b1c_b1c89a7bd61745738cbbbd324cb47513~mv2.png",linkedin:"https://www.linkedin.com/in/bmsilverstein/",bednet:"https://www.bedheadnetwork.com/users/ben.silverstein",bio:"Ben oversees technology at Bedhead. He holds a master\u2019s in information security from Johns Hopkins University, has worked with government agencies on high-tech security projects and is CEO of a network security company. He built the Sleep Expert training academy and the Bedhead Network, and manages security and infrastructure for clients, from email and servers to applications and gateways.",credentials_deck:["Master\u2019s, Information Security, Johns Hopkins University","High-tech security projects with government agencies","CEO of a network security company","Built the Sleep Expert training academy","Built the Bedhead Network","Client security and infrastructure: email, servers, applications, gateways"]},{id:"nate",name:"Nate Cangemi",title:"EVP, Component Sales",tag:"Components & Materials",img:"https://static.wixstatic.com/media/d12b1c_2d1d4d6477be40508e56e09df1cd0761~mv2.png",linkedin:null,bednet:null,bio:"Nate brings decades on the component side of the mattress industry with some of its most respected organizations. He serves as BedDev's lead sales executive for components and runs Golden Dreams Mattress, a by-appointment-only retail bedding business.",credentials_deck:["21+ years in the mattress industry","Managed $200M+ in manufacturing accounts for Carpenter","Foam and latex specialist","Owns a by-appointment luxury mattress fitting studio"]}]};var ye={seo:{title:"Bedhead Marketing | Mattress & Bedding Industry Marketing Agency",description:"Bedhead is a mattress expert-led growth agency for suppliers, manufacturers and retailers: product and brand development, 3D product imagery, websites, advertising and retail sales training."},hero:{eyebrow:"Mattress expert-led growth agency",title:"Waking up the bedding industry.",lede:"Product, brand, 3D, digital and sales training, built only for mattress and bedding companies.",primary:{label:"Start a project",href:"/contact"},secondary:{label:"See the work",href:"#work"},imageAlt:"A 3D-rendered Elva\xE9 mattress showroom designed by Bedhead",titleLines:["Waking up the","bedding industry."],video:{desktop:"hero-showroom-desktop.mp4",mobile:"hero-showroom-mobile.mp4"},poster:{desktop:"hero-showroom-poster-desktop.jpg",mobile:"hero-showroom-poster-mobile.jpg"}},brandLine:{words:["We","help","bedding","brands","grow!"],eyebrow:"Our work",link:{label:"See the work",href:"#work"},tiles:[{video:"reel/springair-copper-color.mp4",poster:"reel/springair-copper-color.jpg",alt:"Spring Air Copper mattress film: copper fibers woven into the sleep surface",label:"Spring Air Copper \xB7 Launch film",href:"#work",w:960,h:540,x:15,y:25,s:20,z:0,r:-2,m:1,mx:24,my:27,ms:44,full:"reel/full/springair-copper-color.mp4"},{video:"reel/suave-see-it-everywhere.mp4",poster:"reel/suave-see-it-everywhere.jpg",alt:"Suave \u201CSee it everywhere\u201D social video: a mom falls asleep on a Suave mattress",label:"Suave \xB7 Social campaign",href:"/case-studies/suave",w:540,h:960,x:86,y:27,s:9.5,z:0,r:2,m:1,mx:80,my:27,ms:24,full:"reel/full/suave-see-it-everywhere.mp4"},{video:"reel/inteligrid-layers.mp4",poster:"reel/inteligrid-layers.jpg",alt:"IntelliGrid mattress 3D animation exploding into its comfort layers",label:"IntelliGrid \xB7 3D features animation",href:"#work",w:960,h:540,x:84,y:75,s:21,z:0,r:1.5,m:1,mx:74,my:80,ms:46,full:"reel/full/inteligrid-layers.mp4"},{video:"reel/tumble-pillow.mp4",poster:"reel/tumble-pillow.jpg",alt:"Tumble pillow explainer: six chambers from soft to firm",label:"Tumble \xB7 Pillow explainer",href:"#work",w:960,h:540,x:15,y:76,s:19,z:0,r:1.5,m:1,mx:26,my:81,ms:44,full:"reel/full/tumble-pillow.mp4"},{video:"reel/performasleep-topper.mp4",poster:"reel/performasleep-topper.jpg",alt:"PerformaSleep mattress topper video: a hand pressing the cool-to-the-touch surface",label:"PerformaSleep \xB7 Topper video",href:"#work",w:960,h:540,x:36,y:89,s:12,z:0,r:-2,full:"reel/full/performasleep-topper.mp4"},{video:"reel/springair-rest-easy.mp4",poster:"reel/springair-rest-easy.jpg",alt:"Spring Air Copper film: copper woven into the yarn, a woman sleeping soundly",label:"Spring Air Copper \xB7 Rest easy",href:"#work",w:960,h:540,x:64,y:89,s:13,z:0,r:2,full:"reel/full/springair-rest-easy.mp4"},{video:"reel/skechers-comfort-tech.mp4",poster:"reel/skechers-comfort-tech.jpg",alt:"Skechers comfort technology film: from running shoe cushioning to the mattress",label:"Skechers \xB7 Comfort technology film",href:"#work",w:960,h:540,x:51,y:30,s:19,z:2300,r:-3,m:1,mx:35,my:21,ms:56,full:"reel/full/skechers-comfort-tech.mp4"},{video:"reel/springair-natuverex.mp4",poster:"reel/springair-natuverex.jpg",alt:"Spring Air Copper film: NatuVerex copper threads and the finished mattress",label:"Spring Air Copper \xB7 NatuVerex",href:"#work",w:960,h:540,x:81,y:73,s:21,z:1950,r:3,m:1,mx:65,my:79,ms:58,full:"reel/full/springair-natuverex.mp4"},{video:"reel/tumble-topper.mp4",poster:"reel/tumble-topper.jpg",alt:"Tumble topper ad: targeted support where it matters most",label:"Tumble \xB7 Topper ad",href:"#work",w:960,h:540,x:19,y:48,s:16,z:1650,r:-2,m:1,mx:16,my:51,ms:48,full:"reel/full/tumble-topper.mp4"},{video:"reel/springair-why-copper.mp4",poster:"reel/springair-why-copper.jpg",alt:"Spring Air Copper film: why copper, from raw ore to the bedroom",label:"Spring Air Copper \xB7 Why copper",href:"#work",w:960,h:540,x:81,y:32,s:17,z:1350,r:2.5,m:1,mx:72,my:25,ms:50,full:"reel/full/springair-why-copper.mp4"}],italic:[4],breaks:[2,4]},problem:{cliches:["Up to 60% off","Gel memory foam","Free pillows","We\u2019re sleep experts","Free delivery","Best price guaranteed","Ask about financing","365-day comfort guarantee"],statement:"Everyone sounds the same.",answer:"We help you prove you\u2019re not."},proof:{eyebrow:"Operators first",title:"By mattress people, for mattress people.",stats:[{value:200,suffix:"+",label:"years in the mattress business"},{value:4e4,suffix:"+",label:"sales associates trained"},{value:200,suffix:"+",label:"bedding companies served"},{value:2e3,suffix:"+",label:"retail locations of experience"}],teamLink:{label:"Meet the team",href:"/about"},line:"Our industry is different. Outsiders don\u2019t get it, and its nuances take decades to learn. Most agencies spend your budget learning on the job. We built Bedhead because we\u2019d already done the job.",titleLines:["By mattress people,","For mattress people."],done:{lead:"We\u2019ve",items:["made mattresses","created intellectual property for the industry","designed mattress brands","worked the showroom floor","merchandised billions of dollars of product","sourced components","walked factory floors","run the promotions","designed store layouts","built pricing strategies","built collections","optimized shipping","trained the salespeople"]}},journey:{eyebrow:"The product launch journey",title:"From first concept to the last conversation on the floor.",phases:[{n:"I",name:"Product",line:"Concept it, source it, price it, package it.",items:["Product concepting","Component sourcing","Prototyping","Pricing strategy","Package development"],image:"work/elvae-collection-lineup.jpg",alt:"Elva\xE9 mattress collection lineup"},{n:"II",name:"Assets",line:"Make what\u2019s inside impossible to miss.",items:["3D silhouettes & digibuns","3D environments","Animation & cinemagraphs","Spec & step-up cards","Pitch decks"],image:"work/elvae-lookbook-innerflex.jpg",alt:"Elva\xE9 InnerFlex Core 3D lookbook spread",fit:{mode:"contain",bg:"linear-gradient(#191719 50%, #2f2a2e 50%)"}},{n:"III",name:"Launch",line:"Take it to market, online and in-store.",items:["Websites & marketplaces","Advertising & CTV","SEO & email","POP & displays","Promo graphics"],image:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen"},{n:"IV",name:"Activation",line:"Make it sell through.",items:["Train the trainer","In-store demos","LMS build","Launch events","Sales process"],image:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit for the sales floor"}],link:{label:"Explore the journey",href:"/services/product-launch"}},work:{eyebrow:"Recent brands that",title:"Woke up with Bedhead.",items:[{slug:"slumbercool",client:"SlumberCool",type:"Brand transformation",line:"A dated identity rebuilt from the ground up, ready to compete online and on the floor.",image:"https://static.wixstatic.com/media/d12b1c_1638a42b24cf4aa9a5afe62cf37f5391~mv2.png",w:475,h:380},{slug:"tumble",client:"Tumble",type:"3D assets & campaign",line:"A bold performance bedding product finally gets a visual language to match.",image:"https://static.wixstatic.com/media/d12b1c_3c1ce3b8230d4223b503de30ce10ca89~mv2.jpg",w:2400,h:1452,live:{label:"View site",href:"https://www.tumblebedding.com/"}},{slug:"elvae",client:"Elva\xE9",type:"Luxury brand launch",line:"A Canadian luxury mattress brand, launched as the refined choice in sleep.",image:"work/elvae-lookbook-art-of-rest.jpg",w:6800,h:4536,live:{label:"View site",href:"https://www.elvaesleep.com/"}},{slug:"suave",client:"Suave",type:"Brand, web, TV & social",line:"Brand, website, TV and social for a mattress brand that speaks to its customers in English and Spanish.",image:"work/suave-pattern.jpg",w:1800,h:1012,live:{label:"View site",href:"https://www.suavemattress.com/"}},{slug:"nuwave",client:"N\xFCWave",type:"Supplier launch",line:"A natural latex supplier introduced to North America as the category authority.",image:"https://static.wixstatic.com/media/d12b1c_a7b571b4c575465a962d18e7d20aca4f~mv2.jpg",w:1122,h:1403,live:{label:"View site",href:"https://www.nuwavelatex.com/"}},{slug:"qube",client:"Qube",type:"Manufacturer startup",line:"Patented GelShell\u2122 technology translated into bold, retail-ready storytelling.",image:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg",w:3200,h:1800},{slug:"mattress-lab",client:"Mattress Lab",type:"Retail rebrand",line:"Moon Tree Sleep renamed, rebuilt and relaunched, and the growth that followed.",image:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png",w:2500,h:1552,live:{label:"View site",href:"https://www.shopmattresslab.com/"}}],link:{label:"All case studies",href:"/case-studies"}},upClose:{eyebrow:"Bedhead helps you show",title:"Why your brand matters.",line:"We know which details sell a mattress. Then we make them impossible to miss.",lineBreakBefore:"Then we",lineAccent:"impossible to miss.",client:"Suave \xB7 3D film, art direction and brand design",video:"suave-up-close.mp4",poster:"suave-up-close.jpg",alt:"3D film of a Suave mattress being made: cut, shaped, layered, branded, stitched and finished",chapters:[{t:0,label:"Cut"},{t:.45,label:"Shaped"},{t:3.5,label:"Layered"},{t:5.1,label:"Branded"},{t:7.2,label:"Stitched"},{t:8.6,label:"Finished"},{t:10.2,label:"Felt"}],link:{label:"Let Bedhead tell it!",href:"/contact"},ask:"Is your brand story being told properly?"},studio:{eyebrow:"3D & photo studio",title:"Every asset your product needs.",line:"Product visuals maximize impact on every channel: the website, the sales floor, the trade show and the feed.",link:{label:"Learn more here",href:"/services/3d-studio"},items:[{label:"Technical visualization",caption:"Technical visuals",type:"img",src:"https://static.wixstatic.com/media/d12b1c_31041670ccaa40f091a625cb7a44bdeb~mv2.jpg",fit:"contain",bg:"#ffffff",alt:"Technical cut-away of a mattress showing every layer",line:"Cutaways that show every layer and why it\u2019s there.",group:0},{label:"Silhouettes",caption:"Clean silhouettes",type:"img",src:"https://static.wixstatic.com/media/d12b1c_e339a7b21b0347a0a928c2814db744be~mv2.jpg",alt:"Bodipedic mattress silhouette render",line:"Clean product shots for every listing and line sheet.",group:0},{label:"Digibuns",caption:"High-impact digibuns",type:"img",src:"https://static.wixstatic.com/media/d12b1c_d52350b9931a4a1abb322ff1ae43b7da~mv2.png",fit:"contain",bg:"#000000",alt:"Digibun: a mattress peeled open layer by layer",line:"The layer stack, rendered for the feed and the floor.",group:0},{label:"Room scenes",caption:"CGI room scenes",type:"img",src:"https://static.wixstatic.com/media/d12b1c_4a4385b36de248b880195760b5df6544~mv2.jpg",alt:"CGI bedroom scene with a Purple mattress",line:"CGI bedrooms, styled for the shopper you\u2019re after.",group:1},{label:"Environmentals",caption:"Environmentals",type:"img",src:"https://static.wixstatic.com/media/d12b1c_6db3a5c9120b4b56a76b8e37c5592212~mv2.jpg",alt:"A mattress rendered in a mountain meadow",line:"Your bed anywhere: a meadow, a beach, a mood.",group:1},{label:"Interactive 3D",hint:"Spin the room",caption:"360\xB0 dollhouse view: drag to spin",type:"spin",src:"https://becausemarketing.sirv.com/Hotspots/Snooze/Longer%20Spin/Snooze_14s_202509100606_epfsl/Snooze%20Dollhouse.spin",alt:"Interactive 360\xB0 dollhouse view of a bedroom",line:"A room the shopper can spin and explore.",group:1},{label:"Motion graphics",caption:"Dynamic motion",type:"video",src:"https://video.wixstatic.com/video/d12b1c_6af0ad2a9bac4933aa29602699418f7a/1080p/mp4/file.mp4",alt:"Motion graphics for a mattress product",line:"Features explained in seconds, in motion.",group:2},{label:"Cinemagraphs",caption:"Immersive loops",type:"video",src:"https://video.wixstatic.com/video/d12b1c_5391d69ab45a4ef798ea7bca8893dbdc/720p/mp4/file.mp4",alt:"Cinemagraph loop of a bedroom scene",line:"Still images with one living detail, made to loop.",group:2},{label:"Video production",caption:"High-end production",type:"video",src:"https://video.wixstatic.com/video/d12b1c_657c298d23844ca0aaedabfe8f3d15fd/720p/mp4/file.mp4",alt:"Produced mattress video",line:"Brand films and spots, from script to final cut.",group:2},{label:"Packaging",caption:"Premium packaging",type:"img",src:"https://static.wixstatic.com/media/d12b1c_adf9b8c1e9054d6198c5259689a90f71~mv2.png",fit:"contain",bg:"#121215",alt:"Nectar cooling pillow packaging design",line:"Boxes and bags that sell from the shelf.",group:3},{label:"Promotional materials",caption:"Promotional content",type:"video",src:"https://video.wixstatic.com/video/d12b1c_eddbf01279b44dfca45e8de239fc7daf/720p/mp4/file.mp4",alt:"Kingsdown promotional unboxing video",line:"Unboxings, launches and promo content.",group:3},{label:"Specification cards",caption:"Technical spec cards",type:"img",src:"https://static.wixstatic.com/media/d12b1c_ad4e129e3f1e4429a172f2448a99703f~mv2.png",fit:"contain",bg:"#0b0b0c",alt:"Mattress specification cards for three models",line:"The specs, clear enough to sell from.",group:3}],groups:["Show what\u2019s inside","Set the scene","Make it move","Help it sell"],_note:'Grouped index (index.js setupStudio): items run in group order; each has a one-line "line" (drafts for owner review) and its group index.'},how:{eyebrow:"How we work",title:"Three ways to work with us.",line:"Every engagement is run by people who\u2019ve worked inside the industry. Pick the shape that fits.",models:[{id:"project",name:"Project",line:"Defined scope, clear deliverables.",desc:"Ideal for brand launches, campaigns and asset packages.",features:["Defined timeline and budget","A dedicated project team","Full creative ownership"],cta:{label:"Plan a project",href:"/contact?model=project"}},{id:"retainer",name:"Retainer",popular:"Most popular",line:"An ongoing partnership for steady growth.",desc:"Monthly strategy, content and performance, from a team that already knows your brand.",features:["A monthly allocation of hours","Priority scheduling","Strategic reporting"],cta:{label:"Talk about a retainer",href:"/contact?model=retainer"}},{id:"consulting",name:"Consulting",line:"Expert guidance when you need direction.",desc:"For internal teams that need a plan, and investors sizing up a company or category.",features:["Strategic workshops","Market analysis","An actionable roadmap"],cta:{label:"Book a consultation",href:"/contact?model=consulting"}}]},trust:{eyebrow:"Trusted across the category",title:"Suppliers. Manufacturers. Retailers.",award:{year:"2025",name:"Best Marketing Partner",by:"Voted by the 3,300+ members of the Mattress Industry Network",video:"award-2025.mp4",poster:"award-2025.jpg",alt:"The 2025 Best Marketing Partner plaque from the Mattress Industry Network, presented to Bedhead"},logos:[["Tempur-Pedic","d12b1c_b941970c72ef4133975e6577df55005e"],["Purple","d12b1c_eb48e1a0d0a849be88ffb10960482e98"],["Serta","d12b1c_ab7c26f139ab4f51822369850196b6c5"],["Stearns & Foster","d12b1c_d6dd8ddf2b47483895ffdacb6350e237"],["Kingsdown","d12b1c_04264464eb7f411c89e8deffb6a5537b"],["Spring Air","d12b1c_aa319e0bafa54aa5be5b420256d273cf"],["King Koil","d12b1c_a5feae2e3f22430a8661039c51072413"],["Corsicana","d12b1c_389bcacc42ab418a96a2644a4bb041a9"],["Restonic","d12b1c_fc18893b0164413c9c4f9224548668ec"],["Englander","d12b1c_afe28578575849bbbf6a8ae85eaa7728"],["Nectar","d12b1c_b5d3a02c34df47a2b2b547292ee5c0eb"],["Carpenter","d12b1c_86da0a64a7a14ba18201260de4e3f546"],["FXI","d12b1c_6500030daef345a7b75f448c61dc7c66"],["Hickory Springs","d12b1c_a7c3bb43eafd44679cdecca3fecb1fa6"],["Talalay Global","d12b1c_7aec1cf4f7f24c9f8855d5cf766f321f"],["Airweave","d12b1c_0bfffba612f34121a2ce50f327beff4c"],["Mattress Firm","d12b1c_511e06d7308e4ec5b227d2d552e06d97"],["City Furniture","d12b1c_8368f5089f4b490c90feb455b1aecbab"],["Ashley","d12b1c_1df9d72bd15c4f45987e61bf2072938a"],["Nebraska Furniture Mart","d12b1c_c276b910151744cead1d14630d4b37f8"],["Haverty\u2019s","d12b1c_41ce6c1af6be4958bb373d39d0853112"],["Bloomingdale\u2019s","d12b1c_b75c46aec61c4e8aa347d90ed1b9e43d"],["Sam\u2019s Club","d12b1c_95f9e4a1a0084e2e9c84e84288dc3295"],["Costco","d12b1c_59dc86a8a001496c9cf24b3395a6335a"],["Jerome\u2019s","d12b1c_8064e389e2af4943909b24ac440a05ea"],["Mattress Warehouse","d12b1c_4ddce3449510454d86ab6d1fb2f42ca9"],["Badcock Furniture","d12b1c_269b3b521c344f088833bda8aa61d995"],["Mathis Home","d12b1c_f5163d4ea4e14384b45f68789433a392"],["Sleep City","d12b1c_1ebf7379575a48d5a0c41adf9e6ddb5d"],["Bedzzz Express","d12b1c_554b4fa7b3b54e23981be34f04ad05a9"],["Sleepy\u2019s","d12b1c_01408414b94e4e989ddea0c088938a09"],["Diamond Mattress","d12b1c_903f524b4f804506aaab2c63201ede29"]],more:"and 60+ more brands across the category"},cta:{eyebrow:"Let\u2019s talk",title:"Ready to wake up your brand?",body:"Tell us what you\u2019re launching, fixing or growing, and we\u2019ll set up a conversation with the right people on our team.",actions:[{label:"Start a project",href:"/contact",kind:"primary"},{label:"Join the Bedhead Network",href:"https://www.bedheadnetwork.com",kind:"secondary",note:"Free for mattress industry professionals"},{label:"Follow Bedhead on LinkedIn",href:"https://www.linkedin.com/company/bedhead/",kind:"secondary"}]}};var Xe=`/* Bedhead design system: shared base for every custom element.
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
`;var Ke=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Bedhead"><title>Bedhead</title><path fill="currentColor" d="M362.89,235.12c.76,9.48,1.52,18.94,2.28,28.38-2.76-1.14-4.37-3.33-7.36-3.17,0-.29-15.63,76.05-33.25,104.91.02-25.4.05-50.8.07-76.2,0-6.24-3.46-10.21-8.61-12.2-55.44-21.26-176.42-19.08-232.05.7-4.71,1.69-7.4,6.14-7.39,11.54.03,25.8.07,51.61.1,77.42-20.17-12.46-32.17-97.31-32.17-96.99-.64-2.71-7.93-1.71-9.89-1.77,2.81-20.41,6.5-40.13,14.06-59.43-1.8.32-3.61.64-5.41.96.54-13.29,6.69-24.44,15.36-34.31-1.98-8.58,20.16-30.76,26.66-28.38-3.27-17.52-2.14-35.11,4.96-52.01,3.15,6.61,5.19,12.52,10.92,16.48,4.91-19.97,13.26-38.03,24.83-55.63,2.42,6.86,4.85,13.76,7.27,20.68,5.64-15.28,19.53-33.34,30.98-41.97.18,9.51-2.17,16.65-.27,24.73,11.8-14.2,24.75-25.75,40.6-33.84-.49,6.19-8.78,19.22-2.43,26.79,3.95,4.72,10.3,6.2,15.99,6.22,0-.05,13.74-34.9,15.95-24.12,3.04,14.76,18.13,22.56,28.69,32.65,19.13,18.19,39.1,26.7,54.64,40.37,11.42,10.04,20.69,22.87,23.45,37.74.67,3.64,1.95,3.78,3.82,6.2,6.32,8.17,9.42,17.98,13.11,27.29,6.42,16.17,8.52,32.26,7.24,49.49-.2,2.63-1.11,5.52-2.13,7.5ZM193.01,362.99v-36.8c0-6.68-5-12.16-11.11-12.25-26.46-.35-52.91-1.48-79.25-3.39-6.08-.43-11.05,4.42-11.05,10.84v47.09c-.06.68,67.63,6.98,90.31,6.5,6.11.13,11.11-5.31,11.11-11.99ZM298.11,310.5c-26.34,1.92-52.79,3.06-79.25,3.43-6.11.08-11.11,5.57-11.11,12.25,0,12.27,0,24.54,0,36.8,0,6.68,5,12.11,11.11,11.98,30.17-.64,60.31-2.84,90.3-6.57v-47.06c0-6.41-4.97-11.26-11.05-10.82Z"/></svg>
`;var a=(t="")=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),za=t=>t.replace(/<title>.*?<\/title>/,"").replace('role="img" aria-label="Bedhead"','aria-hidden="true" focusable="false"');var Ze=(t="")=>za(Ke).replace("<svg ",`<svg class="${t}" `),P='<svg class="bh-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function ee(t,i,e,l="fill"){if(!/static\.wixstatic\.com\/media\//.test(t))return t;let p=t.split("/").pop().replace(/~mv2/,"");return`${t}/v1/${l}/w_${Math.round(i)},h_${Math.round(e)},al_c,q_85,usm_0.66_1.00_0.01,enc_auto/${p}`}function ja(t,i,e,l="fill"){return[1,1.5,2].map(p=>`${ee(t,i*p,e*p,l)} ${Math.round(i*p)}w`).join(", ")}var Ea=()=>typeof window!="undefined"&&window.BH_MEDIA_BASE||"",Qe=t=>/static\.wixstatic\.com\/media\//.test(t);function Ta(t,i,e,l="fill"){return Qe(t)?ee(t,i,e,l):/^(https?:)?\//.test(t)?t:te(Ea(),t)}function ae({src:t,alt:i="",w:e,h:l,sizes:p="100vw",cls:m="",mode:y="fill",eager:v=!1,lazy:g=!0,pos:x=""}){let I=Qe(t)?` srcset="${a(ja(t,e,l,y))}" sizes="${p}"`:"",h=x?` style="object-position:${a(x)}"`:"";return`<img class="${m}" src="${a(Ta(t,e,l,y))}"${I} width="${e}" height="${l}" alt="${a(i)}"${h} ${v?'fetchpriority="high"':g?'loading="lazy"':""} decoding="async">`}var Aa=[["IvyPresto Display",300,"normal","ivypresto-display-300.woff2"],["IvyPresto Display",400,"normal","ivypresto-display-400.woff2"],["IvyPresto Display",400,"italic","ivypresto-display-400-italic.woff2"],["IvyPresto Display",600,"normal","ivypresto-display-600.woff2"],["IvyPresto Display",600,"italic","ivypresto-display-600-italic.woff2"],["Museo Sans",300,"normal","museo-sans-300.woff2"],["Museo Sans",300,"italic","museo-sans-300-italic.woff2"],["Museo Sans",500,"normal","museo-sans-500.woff2"],["Museo Sans",700,"normal","museo-sans-700.woff2"]];function ea(t){if(typeof document!="undefined"){if(!document.getElementById("bh-base")){let i=document.createElement("style");i.id="bh-base",i.textContent=Xe,document.head.appendChild(i)}if(t&&!document.getElementById("bh-fonts")){let i=t.endsWith("/")?t:t+"/",e=document.createElement("style");e.id="bh-fonts",e.textContent=Aa.map(([l,p,m,y])=>`@font-face{font-family:"${l}";src:url("${i}${y}") format("woff2");font-weight:${p};font-style:${m};font-display:swap}`).join(`
`),document.head.appendChild(e)}}}function Ee(t,i){if(typeof document=="undefined"||document.getElementById(t))return;let e=document.createElement("style");e.id=t,e.textContent=i,document.head.appendChild(e)}var aa=t=>t.getAttribute("font-base")||typeof window!="undefined"&&window.BH_FONT_BASE||"",ta=t=>t.getAttribute("media-base")||typeof window!="undefined"&&window.BH_MEDIA_BASE||"",te=(t,i)=>/^https?:\/\//.test(i)?i:(t?t.replace(/\/?$/,"/"):"")+i,ra=()=>typeof window!="undefined"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;var ia=(t,i,e)=>{let l=p=>[50+t*Math.cos(p*Math.PI/180),50+t*Math.sin(p*Math.PI/180)].map(m=>m.toFixed(2)).join(" ");return`M${l(i)} A${t} ${t} 0 0 1 ${l(e)}`},oa=t=>`<svg class="bhx-bubble" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <defs>
    <filter id="bhx-bb-${t}a" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".6"/></filter>
    <filter id="bhx-bb-${t}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>
  <path d="${ia(45.5,196,262)}" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" opacity=".95" filter="url(#bhx-bb-${t}a)"/>
  <path d="${ia(46.5,14,74)}" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" opacity=".75" filter="url(#bhx-bb-${t}a)"/>
  <ellipse cx="68" cy="24" rx="8" ry="3.6" transform="rotate(38 68 24)" fill="#fff" opacity="1" filter="url(#bhx-bb-${t}b)"/>
  <ellipse cx="68" cy="76" rx="7" ry="3.4" transform="rotate(-40 68 76)" fill="#fff" opacity=".9" filter="url(#bhx-bb-${t}b)"/>
  <circle cx="33" cy="36" r=".9" fill="#fff"/><circle cx="44" cy="46" r=".6" fill="#fff" opacity=".9"/>
  <circle cx="50" cy="50" r="49.4" fill="none" stroke="#fff" stroke-width=".6" opacity=".45"/>
</svg>`,sa=(t,i="")=>`
  <!-- 5 \xB7 Who we serve: the mattress world as a small solar system. Bedhead is the sun; the five kinds of business are
       planets and the people inside them are moons, wired to every planet they work with. It pins for a moment to be
       explored (drift, drag, hover or pick any node); scrolling on flies the camera forward through the cluster on the
       way to the next section. ecosystem.js runs it. The canvas only draws stars, wires and pulses; every node is a real button, and the card
       beside the focused node is plain HTML, so it all works by keyboard and screen reader. -->
  <section class="bh-scene bhx-eco bh-dark" style="--len:2.4" data-bh-theme="dark" aria-labelledby="bhx-eco-title">
    <div class="bh-stage bhx-eco-stage">
      <canvas class="bhx-eco-space" aria-hidden="true"></canvas>
      <div class="bhx-eco-head">
        <p class="bh-eyebrow">${a(t.eyebrow)}</p>
        <h2 class="bh-display bhx-eco-title" id="bhx-eco-title">${a(t.titleLines[0])} <span class="bh-italic">${a(t.titleLines[1])}</span></h2>
      </div>
      <div class="bhx-eco-sun" aria-hidden="true"><span class="bhx-sun-bubble">${oa("s")}</span>${Ze("bhx-eco-sun-icon")}</div>
      <ul class="bhx-eco-nodes" aria-label="Businesses and people we serve">
        ${t.planets.map((e,l)=>`
        <li class="bhx-eco-node bhx-eco-planet" data-i="${l}" data-key="${e.key}">
          <button type="button" aria-controls="bhx-eco-panel" aria-pressed="false" data-card="p${l}">
            <span class="bhx-eco-disc">${(p=>`<img src="${a(p)}" alt="" loading="lazy" decoding="async"><img class="bhx-bulge" src="${a(p)}" alt="" loading="lazy" decoding="async">`)(/static\.wixstatic\.com/.test(e.img)?ee(e.img,400,400):te(i,e.img))}${oa(l)}</span>
            <span class="bhx-eco-label">${a(e.short)}</span>
          </button>
        </li>`).join("")}
        ${t.moons.map((e,l)=>`
        <li class="bhx-eco-node bhx-eco-moon" data-m="${l}" data-links="${e.links.join(" ")}">
          <button type="button" aria-controls="bhx-eco-panel" aria-pressed="false" data-card="m${l}">
            <span class="bhx-eco-dot" aria-hidden="true"></span>
            <span class="bhx-eco-label">${a(e.label)}</span>
          </button>
        </li>`).join("")}
      </ul>
      <div class="bhx-eco-float" id="bhx-eco-panel" aria-live="polite">
        ${t.planets.map((e,l)=>`
        <div class="bhx-eco-card" data-card="p${l}" hidden>
          <p class="bhx-eco-for">For ${a(e.short.toLowerCase())}</p>
          <h3 class="bhx-eco-name">${a(e.label)}</h3>
          <p class="bhx-eco-promise">${a(e.promise)}</p>
          <ul class="bhx-eco-does">${e.does.map(p=>`<li>${a(p)}</li>`).join("")}</ul>
          <a class="bh-btn bh-btn--onDark bhx-eco-cta" href="${e.href}">${a(e.cta)} ${P}</a>
        </div>`).join("")}
        ${t.moons.map((e,l)=>`
        <div class="bhx-eco-card" data-card="m${l}" hidden>
          <p class="bhx-eco-for">The people we help</p>
          <h3 class="bhx-eco-name">${a(e.label)}</h3>
          <p class="bhx-eco-promise">${a(e.note)}</p>
          <p class="bhx-eco-with">Works with ${e.links.map(p=>a(t.planets.find(m=>m.key===p).short.toLowerCase())).join(", ").replace(/, ([^,]*)$/," and $1")}</p>
        </div>`).join("")}
      </div>
      <p class="bhx-eco-hint">${a(t.hint)}</p>
    </div>
  </section>
`;var Te=t=>/^https?:/.test(t)?' target="_blank" rel="noopener"':"",_a='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',Ca=()=>[...Q.leadership,...Q.team],La=t=>`${t.linkedin?`<a class="bh-link" href="${a(t.linkedin)}" target="_blank" rel="noopener">LinkedIn ${P}</a>`:""}${t.bednet?`<a class="bh-link" href="${a(t.bednet)}" target="_blank" rel="noopener">BedNet profile ${P}</a>`:""}${(t.links||[]).map(i=>`<a class="bh-link" href="${a(i.href)}" target="_blank" rel="noopener">${a(i.label)} ${P}</a>`).join("")}`;function na(t=Je,{mediaBase:i=""}={}){let{hero:e,belief:l,story:p,mission:m,team:y,recognition:v,onAir:g,cta:x,planets:I}=t,h=ye.trust.award,we=Ca();return`
<div class="bh bha">

  <!-- 1 \xB7 Hero -->
  <section class="bha-hero bh-dark" data-bh-theme="dark" aria-labelledby="bha-title">
    <div class="bh-wrap bha-hero-grid">
      <div class="bha-hero-copy">
        <p class="bh-eyebrow" data-bh-reveal>${a(e.eyebrow)}</p>
        <h1 class="bh-display bha-title" id="bha-title"><span class="bha-line">${a(e.titleLines[0])}</span> <span class="bha-line bh-italic">${a(e.titleLines[1])}</span></h1>
        <p class="bh-lede bha-lede" data-bh-reveal>${a(e.lede)}</p>
        <nav class="bha-jumps" aria-label="On this page" data-bh-reveal>${e.jumps.map(([n,f])=>`<a href="${f}">${a(n)}</a>`).join("")}</nav>
      </div>
      <figure class="bha-hero-photo" data-bh-reveal>
        ${ae({src:e.img,alt:e.alt,w:760,h:900,sizes:"(max-width: 900px) 90vw, 42vw",eager:!0})}
      </figure>
    </div>
  </section>

  <!-- 2 \xB7 Founding story: a timeline whose rose line fills as you scroll; each chapter reveals as it arrives. -->
  <section class="bha-story bh-light" id="story" data-bh-theme="light" aria-labelledby="bha-story-title">
    <div class="bh-wrap">
      <header class="bha-head" data-bh-reveal>
        <p class="bh-eyebrow">${a(p.eyebrow)}</p>
        <h2 class="bh-display bha-h2" id="bha-story-title">${a(p.title)}</h2>
      </header>
      <ol class="bha-timeline">
        <li class="bha-rail" aria-hidden="true"><i></i></li>
        ${p.chapters.map((n,f)=>`
        <li class="bha-chapter${n.split?" is-split":""}" data-bh-reveal>
          <p class="bha-year${n.year.length>5?" is-range":""}">${a(n.year)}</p>
          <div class="bha-chapter-body">
            <h3 class="bha-chapter-title"><span class="bha-n">0${f+1}</span> ${a(n.title)}</h3>
            ${n.body?`<p class="bh-body">${a(n.body)}</p>`:""}
            ${n.split?`<div class="bha-paths">${n.split.map(D=>`<div class="bha-path"><p class="bha-path-who">${a(D.who)}</p><p>${a(D.body)}</p></div>`).join("")}</div>`:""}
            ${n.img?`<figure class="bha-chapter-photo">${ae({src:n.img,alt:n.alt,w:880,h:560,sizes:"(max-width: 900px) 90vw, 560px"})}</figure>`:""}
          </div>
        </li>`).join("")}
      </ol>
      <blockquote class="bha-quote" data-bh-reveal><p>${a(p.quote)}</p></blockquote>
    </div>
  </section>

  <!-- 3 \xB7 Mission: the belief since 1998 (moved here from Home), then the mission it leads to. -->
  <section class="bha-mission bh-dark" id="mission" data-bh-theme="dark" aria-labelledby="bha-belief-title">
    <div class="bh-wrap">
      <p class="bh-eyebrow" data-bh-reveal>${a(l.eyebrow)}</p>
      <h2 class="bh-mega bha-belief-title" id="bha-belief-title"><span class="bha-line">${a(l.line1)}</span> <span class="bha-line bh-italic">${a(l.line2)}</span></h2>
      <p class="bh-body bha-belief-body" data-bh-reveal>${a(l.body)}</p>
      <div class="bha-mission-grid">
        <div data-bh-reveal>
          <p class="bh-eyebrow">${a(m.eyebrow)}</p>
          <p class="bha-statement">${a(m.statement)}</p>
        </div>
        <ol class="bha-pillars">
          ${m.pillars.map((n,f)=>`<li data-bh-reveal style="--d:${f*.12}s"><span class="bha-n">0${f+1}</span><h3>${a(n.title)}</h3><p>${a(n.body)}</p></li>`).join("")}
        </ol>
      </div>
    </div>
  </section>

  <!-- 4 \xB7 Team: founders large, then the extended team. Every card opens the bio dialog (index.js). -->
  <section class="bha-team bh-alt" id="team" data-bh-theme="light" aria-labelledby="bha-team-title">
    <div class="bh-wrap">
      <header class="bha-head bha-head--split" data-bh-reveal>
        <div><p class="bh-eyebrow">${a(y.eyebrow)}</p><h2 class="bh-h1 bha-h2" id="bha-team-title">${a(y.title)}</h2></div>
        <p class="bh-body">${a(y.line)}</p>
      </header>
      <ul class="bha-leaders">
        ${Q.leadership.map((n,f)=>`
        <li class="bha-leader" data-bh-reveal>
          <button class="bha-person" type="button" data-i="${f}" aria-haspopup="dialog">
            <span class="bha-portrait">${ae({src:n.img,alt:"",w:520,h:520,sizes:"(max-width: 900px) 60vw, 300px",mode:"fit"})}</span>
            <span class="bha-person-text">
              <span class="bha-tag">${a(n.tag)}</span>
              <strong class="bha-name">${a(n.name)}</strong>
              <span class="bha-role">${a(n.title)}</span>
              <span class="bha-bio-short">${a(n.bio)}</span>
              <span class="bha-more">Read ${a(n.name.split(" ")[0])}\u2019s story ${P}</span>
            </span>
          </button>
        </li>`).join("")}
      </ul>
      <ul class="bha-crew">
        ${Q.team.map((n,f)=>`
        <li data-bh-reveal style="--d:${f%4*.08}s">
          <button class="bha-person bha-person--sm" type="button" data-i="${Q.leadership.length+f}" aria-haspopup="dialog">
            <span class="bha-portrait">${ae({src:n.img,alt:"",w:360,h:360,sizes:"(max-width: 600px) 40vw, 220px",mode:"fit"})}</span>
            <strong class="bha-name">${a(n.name)}</strong>
            <span class="bha-role">${a(n.title)}</span>
          </button>
        </li>`).join("")}
      </ul>
      <p class="bha-teamwide" data-bh-reveal>${a(y.teamwide)}</p>
    </div>
    <dialog class="bha-bio" aria-label="Team bio">
      <div class="bha-bio-panel">
        <button class="bha-bio-close" type="button" aria-label="Close bio">${_a}</button>
        ${we.map((n,f)=>`
        <article class="bha-bio-card" data-i="${f}" hidden aria-labelledby="bha-bio-${f}">
          <div class="bha-bio-photo">${ae({src:n.img,alt:`Portrait of ${n.name}`,w:480,h:480,sizes:"260px",mode:"fit"})}</div>
          <div class="bha-bio-body">
            <p class="bh-eyebrow">${a(n.tag)}</p>
            <h3 class="bha-bio-name" id="bha-bio-${f}">${a(n.name)}</h3>
            <p class="bha-bio-title">${a(n.title)}</p>
            <p class="bha-bio-text">${a(n.bio)}</p>
            ${n.credentials_deck&&n.credentials_deck.length?`<ul class="bha-bio-creds">${n.credentials_deck.map(D=>`<li>${a(D)}</li>`).join("")}</ul>`:""}
            <p class="bha-bio-links">${La(n)}</p>
          </div>
        </article>`).join("")}
        <div class="bha-bio-nav">
          <button class="bha-bio-prev" type="button" aria-label="Previous person"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <span class="bha-bio-count" aria-live="polite"></span>
          <button class="bha-bio-next" type="button" aria-label="Next person"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>
      </div>
    </dialog>
  </section>

  <!-- 4b \xB7 Who we serve: the planets (moved here from Home on Nov 27 2026, on trial). shared/planets.js runs it. -->
  ${I?sa(I,i):""}

  <!-- 5 \xB7 Recognition: the 2025 award and the client wall. -->
  <section class="bha-rec bh-dark" id="recognition" data-bh-theme="dark" aria-labelledby="bha-rec-title">
    <div class="bh-wrap">
      <div class="bha-rec-grid">
        <figure class="bha-award" data-bh-reveal>
          <video class="bha-award-video" muted loop playsinline preload="none" poster="${a(te(i,h.poster))}" data-src="${a(te(i,h.video))}" aria-label="${a(h.alt)}" width="540" height="960"></video>
        </figure>
        <div class="bha-rec-copy" data-bh-reveal>
          <p class="bh-eyebrow">${a(v.eyebrow)}</p>
          <h2 class="bh-display bha-h2" id="bha-rec-title">${a(v.title)}</h2>
          <p class="bh-body">${a(v.body)}</p>
          <dl class="bha-rec-stats"><div><dt>Voters</dt><dd>3,300+</dd></div><div><dt>Industry rank</dt><dd>#1</dd></div></dl>
        </div>
      </div>
      <h3 class="bh-h2 bha-logos-title">${a(v.logosTitle)}</h3>
      <ul class="bha-logos">
        ${ye.trust.logos.map(([n,f])=>`<li><img src="${ee(`https://static.wixstatic.com/media/${f}~mv2.png`,240,240)}" alt="${a(n)}" width="120" height="120" loading="lazy" decoding="async"></li>`).join("")}
      </ul>
      <p class="bha-logos-more">${a(ye.trust.more)}</p>
    </div>
  </section>

  <!-- 6 \xB7 Bedhead On Air and the Network -->
  <section class="bha-air bh-light" data-bh-theme="light" aria-labelledby="bha-air-title">
    <div class="bh-wrap bha-air-grid">
      <div class="bha-air-card" data-bh-reveal>
        <p class="bh-eyebrow">${a(g.eyebrow)}</p>
        <h2 class="bh-h1 bha-h2" id="bha-air-title">${a(g.title)}</h2>
        <p class="bh-body">${a(g.body)}</p>
        <a class="bh-btn bh-btn--primary" href="${g.cta.href}"${Te(g.cta.href)}>${a(g.cta.label)} ${P}</a>
      </div>
      <a class="bha-net" href="${g.network.href}"${Te(g.network.href)} data-bh-reveal>
        <span class="bha-net-k">Bedhead Network</span>
        <strong>${a(g.network.label)}</strong>
        <span>${a(g.network.note)}</span>
        ${P}
      </a>
    </div>
  </section>

  <!-- 7 \xB7 CTA -->
  <section class="bha-cta bh-dark" data-bh-theme="dark" aria-labelledby="bha-cta-title">
    <div class="bh-wrap bha-cta-inner" data-bh-reveal>
      <h2 class="bh-display" id="bha-cta-title">${a(x.title)}</h2>
      <p class="bh-lede">${a(x.body)}</p>
      <div class="bha-cta-actions">
        <a class="bh-btn bh-btn--onDark" href="${x.primary.href}">${a(x.primary.label)} ${P}</a>
        <a class="bh-btn bh-btn--ghost" href="${x.secondary.href}"${Te(x.secondary.href)}>${a(x.secondary.label)}</a>
      </div>
    </div>
  </section>
</div>`}var Ae=class extends HTMLElement{connectedCallback(){if(this._ready)return;this._ready=!0,ea(aa(this)),Ee("bh-about-css",We),Ee("bh-planets-css",Ve),this.innerHTML=na(void 0,{mediaBase:ta(this)}),this.root=this.querySelector(".bha"),this.still=ra(),this.setupBios(),this.setupAward();let i=this.querySelector(".bhx-eco");if(i&&(this.planets=Ue(i,{still:this.still})),this.still){this.root.classList.add("is-static");return}this.setupReveals(),this.setupRail()}disconnectedCallback(){this.io&&this.io.disconnect(),this.awardIO&&this.awardIO.disconnect(),this.planets&&this.planets.destroy(),this.onScroll&&(window.removeEventListener("scroll",this.onScroll),window.removeEventListener("resize",this.onScroll))}setupReveals(){this.root.classList.add("is-motion");let i=[...this.querySelectorAll("[data-bh-reveal], .bha-line")];this.io=new IntersectionObserver(e=>{e.forEach(l=>{l.isIntersecting&&(l.target.classList.add("is-in"),this.io.unobserve(l.target))})},{rootMargin:"0px 0px -8% 0px"}),i.forEach(e=>this.io.observe(e)),setTimeout(()=>i.forEach(e=>e.classList.add("is-in")),6e3)}setupRail(){let i=this.querySelector(".bha-timeline"),e=i.querySelector(".bha-rail i"),l=[...i.querySelectorAll(".bha-chapter")],p=0,m=()=>{p=0;let y=i.getBoundingClientRect(),v=window.innerHeight*.45,g=Math.max(0,Math.min(1,(v-y.top)/y.height));e.style.transform=`scaleY(${g.toFixed(4)})`,l.forEach(x=>x.classList.toggle("is-past",x.getBoundingClientRect().top<v))};this.onScroll=()=>{p||(p=requestAnimationFrame(m))},window.addEventListener("scroll",this.onScroll,{passive:!0}),window.addEventListener("resize",this.onScroll),m()}setupBios(){let i=this.querySelector(".bha-bio"),e=[...i.querySelectorAll(".bha-bio-card")],l=i.querySelector(".bha-bio-count"),p=i.querySelector(".bha-bio-panel"),m=0,y=null,v=g=>{m=(g+e.length)%e.length,e.forEach((x,I)=>{x.hidden=I!==m}),l.textContent=`${m+1} / ${e.length}`,p.scrollTop=0};this.querySelectorAll(".bha-person").forEach(g=>g.addEventListener("click",()=>{y=g,v(Number(g.dataset.i)),i.showModal()})),i.querySelector(".bha-bio-close").addEventListener("click",()=>i.close()),i.querySelector(".bha-bio-prev").addEventListener("click",()=>v(m-1)),i.querySelector(".bha-bio-next").addEventListener("click",()=>v(m+1)),i.addEventListener("click",g=>{g.target===i&&i.close()}),i.addEventListener("keydown",g=>{g.key==="ArrowRight"?v(m+1):g.key==="ArrowLeft"&&v(m-1)}),i.addEventListener("close",()=>{y&&y.focus({preventScroll:!0})})}setupAward(){let i=this.querySelector(".bha-award-video");!i||this.still||(this.awardIO=new IntersectionObserver(([e])=>{e.isIntersecting?(i.src||(i.src=i.dataset.src),i.play().catch(()=>{})):i.pause()},{rootMargin:"10% 0px"}),this.awardIO.observe(i))}};customElements.get("bh-about")||customElements.define("bh-about",Ae);})();
