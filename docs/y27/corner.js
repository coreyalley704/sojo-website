/* The one corner button on every page (PC, Dec 29, 2026: "One button").
   Opens the site's own three pop-ups: Plan a visit (visit-form.js), Share your story (story.js, next to this file) and Ask SOJO (#askb/#askp).
   It hides the older corner pair, the welcome card and the scroll pill with its own CSS, so taking this file off a page brings them back. */
(function () {
  "use strict";
  if (document.getElementById("corner")) return;
  var ME = (document.currentScript && document.currentScript.src) || "", HERE = ME ? ME.replace(/[^\/]*$/, "") : "y27/";
  var IC = {"mill": "<svg class=\"ab\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" width=\"64\" height=\"64\" role=\"img\" aria-label=\"mill\"><circle cx=\"24\" cy=\"24\" r=\"23\" fill=\"#EDCD96\"/><path d=\"M6 19 A19 19 0 0 1 29 5.6 A21 21 0 0 0 6 19 Z\" fill=\"#FFFCFA\" opacity=\".55\"/><circle cx=\"24\" cy=\"24\" r=\"20.6\" fill=\"none\" stroke=\"#FFFCFA\" stroke-width=\".9\" opacity=\".7\"/><path d=\"M7 31 A19 19 0 0 0 41 31\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1\" opacity=\".12\"/><g transform=\"translate(24 24) scale(.76) translate(-24 -24.5)\"><path d=\"M5 23 L12 17 L19 23 L26 17 L33 23 V40 H5 Z\" fill=\"#92A29D\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M35 7 H42 V40 H35 Z\" fill=\"#8E5E5E\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 29 V34 M15 29 V34 M20 29 V34 M25 29 V34 M29 29 V34\" fill=\"none\" stroke=\"#FFFCFA\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M35 13 H42 M35 18 H42\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 40 H45\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>", "door": "<svg class=\"ab\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" width=\"64\" height=\"64\" role=\"img\" aria-label=\"door\"><circle cx=\"24\" cy=\"24\" r=\"23\" fill=\"#DDD694\"/><path d=\"M6 19 A19 19 0 0 1 29 5.6 A21 21 0 0 0 6 19 Z\" fill=\"#FFFCFA\" opacity=\".55\"/><circle cx=\"24\" cy=\"24\" r=\"20.6\" fill=\"none\" stroke=\"#FFFCFA\" stroke-width=\".9\" opacity=\".7\"/><path d=\"M7 31 A19 19 0 0 0 41 31\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1\" opacity=\".12\"/><g transform=\"translate(24 24) scale(.76) translate(-24 -24.5)\"><path d=\"M15 42 V18 A9 9 0 0 1 33 18 V42 Z\" fill=\"#FFFCFA\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 42 V17 A12 12 0 0 1 36 17 V42\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15 18.5 L22.5 21.5 V44.5 L15 42 Z\" fill=\"#A6A98E\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20.2 32.5 V34.6\" fill=\"none\" stroke=\"#FFFCFA\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M6 42 H42\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25 42 H33 L41 46.5 H29 Z\" fill=\"#FFFCFA\" opacity=\".7\"/></g></svg>", "lampstand": "<svg class=\"ab\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" width=\"64\" height=\"64\" role=\"img\" aria-label=\"lampstand\"><circle cx=\"24\" cy=\"24\" r=\"23\" fill=\"#D6CDB8\"/><path d=\"M6 19 A19 19 0 0 1 29 5.6 A21 21 0 0 0 6 19 Z\" fill=\"#FFFCFA\" opacity=\".55\"/><circle cx=\"24\" cy=\"24\" r=\"20.6\" fill=\"none\" stroke=\"#FFFCFA\" stroke-width=\".9\" opacity=\".7\"/><path d=\"M7 31 A19 19 0 0 0 41 31\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1\" opacity=\".12\"/><g transform=\"translate(24 24) scale(.76) translate(-24 -24.5)\"><path d=\"M35.6 13.8 C33.4 11.2 34.4 8.2 36.3 5 C38.4 8 39.7 11.2 37.3 13.8 C36.8 14.3 36.1 14.3 35.6 13.8 Z\" fill=\"#BFAE86\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 23 C10 18.5 17.5 17 24 18.2 L34 15.2 C36 14.7 36.6 17.1 35 18.1 L30 21 C28.4 24.6 23.4 26.4 18 26.4 C12.6 26.4 10 25.2 10 23 Z\" fill=\"#A6A98E\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10.3 21.9 C6.5 22 6.3 17.6 10.5 18.4\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15 22.7 H24\" fill=\"none\" stroke=\"#FFFCFA\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M15.5 26.4 H24.5 L23.4 29.6 H16.6 Z\" fill=\"#A6A98E\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 29.6 V41.5\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17.8 34.6 H22.2\" fill=\"#BFAE86\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M11.5 46 C11.5 43 15.3 41.5 20 41.5 C24.7 41.5 28.5 43 28.5 46 Z\" fill=\"#A6A98E\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M41.5 9.5 L44.5 8.5 M41.8 13.5 H44.8\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>", "dove": "<svg class=\"ab\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" width=\"64\" height=\"64\" role=\"img\" aria-label=\"dove\"><circle cx=\"24\" cy=\"24\" r=\"23\" fill=\"#D0E2DC\"/><path d=\"M6 19 A19 19 0 0 1 29 5.6 A21 21 0 0 0 6 19 Z\" fill=\"#FFFCFA\" opacity=\".55\"/><circle cx=\"24\" cy=\"24\" r=\"20.6\" fill=\"none\" stroke=\"#FFFCFA\" stroke-width=\".9\" opacity=\".7\"/><path d=\"M7 31 A19 19 0 0 0 41 31\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1\" opacity=\".12\"/><g transform=\"translate(24 24) scale(.76) translate(-24 -24.5)\"><path d=\"M4.5 0 L6.6 0 L11.6 16.5 L10.6 16.8 Z M10.4 -1 L12.4 -1 L14.6 14.6 L13.6 14.8 Z M16.4 -1.5 L18.4 -1.5 L17.6 9.5 L16.7 9.5 Z\" fill=\"#BFAE86\" opacity=\".85\"/><path d=\"M33 19 L39.5 10.5 L41.5 14.5 L45.5 13 L43.6 18.2 L46.5 21 L36 24 Z\" fill=\"#FFFCFA\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M19 29 C16.6 21 17.6 12.6 23 5 C25.2 10.4 28.6 13.6 33 15.6 C31 21.4 26.6 26.4 21.6 29.6 Z\" fill=\"#FFFCFA\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M9 33.5 C9 29.8 12.2 27.6 15.4 28.2 C19.8 23.4 27 20 33.4 18.2 L36.6 23.4 C32.6 29.6 25.6 34.6 18.6 36 C15.6 38 9.6 37.6 9 33.5 Z\" fill=\"#FFFCFA\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M9.2 33.2 L5.6 35.6 L9.8 35.8 Z\" fill=\"#BFAE86\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22.6 10.5 C21.8 15.5 21.8 20.5 22.6 25.5 M27 13.6 C25.8 17.6 24.8 21.6 24.2 26 M12.4 31.6 h.01\" fill=\"none\" stroke=\"#302E2A\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>"};
  var CSS = "#askpair,#vcard,.gpill{display:none!important}\n#corner{position:fixed;right:16px;bottom:calc(16px + var(--cb,0px));z-index:186;font-family:Inter,system-ui,sans-serif;color:#302E2A;text-align:left}\n#corner *{box-sizing:border-box}\n#corner button{font:inherit;color:inherit;cursor:pointer;margin:0}\n#corner svg.ab{display:block;flex:none;width:100%;height:100%}\n#corner button:focus-visible{outline:3px solid #8E5E5E;outline-offset:2px}\n#corner .h-go{display:flex;align-items:center;gap:10px;min-height:58px;padding:6px 22px 6px 7px;border:0;border-radius:999px;background:#302E2A;color:#F5F0E6;font-weight:800;font-size:1.02rem;box-shadow:0 8px 26px rgba(48,46,42,.34);margin-left:auto}\n#corner .h-go i{display:grid;place-items:center;width:46px;height:46px;font-style:normal}\n#corner .h-go:hover{background:#8E5E5E}\n#corner .h-x{display:none;width:46px;height:46px;border-radius:50%;background:#EDCD96;color:#302E2A;font-size:28px;line-height:42px;text-align:center;font-weight:600}\n#corner.open .h-x,#corner.asking .h-x{display:block}#corner.open .h-ic,#corner.asking .h-ic{display:none}\n#corner .h-card{position:absolute;right:0;bottom:72px;width:min(372px,calc(100vw - 32px));background:#F5F0E6;border:2px solid #302E2A;border-radius:18px;overflow:auto;max-height:calc(100vh - 92px - var(--cb,0px));box-shadow:7px 7px 0 #BFAE86;transform-origin:100% 100%;animation:cornerin .2s ease-out}\n#corner .h-card[hidden]{display:none}\n@keyframes cornerin{from{opacity:0;transform:translateY(12px) scale(.97)}}\n#corner .h-top{padding:20px 20px 14px}\n#corner .h-top b{display:block;font-weight:900;font-size:2rem;line-height:.94;letter-spacing:-.045em;text-transform:lowercase}\n#corner .h-top span{display:block;margin-top:8px;font-size:.98rem;line-height:1.4}\n#corner .h-row{display:grid;grid-template-columns:54px minmax(0,1fr) 20px;align-items:center;gap:14px;width:100%;padding:13px 18px;border:0;border-top:2px solid #302E2A;background:#FFFCFA;text-align:left}\n#corner .h-row em{font-style:normal;display:block;font-weight:900;font-size:1.16rem;letter-spacing:-.02em;line-height:1.15}\n#corner .h-row small{display:block;margin-top:3px;font-size:.92rem;line-height:1.35;color:#5a564f}\n#corner .h-row u{text-decoration:none;font-weight:800;font-size:1.3rem}\n#corner .h-row:hover{background:#D0E2DC}\n#corner .h-row.first{background:#EDCD96}#corner .h-row.first small{color:#302E2A}#corner .h-row.first:hover{background:#BFAE86}\nbody.corner-on #askp{bottom:calc(88px + var(--cb,0px));right:16px;max-height:calc(100vh - 120px - var(--cb,0px))}\n@media(max-width:760px){\n#corner{right:12px;bottom:calc(12px + var(--cb,0px))}\n#corner .h-go{min-height:54px;padding-right:18px}\n#corner .h-card{bottom:66px;width:calc(100vw - 24px)}\nbody.corner-on #askp{left:12px;right:12px;width:auto;bottom:calc(78px + var(--cb,0px))}}\n@media(prefers-reduced-motion:reduce){#corner .h-card{animation:none}}\n\n@media print{#corner{display:none}}";
  var ITEMS = [
    ["visit", "door", "Plan a visit", "Sundays at 9 and 11am."],
    ["story", "lampstand", "Share your story", "Where did you see God move?"],
    ["ask", "dove", "Ask SOJO", "Kids, parking, groups and more."]
  ];
  var ask = document.getElementById("askb"), panel = document.getElementById("askp"), body = document.body;
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  var el = document.createElement("div"); el.id = "corner";
  el.innerHTML = '<div class="h-card" id="cornercard" role="dialog" aria-label="How can we help?" hidden><div class="h-top"><b>how can we help?</b><span>Pick one. It only takes a minute.</span></div>' +
    ITEMS.filter(function (t) { return t[0] !== "ask" || (ask && panel); }).map(function (t, i) { return '<button class="h-row' + (i ? "" : " first") + '" type="button" data-corner="' + t[0] + '"><span>' + IC[t[1]] + "</span><span><em>" + t[2] + "</em><small>" + t[3] + '</small></span><u aria-hidden="true">&rarr;</u></button>'; }).join("") +
    '</div><button class="h-go" type="button" aria-expanded="false" aria-controls="cornercard"><i><span class="h-ic" style="width:46px;height:46px">' + IC.mill + '</span><span class="h-x" aria-hidden="true">&times;</span></i><span class="h-w">Start here</span></button>';
  body.appendChild(el); body.classList.add("corner-on");
  var card = el.querySelector(".h-card"), go = el.querySelector(".h-go");

  // stay above the phone menu bar (and the preview's own label, which the live site doesn't have)
  function lift() {
    var h = 0, small = window.innerWidth <= 760;
    document.querySelectorAll(small ? ".bbar,.pswitch,.previewbar" : ".bbar").forEach(function (b) {
      if (getComputedStyle(b).display === "none" || !b.offsetHeight) return;
      h = Math.max(h, window.innerHeight - b.getBoundingClientRect().top);
    });
    body.style.setProperty("--cb", Math.round(h) + "px");
  }
  lift(); addEventListener("resize", lift); addEventListener("load", lift);

  function asking() { return !!(panel && !panel.hidden); }
  function label() {
    var on = !card.hidden || asking(); el.classList.toggle("asking", asking());
    go.setAttribute("aria-expanded", String(on)); go.querySelector(".h-w").textContent = on ? "Close" : "Start here";
  }
  function set(on) { card.hidden = !on; el.classList.toggle("open", on); label(); if (on) loadStory().catch(function () {}); }
  function shut() { if (asking()) ask.click(); }
  go.addEventListener("click", function () {
    if (asking()) { shut(); go.focus(); return; }
    set(card.hidden); if (!card.hidden) card.querySelector("button").focus({ preventScroll: true });
  });
  if (panel) new MutationObserver(function () {
    if (asking() && !card.hidden) set(false); else label();
    var at = document.activeElement; if (!asking() && (!at || at === body || at === ask || panel.contains(at))) go.focus({ preventScroll: true });
  }).observe(panel, { attributes: true, attributeFilter: ["hidden"] });

  // the story form loads the first time the card opens, so pages stay light
  function tag(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error(src)); }; document.head.appendChild(s); }); }
  function css(href) { return new Promise(function (ok, no) { var l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; l.onload = ok; l.onerror = function () { l.remove(); no(new Error(href)); }; document.head.appendChild(l); }); }
  var wait = null;
  function loadStory() {
    if (window.storyForm) return Promise.resolve();
    if (wait) return wait;
    // a preview that holds back visit requests must hold back stories too
    if (!window.SOJO_STORY_MODE && window.SOJO_VISIT_MODE === "preview") window.SOJO_STORY_MODE = "preview";
    wait = Promise.all([document.querySelector('link[href*="story.css"]') ? 0 : css(HERE + "story.css"), (window.STORY_ICONS ? Promise.resolve() : tag(HERE + "icons.js")).then(function () { return tag(HERE + "story.js"); })]);
    wait.catch(function () { wait = null; });
    return wait;
  }
  function story() { loadStory().then(function () { window.storyForm.open("mix"); }).catch(function () { location.href = HERE.replace(/y27\/$/, "") + (window.SOJO_STORY_MODE === "preview" ? "2027.html" : "2027/"); }); }

  el.addEventListener("click", function (e) {
    var b = e.target.closest("[data-corner]"), k; if (!b) return; k = b.dataset.corner;
    // focus goes back to the round button first, so closing a pop-up returns there
    go.focus({ preventScroll: true }); set(false);
    if (k === "ask") { if (!asking()) ask.click(); return; }
    shut();
    if (k === "story") { story(); return; }
    // if the visit pop-up is switched off or didn't load, go to the Plan a visit page instead of doing nothing
    if (!window.sojoVisitForm || window.sojoVisitForm.mode === "off") { location.href = HERE.replace(/y27\/$/, "") + "plan-a-visit.html"; return; }
    var a = document.createElement("button"); a.type = "button"; a.setAttribute("data-visit", ""); a.hidden = true; a.textContent = "Plan a visit"; body.appendChild(a); a.click(); a.remove();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !card.hidden) { set(false); go.focus(); } });
  document.addEventListener("click", function (e) { if (!card.hidden && !el.contains(e.target)) set(false); });
})();
