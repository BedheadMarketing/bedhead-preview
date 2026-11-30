/* Bedhead bh-training, generated from /elements/bh-training. Do not edit; run npm run build. */
(()=>{var w=`/* Training page (<bh-training>). Prefix .bht-. Shared layout, FAQ and CTA come from shared/services.css (.bhs-). */
bh-training { display: block; }
/* Section titles: a step below the page's hero title (the base display size would wrap them to four lines). */
.bht section:not(.bht-hero) .bh-display { font-size: clamp(2.4rem, 1.3rem + 3.2vw, 4.6rem); line-height: 1.02; }
.bht section { position: relative; }
.bht section[id] { scroll-margin-top: calc(var(--bh-header-h) - 40px); } /* menu links land with the heading clear of the header */
.bht-check { width: 16px; height: 16px; flex: none; color: var(--bh-rose); }

/* Hero: copy left, the Elva\xE9 floor-training slide framed on the right, stats across the bottom. */
.bht-hero { padding: calc(var(--bh-header-h) + clamp(40px, 6vw, 96px)) 0 clamp(56px, 7vw, 96px); overflow: hidden;
  background: radial-gradient(55% 70% at 85% 30%, rgba(244, 123, 177, .2), transparent 70%), var(--bh-aubergine); }
.bht-hero-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: clamp(32px, 5vw, 80px); align-items: center; }
.bht-hero-copy { display: grid; gap: 22px; justify-items: start; }
.bht-hero-copy > * { margin: 0; }
.bht-hero-media { margin: 0; transform: rotate(1.5deg); }
.bht-hero-media img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 24px; box-shadow: 0 0 0 1px rgba(244, 123, 177, .3), 0 60px 100px -40px rgba(0, 0, 0, .7); }
.bht-title { font-size: clamp(3rem, 1.4rem + 5.6vw, 7.2rem); line-height: .98; }
.bht-tl { display: block; }
.bht-tl.bh-italic { color: var(--bh-rose); }
.bht-lede { max-width: 50ch; color: rgba(255, 251, 238, .84); }
.bht-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; }
.bht-stats { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: clamp(24px, 4vw, 64px); margin: clamp(8px, 2vw, 24px) 0 0; padding-top: clamp(20px, 3vh, 32px); border-top: 1px solid rgba(255, 251, 238, .18); }
.bht-stats div { display: grid; gap: 4px; }
.bht-stats dt { font-family: var(--bh-display); font-weight: 600; font-size: clamp(2.2rem, 1.5rem + 2vw, 3.6rem); line-height: 1; color: var(--bh-vanilla); }
.bht-stats dd { margin: 0; max-width: 18ch; font-size: .9rem; color: rgba(255, 251, 238, .72); }

/* What we build: three numbered offerings. */
.bht-offer, .bht-journeys, .bht-swot, .bht-cert, .bht-launch { padding: clamp(88px, 11vw, 150px) 0; }
/* Title left, intro right (stacked on phones). */
.bht-offer-head { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); grid-template-areas: 'eye eye' 'title lede'; column-gap: clamp(32px, 5vw, 88px); align-items: end; }
.bht-offer-head .bh-eyebrow { grid-area: eye; }
.bht-offer-head .bh-display { grid-area: title; max-width: 14ch; }
.bht-offer-head .bh-lede { grid-area: lede; max-width: 44ch; padding-bottom: .4em; }
.bht-cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2.2vw, 28px); }
.bht-card { display: grid; align-content: start; gap: 14px; padding: clamp(26px, 3vw, 40px); border-radius: 28px; background: #fff; box-shadow: 0 0 0 1px rgba(25, 8, 40, .07), 0 40px 80px -60px rgba(25, 8, 40, .45); transition: transform .5s var(--bh-ease), box-shadow .5s var(--bh-ease); }
.bht-card:hover { transform: translateY(-6px); box-shadow: 0 0 0 1px rgba(25, 8, 40, .1), 0 50px 90px -50px rgba(25, 8, 40, .5); }
.bht-card > * { margin: 0; }
.bht-card .bhs-n { font-size: 1.1rem; }
.bht-card-name { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.6rem, 1.2rem + 1vw, 2.2rem); line-height: 1.05; color: var(--bh-aubergine); }
.bht-card p { color: var(--bh-graphite); }
.bht-points { list-style: none; padding: 16px 0 0; margin-top: 4px !important; display: grid; gap: 10px; border-top: 1px solid rgba(25, 8, 40, .1); }
.bht-points li { display: flex; align-items: center; gap: 10px; font-weight: 500; color: var(--bh-aubergine); }

/* Journey maps: tabs over a six-step rail joined by a rose line that draws in when the panel shows. */
.bht-journeys { background: radial-gradient(60% 50% at 80% 0%, rgba(244, 123, 177, .14), transparent 70%), var(--bh-aubergine); }
.bht-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: clamp(28px, 4vw, 48px); }
.bht-tab { all: unset; box-sizing: border-box; min-height: 44px; display: inline-flex; align-items: center; padding: 0 20px; border-radius: 999px; cursor: pointer;
  font: 500 .95rem/1 var(--bh-body); color: rgba(255, 251, 238, .78); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .25); transition: background .3s var(--bh-ease), color .3s var(--bh-ease), box-shadow .3s var(--bh-ease); }
.bht-tab:hover { color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .5); }
.bht-tab[aria-selected="true"] { background: var(--bh-rose); color: var(--bh-aubergine); box-shadow: none; }
.bht-tab:focus-visible, .bht-panel:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }
.bht-panel-intro { max-width: 60ch; margin: 0 0 clamp(32px, 4vw, 56px); font-family: var(--bh-display); font-style: italic; font-size: clamp(1.2rem, 1rem + .7vw, 1.7rem); line-height: 1.3; color: var(--bh-vanilla); }
.bht-steps { --cols: 6; list-style: none; margin: 0; padding: 0; position: relative; display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: clamp(18px, 2vw, 28px); }
.bht-steps::before { content: ''; position: absolute; left: 22px; right: 22px; top: 22px; height: 1px; background: rgba(255, 251, 238, .18); }
.bht-steps::after { content: ''; position: absolute; left: 22px; right: 22px; top: 22px; height: 1px; background: var(--bh-rose); transform: scaleX(var(--line, 1)); transform-origin: left; transition: transform 1.4s var(--bh-ease); }
.bht-step { position: relative; display: grid; align-content: start; gap: 10px; }
.bht-step > * { margin: 0; }
.bht-step-n { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--bh-aubergine); box-shadow: inset 0 0 0 1px var(--bh-rose);
  font-family: var(--bh-display); color: var(--bh-rose); margin-bottom: 8px; }
.bht-step-name { font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.15rem, 1rem + .4vw, 1.4rem); line-height: 1.15; color: var(--bh-vanilla); }
.bht-step p { font-size: .92rem; color: rgba(255, 251, 238, .72); }
.bht-tags { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px !important; }
.bht-tags li { padding: 5px 11px; border-radius: 999px; font-size: .76rem; color: var(--bh-vanilla); box-shadow: inset 0 0 0 1px rgba(255, 251, 238, .22); }
/* Motion: panels swap with a short fade, the line draws across and the steps arrive one after another. */
.bht.is-motion .bht-panel[hidden] { display: none; }
.bht.is-motion .bht-panel .bht-steps { --line: 0; }
.bht.is-motion .bht-panel.is-shown .bht-steps { --line: 1; }
.bht.is-motion .bht-step { opacity: 0; transform: translateY(18px); transition: opacity .6s var(--bh-ease), transform .7s var(--bh-ease); transition-delay: calc(var(--k) * 90ms + 120ms); }
.bht.is-motion .bht-panel.is-shown .bht-step { opacity: 1; transform: none; }
/* Without script every panel is visible, one after another. */
.bht-panel + .bht-panel { margin-top: clamp(56px, 7vw, 96px); }
.bht.is-motion .bht-panel + .bht-panel { margin-top: 0; }

/* S.W.O.T. */
.bht-swot-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
.bht-swot-head { display: grid; gap: 14px; position: sticky; top: calc(var(--bh-header-h) + 32px); }
.bht-swot-head > * { margin: 0; }
.bht-swot-head .bh-display { max-width: 11ch; }
.bht-quads { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 2px; border-radius: 28px; overflow: hidden; background: rgba(25, 8, 40, .1); box-shadow: 0 0 0 1px rgba(25, 8, 40, .08); }
.bht-quad { display: grid; align-content: start; gap: 8px; padding: clamp(26px, 3vw, 40px); background: var(--bh-vanilla); }
.bht-quad > * { margin: 0; }
.bht-quad-key { font-family: var(--bh-display); font-weight: 300; font-size: clamp(3.4rem, 2.4rem + 3vw, 5.6rem); line-height: .9; color: var(--bh-rose); }
.bht-quad-name { font-family: var(--bh-display); font-weight: 600; font-size: 1.5rem; color: var(--bh-aubergine); }
.bht-quad-q { font-family: var(--bh-display); font-style: italic; font-size: 1.1rem; color: var(--bh-mauve); }
.bht-quad ul { list-style: none; padding: 0; margin-top: 8px; display: grid; gap: 8px; }
.bht-quad ul li { position: relative; padding-left: 18px; color: var(--bh-graphite); font-size: .95rem; }
.bht-quad ul li::before { content: ''; position: absolute; left: 0; top: .62em; width: 7px; height: 7px; border-radius: 50%; background: var(--bh-rose); }

/* Bedhead University: the level-video player beside the curriculum. */
.bht-uni { padding: clamp(88px, 11vw, 150px) 0; }
.bht-uni-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
.bht-uni-player { display: grid; gap: 16px; position: sticky; top: calc(var(--bh-header-h) + 24px); }
.bht-uni-frame { margin: 0; position: relative; border-radius: 24px; overflow: hidden; background: #000; box-shadow: 0 0 0 1px rgba(25, 8, 40, .08), 0 50px 90px -50px rgba(25, 8, 40, .6); }
.bht-uni-video { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; background: #000; }
.bht-uni-now { position: absolute; left: 14px; top: 14px; padding: 6px 12px; border-radius: 999px; font-size: .78rem; letter-spacing: .02em; color: var(--bh-vanilla); background: rgba(25, 8, 40, .72); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); pointer-events: none; }
.bht-uni-picks { display: flex; flex-wrap: wrap; gap: 8px; }
.bht-uni-pick { all: unset; box-sizing: border-box; min-height: 40px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 999px; cursor: pointer;
  font: 500 .88rem/1 var(--bh-body); color: var(--bh-aubergine); box-shadow: inset 0 0 0 1px rgba(25, 8, 40, .2); transition: background .3s var(--bh-ease), color .3s var(--bh-ease); }
.bht-uni-pick:hover { box-shadow: inset 0 0 0 1px rgba(25, 8, 40, .45); }
.bht-uni-pick[aria-pressed="true"] { background: var(--bh-aubergine); color: var(--bh-vanilla); box-shadow: none; }
.bht-uni-pick:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 3px; }
.bht-uni-copy { display: grid; gap: clamp(24px, 3vw, 36px); justify-items: start; }
.bht-uni-copy header { display: grid; gap: 14px; }
.bht-uni-copy header > * { margin: 0; }
.bht-levels { list-style: none; margin: 0; padding: 0; width: 100%; border-top: 1px solid rgba(25, 8, 40, .12); }
.bht-level { display: grid; grid-template-columns: auto 1fr; gap: 18px; padding: 16px 0; border-bottom: 1px solid rgba(25, 8, 40, .12); transition: background .4s var(--bh-ease); }
.bht-level-n { font-family: var(--bh-display); font-size: 1.5rem; line-height: 1; color: var(--bh-mauve); min-width: 2.6em; transition: color .4s var(--bh-ease); }
.bht-level-body { display: grid; gap: 4px; }
.bht-level-body strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.2rem; color: var(--bh-aubergine); }
.bht-level-body span { font-size: .88rem; color: var(--bh-graphite); }
.bht-level.is-on .bht-level-n { color: var(--bh-rose); }
.bht-level.is-on strong { color: var(--bh-aubergine); }
.bht-level.is-on { box-shadow: inset 3px 0 0 var(--bh-rose); padding-left: 14px; }

/* Bedhead Certified: the gold seal floats beside the copy and the learner links. */
.bht-cert { overflow: hidden; background: radial-gradient(45% 60% at 22% 50%, rgba(244, 123, 177, .16), transparent 70%), var(--bh-aubergine); }
.bht-cert-grid { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: clamp(32px, 6vw, 96px); align-items: center; }
.bht-badge { margin: 0; justify-self: center; width: min(100%, 460px); }
.bht-badge img { display: block; width: 100%; height: auto; filter: drop-shadow(0 40px 60px rgba(0, 0, 0, .55)); }
.bht.is-motion .bht-badge img { animation: bht-float 7s ease-in-out infinite; }
@keyframes bht-float { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-14px) rotate(2deg); } }
.bht-cert-copy { display: grid; gap: clamp(32px, 4vw, 48px); }
.bht-cert-copy header { display: grid; gap: 14px; }
.bht-cert-copy header > * { margin: 0; }
.bht-cert-copy .bh-lede { color: rgba(255, 251, 238, .8); max-width: 48ch; }
.bht-learn-title { margin: 0 0 12px; font-family: var(--bh-display); font-style: italic; font-weight: 400; font-size: 1.3rem; color: var(--bh-rose); }
.bht-learn ul { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(255, 251, 238, .16); }
.bht-learn li { border-bottom: 1px solid rgba(255, 251, 238, .16); }
.bht-learn a { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 18px 4px; color: var(--bh-vanilla); text-decoration: none; transition: padding .35s var(--bh-ease), color .35s var(--bh-ease); }
.bht-learn a > span { display: grid; gap: 4px; }
.bht-learn strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.3rem; }
.bht-learn a > span > span { font-size: .9rem; color: rgba(255, 251, 238, .66); }
.bht-learn a:hover { padding-left: 14px; color: var(--bh-rose); }
.bht-learn a:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 2px; }

/* Retail launch */
.bht-launch-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 5vw, 88px); align-items: center; }
.bht-launch-media { margin: 0; }
.bht-launch-media img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 28px; box-shadow: 0 50px 90px -50px rgba(25, 8, 40, .55); }
.bht-launch-copy { display: grid; gap: 18px; justify-items: start; }
.bht-launch-copy > * { margin: 0; }
.bht-chips { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.bht-chips li { padding: 7px 14px; border-radius: 999px; font-size: .86rem; color: var(--bh-aubergine); box-shadow: inset 0 0 0 1px rgba(25, 8, 40, .18); }

@media (max-width: 1100px) {
  .bht-steps { --cols: 3; row-gap: 40px; }
  .bht-steps::before, .bht-steps::after { display: none; }
}
@media (max-width: 900px) {
  .bht-hero-grid { grid-template-columns: 1fr; }
  .bht-hero-media { transform: none; }
  .bht-offer-head { grid-template-columns: 1fr; grid-template-areas: 'eye' 'title' 'lede'; }
  .bht-cards { grid-template-columns: 1fr; }
  .bht-swot-grid, .bht-cert-grid, .bht-launch-grid, .bht-uni-grid { grid-template-columns: 1fr; }
  .bht-uni-player { position: static; }
  .bht-swot-head { position: static; }
  .bht-badge { width: min(70%, 340px); }
}
@media (max-width: 640px) {
  .bht-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .bht-stats dt { font-size: 1.9rem; }
  .bht-stats dd { font-size: .78rem; }
  .bht-tabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-inline: calc(var(--bh-gutter, 16px) * -1); padding-inline: var(--bh-gutter, 16px); }
  .bht-tabs::-webkit-scrollbar { display: none; }
  .bht-tab { flex: none; }
  /* Phones: the rail runs down the left edge. */
  .bht-steps { --cols: 1; row-gap: 28px; padding-left: 64px; }
  .bht-steps::before, .bht-steps::after { display: block; left: 22px; right: auto; top: 22px; bottom: 22px; width: 1px; height: auto; }
  .bht-steps::after { transform: scaleY(var(--line, 1)); transform-origin: top; }
  .bht-step-n { position: absolute; left: -64px; top: 0; margin: 0; }
  .bht-quads { grid-template-columns: 1fr; }
}
.bht.is-static .bht-badge img { animation: none; }
`;var x=`/* Services overview (<bh-services>) and the service template (<bh-service>). Prefix .bhs-. */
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
`;var k={_source:"content/training.md (the current /training page, served from bedhead-website.replit.app) and content/certification-board.md. Not owner-approved final copy: confirm the Bedhead Academy name, the three stats and course availability before launch.",seo:{title:"Mattress Sales Training & Retail Activation | Bedhead",description:"Custom sales training, LMS implementation, hybrid workshops and retail activation for mattress and bedding teams. 40,000+ RSAs trained."},hero:{eyebrow:"Bedhead Academy",title:["Train smarter.","Sell better."],lede:"Sales process development, LMS deployment and hybrid training, designed to turn every shopper conversation into a confident sale.",img:"work/elvae-on-the-floor.jpg",alt:"Elva\xE9 sales training slide: why it matters on the floor",primary:{label:"Talk about training",href:"/contact"},secondary:{label:"Learner login",href:"/bedhead-lms"},stats:[["40,000+","RSAs trained"],["200+","Years of mattress sales experience"],["50+","Brands activated"]]},offer:{eyebrow:"What we build",title:"Turn showroom traffic into consistent revenue.",body:"Modern sales training for the modern bedding shopper. We pair psychology-based sales process development with learning technology your team will actually use.",items:[{name:"Process development",body:"Custom sales playbooks in your brand\u2019s voice. From the greeting to the close, every step is built to convert.",points:["Guest qualification","Objection handling"]},{name:"LMS implementation",body:"One learning platform that scales with you. Track certifications and keep the story consistent in every store.",points:["Custom course creation","Analytics and tracking"]},{name:"Hybrid training",body:"High-impact on-site workshops, reinforced all year by HD video modules your team can revisit any time.",points:["On-site bootcamps","HD video library"]}]},journeys:{eyebrow:"Journey maps",title:"Training built into every step of the sale.",tabs:[{id:"retailer",label:"Retailer\u2019s journey",intro:"How we train your retail sales associates to guide every shopper from first hello to a confident purchase.",steps:[["Awareness","The RSA learns the brand, its story and what sets it apart before the first guest walks in.",["Brand story","USPs"]],["Consultation","The RSA greets guests and uncovers sleep preferences, lifestyle and budget through real conversation.",["SLEEP method","Active listening"]],["Assessment","Targeted product solutions based on what the guest shared, guiding a personal trial on the bed.",["Benefit selling","Demo mechanics"]],["Training delivery","Product knowledge modules, live bootcamp sessions and objection-handling role-play.",["Workshops","LMS modules"]],["Certification","Assessments completed, brand certification earned, cleared for the floor.",["Badge","Assessment"]],["Growth","Sell-through tracked, refresher modules assigned and top performers rewarded.",["KPIs","Incentives"]]]},{id:"manufacturer",label:"Manufacturer\u2019s journey",intro:"How we take a brand from product idea to a fully activated retail network, with training built in at every stage.",steps:[["Product brief","Capture the product story, the target shopper and the retail goals in one clear brief.",["Brand audit","Gap analysis"]],["Brand alignment","Line up messaging, positioning and training so every door tells the same story.",["Messaging","Visual identity"]],["RSA enablement","LMS modules, POS kits and training guides that make RSAs confident from day one.",["LMS modules","POS kits"]],["Retail activation","High-energy launch events with trained brand ambassadors at key doors.",["Demo events","Door launch"]],["Sell-through tracking","Sell-through, RSA engagement and course completion, watched as they happen.",["KPI dashboard","ROI reports"]],["Scale","Use the results to open new doors, add territories and grow the program.",["Door growth","Expansion"]]]},{id:"customer",label:"Customer\u2019s journey",intro:"The shopper\u2019s path from first awareness to lifelong loyalty, so your RSAs meet them exactly where they are.",steps:[["Discovery","The shopper first hears about the brand through ads, word of mouth or in-store signage.",["Digital ads","Word of mouth"]],["In-store visit","A trained RSA welcomes them and starts an honest, needs-first conversation.",["Greeting","Needs discovery"]],["Educated trial","A guided trial on the bed, with the benefits explained and objections answered with confidence.",["Demo script","Objection handling"]],["Purchase decision","A confident close, the right accessories, and a customer who feels great about the investment.",["Closing","Add-ons"]],["Sleep feedback","Follow-up after delivery captures how they\u2019re really sleeping and reinforces the choice.",["Follow-up","5-star reviews"]],["Loyalty","A happy sleeper becomes an advocate who comes back and sends friends and family.",["Referrals","Repeat visits"]]]}]},swot:{eyebrow:"Where every program starts",title:"A S.W.O.T. of your sales floor.",body:"Before we write a single module, we look at how your team sells today and where the market is heading, so the training fixes what actually costs you sales.",quadrants:[{key:"S",name:"Strengths",q:"What is working?",points:["What\u2019s working for us?","What\u2019s working in our market?","What\u2019s working overall?"]},{key:"W",name:"Weaknesses",q:"What isn\u2019t working?",points:["What isn\u2019t working for us?","What isn\u2019t working in our market?","What isn\u2019t working overall?"]},{key:"O",name:"Opportunities",q:"Where are the big wins?",points:["Ways to win","High-value targets","New channels and partnerships"]},{key:"T",name:"Threats",q:"What\u2019s a concern?",points:["Market distractions","Cost pressure and competitors","Shifts in how shoppers buy"]}]},university:{eyebrow:"Bedhead University",title:"Five levels, from the mattress to the business.",body:"Self-paced courses for retail sales associates. Every level ends with a quiz and a video from the Bedhead Education team, and finishing the program earns Bedhead Certified.",href:"/bedhead-university",cta:"Explore Bedhead University",levels:[{n:"100",name:"Mattress fundamentals",courses:["Anatomy of a mattress","Alignment and sleep positions","Sleep temperature","Edge support and foundations","Showroom floor strategy"],video:"https://video.wixstatic.com/video/d12b1c_6a7555fbe5104d17ab4917be4bbe911f/720p/mp4/file.mp4",poster:"university/level-100.jpg"},{n:"200",name:"Products and sales mastery",courses:["Innerspring and coil systems","Foam technologies","Hybrid construction","Psychology of the close"],video:"https://video.wixstatic.com/video/d12b1c_3e0af1f0c3134cb6a2d726d37d0225bd/720p/mp4/file.mp4",poster:"university/level-200.jpg"},{n:"300",name:"Advanced customer experience",courses:["Reading the customer","Handling objections with empathy","The post-sale experience"],video:"https://video.wixstatic.com/video/d12b1c_35f3dc8f6ba74b2ea5f5e9fa200e0b15/720p/mp4/file.mp4",poster:"university/level-300.jpg"},{n:"400",name:"Digital and social commerce",courses:["Your digital presence as an RSA","Selling in the online-first world","Social proof and reviews as sales tools"],video:"https://video.wixstatic.com/video/d12b1c_dfe0d52d36d4481c80006081b698d9d7/720p/mp4/file.mp4",poster:"university/level-400.jpg"},{n:"500",name:"Leadership and business mastery",courses:["Leading without a title","Business metrics and growth thinking","The complete RSA blueprint"]}],finale:{label:"Bootcamp complete",video:"https://video.wixstatic.com/video/d12b1c_4b44205af6b74300bdf616269e4b95e4/720p/mp4/file.mp4",poster:"university/bootcamp.jpg"}},certified:{eyebrow:"Bedhead Certified",title:"Proof your team knows the bed.",body:"RSAs who complete the full Bedhead University curriculum earn their certification: mattress science, sales strategy and the psychology of the close.",badge:"https://static.wixstatic.com/media/d12b1c_75ec08d7345a41a6aa8f432c6562bc40~mv2.png",badgeAlt:"Gold seal reading Certified, Bedhead Education",learnerTitle:"Already training with us?",links:[{label:"Bedhead LMS",line:"Mattress basics, sleep health and product components.",href:"/bedhead-lms"},{label:"Bedhead University",line:"Interactive learning for bedding brand retail teams.",href:"/bedhead-university"},{label:"Certification board",line:"Every RSA who has earned Bedhead Certified.",href:"/certification-board"}]},launch:{eyebrow:"Product activation",title:"Retail launch.",body:"We put your product in front of the right retailers, train the people who sell it, and design the in-store environments that own the floor and drive sell-through.",items:["Retail placement","Visual merchandising","In-store POP","Staff sales training","Onboarding and QC","Merchandising analysis","Floor layout and design","Retail events"],img:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit: POP displays, lookbook, spec cards and one-pagers",case:{label:"See the Elva\xE9 launch",href:"/case-studies/elvae"},more:{label:"Retail Growth Journey",href:"/services/retail-growth"}},faqTitle:"Questions we hear a lot.",faq:[["Do you train on site or virtually?","Both. Most programs pair on-site bootcamps with HD video modules in the LMS, so the training keeps working long after we leave the floor."],["Can the training be built around our brand?","Yes. We write a custom sales playbook and courses in your brand\u2019s voice, built around your products and the way your stores sell."],["How do we know it\u2019s working?","The LMS tracks completions and certifications, and we follow sell-through and RSA engagement so you can see the return."],["Our team already uses the Bedhead LMS. Where do they log in?","Learners sign in at Bedhead LMS. Certified RSAs are listed on the certification board."]],cta:{title:"Ready to train your team?",body:"Custom programs, LMS deployment and hybrid bootcamps, built to lift conversion and build brand culture.",primary:{label:"Talk about training",href:"/contact"},secondary:{label:"Learner login",href:"/bedhead-lms"}}};var $=`/* Bedhead design system: shared base for every custom element.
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
`;var e=(a="")=>String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");var b='<svg class="bh-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function S(a,t,s,i="fill"){if(!/static\.wixstatic\.com\/media\//.test(a))return a;let l=a.split("/").pop().replace(/~mv2/,"");return`${a}/v1/${i}/w_${Math.round(t)},h_${Math.round(s)},al_c,q_85,usm_0.66_1.00_0.01,enc_auto/${l}`}function _(a,t,s,i="fill"){return[1,1.5,2].map(l=>`${S(a,t*l,s*l,i)} ${Math.round(t*l)}w`).join(", ")}var R=()=>typeof window!="undefined"&&window.BH_MEDIA_BASE||"",j=a=>/static\.wixstatic\.com\/media\//.test(a);function u(a,t,s,i="fill"){return j(a)?S(a,t,s,i):/^(https?:)?\//.test(a)?a:H(R(),a)}function g({src:a,alt:t="",w:s,h:i,sizes:l="100vw",cls:n="",mode:r="fill",eager:d=!1,lazy:p=!0,pos:c=""}){let o=j(a)?` srcset="${e(_(a,s,i,r))}" sizes="${l}"`:"",h=c?` style="object-position:${e(c)}"`:"";return`<img class="${n}" src="${e(u(a,s,i,r))}"${o} width="${s}" height="${i}" alt="${e(t)}"${h} ${d?'fetchpriority="high"':p?'loading="lazy"':""} decoding="async">`}var F=[["IvyPresto Display",300,"normal","ivypresto-display-300.woff2"],["IvyPresto Display",400,"normal","ivypresto-display-400.woff2"],["IvyPresto Display",400,"italic","ivypresto-display-400-italic.woff2"],["IvyPresto Display",600,"normal","ivypresto-display-600.woff2"],["IvyPresto Display",600,"italic","ivypresto-display-600-italic.woff2"],["Museo Sans",300,"normal","museo-sans-300.woff2"],["Museo Sans",300,"italic","museo-sans-300-italic.woff2"],["Museo Sans",500,"normal","museo-sans-500.woff2"],["Museo Sans",700,"normal","museo-sans-700.woff2"]];function P(a){if(typeof document!="undefined"){if(!document.getElementById("bh-base")){let t=document.createElement("style");t.id="bh-base",t.textContent=$,document.head.appendChild(t)}if(a&&!document.getElementById("bh-fonts")){let t=a.endsWith("/")?a:a+"/",s=document.createElement("style");s.id="bh-fonts",s.textContent=F.map(([i,l,n,r])=>`@font-face{font-family:"${i}";src:url("${t}${r}") format("woff2");font-weight:${l};font-style:${n};font-display:swap}`).join(`
`),document.head.appendChild(s)}}}function f(a,t){if(typeof document=="undefined"||document.getElementById(a))return;let s=document.createElement("style");s.id=a,s.textContent=t,document.head.appendChild(s)}var A=a=>a.getAttribute("font-base")||typeof window!="undefined"&&window.BH_FONT_BASE||"";var H=(a,t)=>/^https?:\/\//.test(t)?t:(a?a.replace(/\/?$/,"/"):"")+t,T=()=>typeof window!="undefined"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;var M={_note:"Content for /services (elements/bh-services) and the service-page template (elements/bh-service, one Wix page per key in 'pages'). Copy built from the live Services page, the brand story (\xA77) and the sales deck; not owner-approved final copy.",overview:{seo:{title:"Services | Bedhead Marketing for mattress and bedding brands",description:"Product launches for manufacturers, brands and suppliers; retail growth for mattress retailers. Brand development, 3D and photo, websites and digital marketing, interactive experiences and sales training, from one industry team."},hero:{eyebrow:"Services",titleLines:["From first concept","to the sales floor."],lede:"Strategy, brand, 3D assets, websites, advertising and sales training, built by people who have sold mattresses. Two journeys cover most of what our clients need; every capability is also available on its own."},journeys:{eyebrow:"Two journeys",title:"Pick the road you\u2019re on.",items:[{key:"product-launch",name:"Product Launch Journey",for:"For manufacturers, brands and suppliers",line:"From concept to sell-through: product, assets, launch and activation.",steps:["Product","Assets","Launch","Activation"],href:"/services/product-launch",img:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg",alt:"Qube mattress shown in an exploded 3D layer view"},{key:"retail-growth",name:"Retail Growth Journey",for:"For retailers",line:"Brand and digital, merchandising, people and M&A transitions for stores that want to sell like nobody else.",steps:["Brand & digital","Merchandising","People","M&A & transitions"],href:"/services/retail-growth",img:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png",alt:"Mattress Lab retail brand"}]},flow:{_note:"Who we serve: the isometric ecosystem on the Services overview (elements/shared/flow.js). Platform art is the owner's (Wix media); 'crop' is the visible area in source pixels [x,y,w,h], 'box' the placement in the 1600\xD7900 stage [x,y,w]. Roads are drawn between anchors ([platform, fx, fy] as fractions of its box, or ['hub']) with a 'bend' in px. The Retailers \u2192 Homes road ends at the home's front steps. Lines from the hub carry dots outward to every platform.",eyebrow:"Who we serve",titleLines:["See how it all","moves."],hint:"Hover or tap any business or road to see how Bedhead helps.",truck:{src:"https://static.wixstatic.com/media/d12b1c_5a2fb56fa96d444f9eb8c3f12663d48e~mv2.png",crop:[118,51,1300,940],alt:"Bedhead delivery truck"},tiles:[{key:"investors",label:"Investors",src:"https://static.wixstatic.com/media/d12b1c_6c5cc1d2aacb4fb4b206b466412eed16~mv2.png",crop:[62,163,1131,990],box:[706,110,188],promise:"See the landscape before you buy. We help you understand the category, the brands and the retail realities from the inside.",does:["Category and competitive landscape","Brand and product due diligence","Integration and go-to-market planning"],cta:"Book a consultation",href:"/contact?model=consulting&who=investor",z:2},{key:"suppliers",label:"Suppliers",src:"https://static.wixstatic.com/media/d12b1c_276bc7a5676040588a84c3aa9fd3c80a~mv2.png",crop:[94,145,1347,775],box:[242,250,262],promise:"Turn component innovation into something manufacturers want to build with.",does:["Component and technology storytelling","Trade-show and sell-in materials","Launches aimed at manufacturers"],cta:"See supplier work",href:"/case-studies/nuwave",z:2},{key:"marketplaces",label:"Marketplaces",src:"https://static.wixstatic.com/media/d12b1c_24bc9f539c00464f8d3fbbc1c5bccb1c~mv2.png",crop:[28,171,1193,1010],box:[1126,239,202],promise:"Sell bedding where shoppers already shop. We source the products, design the listings and advise on the category.",does:["Product sourcing","Listing and graphic design","Category consulting"],cta:"Talk to us",href:"/contact?who=marketplace",z:2},{key:"manufacturers",label:"Manufacturers",src:"https://static.wixstatic.com/media/d12b1c_0b821062449248fdbeb267f3e236a67f~mv2.png",crop:[31,102,1470,860],box:[223,527,300],promise:"You built a better product. Let\u2019s make sure the world can see it and the floor can sell it.",does:["Product and brand development","3D, photo and launch assets","Retail activation and sales training"],cta:"See the launch journey",href:"/services/product-launch",z:6},{key:"retailers",label:"Retailers",src:"https://static.wixstatic.com/media/d12b1c_bfcc8a5bb0834250abd0bcec9e93e46b~mv2.png",crop:[83,129,1403,796],box:[657,660,285],promise:"Your stores should feel like nobody else\u2019s, and your team should sell like it.",does:["Store brand and identity","Merchandising and pricing strategy","Sales training and LMS"],cta:"See the retail journey",href:"/services/retail-growth",z:10},{key:"homes",label:"Homes",box:[1099,524,255],promise:"Where every promise gets kept. Everything we build points here: a shopper who sleeps better and tells their friends.",does:["Delivery and unboxing experience","Reviews and referrals","Email and loyalty"],cta:"See digital marketing",href:"/services/digital-marketing",src:"https://static.wixstatic.com/media/d12b1c_0b56854b5ef3442c9a0727f47a411f0d~mv2.png",crop:[39,242,1177,837],z:6}],hub:{x:800,y:455,size:120,title:"Bedhead, in the middle of it all.",body:"We\u2019ve worked on every platform here, so we help each one hand off to the next: the story, the assets, the floor and the follow-through.",cta:"Talk to us",href:"/contact"},routes:[{key:"supply",from:"suppliers",to:"manufacturers",truck:!0,title:"Components to the factory",body:"We help suppliers win the build: component storytelling, sell-in decks and trade-show assets that make manufacturers choose you.",cta:"See supplier work",href:"/case-studies/nuwave",truckZ:4,a:["suppliers",.5,.94],b:["manufacturers",.335,.085],bend:42},{key:"floor",from:"manufacturers",to:"retailers",truck:!0,title:"Product to the sales floor",body:"Line reviews, POP and displays, and RSA training, so the floor can explain the bed and sell it.",cta:"See the launch journey",href:"/services/product-launch",truckZ:8,a:["manufacturers",.86,.84],b:["retailers",.06,.62],bend:22},{key:"online",from:"manufacturers",to:"marketplaces",truck:!0,title:"Product to the online shelf",body:"3D assets, listings and A+ content, plus sourcing and category consulting for marketplace sellers.",cta:"See 3D & photo",href:"/services/3d-studio",truckZ:1,a:["manufacturers",.74,.1],b:["marketplaces",.04,.58],bend:-90},{key:"doorstep",from:"marketplaces",to:"homes",truck:!0,title:"Click to doorstep",body:"Ads that find the shopper, listings that convert, and packaging and unboxing that protect the sale.",cta:"See digital marketing",href:"/services/digital-marketing",truckZ:4,a:["marketplaces",.5,.95],b:["homes",.7,.08],bend:-42},{key:"bedroom",from:"retailers",to:"homes",truck:!0,title:"Showroom to bedroom",body:"Delivery experiences, follow-up email and reviews that bring customers back and send their friends.",cta:"See retail growth",href:"/services/retail-growth",truckZ:12,a:["retailers",.8,.6],b:["homes",.24,.83],bend:18},{key:"capital",from:"hub",to:"investors",truck:!1,title:"Capital meets category",body:"Due diligence, competitive landscape and go-to-market plans, before and after the deal.",cta:"Book a consultation",href:"/contact?model=consulting&who=investor",a:["hub"],b:["investors",.5,.93],bend:0}],life:{cart:[1262,276]},_layers:"Layering: platforms nearer the front sit higher (tile z). Each road's trucks sit at their own layer (truckZ): supply above suppliers/below manufacturers; floor above manufacturers/below retailers; bedroom above retailers and homes (it parks on the retail loading dock); doorstep above marketplaces/below homes; online below both.",truckLength:65},caps:{eyebrow:"Capabilities",title:"Everything a mattress needs to sell.",items:[{name:"Brand & Product Development",line:"Positioning, identity, naming, packaging and product concepting.",href:"/services/brand-development",img:"work/elvae-lookbook-art-of-rest.jpg",alt:"Elva\xE9 lookbook spread"},{name:"3D & Photo Studio",line:"Silhouettes, digibuns, exploded views, room scenes, animation and photo.",href:"/services/3d-studio",img:"https://static.wixstatic.com/media/d12b1c_75a302b52b8b452c9f304603b994b16a~mv2.png",alt:"Exploded 3D render of a hybrid mattress, layer by layer",contain:"radial-gradient(120% 90% at 50% 40%, #fffbee 0%, #f1e6dc 70%, #e4d6cc 100%)"},{name:"Websites & Digital Marketing",line:"Websites, marketplaces, SEO, paid media, social and email.",href:"/services/digital-marketing",img:"https://static.wixstatic.com/media/d12b1c_84351ae5bed044bba8a6cfe7e19889c1~mv2.png",alt:"The Elva\xE9 website shown on an iMac",contain:"linear-gradient(160deg, #31152f, #ead7ce)"},{name:"Interactive Experiences",line:"Virtual rooms, configurators, needs assessments and 360\xB0 spins.",href:"/custom-experiences",img:"work/interactive-showroom.jpg",alt:"Virtual showroom walkthrough"},{name:"Sales Training",line:"Sales process, product knowledge and LMS, on site or virtual. 40,000+ RSAs trained.",href:"/training",img:"work/elvae-on-the-floor.jpg",alt:"Elva\xE9 sales training on the floor"}]},channels:{eyebrow:"Advertising & media",title:"Every channel shoppers use.",items:[["Display","Targeted banner and programmatic ads"],["CTV & OTT","Streaming TV on Roku, Hulu, Fire TV and more"],["Direct print","Mailers and postcards to targeted households"],["Paid social","Instagram, Facebook, TikTok and more"],["Email retargeting","Automated follow-ups to interested shoppers"],["In-store POP","Displays and signage that move the floor"],["Landing pages","Pages built to capture leads and sales"],["Analytics","Reporting and ROI across every channel"]]},cta:{title:"Not sure where to start?",body:"Tell us what you\u2019re launching, fixing or growing. We\u2019ll recommend the shortest road.",primary:{label:"Start a project",href:"/contact"},secondary:{label:"See our work",href:"/case-studies"}}},pages:{"product-launch":{seo:{title:"Product Launch Journey | Bedhead Marketing",description:"Launch a mattress, bedding or component product from concept to sell-through: product development, 3D assets, websites and advertising, retail activation and sales training."},crumb:"Product Launch Journey",hero:{eyebrow:"For manufacturers, brands and suppliers",title:"The Product Launch Journey",lede:"You built a better product. We make sure the world can see it and the floor can sell it, from the first concept to the last conversation on the sales floor.",img:"https://static.wixstatic.com/media/d12b1c_0fd0dceaf9a944918c4727cdaa1f996b~mv2.jpg",alt:"Qube mattress shown in an exploded 3D layer view",facts:["4 phases","One team, concept to sell-through","50+ brands activated"]},why:{eyebrow:"Why launches stall",title:"Great products die in the gap between the factory and the floor.",body:"The engineering is right, but the story isn\u2019t. The assets don\u2019t show what\u2019s inside. The website, the marketplace listing and the showroom all say something different. And the people selling it were never taught why it matters. We close every one of those gaps, in order.",points:[["The story","Positioning and naming built into the product, not bolted on after."],["The proof","3D and photo that make the inside of the bed visible."],["The floor","Training and tools so every RSA can explain it in a sentence."]]},phases:{eyebrow:"The journey",title:"Four phases. One team.",note:"Shown throughout: the Elva\xE9 launch.",items:[{n:"I",name:"Product",line:"Concept it, source it, price it, package it.",body:"We start where the product starts. We pressure-test the concept against the market, source and re-source components, guide prototypes, set a pricing strategy that leaves room at retail, and develop packaging that sells on the shelf and survives the truck.",items:["Product concepting","Component sourcing and re-sourcing","Prototyping","Pricing strategy","Package development","Naming and positioning"],image:"work/elvae-collection-lineup.jpg",alt:"Elva\xE9 mattress collection lineup"},{n:"II",name:"Assets",line:"Make what\u2019s inside impossible to miss.",body:"Our 3D and photo studio turns specs into pictures shoppers understand: silhouettes, digibuns and exploded views, environments and composite scenes, animation and cinemagraphs, plus the spec cards, step-up charts, decks and manuals the trade needs.",items:["3D silhouettes and digibuns","Exploded views","3D environments","Composite 3D and photo","Animation and cinemagraphs","Spec and step-up cards","Carousel images","Pitch decks and manuals"],image:"work/elvae-lookbook-innerflex.jpg",alt:"Elva\xE9 InnerFlex Core 3D lookbook spread",fit:"contain",bg:"linear-gradient(#191719 50%, #2f2a2e 50%)"},{n:"III",name:"Launch",line:"Take it to market, online and in-store.",body:"We put the product everywhere shoppers look: a website that explains it, marketplace listings that convert, POP and displays for the floor, promo graphics for every event, and advertising across paid social, search, display, streaming TV, out-of-home and print.",items:["Website design","Third-party marketplaces","EDI setup","POP and displays","Promo graphics","Paid social and PPC","Display, CTV/OTT and DOOH","SEO and email"],image:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen"},{n:"IV",name:"Activation",line:"Make it sell through.",body:"A launch isn\u2019t done when the product ships; it\u2019s done when it sells. We train the trainers, run in-store demos and launch events, build the LMS courses, and shape the sales process so every associate can explain why this bed is right for this sleeper.",items:["Train the trainer","In-store demos","LMS course build","Product launches at retail","Events","Sales process","Fulfillment support"],image:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit for the sales floor"}],jump:"See the four phases"},proof:[["40,000+","retail sales associates trained"],["50+","brands activated"],["200+","bedding companies served"],["2025","Best Marketing Partner"]],work:{eyebrow:"Launches we\u2019ve run",title:"See the journey in action.",slugs:["elvae","qube","nuwave","tumble"]},faq:[["Do we have to do all four phases?","No. Many clients start mid-journey, for example with assets for a product that\u2019s already built, or activation for one that isn\u2019t selling through. We\u2019ll recommend where to start."],["We\u2019re a component supplier. Is this for us?","Yes. Suppliers use the same journey, aimed at manufacturers: technology storytelling, sell-in materials and trade-show assets that make your component the one they want to build with."],["How long does a launch take?","It depends on where you start and how many phases you need. We\u2019ll give you a timeline with the plan, after the first conversation."],["Can you work with our in-house team?","Yes. We often take the industry-specific pieces, like 3D assets, product storytelling and sales training, alongside the teams you already have."]],cta:{title:"Launching something?",body:"Tell us where the product is today. We\u2019ll map the journey from there.",primary:{label:"Plan a launch",href:"/contact?model=project&who=manufacturer"},secondary:{label:"All services",href:"/services"}},faqTitle:"Questions about the journey."},"retail-growth":{seo:{title:"Retail Growth Journey | Bedhead Marketing for mattress retailers",description:"Grow a mattress store: rebrand and digital marketing, merchandising and pricing strategy, sales training and LMS, and conversions of acquired locations, from a team with experience across 2,000+ retail locations."},crumb:"Retail Growth Journey",hero:{eyebrow:"For retailers",title:"The Retail Growth Journey",lede:"Your stores should feel like nobody else\u2019s, and your team should sell like it. We\u2019ve run the floors, bought the product and converted the locations, so we know where growth actually comes from.",img:"https://static.wixstatic.com/media/d12b1c_2c2d608f9a5d449d986537996fe979d4~mv2.png",alt:"Mattress Lab retail brand across screens and print",facts:["2,000+ retail locations of experience","7+ franchise markets","40,000+ RSAs trained"]},why:{eyebrow:"Why stores plateau",title:"Every store says the same five things. Shoppers stop listening.",body:"Up to 60% off. Free delivery. Best price guaranteed. When every banner promises the same deal, shoppers choose on price and drive. Growth comes from the things a competitor can\u2019t copy by Monday: a brand people remember, a floor that makes the choice easy, and associates who can explain why one bed is right for one sleeper.",points:[["A brand worth choosing","A name, look and voice that make your store the destination."],["A floor that sells","Assortment, pricing and layout that guide shoppers to yes."],["People who close","A sales process and training that lift the whole team."]]},phases:{eyebrow:"The journey",title:"Four ways we grow a retailer.",jump:"See the four focuses",k:"Focus",items:[{n:"I",name:"Brand & digital",line:"Be the store they remember.",body:"A rebrand or a refresh, carried through everything a shopper sees: signage, website, local search, social, email and advertising. We make sure the store they find online is the store they walk into.",items:["Rebrand or refresh","Website","Local SEO","Social and email","Advertising","Promotional calendars"],image:"https://static.wixstatic.com/media/d12b1c_79900b241d7649fe97f5bd694d07bae3~mv2.png",alt:"Search growth dashboard for a mattress retailer"},{n:"II",name:"Merchandising",line:"Make the floor do the selling.",body:"Our merchants have bought for the biggest mattress retailer in the country. We review gaps and overlaps in your assortment, build pricing and promotional strategy, plan floor layout and wayfinding, and design the POP and signage that tell the story at every bed.",items:["Product selection and placement","Gaps and overlaps review","Pricing and promo strategy","Floor layout and wayfinding","POP and signage"],image:"work/elvae-retail-toolkit.jpg",alt:"Elva\xE9 retail toolkit: signage and point-of-purchase for the sales floor"},{n:"III",name:"People",line:"Train a team that closes.",body:"A custom sales process, product knowledge, attachment, closing and negotiation, and leadership training, delivered on site, virtually and through an LMS. Secret shops show where the gaps are and whether the training stuck.",items:["Custom sales process","Product knowledge","Attachment and add-ons","Closing and negotiation","Leadership training","RSA secret shops","LMS"],image:"work/elvae-on-the-floor.jpg",alt:"Sales training on the floor: why it matters"},{n:"IV",name:"M&A & transitions",line:"Convert new locations without losing momentum.",body:"Buying stores is the easy part. We help convert acquired locations: properties, people and vendor partners; signage and rebrand rollouts; onboarding, culture and retention, drawing on experience across more than 2,000 locations.",items:["Location conversions","Signage and rebrand rollout","Onboarding and training","Culture and retention","Vendor transitions"],image:"work/interactive-showroom.jpg",alt:"A mattress showroom floor"}]},proof:[["2,000+","retail locations of experience"],["40,000+","retail sales associates trained"],["7+","franchise markets"],["$1B+","in annual buying led by our merchants"]],work:{eyebrow:"Retail work",title:"Stores we\u2019ve helped grow.",slugs:["mattress-lab","elvae","slumbercool"]},faqTitle:"Questions retailers ask.",faq:[["We have one store. Is this for us?","Yes. We work with single-store owners and multi-state chains. A small store usually starts with brand, local search and sales training."],["Can you train our team without a rebrand?","Yes. Each focus stands on its own. Many retailers start with People: a sales process, product knowledge and secret shops."],["Do you work with our vendors\u2019 programs?","Yes. We\u2019ve worked on both sides of the vendor relationship, and we can build training and merchandising around the brands you carry."],["We just acquired locations. How fast can you help?","Tell us the timeline in the form. Conversions are time-sensitive, and we\u2019ll plan around your opening dates."]],cta:{title:"Ready to grow your stores?",body:"Tell us how many locations you run and what\u2019s holding them back.",primary:{label:"Talk retail growth",href:"/contact?who=retailer"},secondary:{label:"All services",href:"/services"}}},"brand-development":{seo:{title:"Brand & Product Development | Bedhead Marketing",description:"Mattress and bedding brand strategy, identity, naming, product concepting, private brands and packaging, from a team that has developed 50+ custom private brands."},crumb:"Brand & Product Development",hero:{eyebrow:"For manufacturers, brands and retailers",title:"Brand & Product Development",lede:"We dig into your market position, your competitors and the people you sell to, then build a brand and a product line that stand apart on the floor and convert online.",img:"work/elvae-brand-wheel.jpg",alt:"Elva\xE9 brand wheel: the brand\u2019s values, voice and personality",facts:["50+ custom private brands developed","Strategy to packaging","Built for the floor and the feed"]},why:{eyebrow:"Why brands blur",title:"Most mattress brands describe the same bed in the same words.",body:"Cooling, pressure relief, support, luxury. When every brand claims the same benefits, none of them own one. A strong brand starts before the logo: a clear position, a reason to believe that comes from the product itself, and a name and look that make it easy to remember and easy to sell.",points:[["Position","Find the gap competitors left open, and own it."],["Proof","Build the reason to believe into the product."],["Presence","A name, look and package that sell without a salesperson."]]},phases:{eyebrow:"What we do",title:"From strategy to the shelf.",jump:"See what\u2019s included",k:"Part",items:[{n:"I",name:"Strategy",line:"Know where you can win.",body:"Market positioning, competitor gap analysis and audience research, distilled into a unique selling proposition and a go-to-market plan your whole team can repeat.",items:["Market positioning","Competitor gap analysis","Audience insight","USP development","Go-to-market strategy"],image:"work/elvae-brand-wheel.jpg",alt:"Elva\xE9 brand wheel"},{n:"II",name:"Identity",line:"Look and sound like nobody else.",body:"Logo and visual identity, typography and color, brand voice and tone, and the style guide that keeps it consistent across every store, site and supplier.",items:["Logo and visual identity","Brand voice and tone","Style guide","Brand guidelines flipbook"],image:"work/elvae-lookbook-art-of-rest.jpg",alt:"Elva\xE9 lookbook spread: the art of rest"},{n:"III",name:"Product",line:"Design the line, not just the label.",body:"Product concepting, naming, collection architecture and step-up stories, and private brands for retailers. Our team has developed more than 50 custom private brands.",items:["Product concepting","Naming","Collection and step-up architecture","Private brands","Component guidance"],image:"work/elvae-collection-lineup.jpg",alt:"Elva\xE9 mattress collection lineup"},{n:"IV",name:"Packaging",line:"Sell from the shelf and the box.",body:"Packaging design and development for mattresses, pillows and accessories: structure, graphics and the unboxing moment, built to survive shipping and stand out in store.",items:["Package design","Package development","Unboxing experience","Retail-ready displays"],image:"work/elvae-packaging.jpg",alt:"Elva\xE9 packaging"}]},proof:[["50+","custom private brands developed"],["200+","bedding companies served"],["200+","years of combined industry experience"],["2025","Best Marketing Partner"]],work:{eyebrow:"Brands we\u2019ve built",title:"Identity work in the wild.",slugs:["slumbercool","elvae","nuwave","mattress-lab"]},faqTitle:"Questions about brand work.",faq:[["Do you only rebrand, or can you start from scratch?","Both. We\u2019ve launched new brands from a name on a napkin, and refreshed brands with decades of history."],["Can you develop a private brand for our stores?","Yes. Private brands are a specialty: our team has developed more than 50, from naming and collection architecture to packaging."],["Do you design the product itself?","We concept and position products and guide component choices. Engineering and manufacturing stay with you or your factory partners."],["What do we get at the end?","A brand strategy, an identity system with a style guide, and the files your team and partners need to use it."]],cta:{title:"Building a brand?",body:"Tell us what you make and who it\u2019s for. We\u2019ll show you where it can win.",primary:{label:"Start a brand project",href:"/contact?model=project"},secondary:{label:"All services",href:"/services"}}},"3d-studio":{seo:{title:"3D & Photo Studio for mattresses and bedding | Bedhead Marketing",description:"Technical visualization, silhouettes, digibuns, exploded views, CGI room scenes, environmentals, animation, cinemagraphs and video for mattress and bedding brands."},crumb:"3D & Photo Studio",hero:{eyebrow:"For manufacturers, brands and suppliers",title:"3D & Photo Studio",lede:"Product visuals built for every channel: the website, the sales floor, the trade show and the feed. All from one studio that knows what\u2019s inside the bed.",img:"https://static.wixstatic.com/media/d12b1c_31041670ccaa40f091a625cb7a44bdeb~mv2.jpg",alt:"Technical cut-away of a mattress showing every layer",facts:["Technical to cinematic","Stills, spins and motion","One studio, every channel"]},imagery:{eyebrow:"3D & photo studio",title:"Stunning Imagery",body:"Photoreal 3D, photography and animation that show what\u2019s inside a mattress and why it matters.",capabilities:["Silhouettes","Digibuns & exploded views","Environments","Animated scenes"],video:"stunning-imagery-scrub.mp4",poster:"stunning-imagery-poster.jpg"},why:{eyebrow:"Why 3D",title:"Shoppers can\u2019t see inside a mattress. We can show them.",body:"The coils, foams and fabrics that make a bed worth its price are hidden under the cover. Photography alone can\u2019t show them. 3D can: cut-aways, exploded layers and animation turn a spec sheet into a reason to buy, and the same models keep paying off in every room scene, ad and spin that follows.",points:[["See inside","Exploded views and cut-aways that explain the build."],["Build once","One model becomes stills, spins, scenes and motion."],["Ship faster","No sample, set or shoot needed for every new SKU."]]},phases:{eyebrow:"What we make",title:"Every asset your product needs.",jump:"See what we make",k:"Part",items:[{n:"I",name:"Technical",line:"Explain the build.",body:"Technical visualization, cut-aways and exploded views that show every layer, plus spec and step-up cards that compare models at a glance.",items:["Technical visualization","Cut-aways","Exploded views","Spec and step-up cards"],image:"https://static.wixstatic.com/media/d12b1c_31041670ccaa40f091a625cb7a44bdeb~mv2.jpg",alt:"Technical cut-away of a mattress showing every layer",fit:"contain",bg:"#ffffff"},{n:"II",name:"Product",line:"Hero the product.",body:"Clean silhouettes for every listing, high-impact digibuns that peel the bed open, and interactive 3D and 360\xB0 spins shoppers can turn themselves.",items:["Silhouettes","Digibuns","Interactive 3D","360\xB0 spins","Carousel images"],image:"https://static.wixstatic.com/media/d12b1c_d52350b9931a4a1abb322ff1ae43b7da~mv2.png",alt:"Digibun: a mattress peeled open layer by layer",fit:"contain",bg:"#000000"},{n:"III",name:"Scenes",line:"Put it in the room.",body:"CGI room scenes and environmentals that place the bed anywhere, from a showroom to a mountain meadow, and photo shoots and composites when the real thing is better.",items:["CGI room scenes","Environmentals","Photo shoots","Composite 3D and photo"],image:"https://static.wixstatic.com/media/d12b1c_4a4385b36de248b880195760b5df6544~mv2.jpg",alt:"CGI bedroom scene with a Purple mattress"},{n:"IV",name:"Motion",line:"Make it move.",body:"Product animation, motion graphics, cinemagraphs and produced video for sites, social, streaming TV and the screens on your sales floor.",items:["Product animation","Motion graphics","Cinemagraphs","Video production"],image:"reel/inteligrid-layers.jpg",alt:"IntelliGrid mattress 3D animation exploding into its comfort layers"}]},gallery:{eyebrow:"From the studio",title:"A few things we\u2019ve made.",items:[{type:"video",src:"https://video.wixstatic.com/video/d12b1c_6af0ad2a9bac4933aa29602699418f7a/1080p/mp4/file.mp4",alt:"Motion graphics for a mattress product",label:"Dynamic motion",wide:!0},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_e339a7b21b0347a0a928c2814db744be~mv2.jpg",alt:"Bodipedic mattress silhouette render",label:"Clean silhouettes"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_4a4385b36de248b880195760b5df6544~mv2.jpg",alt:"CGI bedroom scene with a Purple mattress",label:"CGI room scenes"},{type:"video",src:"https://video.wixstatic.com/video/d12b1c_5391d69ab45a4ef798ea7bca8893dbdc/720p/mp4/file.mp4",alt:"Cinemagraph loop of a bedroom scene",label:"Immersive loops"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_6db3a5c9120b4b56a76b8e37c5592212~mv2.jpg",alt:"A mattress rendered in a mountain meadow",label:"Environmentals"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_d52350b9931a4a1abb322ff1ae43b7da~mv2.png",alt:"Digibun: a mattress peeled open layer by layer",label:"High-impact digibuns",fit:"contain",bg:"#000000"},{type:"video",src:"https://video.wixstatic.com/video/d12b1c_657c298d23844ca0aaedabfe8f3d15fd/720p/mp4/file.mp4",alt:"Produced mattress video",label:"High-end production",wide:!0},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_adf9b8c1e9054d6198c5259689a90f71~mv2.png",alt:"Nectar cooling pillow packaging design",label:"Premium packaging",fit:"contain",bg:"#121215"},{type:"img",src:"https://static.wixstatic.com/media/d12b1c_ad4e129e3f1e4429a172f2448a99703f~mv2.png",alt:"Mattress specification cards for three models",label:"Technical spec cards",fit:"contain",bg:"#0b0b0c"},{type:"video",src:"https://video.wixstatic.com/video/d12b1c_eddbf01279b44dfca45e8de239fc7daf/720p/mp4/file.mp4",alt:"Kingsdown promotional unboxing video",label:"Promotional content"}]},proof:[["10","signature films in our reel"],["200+","bedding companies served"],["50+","brands activated"],["2025","Best Marketing Partner"]],work:{eyebrow:"Studio work",title:"See it in a launch.",slugs:["tumble","qube","suave","elvae"]},faqTitle:"Questions about the studio.",faq:[["Do you need a physical sample?","Usually not. We build from your specs, CAD files and fabric swatches. A sample helps us match materials exactly when it\u2019s available."],["Can we reuse the 3D models?","Yes. Once a model is built, it becomes new stills, spins, scenes and animation without starting over."],["Do you do live-action photo and video too?","Yes. We shoot when a real room or real people tell the story better, and composite 3D into photography when it helps."],["What file formats do we get?","Web- and print-ready stills, video in the sizes each channel needs, and interactive files for spins and 3D viewers."]],cta:{title:"Need assets for a product?",body:"Tell us what you\u2019re launching and where it needs to show up.",primary:{label:"Start an asset project",href:"/contact?model=project"},secondary:{label:"All services",href:"/services"}}},"digital-marketing":{seo:{title:"Websites & Digital Marketing for mattress brands and retailers | Bedhead Marketing",description:"Websites, marketplaces, SEO, paid social, PPC, display, streaming TV, email and social for mattress and bedding brands and retailers."},crumb:"Websites & Digital Marketing",hero:{eyebrow:"For brands and retailers",title:"Websites & Digital Marketing",lede:"Sites that explain the product and close the sale, and the search, social, email and advertising that bring the right shoppers to them.",img:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen",facts:["Websites to streaming TV","Built for mattress shoppers","Measured to the sale"]},why:{eyebrow:"Why digital underperforms",title:"Mattress shoppers research for weeks. Most sites lose them in seconds.",body:"Shoppers compare dozens of beds online before they visit a store or buy. Generic templates and generic ads can\u2019t explain why one mattress costs more than another, so shoppers bounce to the cheapest option. We build the site around the product story, then use search, social and advertising to keep you in front of them until they\u2019re ready.",points:[["Explain","Pages that show what\u2019s inside and why it matters."],["Find","Search, local and marketplace visibility where shoppers look."],["Follow","Ads and email that stay with shoppers until they buy."]]},phases:{eyebrow:"What we do",title:"From first search to final sale.",jump:"See what we do",k:"Part",items:[{n:"I",name:"Websites",line:"A store that never closes.",body:"Website design and build, e-commerce, landing pages, product finders and third-party marketplace listings, all telling the same product story you tell on the floor.",items:["Website design and build","E-commerce","Landing pages","Product finders","Marketplace listings"],image:"work/elvae-website.jpg",alt:"Elva\xE9 website on a desktop screen"},{n:"II",name:"Search",line:"Be the answer.",body:"SEO and local SEO for stores, content that answers what sleepers actually ask, and structured data so search engines and AI assistants can describe you correctly.",items:["SEO","Local SEO","Content","Structured data and AI search","Analytics"],image:"https://static.wixstatic.com/media/d12b1c_79900b241d7649fe97f5bd694d07bae3~mv2.png",alt:"Search growth dashboard for a mattress retailer"},{n:"III",name:"Advertising",line:"Show up everywhere shoppers are.",body:"Paid social, PPC, display and programmatic, streaming TV, digital out-of-home and direct print, planned together and reported in one place.",items:["Paid social","PPC","Display and programmatic","CTV and OTT","DOOH","Direct print"],image:"work/suave-tv-commercial.jpg",alt:"Suave TV commercial"},{n:"IV",name:"Social & email",line:"Keep the conversation going.",body:"Social content and strategy, influencer and creator programs, and email that welcomes, retargets and brings customers back.",items:["Social content and strategy","Influencer and creator programs","Email and retargeting","Reporting"],image:"work/suave-social.jpg",alt:"Suave social media content"}]},sites:{eyebrow:"Sites we\u2019ve built",title:"Live and selling.",slugs:["tumble","elvae","suave","nuwave","mattress-lab"],moreLabel:"Also built",more:["Sherwood Bedding","Encore Beds","Encore Exclusive","Big Mattress Outlet","5 Little Monkeys","Capital Bedding","Sandman Bedding","MD Mattress","Texas Pocket Springs"]},proof:[["14+","industry websites built"],["200+","bedding companies served"],["8","advertising channels"],["2025","Best Marketing Partner"]],work:{eyebrow:"Digital work",title:"Campaigns and launches.",slugs:["suave","tumble","nuwave","slumbercool"]},faqTitle:"Questions about digital.",faq:[["Do you build on a specific platform?","We recommend the platform that fits your business, including Wix, Shopify and WordPress, and build so your team can update it."],["Can you take over our existing ads?","Yes. We start with an audit of what\u2019s running, keep what works and rebuild what doesn\u2019t."],["Do you handle marketplace listings?","Yes. We write and design listings for third-party marketplaces and keep them consistent with your site."],["How do you report results?","One report across channels, tied to the numbers you care about: leads, store visits and sales."]],cta:{title:"Ready for more from digital?",body:"Tell us what you\u2019re running today and what you want it to do.",primary:{label:"Talk digital",href:"/contact?model=retainer"},secondary:{label:"All services",href:"/services"}}}}};var le=M.overview,Y=a=>/^https?:/.test(a)?' target="_blank" rel="noopener"':"";var E=a=>`
  <section class="bhs-cta bh-dark" data-bh-theme="dark" aria-labelledby="bhs-cta-title">
    <div class="bh-wrap bhs-cta-inner" data-bh-reveal>
      <h2 class="bh-display" id="bhs-cta-title">${e(a.title)}</h2>
      <p class="bh-lede">${e(a.body)}</p>
      <div class="bhs-cta-actions">
        <a class="bh-btn bh-btn--onDark" href="${a.primary.href}">${e(a.primary.label)} ${b}</a>
        <a class="bh-btn bh-btn--ghost" href="${a.secondary.href}"${Y(a.secondary.href)}>${e(a.secondary.label)}</a>
      </div>
    </div>
  </section>`;var V='<svg class="bht-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';function z(a=k){let{hero:t,offer:s,journeys:i,swot:l,university:n,certified:r,launch:d,faq:p,cta:c}=a;return`
<div class="bh bhs bht">
  <section class="bht-hero bh-dark" data-bh-theme="dark" aria-labelledby="bht-title">
    <div class="bh-wrap bht-hero-grid">
    <div class="bht-hero-copy">
      <p class="bh-eyebrow" data-bh-reveal>${e(t.eyebrow)}</p>
      <h1 class="bh-display bht-title" id="bht-title">${t.title.map((o,h)=>`<span class="bht-tl${h?" bh-italic":""}">${e(o)}</span>`).join(" ")}</h1>
      <p class="bh-lede bht-lede" data-bh-reveal>${e(t.lede)}</p>
      <div class="bht-actions" data-bh-reveal>
        <a class="bh-btn bh-btn--onDark" href="${t.primary.href}">${e(t.primary.label)} ${b}</a>
        <a class="bh-link" href="${t.secondary.href}">${e(t.secondary.label)} ${b}</a>
      </div>
    </div>
    <figure class="bht-hero-media" data-bh-reveal>${g({src:t.img,alt:t.alt,w:1600,h:900,sizes:"(max-width: 900px) 92vw, 48vw",eager:!0})}</figure>
    <dl class="bht-stats" data-bh-reveal>${t.stats.map(([o,h])=>`<div><dt>${e(o)}</dt><dd>${e(h)}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="bht-offer bh-light" id="programs" data-bh-theme="light" aria-labelledby="bht-offer-title">
    <div class="bh-wrap">
      <header class="bhs-head bht-offer-head" data-bh-reveal>
        <p class="bh-eyebrow">${e(s.eyebrow)}</p>
        <h2 class="bh-display" id="bht-offer-title">${e(s.title)}</h2>
        <p class="bh-lede">${e(s.body)}</p>
      </header>
      <ol class="bht-cards">${s.items.map((o,h)=>`
        <li class="bht-card" data-bh-reveal style="--d:${h*.1}s">
          <span class="bhs-n">0${h+1}</span>
          <h3 class="bht-card-name">${e(o.name)}</h3>
          <p>${e(o.body)}</p>
          <ul class="bht-points">${o.points.map(m=>`<li>${V}${e(m)}</li>`).join("")}</ul>
        </li>`).join("")}
      </ol>
    </div>
  </section>

  <!-- Journey maps: one tab per point of view; each a six-step rail. Without script, all three show stacked. -->
  <section class="bht-journeys bh-dark" id="journeys" data-bh-theme="dark" aria-labelledby="bht-j-title">
    <div class="bh-wrap">
      <header class="bhs-head" data-bh-reveal><p class="bh-eyebrow">${e(i.eyebrow)}</p><h2 class="bh-display" id="bht-j-title">${e(i.title)}</h2></header>
      <div class="bht-tabs" role="tablist" aria-label="Journey maps" data-bh-reveal>
        ${i.tabs.map((o,h)=>`<button class="bht-tab" type="button" role="tab" id="bht-tab-${o.id}" aria-controls="bht-panel-${o.id}" aria-selected="${h?"false":"true"}" tabindex="${h?"-1":"0"}">${e(o.label)}</button>`).join("")}
      </div>
      ${i.tabs.map((o,h)=>`
      <div class="bht-panel" role="tabpanel" id="bht-panel-${o.id}" aria-labelledby="bht-tab-${o.id}" tabindex="0"${h?" data-later":""}>
        <p class="bht-panel-intro">${e(o.intro)}</p>
        <ol class="bht-steps">${o.steps.map(([m,D,C],v)=>`
          <li class="bht-step" style="--k:${v}">
            <span class="bht-step-n" aria-hidden="true">0${v+1}</span>
            <h3 class="bht-step-name">${e(m)}</h3>
            <p>${e(D)}</p>
            <ul class="bht-tags">${C.map(B=>`<li>${e(B)}</li>`).join("")}</ul>
          </li>`).join("")}
        </ol>
      </div>`).join("")}
    </div>
  </section>

  <section class="bht-swot bh-alt" data-bh-theme="light" aria-labelledby="bht-swot-title">
    <div class="bh-wrap bht-swot-grid">
      <header class="bht-swot-head" data-bh-reveal>
        <p class="bh-eyebrow">${e(l.eyebrow)}</p>
        <h2 class="bh-display" id="bht-swot-title">${e(l.title)}</h2>
        <p class="bh-body">${e(l.body)}</p>
      </header>
      <ul class="bht-quads">${l.quadrants.map((o,h)=>`
        <li class="bht-quad" data-bh-reveal style="--d:${h*.08}s">
          <span class="bht-quad-key" aria-hidden="true">${e(o.key)}</span>
          <h3 class="bht-quad-name">${e(o.name)}</h3>
          <p class="bht-quad-q">${e(o.q)}</p>
          <ul>${o.points.map(m=>`<li>${e(m)}</li>`).join("")}</ul>
        </li>`).join("")}
      </ul>
    </div>
  </section>

  ${U(n)}

  <section class="bht-cert bh-dark" id="certified" data-bh-theme="dark" aria-labelledby="bht-cert-title">
    <div class="bh-wrap bht-cert-grid">
      <figure class="bht-badge" data-bh-reveal>${g({src:r.badge,alt:r.badgeAlt,w:720,h:720,sizes:"(max-width: 900px) 64vw, 32vw",mode:"fit"})}</figure>
      <div class="bht-cert-copy">
        <header data-bh-reveal>
          <p class="bh-eyebrow">${e(r.eyebrow)}</p>
          <h2 class="bh-display" id="bht-cert-title">${e(r.title)}</h2>
          <p class="bh-lede">${e(r.body)}</p>
        </header>
        <nav class="bht-learn" aria-labelledby="bht-learn-title" data-bh-reveal>
          <h3 class="bht-learn-title" id="bht-learn-title">${e(r.learnerTitle)}</h3>
          <ul>${r.links.map(o=>`<li><a href="${o.href}"><span><strong>${e(o.label)}</strong><span>${e(o.line)}</span></span>${b}</a></li>`).join("")}</ul>
        </nav>
      </div>
    </div>
  </section>

  <section class="bht-launch bh-light" id="retail-launch" data-bh-theme="light" aria-labelledby="bht-launch-title">
    <div class="bh-wrap bht-launch-grid">
      <figure class="bht-launch-media" data-bh-reveal>${g({src:d.img,alt:d.alt,w:1600,h:900,sizes:"(max-width: 900px) 92vw, 48vw"})}</figure>
      <div class="bht-launch-copy" data-bh-reveal>
        <p class="bh-eyebrow">${e(d.eyebrow)}</p>
        <h2 class="bh-display" id="bht-launch-title">${e(d.title)}</h2>
        <p class="bh-body">${e(d.body)}</p>
        <ul class="bht-chips">${d.items.map(o=>`<li>${e(o)}</li>`).join("")}</ul>
        <div class="bht-actions">
          <a class="bh-link" href="${d.case.href}">${e(d.case.label)} ${b}</a>
          <a class="bh-link" href="${d.more.href}">${e(d.more.label)} ${b}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="bhs-faq bh-alt" data-bh-theme="light" aria-labelledby="bhs-faq-title">
    <div class="bh-wrap bhs-faq-grid">
      <header data-bh-reveal><p class="bh-eyebrow">Good to know</p><h2 class="bh-h1" id="bhs-faq-title">${e(a.faqTitle)}</h2></header>
      <div class="bhs-qs">${p.map(([o,h],m)=>`<details class="bhs-q"${m?"":" open"}><summary><span>${e(o)}</span><i aria-hidden="true"></i></summary><p>${e(h)}</p></details>`).join("")}</div>
    </div>
  </section>

  ${E(c)}
</div>`}var U=a=>{let t=[...a.levels.filter(i=>i.video).map(i=>({id:i.n,label:`Level ${i.n}`,title:`Level ${i.n} \xB7 ${i.name}`,video:i.video,poster:i.poster})),{id:"finale",label:a.finale.label,title:a.finale.label,video:a.finale.video,poster:a.finale.poster}],s=t[0];return`
  <section class="bht-uni bh-light" id="university" data-bh-theme="light" aria-labelledby="bht-uni-title">
    <div class="bh-wrap bht-uni-grid">
      <div class="bht-uni-player" data-bh-reveal>
        <figure class="bht-uni-frame">
          <video class="bht-uni-video" controls playsinline preload="none" poster="${e(u(s.poster))}" src="${e(s.video)}" aria-describedby="bht-uni-now"></video>
          <figcaption class="bht-uni-now" id="bht-uni-now">${e(s.title)}</figcaption>
        </figure>
        <div class="bht-uni-picks" role="group" aria-label="Choose a level video">
          ${t.map((i,l)=>`<button class="bht-uni-pick" type="button" aria-pressed="${l?"false":"true"}" data-id="${e(i.id)}" data-video="${e(i.video)}" data-poster="${e(u(i.poster))}" data-title="${e(i.title)}">${e(i.label)}</button>`).join("")}
        </div>
      </div>
      <div class="bht-uni-copy">
        <header data-bh-reveal>
          <p class="bh-eyebrow">${e(a.eyebrow)}</p>
          <h2 class="bh-display" id="bht-uni-title">${e(a.title)}</h2>
          <p class="bh-body">${e(a.body)}</p>
        </header>
        <ol class="bht-levels" data-bh-reveal>${a.levels.map(i=>`
          <li class="bht-level${i.n===s.id?" is-on":""}" data-id="${e(i.n)}">
            <span class="bht-level-n">${e(i.n)}</span>
            <span class="bht-level-body"><strong>${e(i.name)}</strong><span>${i.courses.map(e).join(" \xB7 ")}</span></span>
          </li>`).join("")}
        </ol>
        <a class="bh-link" href="${a.href}" data-bh-reveal>${e(a.cta)} ${b}</a>
      </div>
    </div>
  </section>`};function I(a,{selector:t="[data-bh-reveal]"}={}){a.classList.add("is-motion");let s=[...a.querySelectorAll(t)],i=new IntersectionObserver(n=>{n.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-in"),i.unobserve(r.target))})},{rootMargin:"0px 0px -8% 0px"});s.forEach(n=>i.observe(n));let l=setTimeout(()=>s.forEach(n=>n.classList.add("is-in")),6e3);return()=>{i.disconnect(),clearTimeout(l)}}var y=class extends HTMLElement{connectedCallback(){if(!this._ready){if(this._ready=!0,P(A(this)),f("bh-services-css",x),f("bh-training-css",w),this.innerHTML=z(),this.root=this.querySelector(".bht"),this.setupUniversity(),T()){this.root.classList.add("is-static"),this.setupTabs(!0);return}this.offReveals=I(this.root),this.setupTabs(!1)}}disconnectedCallback(){this.offReveals&&this.offReveals(),this.tabIO&&this.tabIO.disconnect(),this.uniIO&&this.uniIO.disconnect()}setupUniversity(){let t=this.querySelector(".bht-uni-video");if(!t)return;let s=this.querySelector(".bht-uni-now"),i=[...this.querySelectorAll(".bht-uni-pick")],l=[...this.querySelectorAll(".bht-level")];i.forEach(n=>n.addEventListener("click",()=>{if(n.getAttribute("aria-pressed")==="true"){t.paused&&t.play().catch(()=>{});return}i.forEach(r=>r.setAttribute("aria-pressed",String(r===n))),l.forEach(r=>r.classList.toggle("is-on",r.dataset.id===n.dataset.id)),t.poster=n.dataset.poster,t.src=n.dataset.video,s.textContent=n.dataset.title,t.play().catch(()=>{})})),this.uniIO=new IntersectionObserver(([n])=>{!n.isIntersecting&&!t.paused&&t.pause()},{threshold:.15}),this.uniIO.observe(t)}setupTabs(t){let s=[...this.querySelectorAll(".bht-tab")],i=s.map(r=>this.querySelector(`#${r.getAttribute("aria-controls")}`)),l=t,n=(r,d=!1)=>{s.forEach((p,c)=>{p.setAttribute("aria-selected",String(c===r)),p.tabIndex=c===r?0:-1}),i.forEach((p,c)=>{p.hidden=c!==r,p.classList.remove("is-shown")}),d&&s[r].focus(),l&&requestAnimationFrame(()=>requestAnimationFrame(()=>i[r].classList.add("is-shown")))};if(s.forEach((r,d)=>{r.addEventListener("click",()=>n(d)),r.addEventListener("keydown",p=>{let c={ArrowRight:d+1,ArrowLeft:d-1,Home:0,End:s.length-1}[p.key];c!==void 0&&(p.preventDefault(),n((c+s.length)%s.length,!0))})}),n(0),t){i[0].classList.add("is-shown");return}this.tabIO=new IntersectionObserver(([r])=>{r.isIntersecting&&(l=!0,this.tabIO.disconnect(),i.find(d=>!d.hidden).classList.add("is-shown"))},{rootMargin:"0px 0px -20% 0px"}),this.tabIO.observe(this.querySelector(".bht-steps"))}};customElements.get("bh-training")||customElements.define("bh-training",y);})();
