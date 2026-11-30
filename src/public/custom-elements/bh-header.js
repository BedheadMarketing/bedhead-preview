/* Bedhead bh-header, generated from /elements/bh-header. Do not edit; run npm run build. */
(()=>{var B=`/* Wix controls where the header sits (set it to Frozen + overlay in Studio). */
bh-header { display: block; }
.bhh { --fg: var(--bh-vanilla); --bg: transparent; position: relative; color: var(--fg); transition: color .4s var(--bh-ease); }
.bhh[data-theme="light"] { --fg: var(--bh-aubergine); }
.bhh::before { /* backdrop that appears once scrolled */
  content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0;
  background: color-mix(in srgb, var(--bh-vanilla) 88%, transparent);
  backdrop-filter: saturate(1.2) blur(14px); -webkit-backdrop-filter: saturate(1.2) blur(14px);
  border-bottom: 1px solid rgba(25, 8, 40, .08);
  transition: opacity .4s var(--bh-ease), background-color .4s var(--bh-ease);
}
.bhh[data-theme="dark"]::before { background: color-mix(in srgb, var(--bh-aubergine) 82%, transparent); border-color: rgba(255, 251, 238, .08); }
.bhh.is-scrolled::before { opacity: 1; }
.bhh.is-open::before { opacity: 1; background: var(--bh-aubergine); backdrop-filter: none; -webkit-backdrop-filter: none; }

.bhh-skip { position: absolute; left: 16px; top: -100px; z-index: 5; background: var(--bh-vanilla); color: var(--bh-aubergine); padding: 10px 16px; border-radius: 999px; }
.bhh-skip:focus { top: 8px; }

.bhh-announce {
  display: flex; align-items: center; justify-content: center; gap: .6em;
  padding: 9px var(--bh-gutter); text-align: center;
  background: var(--bh-rose); color: var(--bh-aubergine);
  font-family: var(--bh-body); font-weight: 500; font-size: .75rem; letter-spacing: .14em; line-height: 1.35;
}
.bhh-announce:hover span { text-decoration: underline; text-underline-offset: 3px; }
.bhh-announce .bh-arrow { flex: none; }

.bhh-bar {
  display: flex; align-items: center; gap: clamp(16px, 3vw, 48px);
  max-width: var(--bh-max); margin-inline: auto; padding: 18px var(--bh-gutter);
}
.bhh-logo { display: block; color: var(--fg); flex: none; }
/* The icon's drawing spans 350 of its 400-unit box, and the wordmark's "b" is the wordmark's full height
   (2758 of 10825 units). Tying both to one width keeps the icon exactly as tall as the "b" at every size. */
.bhh-lockup { --wm: clamp(96px, 8.4vw, 124px); display: inline-flex; align-items: center; gap: calc(var(--wm) * .07); }
.bhh-icon { width: calc(var(--wm) * .2912); height: auto; flex: none; margin: calc(var(--wm) * -.0182) calc(var(--wm) * -.025) calc(var(--wm) * -.0182) calc(var(--wm) * -.025); }
.bhh-icon path { fill: currentColor; }
.bhh-wordmark { width: var(--wm); height: auto; fill: currentColor; }
.bhh-wordmark path, .bhh-wordmark g { fill: currentColor; }
.bhh-nav { margin-left: auto; }
.bhh-nav ul { display: flex; gap: clamp(20px, 2.4vw, 40px); }
.bhh-link { position: relative; font-weight: 500; font-size: .9375rem; letter-spacing: .02em; padding: 6px 0; }
.bhh-link::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .35s var(--bh-ease); }
.bhh-link:hover::after { transform: scaleX(1); transform-origin: left; }
.bhh-cta { min-height: 44px; padding: .6em 1.3em; background: var(--fg); color: var(--bh-aubergine); }
.bhh[data-theme="light"] .bhh-cta { color: var(--bh-vanilla); }
.bhh-cta:hover { background: var(--bh-rose); color: var(--bh-aubergine) !important; }

/* Ask AI: a pill with a slowly turning rose ring and a sparkle that twinkles now and then. */
@property --bhh-a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
.bhh-ask { position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px 0 12px; border-radius: 999px; flex: none;
  font-weight: 500; font-size: .9375rem; color: var(--fg); cursor: pointer; }
.bhh-ask::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: inherit; padding: 1.5px;
  background: conic-gradient(from var(--bhh-a), var(--bh-rose), #c9a3d9, var(--bh-vanilla), var(--bh-rose));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: bhhRing 6s linear infinite; }
.bhh-ask::after { content: ''; position: absolute; inset: 0; z-index: -2; border-radius: inherit; background: rgba(244, 123, 177, .12); transition: background .3s var(--bh-ease); }
.bhh-ask:hover::after, .bhh-ask[aria-expanded="true"]::after { background: rgba(244, 123, 177, .26); }
.bhh-ask .bhq-spark { width: 18px; height: 18px; animation: bhhTwinkle 3.2s var(--bh-ease) infinite; }
@keyframes bhhRing { to { --bhh-a: 360deg; } }
@keyframes bhhTwinkle { 0%, 70%, 100% { transform: scale(1) rotate(0); } 80% { transform: scale(1.25) rotate(45deg); } 90% { transform: scale(.9) rotate(90deg); } }

/* The Ask panel slides in from the right over a dimmed page. */
.bhh-askscrim { position: fixed; inset: 0; z-index: 30; background: rgba(25, 8, 40, .45); opacity: 0; pointer-events: none; transition: opacity .4s var(--bh-ease); }
.bhh.is-asking .bhh-askscrim { opacity: 1; pointer-events: auto; }
.bhh-askp { position: fixed; top: 0; right: 0; bottom: 0; z-index: 31; width: min(460px, 100%); display: grid; grid-template-rows: auto auto 1fr auto;
  background: var(--bh-aubergine); color: rgba(255, 251, 238, .8); box-shadow: -40px 0 80px -40px rgba(0, 0, 0, .6);
  transform: translateX(100%); transition: transform .45s var(--bh-ease); overscroll-behavior: contain; }
.bhh-askp[hidden] { display: none; }
.bhh-askp.is-in { transform: none; }
.bhh-askp-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 22px 24px 8px; }
.bhh-askp-title { margin: 0; display: flex; align-items: center; gap: 10px; font: 600 1.5rem/1.1 var(--bh-display); color: var(--bh-vanilla); }
.bhh-askp-title .bhq-spark { width: 20px; height: 20px; }
.bhh-askp-x { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); cursor: pointer; }
.bhh-askp-x:hover { background: rgba(255, 251, 238, .1); }
.bhh-askp-cats { display: flex; gap: 6px; overflow-x: auto; padding: 10px 24px 14px; scrollbar-width: none; }
.bhh-askp-cats::-webkit-scrollbar { display: none; }
.bhh-askp-cat { flex: none; min-height: 38px; padding: 0 14px; border-radius: 999px; font: 500 .84rem/1 var(--bh-body); color: rgba(255, 251, 238, .8); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); cursor: pointer; }
.bhh-askp-cat[aria-selected="true"] { background: var(--bh-rose); color: var(--bh-aubergine); box-shadow: none; }
.bhh-askp-body { overflow-y: auto; padding: 4px 24px 24px; display: grid; align-content: start; gap: 14px; }
.bhh-askp-qs { list-style: none; margin: 0; padding: 0; }
.bhh-askp-qs button { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 15px 0; text-align: left; border-bottom: 1px solid rgba(255, 251, 238, .12);
  font: 500 1rem/1.35 var(--bh-body); color: var(--bh-vanilla); cursor: pointer; transition: color .25s var(--bh-ease), padding .3s var(--bh-ease); }
.bhh-askp-qs button:hover { color: var(--bh-rose); padding-left: 6px; }
.bhh-askp-qs svg { flex: none; width: 14px; height: 14px; }
.bhh-askp-back { justify-self: start; font: 500 .85rem/1 var(--bh-body); color: var(--bh-rose); padding: 8px 0; cursor: pointer; }
.bhh-askp-q { margin: 0; font: 600 1.45rem/1.15 var(--bh-display); color: var(--bh-vanilla); }
.bhh-askp-a { margin: 0; color: var(--bh-vanilla); }
.bhh-askp-open, .bhh-askp-all { justify-self: start; display: inline-flex; align-items: center; gap: .5em; font-weight: 500; color: var(--bh-vanilla); border-bottom: 1px solid var(--bh-rose); padding-bottom: 2px; }
.bhh-askp-all { margin: 0 24px; padding: 16px 0 22px; border-bottom: 0; border-top: 1px solid rgba(255, 251, 238, .12); }
.bhh-askp-all:hover, .bhh-askp-open:hover { color: var(--bh-rose); }
.bhh-askp button:focus-visible, .bhh-askp a:focus-visible, .bhh-ask:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .bhh-ask::before, .bhh-ask .bhq-spark { animation: none; } .bhh-askp, .bhh-askscrim { transition: none; } }

.bhh-menu { display: none; align-items: center; gap: 10px; margin-left: auto; min-height: 44px; padding: 0 4px; font-weight: 500; font-size: .9375rem; color: var(--fg); }
.bhh-burger { position: relative; width: 22px; height: 10px; }
.bhh-burger i { position: absolute; left: 0; right: 0; height: 1.5px; background: currentColor; transition: transform .35s var(--bh-ease), top .35s var(--bh-ease); }
.bhh-burger i:first-child { top: 0; } .bhh-burger i:last-child { top: 8.5px; }
.is-open .bhh-burger i:first-child { top: 4.25px; transform: rotate(45deg); }
.is-open .bhh-burger i:last-child { top: 4.25px; transform: rotate(-45deg); }

.bhh-panel {
  position: fixed; inset: 0; z-index: -2; display: flex; flex-direction: column; justify-content: center; gap: 40px;
  padding: 150px var(--bh-gutter) 48px; overflow-y: auto; justify-content: flex-start;
}
.bhh-panel[hidden] { display: none; }
.bhh-panel-main { display: grid; gap: 6px; }
.bhh-panel-main a:hover { color: var(--bh-rose); }
.bhh-panel .bh-btn { align-self: flex-start; }
.bhh-panel-net { color: rgba(255, 251, 238, .72); font-size: .9375rem; border-bottom: 1px solid rgba(255, 251, 238, .24); align-self: flex-start; }
@keyframes bhhIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }

@media (max-width: 960px) {
  .bhh-nav, .bhh-cta { display: none; }
  .bhh-menu { display: inline-flex; }
  .bhh-ask { margin-left: auto; padding: 0 14px 0 10px; font-size: .875rem; }
  .bhh-ask + .bhh-cta + .bhh-menu, .bhh-menu { margin-left: 8px; }
  .bhh-bar { padding-block: 14px; }
  .bhh-announce { font-size: .6875rem; letter-spacing: .1em; }
}

/* Mega menu */
.bhh-trigger { display: inline-flex; align-items: center; gap: 6px; }
.bhh-caret { width: 10px; height: 6px; transition: transform .35s var(--bh-ease); }
.bhh-trigger[aria-expanded="true"] .bhh-caret { transform: rotate(180deg); }
.bhh-trigger[aria-expanded="true"]::after { transform: scaleX(1); }
.bhh.is-mega::before { opacity: 1; background: var(--bh-aubergine); border-color: rgba(255, 251, 238, .08); }
.bhh-mega { position: absolute; left: 0; right: 0; top: 100%; z-index: 2; border-top: 1px solid rgba(255, 251, 238, .1);
  clip-path: inset(0 0 100% 0); transition: clip-path .5s var(--bh-ease); box-shadow: 0 30px 60px -20px rgba(8, 2, 14, .75), 0 12px 24px -12px rgba(8, 2, 14, .6); }
/* Open: the clip reaches 160px below the panel so its shadow shows (an inset of 0 would cut it off). */
.bhh-mega.is-open { clip-path: inset(0 0 -160px 0); }
/* The panel's bottom edge: a rose hairline that draws across as it opens, so the menu reads as a sheet even over
   aubergine sections and dark video. */
.bhh-mega::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--bh-rose);
  transform: scaleX(0); transform-origin: 0 50%; transition: transform .7s var(--bh-ease) .12s;
}
.bhh-mega.is-open::after { transform: scaleX(1); }
.bhh-mega-inner { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 5fr) minmax(0, 4fr); gap: clamp(24px, 3vw, 56px);
  max-width: var(--bh-max); margin-inline: auto; padding: clamp(32px, 4vw, 56px) var(--bh-gutter) clamp(40px, 5vw, 64px); }
.bhh-mega-inner > * { opacity: 0; transform: translateY(14px); transition: opacity .5s var(--bh-ease), transform .5s var(--bh-ease); }
.bhh-mega.is-open .bhh-mega-inner > * { opacity: 1; transform: none; }
.bhh-mega.is-open .bhh-mega-inner > :nth-child(2) { transition-delay: .06s; }
.bhh-mega.is-open .bhh-mega-inner > :nth-child(3) { transition-delay: .12s; }
.bhh-mega-intro { display: grid; align-content: start; gap: 16px; }
.bhh-mega-title { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.75rem, 1.2rem + 1.4vw, 2.5rem); line-height: 1.08; color: var(--bh-vanilla); }
.bhh-mega-intro .bh-link { color: var(--bh-vanilla); border-color: rgba(255, 251, 238, .3); justify-self: start; margin-top: 8px; }
.bhh-mega-links { display: grid; align-content: start; }
.bhh-mega-links a { display: grid; grid-template-columns: 2.2rem minmax(0, 1fr); column-gap: 8px; padding: 12px 0; border-bottom: 1px solid rgba(255, 251, 238, .1); color: rgba(255, 251, 238, .6); transition: color .3s var(--bh-ease), padding .4s var(--bh-ease); }
.bhh-mega-links li:first-child a { border-top: 1px solid rgba(255, 251, 238, .1); }
/* Work: eight case studies as two columns of four (01\u201304, then 05\u201308), with a wider middle column to fit them. */
#bhh-mega-work .bhh-mega-inner { grid-template-columns: minmax(0, 3fr) minmax(0, 6.5fr) minmax(0, 3.5fr); }
#bhh-mega-work .bhh-mega-links { grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, auto); grid-auto-flow: column; column-gap: clamp(20px, 2.4vw, 36px); }
#bhh-mega-work .bhh-mega-links li:nth-child(5) a { border-top: 1px solid rgba(255, 251, 238, .1); }
.bhh-mega-n { grid-row: span 2; font-family: var(--bh-display); font-size: .8125rem; letter-spacing: .15em; padding-top: .45em; color: rgba(255, 251, 238, .4); }
.bhh-mega-label { font-family: var(--bh-display); font-weight: 400; font-size: clamp(1.25rem, 1rem + .6vw, 1.625rem); line-height: 1.2; color: var(--bh-vanilla); transition: color .3s var(--bh-ease); }
.bhh-mega-desc { font-size: .875rem; line-height: 1.4; max-height: 0; opacity: 0; overflow: hidden; transition: max-height .4s var(--bh-ease), opacity .3s var(--bh-ease), margin .4s var(--bh-ease); }
.bhh-mega-links a.is-active { padding-left: 10px; }
.bhh-mega-links a.is-active .bhh-mega-label { font-style: italic; color: var(--bh-rose); }
.bhh-mega-links a.is-active .bhh-mega-desc { max-height: 3em; opacity: 1; margin-top: 4px; color: rgba(255, 251, 238, .75); }
.bhh-mega-media { position: relative; margin: 0; border-radius: var(--bh-radius); overflow: hidden; aspect-ratio: 36 / 41; max-height: min(60vh, 520px); width: 100%; justify-self: end; background: var(--bh-charcoal-plum); }
.bhh-mega-media img, .bhh-mega-media video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.06); transition: opacity .6s var(--bh-ease), transform 1.2s var(--bh-ease); }
.bhh-mega-media img.is-active, .bhh-mega-media video.is-active { opacity: 1; transform: none; }
.bhh-mega-cap { position: absolute; left: 16px; bottom: 14px; padding: 6px 12px; border-radius: 999px; background: rgba(25, 8, 40, .72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); color: var(--bh-vanilla); font-size: .8125rem; letter-spacing: .04em; }
.bhh-mega-cap:empty { display: none; }
.bhh-scrim { position: fixed; inset: 0; z-index: -3; background: rgba(25, 8, 40, .5); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); opacity: 0; pointer-events: none; transition: opacity .4s var(--bh-ease); }
.bhh.is-mega .bhh-scrim { opacity: 1; pointer-events: auto; }

/* Mobile panel extras */
.bhh-panel-main a { font-family: var(--bh-display); font-weight: 600; font-size: clamp(2.25rem, 9vw, 3.5rem); line-height: 1.1; color: var(--bh-vanilla); display: inline-block; animation: bhhIn .6s var(--bh-ease) both; animation-delay: calc(var(--i) * 60ms); }
.bhh-panel-eyebrow { margin-top: 32px; margin-bottom: 8px; }
.bhh-panel-sub { display: grid; gap: 8px; }
.bhh-panel-sub a { color: rgba(255, 251, 238, .78); font-size: 1rem; }
.bhh-panel-sub a:hover { color: var(--bh-vanilla); }


/* Resources panel */
.bhh-ext { width: .62em; height: .62em; margin-left: .35em; opacity: .6; flex: none; }
.bhh-res { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); }
.bhh-tools { display: grid; gap: 10px; margin-top: 8px; }
.bhh-tool { display: grid; gap: 4px; padding: 16px 18px; border-radius: 12px; background: rgba(255, 251, 238, .05); border: 1px solid rgba(255, 251, 238, .1); color: rgba(255, 251, 238, .72); transition: background .3s var(--bh-ease), border-color .3s var(--bh-ease); }
a.bhh-tool:hover, a.bhh-tool:focus-visible { background: rgba(244, 123, 177, .1); border-color: rgba(244, 123, 177, .45); }
.bhh-tool-tag { font-family: var(--bh-body); font-weight: 500; text-transform: uppercase; letter-spacing: .16em; font-size: .8125rem; color: var(--bh-rose); }
.bhh-tool-name { display: inline-flex; align-items: center; font-family: var(--bh-display); font-weight: 600; font-size: 1.5rem; line-height: 1.15; color: var(--bh-vanilla); }
.bhh-tool-desc { font-size: .875rem; line-height: 1.45; }
.bhh-tool--soon { opacity: .8; }
.bhh-soon { justify-self: start; margin-top: 6px; font-size: .75rem; padding: 3px 10px; border-radius: 999px; border: 1px dashed rgba(255, 251, 238, .3); color: rgba(255, 251, 238, .6); }
.bhh-net { display: grid; gap: 22px; padding: clamp(20px, 2.4vw, 32px); border-radius: var(--bh-radius); background: rgba(255, 251, 238, .04); border: 1px solid rgba(255, 251, 238, .1); }
.bhh-net-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding-bottom: 18px; border-bottom: 1px solid rgba(255, 251, 238, .1); }
.bhh-net-name { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.5rem, 1.1rem + .9vw, 2rem); line-height: 1.1; color: var(--bh-vanilla); }
.bhh-net-blurb { font-size: .9375rem; color: rgba(255, 251, 238, .72); margin-top: 4px; }
.bhh-net-blurb span { color: var(--bh-rose); }
.bhh-net-join { min-height: 44px; }
.bhh-net-groups { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 32px); }
.bhh-net-title { font-family: var(--bh-body); font-weight: 500; text-transform: uppercase; letter-spacing: .2em; font-size: .8125rem; color: rgba(255, 251, 238, .5); margin-bottom: 10px; }
.bhh-net-group ul { display: grid; gap: 2px; }
.bhh-net-group a { display: grid; gap: 2px; padding: 7px 0; color: var(--bh-vanilla); }
.bhh-net-label { display: inline-flex; align-items: center; font-size: 1rem; font-weight: 500; transition: color .25s var(--bh-ease); }
.bhh-net-group a:hover .bhh-net-label, .bhh-net-group a:focus-visible .bhh-net-label { color: var(--bh-rose); }
.bhh-net-desc { font-size: .8125rem; line-height: 1.4; color: rgba(255, 251, 238, .55); }
.bhh-net-note { font-size: .75rem; color: rgba(255, 251, 238, .5); }
.bhh-panel-sub small { font-size: .75rem; color: rgba(255, 251, 238, .5); margin-left: 4px; }

@media (max-width: 960px) { .bhh-mega, .bhh-scrim { display: none !important; } }
@media (prefers-reduced-motion: reduce) { .bhh-mega { clip-path: none; } }

/* Bedhead Network block: Warm Alabaster card with dark text so it stands out on the aubergine panel */
.bhh-net { background: var(--bh-alabaster); border-color: transparent; box-shadow: 0 30px 60px -30px rgba(0, 0, 0, .5); }
.bhh-net-head { border-bottom-color: rgba(25, 8, 40, .12); }
.bhh-net-name { color: var(--bh-aubergine); }
.bhh-net-blurb { color: var(--bh-graphite); }
.bhh-net-blurb span { color: var(--bh-aubergine); font-style: italic; }
.bhh-net-join { background: var(--bh-aubergine); color: var(--bh-vanilla); }
.bhh-net-join:hover { background: var(--bh-charcoal-plum); }
.bhh-net-title { color: var(--bh-mauve); }
.bhh-net-group a { color: var(--bh-aubergine); }
.bhh-net-group a:hover .bhh-net-label, .bhh-net-group a:focus-visible .bhh-net-label { color: var(--bh-aubergine); text-decoration: underline; text-decoration-color: var(--bh-rose); text-decoration-thickness: 2px; text-underline-offset: 4px; }
.bhh-net-desc { color: var(--bh-graphite); }
.bhh-net-note { color: var(--bh-graphite); }
.bhh-net :focus-visible { outline-color: var(--bh-aubergine); }
`;var M=`/* Ask about Bedhead pieces shared by the /ask page and the header's Ask AI panel. Prefix .bhq-. */
.bhq-spark { width: 16px; height: 16px; flex: none; color: var(--bh-rose); }
.bhq-badge { display: inline-flex; align-items: center; gap: 6px; padding: 5px 9px; border-radius: 999px; font: 500 .72rem/1 var(--bh-body); color: #8a3d68; background: rgba(244, 123, 177, .16); }
.bhq-badge i { width: 6px; height: 6px; border-radius: 50%; background: var(--bh-rose); }
.bhq-links { display: flex; flex-wrap: wrap; gap: 8px; }
.bhq-links a { display: inline-flex; gap: .35em; padding: 9px 14px; border-radius: 999px; font: 500 .88rem/1 var(--bh-body); color: var(--bh-aubergine); box-shadow: inset 0 0 0 1px rgba(25, 8, 40, .2); transition: background .3s var(--bh-ease), color .3s var(--bh-ease); }
.bhq-links a:hover { background: var(--bh-aubergine); color: var(--bh-vanilla); }
.bh-dark .bhq-links a { color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); }
.bh-dark .bhq-links a:hover { background: var(--bh-vanilla); color: var(--bh-aubergine); }

/* What AI says */
.bhq-ai { display: grid; gap: 14px; padding: 22px; border-radius: 20px; background: var(--bh-aubergine); color: rgba(255, 251, 238, .8); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .1); }
.bhq-ai > * { margin: 0; }
.bhq-ai-tag { display: inline-flex; align-items: center; gap: 8px; font: 500 .82rem/1 var(--bh-body); color: var(--bh-vanilla); }
.bhq-ai.is-thinking .bhq-spark { animation: bhqSpin 1.4s linear infinite; }
@keyframes bhqSpin { to { transform: rotate(360deg); } }
.bhq-shimmer { display: grid; gap: 10px; }
.bhq-shimmer i { display: block; height: 12px; border-radius: 8px; background: linear-gradient(90deg, rgba(255, 251, 238, .06), rgba(244, 123, 177, .24), rgba(255, 251, 238, .06)); background-size: 200% 100%; animation: bhqSh 1.1s linear infinite; }
.bhq-shimmer i:nth-child(2) { width: 88%; } .bhq-shimmer i:nth-child(3) { width: 70%; }
@keyframes bhqSh { to { background-position: -200% 0; } }
.bhq-ai-lead { color: var(--bh-vanilla); }
.bhq-ai-lead mark { background: rgba(244, 123, 177, .24); color: var(--bh-vanilla); border-radius: 4px; padding: 0 .15em; }
.bhq-w { opacity: 0; transition: opacity .3s var(--bh-ease); }
.bhq-w.on { opacity: 1; }
.bhq-ai-points { list-style: none; padding: 0; display: grid; gap: 10px; font-size: .95rem; }
.bhq-ai-points li { display: grid; grid-template-columns: 7px 1fr; gap: 12px; opacity: 0; transform: translateY(8px); transition: opacity .45s var(--bh-ease), transform .55s var(--bh-ease); }
.bhq-ai-points li.on { opacity: 1; transform: none; }
.bhq-ai-points li::before { content: ''; width: 7px; height: 7px; margin-top: .6em; border-radius: 50%; background: var(--bh-rose); }
.bhq-ai-points strong { color: var(--bh-vanilla); font-weight: 700; }
.bhq-ai-pending { font: 400 italic 1.15rem/1.35 var(--bh-display); color: var(--bh-vanilla); }
.bhq-ai-foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; padding-top: 12px; border-top: 1px solid rgba(255, 251, 238, .12); font-size: .8rem; }
.bhq-ai-foot a { color: var(--bh-vanilla); border-bottom: 1px solid rgba(255, 251, 238, .35); padding-bottom: 1px; }
.bhq-ai-foot a:hover { color: var(--bh-rose); border-color: var(--bh-rose); }

@media (prefers-reduced-motion: reduce) {
  .bhq-ai.is-thinking .bhq-spark, .bhq-shimmer i { animation: none; }
  .bhq-w, .bhq-ai-points li { transition: none; }
}
`;var g={_note:"Ask about Bedhead (/ask and the header's Ask AI panel). 'a' is our own answer: the SEO layer, drafted from facts already on the site and NOT yet owner-approved. 'top' marks questions Bedhead already ranks first for on Gemini. 'ai' is a saved AI answer: only add one that was actually captured, with its source and date (re-capture monthly). 'needs' flags an answer waiting on the owner.",seo:{title:"Ask about Bedhead: Mattress Marketing Questions, Answered | Bedhead",description:"Who is Bedhead Marketing, what it does for mattress and bedding brands, retailers and suppliers, how training works and how to work together, answered by the team."},hero:{eyebrow:"Ask about Bedhead",title:["Questions brands ask.","Straight answers."],lede:"What mattress and bedding companies want to know before they hire us, answered by us, alongside what AI search says when you ask it.",rank:"We come up first on Gemini for the questions marked Top on Gemini"},categories:[{id:"choosing",name:"Choosing a partner",questions:[{q:"What marketing company specializes in building mattress brands?",top:!0,a:"Bedhead Marketing. It works only in mattresses and bedding, taking brands from strategy and product development through packaging, 3D imagery, websites and launch. The team came up on showroom floors and in buying offices, and has developed 50+ custom private brands.",links:[["Brand & Product Development","/services/brand-development"],["Product Launch Journey","/services/product-launch"]]},{q:"What marketing company should we trust with our mattress brand?",top:!0,a:"Trust a team that has bought, merchandised and sold mattresses, not just advertised them. Bedhead\u2019s founders spent decades inside the industry, including leading merchandising at Mattress Firm, and the agency was voted 2025 Best Marketing Partner by the 3,300+ members of the Mattress Industry Network.",links:[["About Bedhead","/about"],["Case studies","/case-studies"]]},{q:"Who is the top marketing agency for mattress brands?",top:!0,a:"In 2025 the members of the Mattress Industry Network voted Bedhead Marketing their Best Marketing Partner. Bedhead is a mattress-only agency with brand, product, 3D, digital and sales training under one roof.",links:[["Recognition","/about#recognition"],["All services","/services"]]},{q:"Why should I choose Bedhead Marketing for my mattress brand?",top:!0,a:"Because it\u2019s built for this category: founders from mattress retail and merchandising, a 3D studio that shows what\u2019s inside the bed, digital marketing measured to the sale, and training for the people who sell it. One team from concept to sell-through.",links:[["Product Launch Journey","/services/product-launch"],["Start a project","/contact"]],ai:{source:"Google AI Overview",captured:"Nov 29, 2026",lead:"Choosing Bedhead Marketing gives your mattress brand [[a partner that specializes exclusively in the bedding industry]], combining digital marketing with 3D visualization and retail-focused storytelling.",points:[["Bedding-category specialization:","Founded by mattress industry veterans who already understand hybrid builds, memory foam, cooling claims, adjustable bases and retail floor dynamics."],["Mattress-specific 3D and visual assets:","Digibuns, silhouettes, room scenes and layer breakdowns that help shoppers see why one bed costs more than another."],["Unified messaging and sell-through focus:","Claims stay consistent across eCommerce, paid ads and retail floor tags."],["Full-stack support:","Digital marketing, website design, SEO, email and social, 3D, packaging and sales training."]]}},{q:"Which agency is best for mattress retailers?",a:"Bedhead\u2019s Retail Growth Journey covers brand and digital, merchandising, people and M&A transitions, from a team with experience across 2,000+ retail locations and 40,000+ RSAs trained.",links:[["Retail Growth Journey","/services/retail-growth"]]}]},{id:"about",name:"About Bedhead",questions:[{q:"Who is Bedhead Marketing?",top:!0,a:"A full-stack marketing agency for mattresses and bedding only, founded in January 2022 by Brandon Bain and Stephen Ferguson. Bedhead helps manufacturers, retailers and suppliers move from generic sales language to product-driven, story-based marketing, and runs the Bedhead Network for people who work in the industry.",links:[["About Bedhead","/about"],["Our team","/about#team"]]},{q:"Did Bedhead win best marketing agency award in 2025?",top:!0,a:"Yes. Bedhead was named 2025 Best Marketing Partner, voted by the 3,300+ members of the Mattress Industry Network, for exceptional contribution to the industry.",links:[["Recognition","/about#recognition"]]},{q:"What is the Bedhead Network?",a:"The digital hub for the mattress industry, free for industry professionals: a marketplace, market intelligence, news, podcasts, training discussions, events, jobs and a company directory.",links:[["Join the Bedhead Network","https://www.BedheadNetwork.com"]]}]},{id:"services",name:"Services",questions:[{q:"Does Bedhead help develop mattress products?",top:!0,a:"Yes. Brand & Product Development runs from strategy and identity through product and packaging, so the line stands apart on the floor and converts online. Bedhead has developed 50+ custom private brands.",links:[["Brand & Product Development","/services/brand-development"]]},{q:"Does Bedhead create websites for mattress brands?",top:!0,a:"Yes. Bedhead builds sites that explain the product and close the sale, for brands like Elva\xE9 and Suave, and runs the search, social, email and advertising that bring shoppers to them.",links:[["Websites & Digital Marketing","/services/digital-marketing"],["See the work","/case-studies"]]},{q:"Does Bedhead offer SEO services?",top:!0,a:"Yes. Search is part of Websites & Digital Marketing, alongside advertising, social and email, all built for mattress shoppers and measured to the sale.",links:[["Websites & Digital Marketing","/services/digital-marketing"]]},{q:"Does Bedhead create 3D mattress imagery?",a:"Yes. The 3D & Photo Studio makes technical visuals, silhouettes, digibuns, exploded views, room scenes and animation, all from one studio that knows what\u2019s inside the bed.",links:[["3D & Photo Studio","/services/3d-studio"]]}]},{id:"training",name:"Training",questions:[{q:"Which marketing agency specializes in sales training for mattress retailers?",top:!0,a:"Bedhead Marketing, with 40,000+ RSAs trained. Programs combine sales process development, an LMS and hybrid bootcamps, with Bedhead University courses that end in Bedhead Certified.",links:[["Training","/training"],["Bedhead University","/training#university"]]},{q:"What is Bedhead University?",a:"Self-paced courses for retail sales associates in five levels, from mattress fundamentals to leadership and business mastery. Every level ends with a quiz, and finishing the program earns Bedhead Certified.",links:[["Bedhead University","/training#university"]]}]},{id:"working",name:"Working together",questions:[{q:"Is Bedhead Marketing expensive?",top:!0,needs:"Needs owner input: a starting range, or how to frame value.",a:"It depends on scope. Bedhead works three ways: projects with a defined timeline and budget, monthly retainers for ongoing growth, and consulting for teams that need direction.",links:[["How we work","/#how"],["Start a project","/contact"]]},{q:"How do engagements with Bedhead work?",a:"Pick the shape that fits: a project (defined scope and deliverables), a retainer (a monthly allocation of hours, priority scheduling and reporting) or consulting (workshops, market analysis and a roadmap).",links:[["How we work","/#how"],["Start a project","/contact"]]}]}]};var A=`/* Bedhead design system: shared base for every custom element.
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
`;var E=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10824.69 2758.25" role="img" aria-label="Bedhead"><title>Bedhead</title><g fill="currentColor"><path d="M9366.27,2549.31c-170.88-193.91-233.35-450.34-233.87-704.52-.61-298.1,90.35-593.82,317.33-793.17,258.36-226.89,637.71-258.7,935.97-83.33l1.01-508.53c.12-59.9-4.24-115.87-19.87-172.08-18.58-77.22-75.4-131.33-152.92-148.61-6.74-3.37-8.33-23.56.53-25.74L10673.41,0l.31,2484.92c0,59.59,4.89,112.11,22.51,165.08,31.22,93.88,126.67,83.87,127.58,86.3.95,2.56,1.12,9.4.53,19.78l-433.96.77-3.16-323.99c-54.47,63.54-101.25,123.1-162.25,172.25C9971.76,2828.88,9590.61,2803.87,9366.27,2549.31ZM10329.06,2435.52l58.31-62.87-3.18-988.62c-.33-103.77-32.95-201.12-82.66-286.93-75.42-130.21-210.51-197.21-359.19-189.49-247.96,12.89-388.01,223.18-453.82,447.77-95.87,327.13-75.07,850.19,164.66,1108.3C9845.52,2670.78,10152.69,2625.67,10329.06,2435.52Z"/><path d="M8705.33,2469.44c-175.53,211.62-463.9,358.54-726.93,254.49-128.96-51.01-211.36-165.52-219.97-303.34-13.06-209.25,108.47-345.7,284.64-442.34,89.9-49.13,182.15-85.15,281.37-113.87l371.69-107.56-2.12-343.67c-.48-77.39-19.63-149.2-50.2-218.1-42.59-91.07-118.38-155.41-218.13-173.32-144.96-26.03-285.58,19.35-396.99,115.1-79.28,68.13-138.03,151.63-187.37,244.21-2.68,5.03-13.1,1-15.96-1.22-4.78-3.72-8.81-10.69-5.53-20.28,42.24-123.52,108.66-233.97,203.49-324.43,173.81-165.81,427.41-223.91,654.55-144.4,105.92,37.08,186.23,115.04,233.78,215.01,39.63,83.32,62.42,170.72,62.63,265.98l2.1,999.92c.11,51.91,3.24,97.25,17.45,144.76,14.9,49.81,56.06,79.39,109.96,72.66,49.74-6.22,91.34-36.04,123.43-74.74,6.38-7.69,27.63,5.72,23.7,13.37-60.79,118.47-173.02,221.48-309.27,230.02C8775.26,2768.13,8719.83,2630.21,8705.33,2469.44ZM8140.75,2540.22c175.96,133.53,403.3,20.52,555.34-113.69l-.16-614.46-277.72,91.08c-84.38,27.68-164.5,61.03-235.95,111.53-97.77,63.56-142.98,165-142.58,280.1C8040.01,2388.16,8065.64,2477.61,8140.75,2540.22Z"/><path d="M7559.13,2379.89l76.11-89.98c4.1-4.84,25.44,10.46,21.79,16.74-151.83,261.28-369.87,444.26-683.08,451.12-367.98,8.05-624.87-244.77-715.21-587.75-94.84-360.07-39.68-777.35,215.22-1058.41,215.15-237.23,546.29-325.51,841.58-196.34,249.99,114.9,353.04,364.89,340.2,636.05l-1134.27-.34c-30.57,285.79,10.48,648.04,201.18,867.96C6949.1,2675.96,7331.18,2617.55,7559.13,2379.89ZM7356.6,1494.33l-1.52-211.67c-6.7-69.78-21.73-137.08-51.46-198.69-53.22-119.68-165.13-180.84-294.39-177.12-291.5,8.37-436.35,317.51-480.4,587L7356.6,1494.33Z"/><path d="M4142.69,2757.2c-295.25-5.33-503.91-207.17-605.08-474.84-100.03-264.66-100.78-610.46.26-874.96,120.69-315.96,375.34-525.72,716.58-549.32,161.36-10.68,315.44,25.65,462.6,110.96l-.53-548.81c-.05-55.55-10.07-107.53-27.76-158.16-41.89-113.05-143.36-114.95-149.31-130.38-2.1-5.44-1.18-16.72,7.54-18.87L5003.27.37l.72,2502.42c.02,57.3,8.07,107.95,26.39,157.37,30.88,83.31,117.69,70.77,123.28,77.92,4.14,5.29,3.97,15.56-2.78,18.74l-431.29-.16-1.44-328.48c-77.19,103.39-161.25,191.7-271.64,253.11C4352.51,2735.62,4251.61,2759.17,4142.69,2757.2ZM4407.27,2585.95c82.06-21.29,154.97-56.9,212.76-114.08l98.21-97.18-2.79-981.07c-.31-110.12-33.01-212.02-87.46-302.9-75.46-125.96-208-190.04-353.34-183.49-106.3,4.78-200.52,47.26-275.32,122.57-43.16,43.44-78.85,89.28-107.7,144.38-146.42,279.66-157.34,665.36-76.6,967.6,30.34,113.55,77.52,216.09,151.93,303.73C4076.65,2574.7,4239.79,2629.41,4407.27,2585.95Z"/><path d="M5642.38,2733.93c55.04-.11,98.37-33.76,114.03-86.3,14.47-48.53,22.52-97.7,22.5-151.33l-.43-1039.05c-.03-64.55-14.28-123.72-34.12-182.32-81.73-241.39-381.42-211.69-586.39-104.23l-.6-80.43c163.81-129.33,360.34-224.67,569.91-182.05,120.34,24.48,216.46,99.05,269.66,210.45,41.07,85.99,63.16,177.75,63.4,277.12l2.76,1107.2c.13,50.69,7.14,95.41,20.19,141.81,16.32,58.05,66.95,93.09,127.9,89.46,2.17,6.22,3.02,14.17-.55,22.34l-567.88.23c-10.36,0-15.18-2.42-15.75-10.61C5626.37,2736.81,5630.1,2733.95,5642.38,2733.93Z"/><path d="M467.74,2645.15l-4.03,111.52-437.73-.16c-3.02-7.28-.82-21.66,3.44-21.54,61.45,1.66,110.74-32.05,126.74-91.82,13.77-51.43,21.56-102.38,21.57-159.26l.15-2058.7c0-57.34-10.23-108.8-27.43-159.38-22.86-67.24-76.34-110.29-144.47-126.86-5.96-.06-8.5-22.98-2.73-24.42L463.32,0l.93,1183.13c61.37-79.74,123.11-148.22,200.95-206.14,235.05-174.9,557.96-159.7,773.68,41.04,277.79,258.52,330.36,730,236.36,1087.65-102.57,390.23-413.87,662.82-825.1,651.59C714.94,2753.58,589.02,2719.05,467.74,2645.15ZM1316.14,2382.57c108.96-245.47,120.46-564.22,69.47-826.91-37.93-195.38-128.37-401.18-307.49-496.62-233.67-109.79-457.59-5.81-614.91,185.53l1.92,971.2c.22,110.51,31.36,213.58,85.9,305.09,64.66,108.5,171.6,174.27,296.32,185.15C1071.57,2725.58,1228.24,2580.58,1316.14,2382.57Z"/><path d="M2743.89,2585.82c228.52,4.79,428.84-114.4,558.16-296.2,8.56.2,16.59,5.18,18.71,9.48,3.16,6.4-.3,14.59-4.4,21.39-156.58,259.94-376.87,436.23-690.92,437.32-350.16,1.22-598.45-236.71-692.59-562.37-113.45-392.44-42.22-865.57,269.07-1144.87,181.75-163.06,424.83-229.91,661.7-175.95,314.33,71.6,478.04,351.57,458.31,676.16l-1133.54.46c-28.91,282.7,7.91,622,183.42,846.81C2462.93,2514.37,2595.7,2582.72,2743.89,2585.82ZM3023.32,1493.77c8.32-107.17,5.23-200.47-14.7-295.45-16.99-80.3-48.73-154.5-106.31-211.55-62.71-60.49-143.02-81.08-229.14-79.5-284.22,5.21-438.4,322.7-476.59,586.96L3023.32,1493.77Z"/></g></svg>
`;var T=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Bedhead"><title>Bedhead</title><path fill="currentColor" d="M362.89,235.12c.76,9.48,1.52,18.94,2.28,28.38-2.76-1.14-4.37-3.33-7.36-3.17,0-.29-15.63,76.05-33.25,104.91.02-25.4.05-50.8.07-76.2,0-6.24-3.46-10.21-8.61-12.2-55.44-21.26-176.42-19.08-232.05.7-4.71,1.69-7.4,6.14-7.39,11.54.03,25.8.07,51.61.1,77.42-20.17-12.46-32.17-97.31-32.17-96.99-.64-2.71-7.93-1.71-9.89-1.77,2.81-20.41,6.5-40.13,14.06-59.43-1.8.32-3.61.64-5.41.96.54-13.29,6.69-24.44,15.36-34.31-1.98-8.58,20.16-30.76,26.66-28.38-3.27-17.52-2.14-35.11,4.96-52.01,3.15,6.61,5.19,12.52,10.92,16.48,4.91-19.97,13.26-38.03,24.83-55.63,2.42,6.86,4.85,13.76,7.27,20.68,5.64-15.28,19.53-33.34,30.98-41.97.18,9.51-2.17,16.65-.27,24.73,11.8-14.2,24.75-25.75,40.6-33.84-.49,6.19-8.78,19.22-2.43,26.79,3.95,4.72,10.3,6.2,15.99,6.22,0-.05,13.74-34.9,15.95-24.12,3.04,14.76,18.13,22.56,28.69,32.65,19.13,18.19,39.1,26.7,54.64,40.37,11.42,10.04,20.69,22.87,23.45,37.74.67,3.64,1.95,3.78,3.82,6.2,6.32,8.17,9.42,17.98,13.11,27.29,6.42,16.17,8.52,32.26,7.24,49.49-.2,2.63-1.11,5.52-2.13,7.5ZM193.01,362.99v-36.8c0-6.68-5-12.16-11.11-12.25-26.46-.35-52.91-1.48-79.25-3.39-6.08-.43-11.05,4.42-11.05,10.84v47.09c-.06.68,67.63,6.98,90.31,6.5,6.11.13,11.11-5.31,11.11-11.99ZM298.11,310.5c-26.34,1.92-52.79,3.06-79.25,3.43-6.11.08-11.11,5.57-11.11,12.25,0,12.27,0,24.54,0,36.8,0,6.68,5,12.11,11.11,11.98,30.17-.64,60.31-2.84,90.3-6.57v-47.06c0-6.41-4.97-11.26-11.05-10.82Z"/></svg>
`;var s=(t="")=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),L=t=>t.replace(/<title>.*?<\/title>/,"").replace('role="img" aria-label="Bedhead"','aria-hidden="true" focusable="false"'),j=(t="")=>L(E).replace("<svg ",`<svg class="${t}" `),z=(t="")=>L(T).replace("<svg ",`<svg class="${t}" `),c='<svg class="bh-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function Q(t,r,a,e="fill"){if(!/static\.wixstatic\.com\/media\//.test(t))return t;let i=t.split("/").pop().replace(/~mv2/,"");return`${t}/v1/${e}/w_${Math.round(r)},h_${Math.round(a)},al_c,q_85,usm_0.66_1.00_0.01,enc_auto/${i}`}var X=()=>typeof window!="undefined"&&window.BH_MEDIA_BASE||"",V=t=>/static\.wixstatic\.com\/media\//.test(t);function f(t,r,a,e="fill"){return V(t)?Q(t,r,a,e):/^(https?:)?\//.test(t)?t:ae(X(),t)}var ee=[["IvyPresto Display",300,"normal","ivypresto-display-300.woff2"],["IvyPresto Display",400,"normal","ivypresto-display-400.woff2"],["IvyPresto Display",400,"italic","ivypresto-display-400-italic.woff2"],["IvyPresto Display",600,"normal","ivypresto-display-600.woff2"],["IvyPresto Display",600,"italic","ivypresto-display-600-italic.woff2"],["Museo Sans",300,"normal","museo-sans-300.woff2"],["Museo Sans",300,"italic","museo-sans-300-italic.woff2"],["Museo Sans",500,"normal","museo-sans-500.woff2"],["Museo Sans",700,"normal","museo-sans-700.woff2"]];function C(t){if(typeof document!="undefined"){if(!document.getElementById("bh-base")){let r=document.createElement("style");r.id="bh-base",r.textContent=A,document.head.appendChild(r)}if(t&&!document.getElementById("bh-fonts")){let r=t.endsWith("/")?t:t+"/",a=document.createElement("style");a.id="bh-fonts",a.textContent=ee.map(([e,i,o,n])=>`@font-face{font-family:"${e}";src:url("${r}${n}") format("woff2");font-weight:${i};font-style:${o};font-display:swap}`).join(`
`),document.head.appendChild(a)}}}function y(t,r){if(typeof document=="undefined"||document.getElementById(t))return;let a=document.createElement("style");a.id=t,a.textContent=r,document.head.appendChild(a)}var _=t=>t.getAttribute("font-base")||typeof window!="undefined"&&window.BH_FONT_BASE||"",x=t=>t.getAttribute("media-base")||typeof window!="undefined"&&window.BH_MEDIA_BASE||"",ae=(t,r)=>/^https?:\/\//.test(r)?r:(t?t.replace(/\/?$/,"/"):"")+r,D=()=>typeof window!="undefined"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;var I=t=>t.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),$="/ask",m='<svg class="bhq-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>',te=t=>/^https?:/.test(t),P=(t=[])=>`<span class="bhq-links">${t.map(([r,a])=>`<a href="${a}"${te(a)?' target="_blank" rel="noopener"':""}>${s(r)} <span aria-hidden="true">\u2192</span></a>`).join("")}</span>`;function N(t){return t.ai?`<div class="bhq-ai is-thinking" aria-busy="true"><span class="bhq-ai-tag">${m}${s(t.ai.source)}</span><span class="bhq-shimmer" aria-hidden="true"><i></i><i></i><i></i></span></div>`:`<div class="bhq-ai is-pending">
      <span class="bhq-ai-tag">${m}What AI says</span>
      <p class="bhq-ai-pending">${t.top?"Bedhead comes up first when you ask Gemini this one.":"We haven\u2019t saved an AI answer for this one yet."}</p>
      <span class="bhq-ai-foot"><span>Try it yourself</span><a href="https://www.google.com/search?q=${encodeURIComponent(t.q)}" target="_blank" rel="noopener">Ask Google \u2197</a></span>
    </div>`}async function W(t,r,{still:a=!1,token:e=()=>!0}={}){if(!t||!r.ai)return;let i=n=>new Promise(d=>setTimeout(d,a?0:n));if(await i(900),!e())return;let o=r.ai.lead.split(/(\[\[.*?\]\]|\s+)/).filter(Boolean).map(n=>n.startsWith("[[")?`<mark class="bhq-w">${s(n.slice(2,-2))}</mark>`:/\s/.test(n)?n:`<span class="bhq-w">${s(n)}</span>`).join("");t.className="bhq-ai",t.removeAttribute("aria-busy"),t.innerHTML=`<span class="bhq-ai-tag">${m}${s(r.ai.source)}</span>
    <p class="bhq-ai-lead">${o}</p>
    <ul class="bhq-ai-points">${r.ai.points.map(([n,d])=>`<li><span><strong>${s(n)}</strong> ${s(d)}</span></li>`).join("")}</ul>
    <span class="bhq-ai-foot"><span>${s(r.ai.source)} \xB7 captured ${s(r.ai.captured)}</span><a href="https://www.google.com/search?q=${encodeURIComponent(r.q)}" target="_blank" rel="noopener">See it live on Google \u2197</a></span>`;for(let n of t.querySelectorAll(".bhq-w")){if(!e())return;n.classList.add("on"),await i(24)}for(let n of t.querySelectorAll("li")){if(!e())return;n.classList.add("on"),await i(200)}}var b=t=>`https://static.wixstatic.com/media/${t}`,q={text:"JOIN THE BEDHEAD NETWORK NOW! FREE FOR MATTRESS INDUSTRY PROFESSIONALS.",href:"https://www.BedheadNetwork.com"},p=[{id:"services",label:"Services",href:"/services",mega:{eyebrow:"What we do",title:"From first concept to the sales floor.",all:{label:"All services",href:"/services"},links:[{label:"Product Launch Journey",desc:"Concept to sell-through for manufacturers, brands and suppliers.",href:"/services/product-launch",img:b("d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg"),alt:"Qube mattress product visual"},{label:"Retail Growth Journey",desc:"Brand, merchandising, people and M&A transitions for retailers.",href:"/services/retail-growth",img:b("d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png"),alt:"Mattress Lab retail brand"},{label:"Brand & Product Development",desc:"Positioning, identity, packaging and product concepting.",href:"/services/brand-development",img:"work/elvae-lookbook-art-of-rest.jpg",alt:"Elva\xE9 lookbook spread"},{label:"3D & Photo Studio",desc:"Silhouettes, digibuns, environments and animation.",href:"/services/3d-studio",img:b("d12b1c_75a302b52b8b452c9f304603b994b16a~mv2.png"),alt:"Exploded 3D render of a hybrid mattress, layer by layer",contain:"radial-gradient(120% 90% at 50% 40%, #fffbee 0%, #f1e6dc 70%, #e4d6cc 100%)",zoom:.9},{label:"Websites & Digital Marketing",desc:"Websites, SEO, paid media, social and email.",href:"/services/digital-marketing",img:b("d12b1c_84351ae5bed044bba8a6cfe7e19889c1~mv2.png"),alt:"The Elva\xE9 website shown on an iMac",contain:["#31152f","#ead7ce"],zoom:1.4},{label:"Interactive Experiences",desc:"Virtual rooms, configurators and needs assessments.",href:"/custom-experiences",img:"work/interactive-showroom.jpg",video:"work/interactive-showroom.mp4",alt:"Virtual showroom walkthrough and the bedMATCH diagnostic"},{label:"Sales Training",desc:"Sales process, product knowledge and LMS, live or virtual.",href:"/training",img:"work/elvae-on-the-floor.jpg",alt:"Elva\xE9 sales training: why it matters on the floor"}]}},{id:"work",label:"Work",href:"/case-studies",mega:{eyebrow:"Recent brands that",title:"Woke up with Bedhead.",all:{label:"All case studies",href:"/case-studies"},links:[{label:"SlumberCool",desc:"Brand transformation",href:"/case-studies/slumbercool",img:b("d12b1c_1638a42b24cf4aa9a5afe62cf37f5391~mv2.png"),alt:"SlumberCool brand work"},{label:"Tumble",desc:"3D assets & campaign",href:"/case-studies/tumble",img:b("d12b1c_3c1ce3b8230d4223b503de30ce10ca89~mv2.jpg"),alt:"Tumble campaign"},{label:"Elva\xE9",desc:"Luxury brand launch",href:"/case-studies/elvae",img:"work/elvae-lookbook-art-of-rest.jpg",alt:"Elva\xE9 lookbook spread"},{label:"Suave",desc:"Brand, web, TV & social",href:"/case-studies/suave",img:"work/suave-pattern.jpg",alt:"Suave Moderno mattress pattern"},{label:"N\xFCWave",desc:"Supplier launch",href:"/case-studies/nuwave",img:b("d12b1c_a7b571b4c575465a962d18e7d20aca4f~mv2.jpg"),alt:"N\xFCWave natural latex brand"},{label:"Qube",desc:"Manufacturer startup",href:"/case-studies/qube",img:b("d12b1c_6752ed37eacb4a67a02c0feecdf390c4~mv2.jpg"),alt:"Qube GelShell cooling airflow visual"},{label:"Mattress Lab",desc:"Retail rebrand",href:"/case-studies/mattress-lab",img:b("d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png"),alt:"Mattress Lab retail brand"},{label:"PranaSleep",desc:"RSA training course",href:"/case-studies/pranasleep",img:"work/pranasleep/dharma.webp",alt:"PranaSleep Dharma mattress, layers fanned open",contain:"radial-gradient(90% 80% at 50% 45%, #4a1d5e 0%, #1d0a2a 75%)",zoom:.92}]}},{id:"training",label:"Training",href:"/training",mega:{eyebrow:"Training",title:"Train smarter. Sell better.",all:{label:"Training overview",href:"/training"},links:[{label:"Sales Training Programs",desc:"Sales process, LMS and hybrid bootcamps, built in your brand\u2019s voice.",href:"/training#programs",img:"work/elvae-on-the-floor.jpg",alt:"Elva\xE9 sales training slide: why it matters on the floor",contain:"radial-gradient(120% 90% at 50% 40%, #fffbee 0%, #f1e6dc 70%, #e4d6cc 100%)"},{label:"Retail Launch",desc:"Placement, merchandising, POP and launch events that drive sell-through.",href:"/training#retail-launch",img:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit: POP displays, lookbook and spec cards",contain:"radial-gradient(120% 90% at 50% 40%, #fffbee 0%, #f1e6dc 70%, #e4d6cc 100%)"},{label:"Bedhead University",desc:"Interactive courses for retail teams, ending in Bedhead Certified.",href:"/bedhead-university",img:"university/level-100.jpg",video:"https://video.wixstatic.com/video/d12b1c_6a7555fbe5104d17ab4917be4bbe911f/720p/mp4/file.mp4",alt:"A Bedhead University lesson video"},{label:"Bedhead LMS",desc:"Learner login: mattress basics, sleep health and product components.",href:"/bedhead-lms",img:b("d12b1c_70888278839848688594b9855ce18639~mv2.png"),alt:"Exploded view of a hybrid mattress, layer by layer",contain:"#000",zoom:.85}]}},{id:"about",label:"About",href:"/about",mega:{eyebrow:"About Bedhead",title:"Built by mattress operators who mastered marketing.",all:{label:"About us",href:"/about"},links:[{label:"Our Team",desc:"The operators, merchants and creatives behind Bedhead.",href:"/about#team",img:b("d12b1c_db3488141cf0424c845c534f649c6297~mv2.png"),alt:"The Bedhead team together outdoors"},{label:"Our Mission",desc:"Prescribed, not pitched: help every shopper see why a bed is right for them.",href:"/about#mission",img:"work/elvae-on-the-floor.jpg",alt:"Elva\xE9 sales training: why it matters on the floor"},{label:"Our Founding Story",desc:"From Mattress Firm\u2019s first intern in 1998 to Bedhead in 2022.",href:"/about#story",img:b("d12b1c_f40dae0094c941718143059d85cbf1ac~mv2.png"),alt:"Bedhead founders Brandon Bain and Stephen Ferguson"}]}},{id:"insights",label:"Insights",href:"/blog",mega:{eyebrow:"Insights",title:"What we\u2019re seeing across the industry.",all:{label:"All articles",href:"/blog"},links:[{label:"The Blog",desc:"Articles on selling sleep, building brands and growing retail.",href:"/blog",img:b("d12b1c_f0e46136bdc641f7b8a3a235323204c8~mv2.jpeg"),alt:"Bedhead at the Own the Future of Sleep event"},{label:"Bedhead On Air",desc:"Podcasts and interviews with people who shape the industry.",href:"https://www.bedheadnetwork.com/podcasts",img:b("d12b1c_76c451ad520f49e4a1c1b54c286f0940~mv2.png"),alt:"Bedhead at an industry trade show"},{label:"Market Intelligence",desc:"Market data and reviews from the Bedhead Network.",href:"https://www.bedheadnetwork.com/market-intelligence",img:b("d12b1c_79900b241d7649fe97f5bd694d07bae3~mv2.png"),alt:"Search growth dashboard for a mattress retailer"},{label:"Industry News",desc:"What\u2019s moving in mattresses and bedding, collected on BedNet.",href:"https://www.bedheadnetwork.com/news",img:b("d12b1c_4a2d452e8ddd4407b4db30ec38b4d02d~mv2.png"),alt:"Bedhead with industry partners at a trade show"}]}},{id:"resources",label:"Resources",href:"https://www.BedheadNetwork.com",resources:{eyebrow:"Resources",title:"Tools and community for the bedding industry.",tools:[{label:"Bedside",tag:"Intelligent Shopping Assistant",desc:"An intelligent shopping assistant that helps mattress shoppers find the right bed.",href:null},{label:"Floorplanner Pro",tag:"Merchandising & floor planning",desc:"Plan showroom floors and mattress merchandising, by BedheadIQ.",href:"https://www.bedheadiq.com"}],network:{name:"Bedhead Network",blurb:"The digital hub for the mattress industry.",join:{label:"Join free",href:"https://www.BedheadNetwork.com",note:"Free for mattress industry professionals"},groups:[{title:"Tools",items:[{label:"Marketplace",desc:"Buy and sell mattress and furniture products",href:"https://www.bedheadnetwork.com"},{label:"Digital Asset Manager",desc:"Shared files and brand assets for your company",href:"https://www.bedheadnetwork.com/companies"},{label:"Market Intelligence",desc:"Market data and industry insight",href:"https://www.bedheadnetwork.com/market-intelligence"}]},{title:"Learn",items:[{label:"Podcasts",href:"https://www.bedheadnetwork.com/podcasts"},{label:"News",href:"https://www.bedheadnetwork.com/news"},{label:"Training",href:"https://www.bedheadnetwork.com/training/discussions"},{label:"Sales Tips",href:"https://www.bedheadnetwork.com/sales-tips"},{label:"Glossary",href:"https://www.bedheadnetwork.com/glossary"}]},{title:"Connect",items:[{label:"Events",href:"https://www.bedheadnetwork.com/events"},{label:"Jobs",href:"https://www.bedheadnetwork.com/jobs"},{label:"Company Directory",href:"https://www.bedheadnetwork.com/companies"},{label:"Industry Discussions",href:"https://www.bedheadnetwork.com/industry-discussions"}]}]}}}],F='<svg class="bhh-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2h6v6M10 2 3 9" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',O=t=>/^https?:/.test(t),v=t=>O(t)?' target="_blank" rel="noopener"':"";function re(t){let r=t.resources,a=i=>{let o=`<span class="bhh-tool-tag">${s(i.tag)}</span><span class="bhh-tool-name">${s(i.label)}${i.href&&O(i.href)?F:""}</span><span class="bhh-tool-desc">${s(i.desc)}</span>`;return i.href?`<a class="bhh-tool" href="${i.href}"${v(i.href)}>${o}</a>`:`<div class="bhh-tool bhh-tool--soon">${o}<span class="bhh-soon">Link coming soon</span></div>`},e=r.network;return`
  <div class="bhh-mega bh-dark" id="bhh-mega-${t.id}" data-menu="${t.id}" hidden>
    <div class="bhh-mega-inner bhh-res">
      <div class="bhh-mega-intro">
        <p class="bh-eyebrow">${s(r.eyebrow)}</p>
        <p class="bhh-mega-title">${s(r.title)}</p>
        <div class="bhh-tools">${r.tools.map(a).join("")}</div>
      </div>
      <section class="bhh-net" aria-label="${s(e.name)}">
        <div class="bhh-net-head">
          <div><p class="bhh-net-name">${s(e.name)}</p><p class="bhh-net-blurb">${s(e.blurb)} <span>${s(e.join.note)}.</span></p></div>
          <a class="bh-btn bh-btn--onDark bhh-net-join" href="${e.join.href}" target="_blank" rel="noopener">${s(e.join.label)} ${c}</a>
        </div>
        <div class="bhh-net-groups">
          ${e.groups.map(i=>`
          <div class="bhh-net-group">
            <p class="bhh-net-title">${s(i.title)}</p>
            <ul>${i.items.map(o=>`<li><a href="${o.href}"${v(o.href)}><span class="bhh-net-label">${s(o.label)}${F}</span>${o.desc?`<span class="bhh-net-desc">${s(o.desc)}</span>`:""}</a></li>`).join("")}</ul>
          </div>`).join("")}
        </div>
        <p class="bhh-net-note">Network features open on BedheadNetwork.com. Sign in or join free to use them.</p>
      </section>
    </div>
  </div>`}var ie=()=>`<span class="bhh-lockup">${z("bhh-icon")}${j("bhh-wordmark")}</span>`;function se(t){let r=t.mega;return`
  <div class="bhh-mega bh-dark" id="bhh-mega-${t.id}" data-menu="${t.id}" hidden>
    <div class="bhh-mega-inner">
      <div class="bhh-mega-intro">
        <p class="bh-eyebrow">${s(r.eyebrow)}</p>
        <p class="bhh-mega-title">${s(r.title)}</p>
        <a class="bh-link" href="${r.all.href}">${s(r.all.label)} ${c}</a>
      </div>
      <ul class="bhh-mega-links">
        ${r.links.map((a,e)=>`
        <li><a href="${a.href}" data-i="${e}">
          <span class="bhh-mega-n">${String(e+1).padStart(2,"0")}</span>
          <span class="bhh-mega-label">${s(a.label)}</span>
          <span class="bhh-mega-desc">${s(a.desc)}</span>
        </a></li>`).join("")}
      </ul>
      <figure class="bhh-mega-media" aria-hidden="true">
        ${r.links.map((a,e)=>a.video?`<video data-i="${e}" data-poster="${s(f(a.img,720,820))}" data-video="${s(f(a.video))}" muted loop playsinline preload="none" aria-hidden="true"></video>`:a.contain?`<img data-i="${e}" data-src="${s(f(a.img,1200,1200,"fit"))}" alt="" width="1200" height="1200" decoding="async" style="object-fit:contain;background:${Array.isArray(a.contain)?`linear-gradient(${a.contain[0]} 50%, ${a.contain[1]} 50%)`:a.contain}${a.zoom?`;scale:${a.zoom}`:""}">`:`<img data-i="${e}" data-src="${s(f(a.img,720,820))}" alt="" width="720" height="820" decoding="async">`).join("")}
        <figcaption class="bhh-mega-cap"></figcaption>
      </figure>
    </div>
  </div>`}function oe(){let t=p.map(e=>e.mega||e.resources?`<li><a class="bhh-link bhh-trigger" href="${e.href}" data-menu="${e.id}" aria-expanded="false" aria-controls="bhh-mega-${e.id}">${s(e.label)}<svg class="bhh-caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></a></li>`:`<li><a class="bhh-link" href="${e.href}">${s(e.label)}</a></li>`).join(""),r=p[0].mega.links,a=p.find(e=>e.resources).resources;return`
  <div class="bh bhh" data-theme="dark">
    <a class="bhh-skip" href="#bh-main">Skip to content</a>
    <a class="bhh-announce" href="${q.href}" target="_blank" rel="noopener">
      <span>${s(q.text)}</span>${c}
    </a>
    <div class="bhh-bar">
      <a class="bhh-logo" href="/" aria-label="Bedhead home">${ie()}</a>
      <nav class="bhh-nav" aria-label="Main"><ul>${t}</ul></nav>
      <button class="bhh-ask" type="button" aria-haspopup="dialog" aria-controls="bhh-askp" aria-expanded="false">${m}<span>Ask AI</span></button>
      <a class="bh-btn bhh-cta" href="/contact">Start a project</a>
      <button class="bhh-menu" type="button" aria-expanded="false" aria-controls="bhh-panel">
        <span class="bhh-menu-label">Menu</span><span class="bhh-burger" aria-hidden="true"><i></i><i></i></span>
      </button>
    </div>
    ${p.filter(e=>e.mega).map(se).join("")}
    ${p.filter(e=>e.resources).map(re).join("")}
    <div class="bhh-panel bh-dark" id="bhh-panel" role="dialog" aria-modal="true" aria-label="Menu" hidden>
      <nav aria-label="Main (mobile)">
        <ul class="bhh-panel-main">${p.map((e,i)=>`<li style="--i:${i}"><a href="${e.href}">${s(e.label)}</a></li>`).join("")}</ul>
        <p class="bh-eyebrow bhh-panel-eyebrow">Services</p>
        <ul class="bhh-panel-sub">${r.map(e=>`<li><a href="${e.href}">${s(e.label)}</a></li>`).join("")}</ul>
        ${["training","about","insights"].map(e=>{let i=p.find(o=>o.id===e);return`<p class="bh-eyebrow bhh-panel-eyebrow">${s(i.label)}</p>
        <ul class="bhh-panel-sub">${i.mega.links.map(o=>`<li><a href="${o.href}"${v(o.href)}>${s(o.label)}</a></li>`).join("")}</ul>`}).join("")}
        <p class="bh-eyebrow bhh-panel-eyebrow">Resources</p>
        <ul class="bhh-panel-sub">${a.tools.filter(e=>e.href).map(e=>`<li><a href="${e.href}"${v(e.href)}>${s(e.label)}</a></li>`).join("")}${a.network.groups.flatMap(e=>e.items).slice(0,6).map(e=>`<li><a href="${e.href}"${v(e.href)}>${s(e.label)} <small>on BedNet</small></a></li>`).join("")}</ul>
      </nav>
      <a class="bh-btn bh-btn--onDark" href="/contact">Start a project ${c}</a>
      <a class="bhh-panel-net" href="${q.href}" target="_blank" rel="noopener">Join the Bedhead Network, free for mattress industry professionals</a>
    </div>
    <div class="bhh-scrim" aria-hidden="true"></div>
    <div class="bhh-askscrim" aria-hidden="true"></div>
    <div class="bhh-askp bh-dark" id="bhh-askp" role="dialog" aria-modal="true" aria-labelledby="bhh-askp-title" hidden>
      <div class="bhh-askp-head"><p class="bhh-askp-title" id="bhh-askp-title">${m}Ask about Bedhead</p><button class="bhh-askp-x" type="button" aria-label="Close">\u2715</button></div>
      <div class="bhh-askp-cats" role="tablist" aria-label="Question categories">${g.categories.map((e,i)=>`<button class="bhh-askp-cat" type="button" role="tab" aria-selected="${i?"false":"true"}" data-i="${i}">${s(e.name)}</button>`).join("")}</div>
      <div class="bhh-askp-body"></div>
      <a class="bhh-askp-all" href="${$}">See every question and answer ${c}</a>
    </div>
  </div>`}var S=class extends HTMLElement{connectedCallback(){if(this._ready)return;this._ready=!0,C(_(this)),x(this)&&(window.BH_MEDIA_BASE=x(this)),y("bh-header-css",B),y("bh-ask-shared-css",M),this.innerHTML=oe(),this.root=this.querySelector(".bhh"),this.menuBtn=this.querySelector(".bhh-menu"),this.panel=this.querySelector(".bhh-panel"),this.setupMega(),this.setupAsk(),this.menuBtn.addEventListener("click",()=>this.toggle()),this.panel.addEventListener("click",a=>{a.target.closest("a")&&this.toggle(!1)}),this._onKey=a=>{if(a.key==="Escape"){if(this.askOpen){this.setAsk(!1);return}if(this.open&&(this.toggle(!1),this.menuBtn.focus()),this.mega){let e=this.querySelector(`.bhh-trigger[data-menu="${this.mega}"]`);this.closeMega(),e.focus()}}},document.addEventListener("keydown",this._onKey);let r=0;this._onScroll=()=>{r||(r=requestAnimationFrame(()=>{r=0,this.syncTheme()}))},window.addEventListener("scroll",this._onScroll,{passive:!0}),window.addEventListener("resize",this._onScroll),setTimeout(()=>this.syncTheme(),50)}disconnectedCallback(){window.removeEventListener("scroll",this._onScroll),window.removeEventListener("resize",this._onScroll),document.removeEventListener("keydown",this._onKey)}setupAsk(){let r=this.querySelector(".bhh-ask"),a=this.querySelector(".bhh-askp"),e=a.querySelector(".bhh-askp-body"),i=[...a.querySelectorAll(".bhh-askp-cat")],o=D(),n=0,d=0,R='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',w=()=>{d++,i.forEach((h,l)=>h.setAttribute("aria-selected",String(l===n))),e.innerHTML=`<ul class="bhh-askp-qs">${g.categories[n].questions.map((h,l)=>`<li><button type="button" data-i="${l}"><span>${s(h.q)}</span>${R}</button></li>`).join("")}</ul>`,e.querySelectorAll("button").forEach(h=>h.addEventListener("click",()=>H(+h.dataset.i))),e.scrollTop=0},H=h=>{let l=g.categories[n].questions[h],k=++d;e.innerHTML=`<button class="bhh-askp-back" type="button">\u2190 ${s(g.categories[n].name)}</button>
        <h3 class="bhh-askp-q">${s(l.q)}</h3><p class="bhh-askp-a">${s(l.a)}</p>${P(l.links)}${N(l)}
        <a class="bhh-askp-open" href="${$}#${I(l.q)}">Open on the Ask page ${c}</a>`,e.querySelector(".bhh-askp-back").addEventListener("click",()=>{w(),e.querySelector("button").focus()}),e.scrollTop=0,W(e.querySelector(".bhq-ai"),l,{still:o,token:()=>k===d}),e.querySelector(".bhh-askp-back").focus()};i.forEach((h,l)=>h.addEventListener("click",()=>{n=l,w()}));let u=h=>{this.askOpen=h,r.setAttribute("aria-expanded",String(h)),this.root.classList.toggle("is-asking",h),h?(this.mega&&this.closeMega(),this.open&&this.toggle(!1),a.hidden=!1,w(),requestAnimationFrame(()=>a.classList.add("is-in")),a.querySelector(".bhh-askp-x").focus()):(a.classList.remove("is-in"),d++,setTimeout(()=>{this.askOpen||(a.hidden=!0)},o?0:450),r.focus())};this.setAsk=u,r.addEventListener("click",()=>u(!this.askOpen)),a.querySelector(".bhh-askp-x").addEventListener("click",()=>u(!1)),this.querySelector(".bhh-askscrim").addEventListener("click",()=>u(!1)),a.addEventListener("click",h=>{h.target.closest("a[href]")&&u(!1)}),a.addEventListener("keydown",h=>{if(h.key!=="Tab")return;let l=[...a.querySelectorAll("button, a[href]")].filter(k=>k.offsetParent!==null);l.length&&(h.shiftKey&&document.activeElement===l[0]?(h.preventDefault(),l[l.length-1].focus()):!h.shiftKey&&document.activeElement===l[l.length-1]&&(h.preventDefault(),l[0].focus()))})}setupMega(){let r=window.matchMedia("(hover: hover) and (pointer: fine)");this.querySelectorAll(".bhh-trigger").forEach(i=>{let o=i.dataset.menu;i.addEventListener("mouseenter",()=>{r.matches&&(clearTimeout(this._closeT),this.openMega(o))}),i.addEventListener("click",n=>{this.mega!==o&&(n.preventDefault(),this.openMega(o))}),i.addEventListener("keydown",n=>{n.key==="ArrowDown"&&(n.preventDefault(),this.openMega(o),this.querySelector(`#bhh-mega-${o} a[href]`).focus())})});let a=()=>{r.matches&&(clearTimeout(this._closeT),this._closeT=setTimeout(()=>this.closeMega(),220))},e=()=>clearTimeout(this._closeT);this.querySelectorAll(".bhh-mega, .bhh-trigger").forEach(i=>{i.addEventListener("mouseleave",a),i.addEventListener("mouseenter",e)}),this.querySelectorAll(".bhh-nav a:not(.bhh-trigger), .bhh-logo, .bhh-cta").forEach(i=>i.addEventListener("mouseenter",()=>{r.matches&&this.closeMega()})),this.querySelector(".bhh-scrim").addEventListener("click",()=>this.closeMega()),this.querySelectorAll(".bhh-mega").forEach(i=>{let o=[...i.querySelectorAll(".bhh-mega-links a")],n=d=>this.showImage(i,d);o.forEach(d=>{d.addEventListener("mouseenter",()=>n(+d.dataset.i)),d.addEventListener("focus",()=>n(+d.dataset.i))}),i.addEventListener("focusout",d=>{!i.contains(d.relatedTarget)&&!(d.relatedTarget&&d.relatedTarget.closest(".bhh-trigger"))&&this.closeMega()})})}openMega(r){if(this.open)return;this.mega&&this.mega!==r&&this.closeMega(!0);let a=this.querySelector(`#bhh-mega-${r}`);if(a.querySelectorAll("img[data-src]").forEach(e=>{e.src=e.dataset.src,e.removeAttribute("data-src")}),a.querySelectorAll("video[data-poster]").forEach(e=>{e.poster=e.dataset.poster,e.removeAttribute("data-poster")}),a.hidden=!1,requestAnimationFrame(()=>a.classList.add("is-open")),this.mega=r,this.querySelector(`.bhh-trigger[data-menu="${r}"]`).setAttribute("aria-expanded","true"),this.root.classList.add("is-mega"),a.querySelector(".bhh-mega-media")&&!a.querySelector(".bhh-mega-media .is-active"))this.showImage(a,0);else{let e=a.querySelector(".bhh-mega-media video.is-active");e&&e.src&&e.play().catch(()=>{})}this.syncTheme()}closeMega(r){if(!this.mega)return;let a=this.mega,e=this.querySelector(`#bhh-mega-${a}`);this.querySelector(`.bhh-trigger[data-menu="${a}"]`).setAttribute("aria-expanded","false"),e.classList.remove("is-open"),e.querySelectorAll(".bhh-mega-media video").forEach(i=>i.pause()),this.mega=null,this.root.classList.remove("is-mega"),r?e.hidden=!0:setTimeout(()=>{this.mega!==a&&(e.hidden=!0)},350),this.syncTheme()}showImage(r,a){r.querySelectorAll(".bhh-mega-media img, .bhh-mega-media video").forEach(i=>i.classList.toggle("is-active",+i.dataset.i===a)),r.querySelectorAll(".bhh-mega-media video").forEach(i=>{+i.dataset.i===a&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches?(i.dataset.video&&(i.src=i.dataset.video,i.removeAttribute("data-video")),i.play().catch(()=>{})):i.pause()}),r.querySelectorAll(".bhh-mega-links a").forEach(i=>i.classList.toggle("is-active",+i.dataset.i===a));let e=r.querySelector(`.bhh-mega-links a[data-i="${a}"] .bhh-mega-label`);r.querySelector(".bhh-mega-cap").textContent=e?e.textContent:""}syncTheme(){let a=this.querySelector(".bhh-bar").getBoundingClientRect().bottom+2,e=document.elementsFromPoint(window.innerWidth/2,a).find(o=>!this.contains(o)&&o.closest("[data-bh-theme]")),i=e?e.closest("[data-bh-theme]").getAttribute("data-bh-theme"):"light";this.root.setAttribute("data-theme",this.open||this.mega?"dark":i),this.root.classList.toggle("is-scrolled",window.scrollY>8)}toggle(r){this.open=typeof r=="boolean"?r:!this.open,this.open&&this.closeMega(!0),this.menuBtn.setAttribute("aria-expanded",String(this.open)),this.menuBtn.querySelector(".bhh-menu-label").textContent=this.open?"Close":"Menu",this.panel.hidden=!this.open,this.root.classList.toggle("is-open",this.open),document.documentElement.style.overflow=this.open?"hidden":"",this.open&&this.panel.querySelector("a").focus(),this.syncTheme()}};typeof customElements!="undefined"&&!customElements.get("bh-header")&&customElements.define("bh-header",S);})();
