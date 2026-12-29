/* SOJO Church: Plan a visit pop-up for the 2.0 website.
   Put this file beside index.html and add ONE line before </body> on every page:
     <script src="visit-form.js" defer></script>          (pages at the top level)
     <script src="../visit-form.js" defer></script>       (pages one folder down, like 2027/)
   Keep every Plan a visit link exactly as it is, pointing at Church Center. This file takes over the tap.
   With MODE off, no JavaScript, or an old browser, the link still opens the Church Center form. */
(function () {
"use strict";

/* ---------- SETTINGS: the only part to change ---------- */
var MODE = "on";         // "off" = links open Church Center, as today. "preview" = pop-up opens, sends nothing. "on" = live.
var TEXTS_ON = false;    // change to true on the day SOJO's texts to guests start
var MAKE = "https://hook.us2.make.com/jzfehecdop4hx6udryq8eoa4jbqp5b5v";   // scenario 7614459, webhook 3229467
var BACKUP = "https://sojo.churchcenter.com/people/forms/484192";          // where a guest goes if Make doesn't answer
var PRIVACY = "https://sojo.church/privacy/";
var PHOTOS = ["img/visit-welcome.webp", "img/fs-family-arrive.jpg"];       // beside this file; the second shows if the first is missing
var WAIT = 12000;        // how long to wait for Make, in thousandths of a second
/* -------------------------------------------------------- */

if (window.SOJO_VISIT_MODE) MODE = window.SOJO_VISIT_MODE;   // only the private test page sets this
if (window.sojoVisitForm) return;
var ready = (MODE === "on" || MODE === "preview") && window.HTMLDialogElement && HTMLDialogElement.prototype.showModal && window.fetch && window.URLSearchParams;
window.sojoVisitForm = { mode: ready ? MODE : "off" };
if (!ready) return;

var BASE = (document.currentScript && document.currentScript.src) || location.href;
var LINKS = 'a[data-visit],button[data-visit],a[href*="churchcenter.com/people/forms/484192"]';
var ASK = [
  ["matters_most", "What matters most to you on Sunday?", ["Finding my people", "Worship that’s real", "The Bible in plain words", "A place my kids love", "Somebody to pray with", "Growing in my faith", "Something else"]],
  ["bringing_you", "What’s bringing you?", ["I’m new in town", "Somebody invited me", "I’m coming back after a while", "Church is new to me", "I’m looking for a church home", "I’m carrying something heavy", "I want my life to count for more"]],
  ["coming_when", "When are you thinking about coming?", ["This Sunday at 9", "This Sunday at 11", "Another Sunday soon", "Just looking for now"]]
];
var FIELDS = [
  ["first_name", "First name", 'type="text" autocomplete="given-name" autocapitalize="words" maxlength="60"', "Please add your first name.", function (v) { return !!v; }],
  ["last_name", "Last name", 'type="text" autocomplete="family-name" autocapitalize="words" maxlength="60"', "Please add your last name.", function (v) { return !!v; }],
  ["email", "Email", 'type="email" autocomplete="email" inputmode="email" maxlength="120"', "Please check your email address.", function (v) { return /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(v); }],
  ["phone", "Phone number", 'type="tel" autocomplete="tel" inputmode="tel" maxlength="30"', "Please add a 10-digit phone number.", function (v) { var d = v.replace(/\D/g, ""); return d.length === 10 || (d.length === 11 && d[0] === "1"); }]
];

var CSS = `
#svf{position:fixed;inset:0;margin:auto;padding:0;width:min(1000px,calc(100% - 24px));max-width:none;height:fit-content;max-height:calc(100% - 24px);border:2px solid #302E2A;border-radius:16px;background:#F5F0E6;color:#302E2A;overflow:auto;overscroll-behavior:contain;box-shadow:8px 8px 0 #BFAE86;font:400 16px/1.55 Inter,system-ui,sans-serif;text-align:left;text-transform:none;letter-spacing:normal;color-scheme:light}
#svf:not([open]){display:none}
#svf::backdrop{background:rgba(48,46,42,.72)}
#svf *{box-sizing:border-box;margin:0;padding:0;min-width:0}
#svf [hidden]{display:none!important}
#svf .v-pop{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr)}
#svf .v-side{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:30px;padding:26px 28px 30px;color:#F5F0E6;background-color:#302E2A;background-position:0 0,78% 30%,78% 30%;background-size:cover}
#svf .v-tag{background:#D0E2DC;color:#302E2A;font:700 .78rem/1.4 "Space Mono",monospace;letter-spacing:.14em;text-transform:uppercase;padding:5px 12px;transform:rotate(-2deg)}
#svf .v-side b{display:block;font-size:clamp(2.6rem,5.2vw,4rem);font-weight:900;letter-spacing:-.05em;line-height:.88;text-transform:lowercase}
#svf .v-side b span{color:#EDCD96;white-space:nowrap}
#svf .v-side i{display:block;margin-top:16px;color:#D0E2DC;font:700 .9rem/1.4 "Space Mono",monospace}
#svf .v-in{position:relative;padding:30px clamp(20px,3.4vw,40px) 34px}
#svf .v-x{position:absolute;z-index:2;top:12px;right:12px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#302E2A;font:600 28px/1 Inter,sans-serif;cursor:pointer}
#svf .v-x:hover{background:#D0E2DC}
#svf .v-bar{height:10px;border-radius:9px;background:#D6CDB8;overflow:hidden;margin-right:52px}
#svf .v-bar i{display:block;height:100%;width:25%;background:#BFAE86;transition:width .25s}
#svf fieldset{border:0}
#svf legend{display:block;margin-top:22px;width:100%}
#svf .v-n{display:inline-block;background:#E3E8E0;color:#302E2A;font:700 .82rem/1.5 "Space Mono",monospace;letter-spacing:.04em;padding:5px 12px;transform:rotate(-1.2deg);border-radius:2px}
#svf .v-q{display:block;font-size:clamp(1.9rem,3.6vw,2.6rem);font-weight:900;letter-spacing:-.045em;line-height:.98;text-transform:lowercase;margin:14px 0 18px}
#svf .v-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#svf .v-tiles label{position:relative;display:block}
#svf .v-tiles input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
#svf .v-tiles span{display:flex;align-items:center;height:100%;min-height:62px;padding:10px 16px;border:2px solid #302E2A;border-radius:12px;background:#FFFCFA;font-weight:800;line-height:1.25}
#svf .v-tiles input:hover+span{background:#D0E2DC}
#svf .v-tiles input:checked+span{background:#302E2A;color:#F5F0E6}
#svf .v-tiles input:focus-visible+span,#svf button:focus-visible,#svf a:focus-visible{outline:3px solid #8E5E5E;outline-offset:2px}
#svf .v-pair{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
#svf .v-l{display:block;font-weight:800;font-size:.95rem;margin:16px 0 6px}
#svf .v-l small{font-weight:500;font-size:.92rem}
#svf .v-f{display:block;width:100%;height:50px;border:2px solid #302E2A;border-radius:6px;background:#FFFCFA;color:#302E2A;font:500 17px Inter,system-ui,sans-serif;padding:0 14px}
#svf textarea.v-f{height:auto;padding:12px 14px;line-height:1.4;resize:vertical}
#svf .v-f:focus{outline:0;box-shadow:4px 4px 0 #BFAE86}
#svf .v-f.v-bad{border-color:#8E5E5E;box-shadow:4px 4px 0 #EAC3D3}
#svf .v-s{font-size:.92rem;color:#605C55;margin-top:6px}
#svf .v-s.v-t{margin-top:16px}
#svf .v-s a{color:#302E2A;font-weight:600;text-decoration:underline}
#svf .v-e{color:#8E5E5E;font-weight:800;font-size:.95rem}
#svf .v-e:not(:empty){margin-top:14px}
#svf .v-row{display:flex;gap:10px;margin-top:20px}
#svf .v-row .v-b{flex:none}
#svf .v-row .v-b:first-child{flex:1 0 auto}
#svf .v-b{display:inline-block;min-height:50px;padding:14px 24px;border-radius:999px;border:2px solid #302E2A;background:#302E2A;color:#F5F0E6;font:800 1rem/1.2 Inter,system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer}
#svf .v-b:hover{background:#BFAE86;border-color:#BFAE86;color:#302E2A}
#svf .v-b.v-g{background:transparent;color:#302E2A}
#svf .v-b.v-g:hover{background:#D0E2DC;border-color:#302E2A}
#svf .v-b[disabled]{opacity:.6;cursor:default}
#svf .v-end:focus{outline:0}
#svf .v-end svg{display:block;width:96px;height:96px;transform:rotate(-4deg);margin-bottom:18px}
#svf .v-end h2{font-size:clamp(2.1rem,4.4vw,3rem);font-weight:900;letter-spacing:-.045em;line-height:.95;text-transform:lowercase;margin:14px 0 12px;padding-right:40px;color:inherit}
#svf .v-end p{font-size:1.08rem;margin-top:12px}
#svf .v-end p.v-s{font-size:.92rem;margin-top:6px}
#svf .v-end .v-b{display:block;width:100%;margin-top:24px}
#svf .v-hp{position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden}
#svf .v-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
html.svf-open{overflow:hidden}
@media(max-width:760px){
#svf{box-shadow:5px 5px 0 #BFAE86}
#svf .v-pop{grid-template-columns:minmax(0,1fr)}
#svf .v-side{min-height:190px;padding:16px 18px 18px;gap:12px;background-position:0 0,50% 30%,50% 30%}
#svf .v-side b{font-size:2.5rem}#svf .v-side i{display:none}
#svf .v-x{position:fixed;top:22px;right:22px;background:#F5F0E6}
#svf .v-in{padding-top:22px}
#svf .v-bar{margin-right:0}
#svf .v-tiles{gap:8px}#svf .v-tiles span{padding:9px 12px;font-size:.95rem}}
@media(prefers-reduced-motion:reduce){#svf .v-bar i{transition:none}}`;

var ICON = '<svg aria-hidden="true" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="11" fill="#EDCD96"/><g transform="translate(24 24) scale(.78) translate(-24 -24.5)" stroke="#302E2A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 33C10 25.5 24 25.5 24 33Z" fill="#A6A98E"/><path d="M27 17H39C39 23 36.5 26 33 26C29.5 26 27 23 27 17Z" fill="#8E5E5E"/><path d="M33 26V31.5M29.5 33C29.5 31 36.5 31 36.5 33M5 34H43M9 34V42M39 34V42" fill="none"/></g></svg>';

function field(f) { return '<label class="v-l" for="svf-' + f[0] + '">' + f[1] + '</label><input class="v-f" id="svf-' + f[0] + '" name="' + f[0] + '" ' + f[2] + '>'; }
var steps = ASK.map(function (a, i) {
  return '<fieldset data-step="' + (i + 1) + '"' + (i ? " hidden" : "") + '><legend><span class="v-n">' + (i + 1) + ' of 4</span><span class="v-q">' + a[1] + '</span></legend><div class="v-tiles">' +
    a[2].map(function (o) { return '<label><input type="radio" name="' + a[0] + '" value="' + o + '"><span>' + o + '</span></label>'; }).join("") +
    '</div><p class="v-e" role="alert"></p><div class="v-row"><button class="v-b" type="button" data-go="' + (i + 2) + '">Next</button>' + (i ? '<button class="v-b v-g" type="button" data-go="' + i + '">Back</button>' : "") + '</div></fieldset>';
}).join("");
var HTML = '<button class="v-x" type="button" aria-label="Close the form">&times;</button><div class="v-pop"><div class="v-side"><span class="v-tag">Plan a visit</span><div><b>there’s a seat <span>for you.</span></b><i>the porch light is on.</i></div></div><div class="v-in">' +
  '<form novalidate><h2 class="v-vh" id="svf-title">Plan a visit</h2><div class="v-bar" aria-hidden="true"><i></i></div>' + steps +
  '<fieldset data-step="4" hidden><legend><span class="v-n">4 of 4</span><span class="v-q">Where should we send the details?</span></legend><div class="v-pair"><div>' + field(FIELDS[0]) + '</div><div>' + field(FIELDS[1]) + '</div></div>' + field(FIELDS[2]) + field(FIELDS[3]) +
  '<p class="v-s">' + (TEXTS_ON ? "We’ll text you parking and what to expect." : "So we can reach you about your visit.") + '</p>' +
  '<div class="v-hp" aria-hidden="true"><label for="svf-hp">Leave this empty</label><input id="svf-hp" name="svf-hp" type="text" tabindex="-1" autocomplete="off"></div>' +
  '<p class="v-s v-t">By sending this, you’ll get texts from SOJO Church. Reply STOP anytime. <a href="' + PRIVACY + '" target="_blank" rel="noopener">Privacy</a></p>' +
  '<p class="v-s" data-asked hidden>We’ll pass along the questions you asked, so our team can help.</p><p class="v-e" role="alert"></p>' +
  '<div class="v-row"><button class="v-b" type="submit">Plan my visit</button><button class="v-b v-g" type="button" data-go="3">Back</button></div></fieldset></form>' +
  '<div class="v-end" data-end="done" hidden tabindex="-1">' + ICON + '<h2>Got it. Thank you!</h2><p>Check your email for a welcome from us.</p><p>We’re at 325 McGill Ave NW, Suite 148. Park in the A Lot, first on your left.</p>' +
  '<div data-pray><label class="v-l" for="svf-prayer">Anything we can pray about? <small>(optional)</small></label><textarea class="v-f" id="svf-prayer" rows="3" maxlength="1500"></textarea><p class="v-s">If you’re in crisis right now, call or text 988.</p></div>' +
  '<p class="v-e" role="alert"></p><button class="v-b" type="button" data-finish>Done</button><p class="v-s" data-preview hidden>Preview only: nothing was sent.</p></div>' +
  '<div class="v-end" data-end="backup" hidden tabindex="-1">' + ICON + '<h2>One more step.</h2><p>Our form didn’t go through, and we don’t want to miss you. We’re taking you to our other one now. It’s quick.</p><a class="v-b" href="' + BACKUP + '">Open the other form</a></div>' +
  '</div></div>';

var pop, form, bar, now = 1, busy = false, guest = null, jump = 0, asked = [];
try { asked = JSON.parse(sessionStorage.getItem("sojoAsked") || "[]"); } catch (e) {}
function $(s) { return pop.querySelector(s); }
function id(i) { return document.getElementById("svf-" + i); }
function step(n) { return $('[data-step="' + n + '"]'); }
function pick(k) { return form.querySelector('[name="' + k + '"]:checked'); }
function err(n, t) { step(n).querySelector(".v-e").textContent = t; }
function track(n) { try { if (window.gtag) gtag("event", n); } catch (e) {} }

function build() {
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  pop = document.createElement("dialog"); pop.id = "svf"; pop.setAttribute("aria-labelledby", "svf-title"); pop.innerHTML = HTML;
  document.body.appendChild(pop); form = $("form"); bar = $(".v-bar i");
  $(".v-side").style.backgroundImage = ["linear-gradient(180deg,rgba(48,46,42,.25),rgba(48,46,42,.05) 34%,rgba(48,46,42,.93) 82%)"].concat(PHOTOS.map(function (p) { return 'url("' + new URL(p, BASE).href + '")'; })).join(",");
  $(".v-x").addEventListener("click", function () { pop.close(); });
  pop.addEventListener("click", function (e) { if (e.target === pop) pop.close(); });
  pop.addEventListener("close", function () { document.documentElement.classList.remove("svf-open"); clearTimeout(jump); });
  form.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]"), n, at;
    if (b) { n = +b.dataset.go; if (!busy && (n < now || need())) go(n, true); return; }
    // a tap moves on by itself; arrow keys only choose, and Next moves on
    if (e.target.type === "radio") { err(now, ""); if (e.detail > 0) { at = now; setTimeout(function () { if (now === at && !form.hidden) go(at + 1, true); }, 240); } }
  });
  form.addEventListener("submit", submit);
  id("prayer").addEventListener("input", function () { $("[data-finish]").textContent = this.value.trim() ? "Send my prayer request" : "Done"; });
  $("[data-finish]").addEventListener("click", finish);
}
function go(n, focus) {
  for (var i = 1; i < 5; i++) step(i).hidden = i !== n;
  now = n; bar.style.width = n * 25 + "%"; pop.scrollTop = 0;
  $("[data-asked]").hidden = !asked.length;
  if (focus) (n === 4 ? id("first_name") : pick(ASK[n - 1][0]) || step(n).querySelector("input")).focus({ preventScroll: true });
}
function need() { if (now > 3 || pick(ASK[now - 1][0])) return true; err(now, "Please pick the one that fits best."); return false; }
function show(which) {
  form.hidden = which !== "form"; pop.querySelectorAll("[data-end]").forEach(function (d) { d.hidden = d.dataset.end !== which; });
  pop.scrollTop = 0; if (which !== "form") $('[data-end="' + which + '"]').focus({ preventScroll: true });
}
function reset() {
  form.reset(); id("prayer").value = ""; $("[data-pray]").hidden = false; $("[data-finish]").textContent = "Done"; guest = null;
  pop.querySelectorAll(".v-e").forEach(function (e) { e.textContent = ""; });
  pop.querySelectorAll(".v-bad").forEach(function (e) { e.classList.remove("v-bad"); e.removeAttribute("aria-invalid"); });
  show("form"); go(1);
}
function open() {
  if (!pop) build();
  if (form.hidden && !busy) reset();
  if (!pop.open) pop.showModal();
  document.documentElement.classList.add("svf-open");
  if (!busy) go(now, true);
}
/* Make must answer {"ok":true}. Anything else counts as not sent, including the plain "Accepted" it gives while its link is off. */
function send(data) {
  if (MODE !== "on") return Promise.resolve(true);
  if (!data.website) delete data.website;   // the hidden box: left out when empty, so Make sees no such field. Only spam fills it.
  var stop = window.AbortController ? new AbortController() : null, timer;
  var late = new Promise(function (r) { timer = setTimeout(function () { if (stop) stop.abort(); r(false); }, WAIT); });
  var post = fetch(MAKE, { method: "POST", body: new URLSearchParams(data), credentials: "omit", referrerPolicy: "no-referrer", signal: stop ? stop.signal : undefined })
    .then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) { return JSON.parse(t).ok === true; }).catch(function () { return false; });
  return Promise.race([post, late]).then(function (ok) { clearTimeout(timer); return ok; });
}
function submit(e) {
  e.preventDefault(); if (busy) return;
  if (now < 4) { if (need()) go(now + 1, true); return; }
  var bad = null, d = { event: "visit" }, i, b;
  FIELDS.forEach(function (f) {
    var el = id(f[0]), v = el.value.trim(), no = !f[4](v);
    el.classList.toggle("v-bad", no); el.setAttribute("aria-invalid", no); d[f[0]] = v; if (no && !bad) bad = [el, f[3]];
  });
  if (bad) { err(4, bad[1]); bad[0].focus(); return; }
  for (i = 0; i < 3; i++) { if (!pick(ASK[i][0])) { go(i + 1, true); need(); return; } d[ASK[i][0]] = pick(ASK[i][0]).value; }
  d.questions_asked = asked.join(" | ").slice(0, 600); d.website = id("hp").value;
  err(4, ""); busy = true; b = form.querySelector('[type="submit"]'); b.disabled = true; b.textContent = "Sending…";
  send(d).then(function (ok) {
    busy = false; b.disabled = false; b.textContent = "Plan my visit";
    if (ok) {
      guest = d; asked = []; try { sessionStorage.removeItem("sojoAsked"); } catch (x) {}
      $("[data-preview]").hidden = MODE === "on"; if (MODE === "on") track("plan_visit_sent"); show("done"); return;
    }
    track("plan_visit_backup"); show("backup");
    if (!pop.open) { pop.showModal(); document.documentElement.classList.add("svf-open"); }
    jump = setTimeout(function () { location.href = BACKUP; }, 4000);
  });
}
function finish() {
  var t = id("prayer").value.trim(), b = $("[data-finish]"), e = $('[data-end="done"] .v-e');
  if (busy) return; if (!t || !guest || $("[data-pray]").hidden) { pop.close(); reset(); return; }
  busy = true; b.disabled = true; b.textContent = "Sending…"; e.textContent = "";
  send({ event: "prayer", first_name: guest.first_name, last_name: guest.last_name, email: guest.email, phone: guest.phone, prayer: t, website: "" }).then(function (ok) {
    busy = false; b.disabled = false;
    if (ok) { $("[data-pray]").hidden = true; b.textContent = "Done"; e.textContent = "Thank you for trusting us with that."; }
    else { b.textContent = "Try again"; e.textContent = "That didn’t go through. Try again, or reply to our welcome email."; }
  });
}

/* Every Plan a visit link on the page, including ones added later */
document.addEventListener("click", function (e) {
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !e.target.closest) return;
  var a = e.target.closest(LINKS); if (!a || a.closest("#svf")) return;
  e.preventDefault(); open();
}, true);

/* Questions typed into Ask SOJO go with the form. Anything about a crisis or a hard time is never passed along. */
function listen() {
  var log = document.getElementById("asklog"), last = ""; if (!log || !window.MutationObserver) return;
  new MutationObserver(function (list) {
    list.forEach(function (m) { m.addedNodes.forEach(function (n) {
      if (!n.classList) return;
      if (n.classList.contains("me")) { last = n.textContent.trim(); return; }
      if (!last || !n.classList.contains("bot")) return;
      var q = last; last = "";
      if (n.classList.contains("alert") || /carry this alone/i.test(n.textContent) || !n.querySelector("a.go,a.btnsm")) return;
      if (asked.indexOf(q) < 0 && asked.length < 6) { asked.push(q); try { sessionStorage.setItem("sojoAsked", JSON.stringify(asked)); } catch (x) {} }
    }); });
  }).observe(log, { childList: true });
}
if (document.getElementById("asklog") || document.readyState !== "loading") listen(); else document.addEventListener("DOMContentLoaded", listen);
})();
