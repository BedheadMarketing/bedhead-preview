/* Bedhead bh-contact, generated from /elements/bh-contact. Do not edit; run npm run build. */
(()=>{var D=`/* <bh-contact>. Prefix .bhc-. The form's own styles are shared/lead-form.css. */
.bhc { overflow-x: clip; }
.bhc-hero { position: relative; overflow: hidden; padding: calc(var(--bh-header-h) + clamp(36px, 5vw, 72px)) 0 clamp(72px, 9vw, 128px);
  background: radial-gradient(55% 60% at 90% 20%, rgba(244, 123, 177, .18), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(200, 209, 217, .08), transparent 70%), var(--bh-aubergine); }
.bhc-bg-icon { position: absolute; left: -6vw; bottom: -10vw; width: 46vw; max-width: 640px; height: auto; color: rgba(255, 251, 238, .035); fill: currentColor; pointer-events: none; }
.bhc-grid { position: relative; display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
.bhc-copy { display: grid; gap: clamp(20px, 2.4vw, 28px); align-content: start; }
.bhc-copy .bh-eyebrow { margin: 0; }
.bhc-title { margin: 0; font-size: clamp(2.8rem, 1.4rem + 4vw, 5.6rem); line-height: 1; }
.bhc-title .bh-italic { display: block; color: var(--bh-rose); }
.bhc-lede { margin: 0; color: rgba(255, 251, 238, .8); }
.bhc-next { padding-top: 8px; border-top: 1px solid rgba(255, 251, 238, .14); }
.bhc-next-title { margin: 16px 0 14px; font-family: var(--bh-body); font-weight: 500; font-size: .8rem; letter-spacing: .2em; text-transform: uppercase; color: var(--bh-rose); }
.bhc-next ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.bhc-next li { display: grid; grid-template-columns: 2.4rem 1fr; row-gap: 2px; }
.bhc-n { grid-row: span 2; font-family: var(--bh-display); color: var(--bh-rose); padding-top: 2px; }
.bhc-next strong { font-family: var(--bh-display); font-weight: 600; font-size: 1.2rem; color: var(--bh-vanilla); }
.bhc-next li span:last-child { font-size: .95rem; color: rgba(255, 251, 238, .72); }
.bhc-nda { margin: 0; padding: 14px 16px; border-radius: 14px; font-size: .92rem; color: rgba(255, 251, 238, .82); box-shadow: inset 0 0 0 1px rgba(244, 123, 177, .35); }
.bhc-ways { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.bhc-ways a { display: grid; grid-template-columns: 1fr auto; column-gap: 12px; padding: 12px 0; border-bottom: 1px solid rgba(255, 251, 238, .14); color: var(--bh-vanilla); }
.bhc-ways strong { font-weight: 500; }
.bhc-ways span { grid-column: 1; font-size: .85rem; color: rgba(255, 251, 238, .6); }
.bhc-ways .bh-arrow { grid-column: 2; grid-row: 1 / span 2; align-self: center; transition: transform .3s var(--bh-ease); }
.bhc-ways a:hover .bh-arrow { transform: translateX(4px); }
.bhc-form .lf { box-shadow: 0 60px 120px -50px rgba(0, 0, 0, .7), 0 0 0 1px rgba(255, 251, 238, .08); }

.bhc-faq { padding: clamp(88px, 11vw, 150px) 0; }
.bhc-faq-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
.bhc-faq header { display: grid; gap: 12px; }
.bhc-faq header > * { margin: 0; }
.bhc-qs { border-top: 1px solid rgba(25, 8, 40, .14); }
.bhc-q { border-bottom: 1px solid rgba(25, 8, 40, .14); }
.bhc-q summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 22px 0; cursor: pointer; list-style: none; font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.15rem, 1rem + .5vw, 1.45rem); color: var(--bh-aubergine); }
.bhc-q summary::-webkit-details-marker { display: none; }
.bhc-q summary i { position: relative; flex: none; width: 32px; height: 32px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(25, 8, 40, .2); transition: background .25s, transform .35s var(--bh-ease); }
.bhc-q summary i::before, .bhc-q summary i::after { content: ""; position: absolute; left: 50%; top: 50%; width: 12px; height: 1.5px; margin: -.75px 0 0 -6px; background: currentColor; }
.bhc-q summary i::after { transform: rotate(90deg); transition: transform .35s var(--bh-ease); }
.bhc-q[open] summary i { background: var(--bh-rose); box-shadow: none; }
.bhc-q[open] summary i::after { transform: none; }
.bhc-q summary:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 4px; }
.bhc-q p { margin: 0 0 24px; max-width: 60ch; color: var(--bh-graphite); }

@media (max-width: 900px) {
  .bhc-grid, .bhc-faq-grid { grid-template-columns: 1fr; }
  /* Phones: title and lede, then the form, then the supporting notes. */
  .bhc-grid { gap: 20px; }
  .bhc-copy { display: contents; }
  .bhc-form { order: 1; margin: 8px 0 20px; }
  .bhc-next, .bhc-nda, .bhc-ways { order: 2; }
}
`;var j=`/* Bedhead lead form (lead-form.js). Light card; native inputs styled as option cards and chips. */
.lf [hidden] { display: none !important; } /* the steps and panels set display, which would otherwise beat [hidden] */
.lf { position: relative; display: grid; gap: 18px; padding: clamp(24px, 3vw, 40px); border-radius: 24px; background: #fff; color: var(--bh-aubergine); box-shadow: 0 40px 80px -50px rgba(25, 8, 40, .45), 0 0 0 1px rgba(25, 8, 40, .07); }
.lf-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
.lf-title { margin: 0; font-family: var(--bh-display); font-weight: 600; font-size: clamp(1.3rem, 1.1rem + .6vw, 1.7rem); line-height: 1.1; }
.lf-count { margin: 0; flex: none; font-size: .75rem; letter-spacing: .14em; text-transform: uppercase; color: var(--bh-graphite); }
.lf-bar { height: 3px; border-radius: 3px; background: rgba(25, 8, 40, .08); overflow: hidden; margin-top: -6px; }
.lf-bar i { display: block; height: 100%; background: var(--bh-rose); transform-origin: left; transition: transform .5s var(--bh-ease); }
.lf fieldset { margin: 0; padding: 0; border: 0; min-width: 0; }
.lf-step { display: grid; gap: 16px; }
.lf-step.is-on { animation: lf-in .45s var(--bh-ease); }
@keyframes lf-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.lf-q { padding: 0; font-family: var(--bh-display); font-size: clamp(1.5rem, 1.2rem + .9vw, 2.1rem); line-height: 1.1; outline: none; }
.lf-q-sub { display: block; margin-top: 6px; font-family: var(--bh-body); font-size: .9rem; color: var(--bh-graphite); }
.lf-sub { display: grid; gap: 10px; }
.lf-sub > legend { padding: 0 0 8px; font-weight: 600; font-size: .95rem; }
.lf-follow { display: grid; gap: 16px; }
.lf-opts { display: grid; gap: 10px; }
.lf-opts--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.lf-opts--chips { display: flex; flex-wrap: wrap; gap: 8px; }
.lf-opt { position: relative; display: block; cursor: pointer; }
.lf-opt input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.lf-opt-box { display: grid; gap: 3px; height: 100%; padding: 14px 16px; border: 1px solid rgba(25, 8, 40, .15); border-radius: 14px; background: #fff; transition: border-color .2s var(--bh-ease), background .2s var(--bh-ease), box-shadow .2s var(--bh-ease); }
.lf-opts--chips .lf-opt-box { padding: 10px 14px; border-radius: 999px; }
.lf-opt-label { font-weight: 600; font-size: .95rem; }
.lf-opt-hint { font-size: .8rem; color: var(--bh-graphite); }
.lf-opt:hover .lf-opt-box { border-color: rgba(25, 8, 40, .4); }
.lf-opt input:checked + .lf-opt-box { border-color: var(--bh-aubergine); background: var(--bh-aubergine); color: var(--bh-vanilla); }
.lf-opt input:checked + .lf-opt-box .lf-opt-hint { color: rgba(255, 251, 238, .75); }
.lf-opt input:focus-visible + .lf-opt-box { outline: 3px solid var(--bh-rose); outline-offset: 2px; }
.lf-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.lf-field { display: grid; gap: 6px; font-size: .85rem; font-weight: 600; }
.lf-field b { color: var(--bh-rose); }
.lf-field i { font-style: normal; font-weight: 400; color: var(--bh-graphite); }
.lf-field--wide, .lf-fields .lf-sub { grid-column: 1 / -1; }
.lf-field input, .lf-field textarea, .lf-other input { width: 100%; padding: 12px 14px; border: 1px solid rgba(25, 8, 40, .2); border-radius: 12px; background: #fff; color: var(--bh-aubergine); font: 400 1rem/1.4 var(--bh-body); }
.lf-field input:focus-visible, .lf-field textarea:focus-visible, .lf-other input:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 1px; border-color: var(--bh-aubergine); }
.lf-other { display: grid; gap: 6px; font-size: .85rem; font-weight: 600; }
.lf-other[hidden] { display: none; }
.lf-note { margin: 0; font-size: .82rem; color: var(--bh-graphite); }
.lf-error { margin: 0; min-height: 1.2em; font-size: .9rem; font-weight: 600; color: var(--bh-aubergine); } .lf-error:not(:empty)::before { content: "! "; color: var(--bh-rose); }
.lf-error:empty { min-height: 0; }
.lf-nav { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.lf-nav[hidden] { display: none; }
.lf-back { padding: 10px 4px; border: 0; background: none; color: var(--bh-graphite); font: 600 .95rem var(--bh-body); cursor: pointer; text-decoration: underline; text-underline-offset: 4px; }
.lf-back:focus-visible { outline: 3px solid var(--bh-rose); outline-offset: 2px; }
.lf-next { margin-left: auto; }
.lf-done { display: grid; gap: 8px; padding: 24px 0; outline: none; }
.lf-done-title { margin: 0; font-family: var(--bh-display); font-size: clamp(1.6rem, 1.2rem + 1.2vw, 2.4rem); line-height: 1.1; }
.lf-done-body { margin: 0; color: var(--bh-graphite); }
@media (max-width: 560px) {
  .lf-opts--2, .lf-fields { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) { .lf-step.is-on { animation: none; } .lf-bar i { transition: none; } }
`;var T={_note:"Content for the Contact page (elements/bh-contact). The form is shared/lead-form.js; it saves to the existing Import1 lead collection via the page's Velo code.",seo:{title:"Contact Bedhead | Start a project",description:"Tell Bedhead what you\u2019re launching, fixing or growing. A short guided form for mattress and bedding manufacturers, retailers, suppliers, investors and marketplaces."},hero:{eyebrow:"Contact",titleLines:["Let\u2019s wake up","your brand."],lede:"Tell us what you\u2019re launching, fixing or growing. The form adapts to your business, so it only asks what matters."},next:{title:"What happens next",steps:[["We read it","The right people on our team review what you sent."],["We talk","We set up a conversation at the time and in the way you prefer."],["We plan","You get a clear recommendation: scope, timing and the team who would do the work."]]},nda:"Need an NDA before you share details? Say so in the last step and we\u2019ll send one first.",ways:[{label:"Join the Bedhead Network",note:"Free for mattress industry professionals",href:"https://www.bedheadnetwork.com"},{label:"Follow Bedhead on LinkedIn",note:"News, launches and podcasts",href:"https://www.linkedin.com/company/bedhead/"}],faq:{eyebrow:"Good to know",title:"Questions we hear a lot.",items:[["Do you only work in the mattress and bedding industry?","Yes. Bedhead works only with mattress and bedding businesses: manufacturers and brands, retailers, component suppliers, investors and third-party marketplaces. It\u2019s the industry our team came up in."],["How do engagements work?","Three ways: a defined project, an ongoing monthly retainer, or consulting when you need direction. If you\u2019re not sure which fits, pick \u201CNot sure yet\u201D in the form and we\u2019ll recommend one."],["Can you sign an NDA first?","Yes. Mention it in the form and we\u2019ll send one before you share anything confidential."],["Do you train retail sales teams?","Yes. Our team has trained more than 40,000 retail sales associates, on site, virtually and through our learning platforms."],["Can you work with our existing agency or in-house team?","Yes. We often handle the industry-specific pieces, like product storytelling, 3D assets and sales training, alongside the teams you already have."]]}};var F=`/* Bedhead design system: shared base for every custom element.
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
`;var W=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Bedhead"><title>Bedhead</title><path fill="currentColor" d="M362.89,235.12c.76,9.48,1.52,18.94,2.28,28.38-2.76-1.14-4.37-3.33-7.36-3.17,0-.29-15.63,76.05-33.25,104.91.02-25.4.05-50.8.07-76.2,0-6.24-3.46-10.21-8.61-12.2-55.44-21.26-176.42-19.08-232.05.7-4.71,1.69-7.4,6.14-7.39,11.54.03,25.8.07,51.61.1,77.42-20.17-12.46-32.17-97.31-32.17-96.99-.64-2.71-7.93-1.71-9.89-1.77,2.81-20.41,6.5-40.13,14.06-59.43-1.8.32-3.61.64-5.41.96.54-13.29,6.69-24.44,15.36-34.31-1.98-8.58,20.16-30.76,26.66-28.38-3.27-17.52-2.14-35.11,4.96-52.01,3.15,6.61,5.19,12.52,10.92,16.48,4.91-19.97,13.26-38.03,24.83-55.63,2.42,6.86,4.85,13.76,7.27,20.68,5.64-15.28,19.53-33.34,30.98-41.97.18,9.51-2.17,16.65-.27,24.73,11.8-14.2,24.75-25.75,40.6-33.84-.49,6.19-8.78,19.22-2.43,26.79,3.95,4.72,10.3,6.2,15.99,6.22,0-.05,13.74-34.9,15.95-24.12,3.04,14.76,18.13,22.56,28.69,32.65,19.13,18.19,39.1,26.7,54.64,40.37,11.42,10.04,20.69,22.87,23.45,37.74.67,3.64,1.95,3.78,3.82,6.2,6.32,8.17,9.42,17.98,13.11,27.29,6.42,16.17,8.52,32.26,7.24,49.49-.2,2.63-1.11,5.52-2.13,7.5ZM193.01,362.99v-36.8c0-6.68-5-12.16-11.11-12.25-26.46-.35-52.91-1.48-79.25-3.39-6.08-.43-11.05,4.42-11.05,10.84v47.09c-.06.68,67.63,6.98,90.31,6.5,6.11.13,11.11-5.31,11.11-11.99ZM298.11,310.5c-26.34,1.92-52.79,3.06-79.25,3.43-6.11.08-11.11,5.57-11.11,12.25,0,12.27,0,24.54,0,36.8,0,6.68,5,12.11,11.11,11.98,30.17-.64,60.31-2.84,90.3-6.57v-47.06c0-6.41-4.97-11.26-11.05-10.82Z"/></svg>
`;var n=(e="")=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),re=e=>e.replace(/<title>.*?<\/title>/,"").replace('role="img" aria-label="Bedhead"','aria-hidden="true" focusable="false"');var I=(e="")=>re(W).replace("<svg ",`<svg class="${e}" `),P='<svg class="bh-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';var ne=[["IvyPresto Display",300,"normal","ivypresto-display-300.woff2"],["IvyPresto Display",400,"normal","ivypresto-display-400.woff2"],["IvyPresto Display",400,"italic","ivypresto-display-400-italic.woff2"],["IvyPresto Display",600,"normal","ivypresto-display-600.woff2"],["IvyPresto Display",600,"italic","ivypresto-display-600-italic.woff2"],["Museo Sans",300,"normal","museo-sans-300.woff2"],["Museo Sans",300,"italic","museo-sans-300-italic.woff2"],["Museo Sans",500,"normal","museo-sans-500.woff2"],["Museo Sans",700,"normal","museo-sans-700.woff2"]];function _(e){if(typeof document!="undefined"){if(!document.getElementById("bh-base")){let l=document.createElement("style");l.id="bh-base",l.textContent=F,document.head.appendChild(l)}if(e&&!document.getElementById("bh-fonts")){let l=e.endsWith("/")?e:e+"/",o=document.createElement("style");o.id="bh-fonts",o.textContent=ne.map(([r,c,b,h])=>`@font-face{font-family:"${r}";src:url("${l}${h}") format("woff2");font-weight:${c};font-style:${b};font-display:swap}`).join(`
`),document.head.appendChild(o)}}}function S(e,l){if(typeof document=="undefined"||document.getElementById(e))return;let o=document.createElement("style");o.id=e,o.textContent=l,document.head.appendChild(o)}var Y=e=>e.getAttribute("font-base")||typeof window!="undefined"&&window.BH_FONT_BASE||"";var R=[{id:"manufacturer",label:"Manufacturer or brand",hint:"You make or own the product"},{id:"retailer",label:"Retailer",hint:"You run stores or sell online"},{id:"supplier",label:"Supplier",hint:"You make components or materials"},{id:"investor",label:"Investor",hint:"You\u2019re evaluating a company or category"},{id:"marketplace",label:"Marketplace",hint:"You run or sell on a third-party marketplace"},{id:"other",label:"Something else",hint:"Tell us in a word or two"}],H={manufacturer:["Product development","Brand & packaging","3D & photo","Website & digital marketing","Interactive experiences","Retail launch & sales training"],retailer:["Store brand & identity","Merchandising & pricing","Website & digital marketing","Advertising","Sales training & LMS","Rebrand or M&A transition"],supplier:["Component storytelling","Trade-show & sell-in materials","3D & animation","Launching to manufacturers","Website & digital marketing"],investor:["Category & competitive landscape","Brand & product due diligence","Integration & go-to-market planning","Ongoing advisory"],marketplace:["Product sourcing","Listing & graphic design","Category consulting","Advertising"],other:["Brand & design","3D & photo","Website & digital marketing","Sales training","Consulting"]},N=[{id:"stage",when:e=>e.role==="manufacturer"||e.role==="supplier",legend:"Where is the product today?",options:["An idea","In development","Ready to launch","Already in market"]},{id:"locations",when:e=>e.role==="retailer",legend:"How many locations?",options:["Online only","1","2\u201310","11\u201350","51+"]},{id:"deal",when:e=>e.role==="investor",legend:"Where are you in the process?",options:["Exploring the category","Evaluating a target","Under LOI","Post-acquisition"]},{id:"channel",when:e=>e.role==="marketplace",legend:"Which side are you on?",options:["We run the marketplace","We sell on marketplaces","Both"]},{id:"team",when:e=>e.needs.some(l=>/training/i.test(l)),legend:"How many sales associates?",options:["Under 10","10\u201350","51\u2013250","250+"]},{id:"site",when:e=>e.needs.some(l=>/website|digital|listing/i.test(l)),legend:"Your current website or store link",text:"url",placeholder:"https://",optional:!0}],ie=[{id:"project",label:"A project"},{id:"retainer",label:"An ongoing retainer"},{id:"consulting",label:"Consulting"},{id:"unsure",label:"Not sure yet"}],le=["As soon as possible","In 1\u20133 months","In 3\u20136 months","Just exploring"],se=["Video call","Phone call","Email"],w=["Who are you?","What do you need?","A few specifics","How do we reach you?"];function O({id:e="bh-lead",title:l="Tell us about your brand."}={}){let o=(r,c,b,h="")=>`<label class="lf-opt"><input type="radio" name="${r}" value="${n(c)}"><span class="lf-opt-box"><span class="lf-opt-label">${n(b)}</span>${h?`<span class="lf-opt-hint">${n(h)}</span>`:""}</span></label>`;return`
  <form class="lf" id="${e}" novalidate aria-labelledby="${e}-title">
    <div class="lf-head">
      <p class="lf-title" id="${e}-title">${n(l)}</p>
      <p class="lf-count" aria-live="polite"><span class="lf-step-n">1</span> of ${w.length}</p>
    </div>
    <div class="lf-bar" aria-hidden="true"><i></i></div>

    <fieldset class="lf-step is-on" data-step="0">
      <legend class="lf-q" tabindex="-1">${w[0]}</legend>
      <div class="lf-opts lf-opts--2">${R.map(r=>o("role",r.id,r.label,r.hint)).join("")}</div>
      <label class="lf-other" hidden><span>Tell us more</span><input type="text" name="otherRole" autocomplete="organization-title"></label>
    </fieldset>

    <fieldset class="lf-step" data-step="1" hidden>
      <legend class="lf-q" tabindex="-1">${w[1]} <span class="lf-q-sub">Pick all that apply.</span></legend>
      <div class="lf-opts lf-opts--chips" data-needs></div>
    </fieldset>

    <fieldset class="lf-step" data-step="2" hidden>
      <legend class="lf-q" tabindex="-1">${w[2]}</legend>
      <div class="lf-follow" data-follow></div>
      <fieldset class="lf-sub"><legend>How would you like to work?</legend><div class="lf-opts lf-opts--chips">${ie.map(r=>o("model",r.id,r.label)).join("")}</div></fieldset>
      <fieldset class="lf-sub"><legend>When do you want to start?</legend><div class="lf-opts lf-opts--chips">${le.map(r=>o("when",r,r)).join("")}</div></fieldset>
    </fieldset>

    <fieldset class="lf-step" data-step="3" hidden>
      <legend class="lf-q" tabindex="-1">${w[3]}</legend>
      <div class="lf-fields">
        <label class="lf-field"><span>Name <b aria-hidden="true">*</b></span><input type="text" name="name" autocomplete="name" required></label>
        <label class="lf-field"><span>Work email <b aria-hidden="true">*</b></span><input type="email" name="email" autocomplete="email" required></label>
        <label class="lf-field"><span>Company</span><input type="text" name="company" autocomplete="organization"></label>
        <label class="lf-field"><span>Your role</span><input type="text" name="position" autocomplete="organization-title"></label>
        <label class="lf-field"><span>Phone</span><input type="tel" name="phone" autocomplete="tel"></label>
        <fieldset class="lf-sub lf-field"><legend>Best way to meet</legend><div class="lf-opts lf-opts--chips">${se.map(r=>o("meeting",r,r)).join("")}</div></fieldset>
        <label class="lf-field lf-field--wide"><span>Anything else we should know?</span><textarea name="details" rows="3"></textarea></label>
      </div>
      <p class="lf-note">We\u2019ll reply within one business day. We never share your details.</p>
    </fieldset>

    <div class="lf-done" hidden tabindex="-1">
      <p class="lf-done-title">Thank you. You\u2019re on our list.</p>
      <p class="lf-done-body">Someone from our team will reply within one business day, usually sooner.</p>
    </div>

    <p class="lf-error" role="alert" aria-live="assertive"></p>
    <div class="lf-nav">
      <button class="lf-back" type="button" hidden>Back</button>
      <button class="lf-next bh-btn bh-btn--primary" type="submit">Continue</button>
    </div>
  </form>`}function U(e,{host:l=e}={}){let o=[...e.querySelectorAll(".lf-step")],r=e.querySelector(".lf-next"),c=e.querySelector(".lf-back"),b=e.querySelector(".lf-error"),h=e.querySelector(".lf-bar i"),g=e.querySelector(".lf-step-n"),u=e.querySelector("[data-needs]"),x=e.querySelector("[data-follow]"),Q=e.querySelector(".lf-other"),X=e.id,m=0,k=a=>e.querySelector(`[name="${a}"]`),y=()=>{var a;return{role:((a=e.querySelector('input[name="role"]:checked'))==null?void 0:a.value)||"",needs:[...e.querySelectorAll('input[name="need"]:checked')].map(i=>i.value)}},E=(a,i,t,s)=>`<label class="lf-opt"><input type="${a}" name="${i}" value="${n(t)}"><span class="lf-opt-box"><span class="lf-opt-label">${n(s)}</span></span></label>`,$=()=>{let a=new Set(y().needs);u.innerHTML=(H[y().role]||H.other).map(i=>E("checkbox","need",i,i)).join(""),u.querySelectorAll("input").forEach(i=>{i.checked=a.has(i.value)})},C=()=>{let a=y(),i={};x.querySelectorAll("input").forEach(t=>{(t.type==="radio"?t.checked:t.value)&&(i[t.name]=t.value)}),x.innerHTML=N.filter(t=>t.when(a)).map(t=>t.text?`<label class="lf-field lf-field--wide"><span>${n(t.legend)}${t.optional?" <i>(optional)</i>":""}</span><input type="${t.text}" name="${t.id}" placeholder="${n(t.placeholder||"")}" ${t.text==="url"?'inputmode="url" autocomplete="url"':""}></label>`:`<fieldset class="lf-sub"><legend>${n(t.legend)}</legend><div class="lf-opts lf-opts--chips">${t.options.map(s=>E("radio",t.id,s,s)).join("")}</div></fieldset>`).join(""),Object.entries(i).forEach(([t,s])=>{let f=x.querySelector(`[name="${t}"]`);if(f)if(f.type==="radio"){let v=x.querySelector(`[name="${t}"][value="${CSS.escape(s)}"]`);v&&(v.checked=!0)}else f.value=s})},z=a=>{m=a,o.forEach((i,t)=>{i.hidden=t!==a,i.classList.toggle("is-on",t===a)}),g.textContent=String(a+1),h.style.transform=`scaleX(${(a+1)/o.length})`,c.hidden=a===0,r.textContent=a===o.length-1?"Send":"Continue",b.textContent="",o[a].querySelector(".lf-q").focus({preventScroll:!0})},Z=()=>{let a=y();if(m===0&&!a.role)return"Choose the option that describes you best.";if(m===0&&a.role==="other"&&!k("otherRole").value.trim())return"Tell us a word or two about what you do.";if(m===1&&!a.needs.length)return"Pick at least one thing you need.";if(m===3){let i=k("name"),t=k("email");if(!i.value.trim())return i.focus(),"Please add your name.";if(!t.value.trim()||!t.checkValidity())return t.focus(),"Please add a valid email address."}return""};e.addEventListener("change",a=>{a.target.name==="role"&&(Q.hidden=a.target.value!=="other",$()),a.target.name==="need"&&C()}),c.addEventListener("click",()=>z(Math.max(0,m-1))),e.addEventListener("submit",a=>{a.preventDefault();let i=Z();if(i){b.textContent=i;return}if(m===0&&$(),m===1&&C(),m<o.length-1){z(m+1);return}let t=new FormData(e),s=p=>(t.get(p)||"").toString().trim(),f=y(),v=(R.find(p=>p.id===f.role)||{}).label||f.role,L=N.filter(p=>p.when(f)).map(p=>[p.legend,s(p.id)]).filter(([,p])=>p),d={role:v,otherRole:s("otherRole"),needs:f.needs,followups:Object.fromEntries(L),model:s("model"),when:s("when"),name:s("name"),email:s("email"),company:s("company"),position:s("position"),phone:s("phone"),meeting:s("meeting"),details:s("details"),website:s("site"),page:location.pathname,submittedAt:new Date().toISOString()},G={title:d.name,email:d.email,position:d.position,website:d.website,role:f.role==="other"?d.otherRole:v,servicesRequested:d.needs.join("; "),meetingPreference:d.meeting,additionalDetails:[d.company&&`Company: ${d.company}`,d.phone&&`Phone: ${d.phone}`,...L.map(([p,J])=>`${p} ${J}`),d.model&&`Engagement: ${d.model}`,d.when&&`Timing: ${d.when}`,d.details].filter(Boolean).join(`
`),submissionDate:new Date};l.dispatchEvent(new CustomEvent("bh-lead",{detail:{lead:d,cms:G},bubbles:!0,composed:!0})),o.forEach(p=>{p.hidden=!0}),e.querySelector(".lf-nav").hidden=!0,e.querySelector(".lf-head").hidden=!0,e.querySelector(".lf-bar").hidden=!0;let A=e.querySelector(".lf-done");A.hidden=!1,A.focus({preventScroll:!0})});let B=({model:a,who:i}={})=>{if(i){let t=e.querySelector(`input[name="role"][value="${CSS.escape(i)}"]`);t&&(t.checked=!0,$())}if(a){let t=e.querySelector(`input[name="model"][value="${CSS.escape(a)}"]`);t&&(t.checked=!0)}},M=new URLSearchParams(location.search);return B({model:M.get("model"),who:M.get("who")}),h.style.transform=`scaleX(${1/o.length})`,{preset:B,form:e,id:X}}var de=e=>/^https?:/.test(e)?' target="_blank" rel="noopener"':"";function V(e=T){let{hero:l,next:o,nda:r,ways:c,faq:b}=e;return`
<div class="bh bhc">
  <section class="bhc-hero bh-dark" data-bh-theme="dark" aria-labelledby="bhc-title">
    ${I("bhc-bg-icon")}
    <div class="bh-wrap bhc-grid">
      <div class="bhc-copy">
        <p class="bh-eyebrow">${n(l.eyebrow)}</p>
        <h1 class="bh-display bhc-title" id="bhc-title">${n(l.titleLines[0])} <span class="bh-italic">${n(l.titleLines[1])}</span></h1>
        <p class="bh-lede bhc-lede">${n(l.lede)}</p>
        <div class="bhc-next">
          <h2 class="bhc-next-title">${n(o.title)}</h2>
          <ol>${o.steps.map(([h,g],u)=>`<li><span class="bhc-n">0${u+1}</span><strong>${n(h)}</strong><span>${n(g)}</span></li>`).join("")}</ol>
        </div>
        <p class="bhc-nda">${n(r)}</p>
        <ul class="bhc-ways">
          ${c.map(h=>`<li><a href="${h.href}"${de(h.href)}><strong>${n(h.label)}</strong><span>${n(h.note)}</span>${P}</a></li>`).join("")}
        </ul>
      </div>
      <div class="bhc-form">
        ${O({id:"bhc-lead",title:"Start a project"})}
      </div>
    </div>
  </section>

  <section class="bhc-faq bh-light" data-bh-theme="light" aria-labelledby="bhc-faq-title">
    <div class="bh-wrap bhc-faq-grid">
      <header>
        <p class="bh-eyebrow">${n(b.eyebrow)}</p>
        <h2 class="bh-h1" id="bhc-faq-title">${n(b.title)}</h2>
      </header>
      <div class="bhc-qs">
        ${b.items.map(([h,g],u)=>`
        <details class="bhc-q"${u?"":" open"}>
          <summary><span>${n(h)}</span><i aria-hidden="true"></i></summary>
          <p>${n(g)}</p>
        </details>`).join("")}
      </div>
    </div>
  </section>
</div>`}var q=class extends HTMLElement{connectedCallback(){if(this._ready)return;this._ready=!0,_(Y(this)),S("bh-contact-css",D),S("bh-lead-form-css",j),this.innerHTML=V();let l=this.querySelector("#bhc-lead"),o=U(l,{host:this}),r=new URLSearchParams(window.location.search);(r.get("model")||r.get("who"))&&o.preset({model:r.get("model"),who:r.get("who")}),this.addEventListener("bh-lead",c=>console.info("[bh-lead]",c.detail))}};customElements.get("bh-contact")||customElements.define("bh-contact",q);})();
