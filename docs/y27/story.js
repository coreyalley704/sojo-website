/* MOCK: Impact Eternity story form as a click-through pop-up, in the look of comms-gloo's Plan a visit pop-up.
   Three versions, one engine. Sends nothing. Field names match the live form (story-form/web/story-section.html):
   did, story, followup, habits, share, first_name, last_name, email. "where" (version tree) is new and would need a sheet column. */
(function () {
var MODE = window.SOJO_STORY_MODE || "on"; // "preview" sends nothing
var HOOK = "https://hook.us2.make.com/5ja3py6q29upsi7eqk1tbceuqdh923rn";
var ME = (document.currentScript && document.currentScript.src) || "";
var IMG = (ME ? ME.replace(/[^\/]*$/, "") : "y27/") + "img/"; // photos sit next to this file
var ROOT = ME ? ME.replace(/y27\/[^\/]*$/, "") : ""; // site root, so next-step links work from /2027/ too
"use strict";
var I = window.STORY_ICONS || {};
var TOPICS = [
  ["prayed", "I prayed for someone", "hands", "How did you pray, and what has God done?"],
  ["gospel", "I had a gospel conversation", "lampstand", "How did the conversation start?"],
  ["invited", "I invited someone", "door", "How did you invite them?"],
  ["served", "I served someone", "water_cup", "What did you do, and what happened?"],
  ["meals", "I shared a meal with intention", "table", "What did God do around the table?"],
  ["discipling", "I’m discipling someone", "seed", "Where do you see them growing?"],
  ["shared", "I shared a message", "dove", "Who needed to hear it, and why?"],
  ["yes", "Someone said yes to Jesus", "cross", "Tell us about that moment."]
];
/* PC Dec 29 1:19pm: each button gets a different response. One quick question, then its own thank-you and next step.
   [question, answers, thank-you headline, thank-you line, next step, page]. The quick answer can go at the top of "story", so the sheet needs no new column. */
var REPLY = {
  prayed: ["Who did you pray for?", ["Family", "A friend", "Someone at work", "A neighbor", "Someone I just met"], "God heard you.", "You carried somebody to God, and that’s what a priest does. Pray for them again this week, by name.", "Share a prayer request", "contact.html"],
  gospel: ["How did it go?", ["They want to hear more", "They listened", "It got hard", "We’re still talking"], "You planted a seed.", "You don’t have to finish it in one conversation. Stay close, and keep the door open.", "Explain God’s plan simply", "gods-plan.html"],
  invited: ["What did they say?", ["Yes", "Maybe", "Not this time", "I haven’t heard yet"], "You opened a door.", "Whatever they said, you made room. If they’re coming, meet them in the parking lot and sit with them.", "Send them Plan a visit", "plan-a-visit.html"],
  served: ["Who did you serve?", ["Family", "A neighbor", "Someone at work", "Someone I just met", "My church"], "That was a cup of cold water.", "Small things done for Jesus last. Who else on your street could use a hand this week?", "Find a team to serve on", "serve.html"],
  meals: ["Who was at the table?", ["My family", "Friends", "Neighbors", "Someone new"], "You set the table.", "A lot happened in Matthew around a meal. Put the next one on the calendar while you’re thinking about it.", "Open your table to a group", "lead-a-group.html"],
  discipling: ["Where are you two right now?", ["Just getting started", "Meeting regularly", "They’re starting to lead"], "You’re raising up a priest.", "Keep showing up. Next time, ask them who they could start walking with.", "Get help leading", "leaders.html"],
  shared: ["What did you share?", ["A Sunday message", "A verse", "My own story", "A podcast or a post"], "You passed it on.", "Check back in a day or two and ask what stood out. That’s where the real conversation starts.", "Find another message", "watch.html"],
  yes: ["Who said yes?", ["I did", "Someone in my family", "A friend", "Someone I just met"], "Best news there is.", "We’re celebrating with you. Baptism is the next step, and we’d love to walk through it together.", "See what baptism is", "baptism.html"]
};
var LEAN = [["Bible", "Bible", "book"], ["Prayer", "Prayer", "lamp"], ["Fasting", "Fasting", "loaves"], ["Sabbath", "Sabbath", "lily"]];
var WHERE = [["live", "Where I live", "home"], ["work", "Where I work", "store"], ["play", "Where I play", "kids"], ["church", "At church", "mill"]];
var SHARE = [["Yes, with my first name", "Yes, with my first name"], ["Yes, but leave my name off", "Yes, but leave my name off"], ["No, it’s just for the pastors", "No, it’s just for the pastors"]];
var FOLLOW = [["Yes, please", "Yes, please"], ["Not right now", "Not right now"]];
var hasYes = function (s) { return s.did.indexOf("yes") > -1; };

var DID = { k: "did", type: "tiles", many: true, q: "What happened?", hint: "Tap everything that fits.", opts: TOPICS, need: "Please tap at least one." };
var STORY = { k: "story", type: "text", q: "Tell us the story.", word: "the story" };
var FOL = { k: "followup", type: "tiles", q: "Would you like a pastor to reach out about next steps, like baptism?", opts: FOLLOW, when: hasYes, word: "next steps", need: "Please pick one." };
var SHR = { k: "share", type: "tiles", one: true, q: "Can we share your story?", opts: SHARE, word: "sharing", need: "Please pick one." };
var YOU = { k: "you", type: "you", q: "Who’s telling it?", word: "you" };
function mix(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }

var KINDS = {
  visit: { name: "Like Plan a visit", steps: [DID, STORY, FOL, { k: "habits", type: "tiles", many: true, q: "Where have you leaned in lately?", hint: "Tap any that fit, or go on.", opts: LEAN }, SHR, YOU] },
  /* PC Dec 29 1:28pm: more than one tap was a problem, so this one takes one story at a time and offers another at the end */
  mix: { name: "Your mix", again: true, lean: true, steps: [{ k: "where", type: "tiles", icons: true, q: "Where did you see God move?", hint: "Big or small, it counts.", opts: WHERE, word: "where", need: "Please pick one." }, mix(DID, { many: false, icons: true, small: true, hint: "Tap one to start. You can tell another after this.", need: "Please tap one." }), FOL, STORY, mix(YOU, { share: true, when: function (s) { return !s.told; } }), mix(SHR, { q: "Can we share this one too?", when: function (s) { return s.told; } })] },
  tap: { name: "One tap", steps: [mix(DID, { many: false, icons: true, q: "What did God do?", hint: "Tap the one you want to tell us about.", word: "what happened" }), mix(STORY, { prompt: true }), FOL, SHR, YOU], more: true },
  tree: { name: "The mustard seed", steps: [{ k: "where", type: "tiles", icons: true, q: "Where did you see God move?", opts: WHERE, need: "Please pick one." }, mix(DID, { icons: true, small: true }), FOL, STORY, mix(YOU, { share: true })], lean: true }
};
/* the place someone picks changes the photo's headline and the next question */
var PLACE = { live: ["where I <span>live.</span>", "What happened where you live?"], work: ["where I <span>work.</span>", "What happened at work?"], play: ["where I <span>play.</span>", "What happened where you play?"], church: ["at <span>church.</span>", "What happened at church?"] };
/* photo sets: [file in img/, how far down to look when the panel is wide and short on a phone] */
var PICS = {
  open: [["side", 40], ["r-hug", 22], ["r-cross", 30], ["r-greet", 20], ["r-kneel", 40]],
  live: [["r-basket", 20], ["r-baby", 34], ["r-dad", 38]],
  work: [["r-camera", 17], ["r-pack", 40], ["r-parking", 0]],
  play: [["r-candy", 36], ["r-friends", 36], ["r-five", 40]],
  church: [["r-mom", 42], ["r-pray", 46], ["r-candle", 48]]
};
var CALM = !!(window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches);
var GROW = ["a seed", "a sprout", "a branch", "a tree"];

function tree() {
  return '<svg class="s-win" viewBox="0 0 200 270" role="img" aria-label="A window where a mustard seed grows into a tree">' +
    '<defs><clipPath id="s-arch"><path d="M18 258V100a82 82 0 0 1 164 0v158z"/></clipPath></defs>' +
    '<g clip-path="url(#s-arch)"><rect class="s-sky" width="200" height="270"/><circle class="s-sun" cx="146" cy="82" r="30"/>' +
    '<path d="M0 222q50-22 100-8t100-4v60H0z" fill="#605C55"/><path d="M0 238q60-14 110-4t90-2v40H0z" fill="#302E2A"/>' +
    '<g class="g g0"><circle cx="100" cy="238" r="15" fill="#EDCD96" opacity=".3"/><ellipse cx="100" cy="238" rx="7" ry="5" fill="#EDCD96"/></g>' +
    '<g class="g g1" stroke="#302E2A" stroke-width="2.4" stroke-linejoin="round"><path d="M100 222v-34" fill="none" stroke-width="4"/><path d="M100 196c-4-18-20-22-32-20 2 14 14 24 32 20z" fill="#A6A98E"/><path d="M100 188c4-18 20-22 32-20-2 14-14 24-32 20z" fill="#D0E2DC"/></g>' +
    '<g class="g g2" stroke="#302E2A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M100 224V118M100 184l-30-26M100 168l30-28M100 142l-20-20" fill="none" stroke-width="6"/><circle cx="66" cy="150" r="19" fill="#A6A98E"/><circle cx="134" cy="134" r="20" fill="#92A29D"/><circle cx="78" cy="112" r="17" fill="#D0E2DC"/><circle cx="104" cy="100" r="21" fill="#A6A98E"/></g>' +
    '<g class="g g3" stroke="#302E2A" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M88 226c8-30 6-60 4-92h18c-2 32-4 62 6 92z" fill="#8E5E5E"/><circle cx="52" cy="132" r="29" fill="#A6A98E"/><circle cx="148" cy="130" r="30" fill="#A6A98E"/><circle cx="74" cy="92" r="31" fill="#92A29D"/><circle cx="128" cy="90" r="32" fill="#D0E2DC"/><circle cx="100" cy="118" r="30" fill="#A6A98E"/><path d="M40 62q7-9 13 0 6-9 13 0M136 46q6-8 11 0 5-8 11 0" fill="none"/></g></g>' +
    '<path d="M18 258V100a82 82 0 0 1 164 0v158z" fill="none" stroke="#BFAE86" stroke-width="9"/><path d="M100 20v236M20 128h160" stroke="#BFAE86" stroke-width="4" opacity=".7"/><path d="M8 260h184" stroke="#BFAE86" stroke-width="11" stroke-linecap="round"/></svg>';
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function topic(k) { return TOPICS.filter(function (t) { return t[0] === k; })[0]; }
var uid = 0;

/* root: the element to draw in. still = a small picture of the first screen, nothing to press. */
function mount(root, kind, o) {
  o = o || {}; var K = KINDS[kind], n = 0, id = "s" + (++uid) + "-", done = false;
  var S = { did: o.topic ? [o.topic] : [], habits: [], story: "", first_name: "", last_name: "", email: "", website: "" };
  if (o.topic && kind === "tap") n = 1;
  root.className = "ssf k-" + kind + (o.still ? " still" : ""); 
  root.innerHTML = '<button class="v-x" type="button" aria-label="Close the form">&times;</button><div class="v-pop"><div class="v-side"></div><div class="v-in"></div></div>';
  var side = root.querySelector(".v-side"), box = root.querySelector(".v-in");
  function list() {
    var out = [];
    K.steps.forEach(function (s) {
      if (s.when && !s.when(S)) return; out.push(s);
      if (s.k === "did") S.did.forEach(function (t) { out.push({ k: "d_" + t, type: "tiles", of: t, q: REPLY[t][0], opts: REPLY[t][1].map(function (a) { return [a, a]; }), word: "a little more", need: "Please pick the closest one." }); });
    });
    return out;
  }
  function lit(s, v) { return s.many ? S[s.k].indexOf(v) > -1 : s.k === "did" ? S.did[0] === v : S[s.k] === v; }

  /* the photo side: one photo fades into the next every five seconds, and the set follows the place */
  var set = "", at = 0, stop = false, timer = 0;
  function show() { side.querySelectorAll(".s-ph i").forEach(function (el, j) { el.className = j === at ? "on" : ""; }); }
  function photos(w) {
    if (set === w) return; set = w; at = 0; side.dataset.w = w;
    side.querySelector(".s-ph").innerHTML = PICS[w].slice(0, o.still ? 1 : 9).map(function (p) { return '<i style="background-image:url(' + IMG + p[0] + '.jpg);background-position:50% ' + p[1] + '%"></i>'; }).join(""); show();
    clearInterval(timer); if (o.still || CALM) return;
    timer = setInterval(function () { if (!root.isConnected) return clearInterval(timer); if (!stop) { at = (at + 1) % PICS[set].length; show(); } }, 5000);
  }
  function drawSide() {
    if (kind === "mix") {
      if (!side.firstChild) side.innerHTML = '<div class="s-ph" aria-hidden="true"></div><span class="v-tag">Your story</span>' + (o.still || CALM ? "" : '<button class="s-pz" type="button" aria-label="Pause the photos" aria-pressed="false"></button>') + '<div class="s-ti"><b></b></div>';
      side.querySelector("b").innerHTML = done ? 'impact eternity <span>today.</span>' : n && S.where ? PLACE[S.where][0] : 'where did God <span>move?</span>';
      photos(n && S.where ? S.where : "open"); return;
    }
    if (kind === "tree") {
      if (!side.firstChild) side.innerHTML = '<span class="v-tag">Your story</span>' + tree() + '<div><b>it starts <span>small.</span></b><i></i></div>';
      var L = list(), g = done ? 3 : Math.min(3, Math.floor(n * 4 / L.length));
      side.dataset.g = g; side.querySelector("i").textContent = GROW[g]; return;
    }
    if (kind === "tap") {
      var t = topic(S.did[0]);
      side.innerHTML = '<span class="v-tag">Your story</span><div class="s-big">' + (I[t ? t[2] : "city"] || "") + '</div><div><b>' + (done ? 'thank <span>you.</span>' : t && n ? esc(t[1].toLowerCase().replace(/^i /, "i ").replace("jesus", "Jesus")) + '<span>.</span>' : 'where did God <span>move?</span>') + '</b></div>'; return;
    }
    if (!side.firstChild) side.innerHTML = '<span class="v-tag">Your story</span><div><b>where did God <span>move?</span></b><i>big or small, it counts.</i></div>';
  }
  function top(s, L) {
    if (kind === "mix") return '<div class="v-bar" aria-hidden="true"><i style="width:' + ((n + 1) / L.length * 100) + '%"></i></div>';
    if (kind === "visit") return '<div class="v-bar" aria-hidden="true"><i style="width:' + ((n + 1) / L.length * 100) + '%"></i></div><span class="v-n s-n">' + (n + 1) + ' of ' + L.length + '</span>';
    if (kind === "tap") return '<p class="s-trail" aria-hidden="true">' + L.map(function (x, i) { return '<span' + (i === n ? ' class="on"' : i < n ? ' class="was"' : "") + '>' + x.word + '</span>'; }).join("") + '</p>';
    return "";
  }
  function tiles(s, opts) {
    var type = s.many ? "checkbox" : "radio";
    return '<div class="v-tiles' + (s.icons ? " s-ic" : "") + (s.small ? " s-sm" : "") + (s.one ? " s-one" : "") + '">' + opts.map(function (t) {
      return '<label><input type="' + type + '" name="' + id + s.k + '" value="' + esc(t[0]) + '"' + (lit(s, t[0]) ? " checked" : "") + '><span>' + (s.icons ? (I[t[2]] || "") : "") + '<em>' + esc(t[1]) + '</em></span></label>';
    }).join("") + '</div>';
  }
  function hp() { return '<div class="s-hp" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Leave this empty <input data-k="website" tabindex="-1" autocomplete="off"></label></div>'; }
  function you(s) {
    function f(k, l, a) { return '<div><label class="v-l" for="' + id + k + '">' + l + '</label><input class="v-f" id="' + id + k + '" data-k="' + k + '" value="' + esc(S[k]) + '" ' + a + '></div>'; }
    return hp() + (s.share ? '<p class="v-l">Can we share it?</p>' + tiles(SHR, SHARE) : "") +
      '<div class="v-pair">' + f("first_name", "First name", 'autocomplete="given-name" maxlength="60"') + f("last_name", 'Last name', 'autocomplete="family-name" maxlength="60"') + '</div>' + f("email", "Email", 'type="email" autocomplete="email" inputmode="email" maxlength="120"') +
      '<p class="v-s v-t">Your story goes to SOJO’s pastors and staff. We only show church-wide totals, never names, unless you said yes to sharing.</p>';
  }
  function draw(focus) {
    drawSide(); if (done) return end(focus);
    var L = list(), s = L[n], t = topic(S.did[0]), q = s.type === "text" && S.did.length === 1 ? t[3] : kind === "mix" && s.k === "did" && S.where ? PLACE[S.where][1] : s.q, body, last = n === L.length - 1;
    if (s.type === "tiles") body = tiles(s, s.opts);
    else if (s.type === "text") body = '<label class="v-vh" for="' + id + 'story">Your story</label><textarea class="v-f s-ta" id="' + id + 'story" data-k="story" rows="6" placeholder="Who, where, and what God did.">' + esc(S.story) + '</textarea><p class="v-s">A line or two is plenty. Please leave out other people’s last names or private details unless they said it’s OK.</p>';
    else body = you(s);
    box.innerHTML = '<form novalidate><fieldset><legend>' + top(s, L) + '' + (s.of && kind !== "tap" ? '<span class="s-of">' + (I[topic(s.of)[2]] || "") + esc(topic(s.of)[1]) + '</span>' : "") + '<span class="v-q">' + esc(q) + '</span></legend>' + (s.hint ? '<p class="v-s s-hint">' + s.hint + '</p>' : "") + body +
      '<p class="v-e" role="alert"></p><div class="v-row"><button class="v-b" type="submit">' + (last ? "Send my story" : "Next") + '</button>' + (n ? '<button class="v-b v-g" type="button" data-back>Back</button>' : "") + '</div></fieldset></form>';
    if (focus) { var el = box.querySelector("input:checked,textarea,input"); if (el) el.focus({ preventScroll: true }); root.scrollTop = 0; }
  }
  function end(focus) {
    var rest = TOPICS.filter(function (t) { return S.did.indexOf(t[0]) < 0; });
    box.innerHTML = '<div class="v-end" tabindex="-1"><h2>thank you' + (S.first_name ? ", " + esc(S.first_name) : "") + '.</h2><div class="s-rep">' + S.did.map(card).join("") + '</div>' +
      (K.more ? '<p class="v-l">Anything else happen? Tap it.</p>' + tiles({ k: "also", many: true, icons: true, small: true }, rest) + '<div class="s-rep s-also" aria-live="polite"></div>' : "") +
      (K.more || (K.lean && !S.told) ? '<p class="v-l">Where have you leaned in lately?</p>' + tiles({ k: "habits", many: true, icons: true, small: true }, LEAN) : "") +
      (K.again ? '<div class="v-row"><button class="v-b" type="button" data-again>Tell another story</button><button class="v-b v-g" type="button" data-done>Done</button></div>' : '<button class="v-b" type="button" data-done>Done</button>') + '<p class="v-s s-mock">' + note() + '</p></div>';
    if (focus) box.firstChild.focus({ preventScroll: true }); root.scrollTop = 0;
  }
  S.also = [];
  function card(t) {
    var R = REPLY[t]; return '<div data-r="' + t + '">' + (I[topic(t)[2]] || "") + '<div><b>' + R[2] + '</b><p>' + R[3] + '</p><a href="' + ROOT + R[5] + '">' + R[4] + ' &rarr;</a></div></div>';
  }
  /* on the thank-you screen, every extra tap brings up its own response right under the tiles */
  function extra(el) {
    var also = box.querySelector(".s-also"); if (!also) return;
    var old = also.querySelector('[data-r="' + el.value + '"]');
    if (el.checked && !old) also.insertAdjacentHTML("beforeend", card(el.value)); else if (!el.checked && old) old.remove();
  }
  function ok(s) {
    var e = "";
    if (s.type === "tiles" && s.need && !(s.k === "did" ? S.did.length : S[s.k])) e = s.need;
    if (s.type === "you") {
      if (s.share && !S.share) e = "Please tell us if we can share it.";
      else if (!S.first_name.trim()) e = "Please add your first name.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S.email.trim())) e = "Please check your email address.";
    }
    box.querySelector(".v-e").textContent = e; return !e;
  }
  /* ---- sending: same hook and field names as the live 2027 form; one story = one send = one row ---- */
  var sent = [], fail = false;
  function post(p, keep) {
    sent.push(p.toString());
    if (MODE === "preview" || MODE === "off" || !window.fetch) return Promise.resolve();
    return fetch(HOOK, { method: "POST", mode: "no-cors", body: p, keepalive: !!keep });
  }
  function base() {
    var p = new URLSearchParams();
    ["first_name", "last_name", "email"].forEach(function (k) { p.append(k, (S[k] || "").trim()); });
    if (S.website) p.append("website", S.website); // hidden spam box: left out when empty, as the visit form does
    p.append("source", new URLSearchParams(location.search).get("from") || "web");
    return p;
  }
  function send(S0, retry, then, keep) {
    if (S.website) { S.posted = true; then && then(); return; } // a bot filled the hidden box
    if (S.posted && !retry) { then && then(); return; }
    var t = topic(S.did[0]), lines = [];
    if (S.where) lines.push("Where: " + WHERE.filter(function (w) { return w[0] === S.where; })[0][1]);
    if (t && S["d_" + t[0]]) lines.push(REPLY[t[0]][0] + " " + S["d_" + t[0]]);
    if ((S.story || "").trim()) lines.push(S.story.trim());
    var p = base();
    p.append("story", lines.join("\n"));
    p.append("share", S.share || ""); p.append("followup", S.followup || "");
    ["prayed", "gospel", "invited", "served", "meals", "discipling", "shared"].forEach(function (k) { p.append("n_" + k, ""); }); // blank counts as 1
    p.append("did", t ? t[1] : "");
    p.append("yes_jesus", t && t[0] === "yes" ? "Yes" : "");
    p.append("habits", (S.habits || []).join(", "));
    S.posted = true; fail = false;
    post(p, keep).then(function () { fail = false; S.habits = []; mark(); then && then(); }, function () { fail = true; S.posted = false; mark(); });
  }
  /* habits are tapped on the thank-you screen after the story went; they go once, as their own small row */
  /* leaving the thank-you screen sends the finished story once; keep = the page is closing, let it finish */
  function flush(then, keep) { if (done && !S.posted) send(S, false, then, keep); else if (then) then(); }
  window.addEventListener("pagehide", function () { flush(null, true); });
  function note() {
    if (fail) return 'That didn’t go through. <button class="v-b v-g" type="button" data-retry>Try again</button>';
    return MODE === "preview" ? "Preview only. Nothing was sent." : "";
  }
  function mark() { var m = box.querySelector(".s-mock"); if (m) m.innerHTML = note(); }
  function shareVisit(a) {
    var u = new URL(a.getAttribute("href"), location.href).href, m = box.querySelector(".s-mock");
    if (navigator.share) { navigator.share({ title: "Plan a visit to SOJO Church", url: u }).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { if (m) m.textContent = "Link copied. Send it to them."; }, function () { if (m) m.textContent = u; });
  }
  function next() { var L = list(); if (!ok(L[n])) return; if (n < L.length - 1) n++; else { done = true; } draw(true); }
  if (!o.still) {
    box.addEventListener("submit", function (e) { e.preventDefault(); next(); });
    box.addEventListener("input", function (e) { var k = e.target.dataset.k; if (k) S[k] = e.target.value; });
    box.addEventListener("change", function (e) { if (REPLY[e.target.value]) extra(e.target);
      var t = e.target, k = t.name && t.name.slice(id.length); if (!k || (t.type !== "radio" && t.type !== "checkbox")) return;
      if (t.type === "checkbox") { S[k] = S[k].filter(function (v) { return v !== t.value; }); if (t.checked) S[k].push(t.value); }
      else S[k] = k === "did" ? [t.value] : t.value;
      if (k === "did" && t.type === "radio") Object.keys(S).forEach(function (x) { if (/^d_/.test(x) && x !== "d_" + t.value || x === "followup" && t.value !== "yes") delete S[x]; });
      var er = box.querySelector(".v-e"); if (er) er.textContent = "";
    });
    box.addEventListener("click", function (e) {
      var to = e.target.closest(".s-rep a"); if (to && /plan-a-visit/.test(to.getAttribute("href"))) { e.preventDefault(); e.stopPropagation(); shareVisit(to); return; }
      if (e.target.closest("[data-retry]")) { send(S, true); return; }
      if (e.target.closest("[data-back]")) { n--; draw(true); return; }
      if (e.target.closest("[data-again]")) { flush(function () { delete S.posted; fail = false; S.habits = []; // keep who they are, start a fresh story
        Object.keys(S).forEach(function (k) { if (/^d_|^(where|followup|share)$/.test(k)) delete S[k]; });
        S.did = []; S.story = ""; S.told = (S.told || 0) + 1; n = 0; done = false; draw(true); }); return;
      }
      if (e.target.closest("[data-done]")) { flush(function () { o.close && o.close(); }); return; }
      // a tap on a one-answer question moves on by itself; arrow keys only choose
      if (e.target.type === "radio" && e.detail > 0 && list()[n].type === "tiles" && n < list().length - 1) { var at = n; setTimeout(function () { if (n === at && !done) next(); }, 240); }
    });
    side.addEventListener("click", function (e) {
      var z = e.target.closest(".s-pz"); if (!z) return; stop = !stop; z.setAttribute("aria-pressed", stop); z.setAttribute("aria-label", stop ? "Play the photos" : "Pause the photos");
    });
    root.querySelector(".v-x").addEventListener("click", function () { o.close && o.close(); });
  } else root.querySelectorAll("button,input").forEach(function (b) { b.tabIndex = -1; });
  draw(false);
  if (o.still) root.inert = true, root.querySelectorAll("button,input").forEach(function (b) { b.tabIndex = -1; });
  return { state: S, focus: function () { draw(true); }, flush: flush, sent: function () { return sent; } };
}

var kind = "mix";
if (!KINDS[kind]) kind = "mix";
function open(k, t) {
  var d = document.createElement("dialog"); d.setAttribute("aria-label", "Tell your story"); document.body.appendChild(d);
  var m = mount(d, k || kind, { topic: t, close: function () { d.close(); } });
  d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  d.addEventListener("close", function () { m.flush(null, true); document.documentElement.classList.remove("svf-open"); d.remove(); });
  d.showModal(); document.documentElement.classList.add("svf-open"); m.focus(); return m;
}
window.storyForm = window.storyMock = { mount: mount, open: open, kinds: KINDS, topics: TOPICS, get kind() { return kind; }, set kind(k) { kind = k; try { sessionStorage.setItem("storyKind2", k); } catch (e) {} } };
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-story]"); if (!b || b.closest(".ssf")) return;
  e.preventDefault(); open(b.dataset.kind, b.dataset.story || "");
});
document.querySelectorAll("[data-still]").forEach(function (el) { mount(el, el.dataset.still, { still: true, topic: "" }); });
})();
