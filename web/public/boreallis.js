/* Boreallis: floating customer service agent.
   Add to any page:  <script src="boreallis.js" defer></script>
   Her styles live in a shadow root, so they never clash with the site.

   The new site (Milestone 7) loads this copy through components/BoreallisWidget.tsx.
   Changes from the copy in the top folder of the repository:
   - under an answer she can show buttons to the site's forms ("Request beta access"),
   - she steps aside from forms, carousel controls and anything marked data-keep-clear,
     and while someone types in a field on the page,
   - she keeps still when the site's Motion switch is off. */
(() => {
const host = document.createElement('boreallis-agent'), root = host.attachShadow({mode: 'open'});
root.innerHTML = `<style>
:host{all:initial;color-scheme:dark}
*{box-sizing:border-box;min-width:0}
[hidden]{display:none!important}
button,input{font:inherit;color:inherit}
button{cursor:pointer;background:linear-gradient(115deg,#ffffff14,#ffffff08);border:1px solid #ffffff2b;border-radius:30px;min-height:44px;transition:border-color .2s,filter .2s;touch-action:manipulation}
button:hover{border-color:#aaf;filter:brightness(1.18)}
:focus-visible{outline:2px solid #4ee9ff;outline-offset:3px}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
/* --m gap to the screen edge, --c center of the profile circle from the corner, --s height of her stage */
:host(.keep-clear) #wrap:not(.open){visibility:hidden;pointer-events:none}
#wrap{--m:12px;--c:66px;--s:190px;--k:.56;--w:min(390px,100vw - 2*var(--m));--h:min(640px,var(--vh,100dvh) - 2*var(--m));
position:fixed;right:0;bottom:var(--kb,0px);width:0;height:0;z-index:2147483000;color:#f7f8ff;font:16px/1.5 Jakarta,"Plus Jakarta Sans",system-ui,sans-serif}
@media(min-width:700px){#wrap{--m:24px;--c:78px}}
@media(max-height:600px){#wrap{--s:140px;--k:.76}}
#card,#aura,#her,#launch,#tease{position:absolute}
#card,#aura{right:var(--m);bottom:var(--m);width:var(--w);height:var(--h);border-radius:30px;transform-origin:calc(100% - var(--c) + var(--m)) calc(100% - var(--c) + var(--m));transform:scale(.1);transition:transform .38s cubic-bezier(.5,0,.75,.4),opacity .25s .1s,visibility 0s .38s}
#card{display:flex;flex-direction:column;overflow:hidden;opacity:0;visibility:hidden;border:1px solid #afbeff40;
background:radial-gradient(ellipse 90% 45% at 50% 16%,#3a1f8066,transparent),linear-gradient(160deg,#10163ad9,#080a1ce0 50%,#1d1038d9);
-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);
box-shadow:0 0 0 9px #a9b4ff17,0 0 0 20px #a9b4ff0a,0 30px 80px 6px #000000a6}
#aura{pointer-events:none;opacity:0;box-shadow:-14px 0 60px 2px #29aaff80,14px 8px 70px 4px #b24dff80;transition:transform .38s cubic-bezier(.5,0,.75,.4)}
.open #card,.open #aura{transform:none;transition:transform .56s cubic-bezier(.22,1.18,.36,1),opacity .2s,visibility 0s}
.open #card{opacity:1;visibility:visible}
/* she flies between the profile circle and the card */
#her{right:var(--m);bottom:calc(var(--m) + var(--h) - var(--s) - 14px);width:var(--w);height:var(--s);pointer-events:none;
transform:translate(calc(var(--m) + var(--w)/2 - var(--c)),calc(var(--m) + var(--h) - var(--s)/2 - 14px - var(--c))) scale(var(--k));transition:transform .46s cubic-bezier(.5,0,.3,1)}
.open #her{transform:none;transition:transform .68s cubic-bezier(.25,1.2,.35,1)}
#launch{right:calc(var(--c) - 40px);bottom:calc(var(--c) - 40px);width:80px;height:80px;border-radius:50%;padding:0;border:0;background:#03040c;box-shadow:0 0 0 7px #a9b4ff1f,0 14px 40px 4px #0009;transition:transform .3s .3s,opacity .2s .3s}
#launch:hover{transform:scale(1.06)}
.open #launch{opacity:0;transform:scale(.5);transition:transform .2s,opacity .2s}
#tease{right:calc(var(--c) + 66px);bottom:calc(var(--c) - 22px);white-space:nowrap;padding:0 17px;font-size:14px;font-weight:600;border-radius:22px 22px 6px 22px;background:#12163af2;box-shadow:0 10px 30px #0008;animation:peek .5s 1.2s both}
@keyframes peek{from{opacity:0;transform:translateX(18px) scale(.9)}}
/* chat bubble badge: a number when there is something new, three dots when there is not */
#badge{position:absolute;right:calc(var(--c) - 50px);bottom:calc(var(--c) + 12px);width:38px;height:36px;display:grid;place-items:center;pointer-events:none;filter:drop-shadow(0 4px 10px #000a);transition:transform .35s .4s cubic-bezier(.2,1.5,.4,1),opacity .2s .4s}
#badge>*{grid-area:1/1}
#badge svg{width:38px;height:36px;fill:#5a4ff0;stroke:#fff;stroke-width:2.200}
#badge b{display:none;color:#fff;font-size:16px;font-weight:800;line-height:1;margin-bottom:4px}
#badge span{display:flex;gap:3px;margin-bottom:4px}
#badge i{width:4px;height:4px;border-radius:50%;background:#fff}
#badge.new svg{fill:#d81b60}#badge.new b{display:block}#badge.new span{display:none}
#badge.new{animation:hop 4s 2s infinite}
@keyframes hop{0%,16%,100%{translate:0 0}4%{translate:0 -9px}8%{translate:0 0}12%{translate:0 -4px}}
.open #badge{opacity:0;transform:scale(.2);transition:transform .15s,opacity .15s}
/* card contents arrive one after another */
#card>*{opacity:0;transform:translateY(14px);transition:opacity .15s,transform .15s}
.open #card>*{opacity:1;transform:none;transition:opacity .35s calc(.2s + var(--i,0)*.07s),transform .45s calc(.2s + var(--i,0)*.07s) cubic-bezier(.2,.9,.3,1)}
#bar{position:absolute;inset:12px 12px auto;display:flex;justify-content:space-between;z-index:1;pointer-events:none}
#bar button{width:44px;height:44px;padding:0;display:grid;place-items:center;pointer-events:auto}
.wave{display:flex;align-items:center;gap:2px;height:18px}
.wave i{width:2px;height:18px;border-radius:4px;background:#9db2ff;transform:scaleY(.25)}
#voice[aria-pressed=false]{color:#a3a6c0}#voice[aria-pressed=false] .wave{background:linear-gradient(to top right,transparent 46%,#c8cbe6 47% 53%,transparent 54%);opacity:.8}
#orb{flex:none;align-self:center;width:210px;height:var(--s);margin-top:14px;padding:0;border:0;background:none;border-radius:50%}
#who{text-align:center;flex:none;padding-bottom:4px}
h2{margin:0;font-size:29px;line-height:1.2;letter-spacing:-.05em;font-weight:700;background:linear-gradient(100deg,#4ee9ff,#629aff 35%,#aa80ff 68%,#f28bfa);background-clip:text;-webkit-background-clip:text;color:transparent;width:fit-content;margin-inline:auto;padding-inline:3px}
#status{font-size:14px;color:#b5b7cc}
#status::before{content:"";display:inline-block;width:7px;height:7px;margin-right:8px;border-radius:50%;background:#66eaff;box-shadow:0 0 12px 2px #29ccff90;vertical-align:2px}
#log{flex:1;min-height:0;overflow-y:auto;padding:10px 16px 6px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ffffff30 transparent}
.m{max-width:87%;padding:10px 15px;border-radius:20px;overflow-wrap:anywhere;animation:pop .35s cubic-bezier(.2,1.3,.4,1)}
@keyframes pop{from{opacity:0;transform:translateY(10px) scale(.95)}}
.her{align-self:flex-start;background:#ffffff17;border-bottom-left-radius:6px}
.me{align-self:flex-end;background:linear-gradient(110deg,#1f6fe8,#6457fb 57%,#8d3fe6);border-bottom-right-radius:6px}
.her span{color:#a9acc6;transition:color .15s}.her span.said{color:#f7f8ff}
.log-first{margin-top:auto}
.acts{align-self:flex-start;display:flex;flex-wrap:wrap;gap:8px;margin-top:-2px}
.acts a{display:inline-flex;align-items:center;min-height:40px;padding:0 15px;border-radius:30px;font-size:14px;font-weight:600;color:#4ee9ff;text-decoration:none;border:1px solid #4ee9ff66;background:#03040c99}
.acts a:hover{border-color:#4ee9ff;filter:brightness(1.15)}
#asks{display:flex;gap:8px;overflow-x:auto;padding:6px 16px;scrollbar-width:none;flex:none}
#asks button{flex:none;padding:0 15px;font-size:14px}
form{display:flex;gap:8px;padding:6px 14px 4px;flex:none}
#msg{flex:1;min-height:48px;padding:0 18px;border-radius:30px;border:1px solid #ffffff2b;background:#03040c80;font-size:16px}
#msg::placeholder{color:#a9acc6}
form button{flex:none;width:48px;height:48px;display:grid;place-items:center;padding:0;border-radius:50%}
#send{background:linear-gradient(110deg,#237eff,#6457fb 57%,#9948f4)}
#mic.on{border-color:#4ee9ff;color:#4ee9ff}
#note{margin:0;padding:2px 16px 12px;font-size:13px;color:#a9acc6;text-align:center;flex:none}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
:host(.still) *,:host(.still) *::before,:host(.still) *::after{animation:none!important;transition:none!important}
</style>
<div id="wrap">
<section id="card" role="dialog" aria-label="Boreallis, customer service" inert>
<div id="bar"><button id="voice" aria-pressed="true" aria-label="Voice on"><span class="wave"><i></i><i></i><i></i><i></i><i></i></span></button>
<button id="close" aria-label="Close"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button></div>
<button id="orb" aria-label="Hear Boreallis again, or stop her"></button>
<div id="who" style="--i:1"><h2>Boreallis</h2><div id="status">Ready to help</div></div>
<div id="log" role="log" style="--i:2"></div>
<div id="asks" style="--i:3"><button>What is Boreallis?</button><button>How do I join the beta?</button><button>What apps do you have?</button><button>What is WebHub Hire?</button><button>Who is behind this?</button><button>I need help with an app</button></div>
<form id="form" style="--i:4">
<input id="msg" autocomplete="off" aria-label="Message" placeholder="Ask Boreallis" maxlength="1000">
<button id="mic" type="button" aria-label="Speak your message"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
<button id="send" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></button>
</form>
<p id="note" aria-live="polite" style="--i:5">I’m an AI and can make mistakes. Please don’t share private details.</p>
</section>
<div id="aura"></div>
<button id="tease">Hi! Need a hand?</button>
<button id="launch" aria-label="Chat with Boreallis" aria-expanded="false"></button>
<canvas id="her" aria-hidden="true"></canvas>
<div id="badge" class="new" aria-hidden="true"><svg viewBox="0 0 36 34"><path d="M18 2C8.600 2 2 7.800 2 15.500c0 4.200 2 7.800 5.300 10.200L6 32l7.600-3.600c1.400.3 2.900.5 4.400.5 9.400 0 16-5.800 16-13.400S27.400 2 18 2Z"/></svg><b>1</b><span><i></i><i></i><i></i></span></div>
</div>`;
document.body.append(host);
// Step aside (when closed) from the team carousel, from anything marked
// data-keep-clear near the bottom of the screen (forms, carousel controls), and
// while a field on the page has focus. Pages change without reloading, so new
// elements are picked up as they appear.
const clear = {near: new Set(), typing: false};
const update = () => host.classList.toggle('keep-clear', clear.near.size > 0 || clear.typing);
const watchers = [['#team', '-65% 0px 0px 0px'], ['[data-keep-clear]', '-82% 0px 0px 0px']].map(([selector, rootMargin]) => ({
  selector, seen: new Set(),
  io: new IntersectionObserver(entries => { for (const e of entries) e.isIntersecting ? clear.near.add(e.target) : clear.near.delete(e.target); update(); }, {rootMargin}),
}));
function scan() {
  for (const w of watchers) {
    document.querySelectorAll(w.selector).forEach(el => { if (!w.seen.has(el)) { w.seen.add(el); w.io.observe(el); } });
    for (const el of w.seen) if (!el.isConnected) { w.seen.delete(el); clear.near.delete(el); w.io.unobserve(el); }
  }
  update();
}
scan(); new MutationObserver(scan).observe(document.body, {childList: true, subtree: true});
const isField = el => el instanceof HTMLElement && el !== host && el.matches('input, textarea, select');
document.addEventListener('focusin', e => { clear.typing = isField(e.target); update(); });
document.addEventListener('focusout', () => { clear.typing = false; update(); });

/* ============================================================
   HER BRAIN
   Her answers come from the server at /api/agent, which keeps the
   AI key private. Never put a key in this file: anyone can read it.
   Return a string, or {text, audio} where audio is a URL.
   ============================================================ */
async function getReply(history) {
  const r = await fetch('/api/agent/', {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({history: history.slice(-12).map(({role, text}) => ({role, text: text.slice(0, 1000)}))}),
    signal: AbortSignal.timeout(30000),
  });
  if (r.status === 429) return 'I’ve reached my limit for the moment. Please try again a little later.';
  if (r.status === 503) return {text: 'I’m not connected yet, so I can’t answer questions today. You can still send a beta request or ask for help here.',
    actions: [{label: 'Request beta access', href: '/boreallis/#beta'}, {label: 'Get help', href: '/support/'}]};
  if (!r.ok) throw new Error('agent ' + r.status);
  const out = await r.json();
  if (!out.text) throw new Error('empty reply');
  return out;
}
const NOTE = 'I’m an AI and can make mistakes. Please don’t share private details.';
const HELLO = 'Hi, I’m Boreallis! Ask me anything about WebHub Apps. You can talk to me or type, whichever you like.';

const $ = id => root.getElementById(id), now = () => performance.now();
const wait = ms => new Promise(r => setTimeout(r, ms));
const calmQuery = matchMedia('(prefers-reduced-motion:reduce)');
// Still when the device asks for less motion, or the site's Motion switch is off.
const calm = {get matches() { return calmQuery.matches || document.documentElement.dataset.motion === 'still'; }};
const syncStill = () => host.classList.toggle('still', document.documentElement.dataset.motion === 'still');
syncStill(); new MutationObserver(syncStill).observe(document.documentElement, {attributes: true, attributeFilter: ['data-motion']});
let state = 'idle', voiceOn = true, turn = 0, history = [];

const LABEL = {idle: 'Ready to help', listening: 'Listening', thinking: 'Thinking', speaking: 'Speaking'};
function setState(s) { state = s; $('status').textContent = LABEL[s]; }

/* ---------- Speech rhythm: words to a loudness curve ---------- */
function plan(text) {
  let t = 60; const words = [], hits = [];
  for (const w of text.match(/\S+/g) || []) {
    const n = Math.max(1, (w.match(/[aeiouy]+/gi) || []).length);
    words.push(t);
    for (let k = 0; k < n; k++) { hits.push([t, 175, .62 + .38 * Math.abs(Math.sin(hits.length * 2.4))]); t += 150; }
    t += /[.!?]$/.test(w) ? 330 : /[,;:]$/.test(w) ? 210 : 55;
  }
  return {words, hits, total: t};
}
let cur = null; // the sentence being spoken now
function levelFromRhythm() {
  if (!cur) return 0;
  const t = (now() - cur.t0) * cur.speed; let v = 0;
  for (const [a, d, h] of cur.plan.hits) if (t > a && t < a + d) v = Math.max(v, h * Math.sin(Math.PI * (t - a) / d));
  cur.plan.words.forEach((a, i) => { if (t >= a) cur.spans[i]?.classList.add('said'); });
  return v * cur.gain;
}

/* ---------- Real audio: volume from an analyser ---------- */
let ac, meter, external = 0, externalAt = -1e9;
function listenTo(node) {
  meter = ac.createAnalyser(); meter.fftSize = 512; node.connect(meter); return meter;
}
function levelFromAudio() {
  const d = new Uint8Array(meter.fftSize); meter.getByteTimeDomainData(d);
  let s = 0; for (const x of d) s += ((x - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / d.length) * 4.5);
}
async function playAudio(url, spans, id) {
  ac ||= new AudioContext(); await ac.resume();
  const a = new Audio(); a.crossOrigin = 'anonymous'; a.src = url; player = a;
  listenTo(ac.createMediaElementSource(a)).connect(ac.destination);
  setState('speaking');
  a.ontimeupdate = () => spans.forEach((s, i) => { if (i / spans.length <= a.currentTime / a.duration) s.classList.add('said'); });
  await new Promise((ok, no) => { a.onended = a.onpause = ok; a.onerror = no; a.play().catch(no); }).finally(() => { meter = null; });
}

/* ---------- Speaking ---------- */
let tts = null, player = null;
if (window.claude?.use) window.claude.use('tts').then(t => {
  if (!t) return; tts = t;
  t.onLine(({id}) => { const [n, i] = String(id).split('-').map(Number); if (n === turn) lines[i]?.start(); });
  t.onPosition(({ms}) => { if (cur && state === 'speaking') cur.t0 = now() - ms; });
}).catch(() => {});
let lines = [];

function hush() {
  turn++; cur = null; meter = null;
  try { tts?.stop(); } catch {}
  window.speechSynthesis?.cancel(); player?.pause(); player = null;
  root.querySelectorAll('.her span').forEach(s => s.classList.add('said'));
}
async function speak(text, el, audio) {
  hush(); const id = turn;
  el.textContent = '';
  const spans = (text.match(/\S+\s*/g) || []).map(w => { const s = document.createElement('span'); s.textContent = w; el.append(s); return s; });
  let at = 0;
  lines = (text.match(/\S[^]*?(?:[.!?]+["'”’)]*(?=\s|$)|$)\s*/g) || [text]).map(raw => {
    const p = plan(raw), mine = spans.slice(at, at += p.words.length);
    return {text: raw.trim(), p, start(speed = 1, gain = 1) { setState('speaking'); cur = {plan: p, spans: mine, t0: now(), speed, gain}; }};
  });
  const ok = () => id === turn;
  let done = false;
  if (audio) try { await playAudio(audio, spans, id); done = true; } catch { if (ok()) $('note').textContent = 'That audio could not play'; }
  if (!done && ok() && voiceOn && tts) {
    try { await tts.speak(lines.map((l, i) => ({text: l.text, voice: 'glassy', id: id + '-' + i}))); done = true; }
    catch (e) { if (e?.code === 'not_granted') tts = null; done = !!cur; }
  }
  if (!done && ok() && voiceOn && window.speechSynthesis) done = await browserVoice(ok);
  if (!done && ok()) for (const l of lines) { l.start(1.35, .7); await wait(l.p.total / 1.35); if (!ok()) return; }
  if (!ok()) return;
  cur = null; spans.forEach(s => s.classList.add('said')); setState('idle');
}
async function browserVoice(ok) {
  for (const l of lines) {
    const heard = await new Promise(res => {
      const u = new SpeechSynthesisUtterance(l.text); let began = false;
      u.lang = 'en-US'; u.pitch = 1.12;
      u.voice = speechSynthesis.getVoices().find(v => /Samantha|Aria|Jenny|Google US English/.test(v.name)) || null;
      u.onstart = () => { began = true; if (ok()) l.start(); };
      u.onboundary = e => { // re-sync the glow on every word
        if (!ok() || !cur || e.name === 'sentence') return;
        const n = (l.text.slice(0, e.charIndex).match(/\S+/g) || []).length;
        if (l.p.words[n] != null) cur.t0 = now() - l.p.words[n];
      };
      u.onend = () => res(true); u.onerror = () => res(began);
      setTimeout(() => { if (!began) { u.onstart = null; speechSynthesis.cancel(); res(false); } }, 1800);
      speechSynthesis.speak(u);
    });
    if (!ok()) return true;
    if (!heard) return false;
  }
  return true;
}

/* ---------- Conversation ---------- */
function bubble(who, text) {
  const d = document.createElement('div'); d.className = 'm ' + who + ($('log').children.length ? '' : ' log-first');
  d.textContent = text; $('log').append(d); $('log').scrollTop = 1e6; return d;
}
async function send(text) {
  text = text.trim(); if (!text) return;
  rec?.abort(); hush(); const id = turn;
  $('note').textContent = NOTE; $('msg').value = ''; bubble('me', text); history.push({role: 'user', text});
  setState('thinking');
  let r; try { r = await getReply(history); } catch { r = 'Sorry, I couldn’t connect just now. Please try again.'; }
  if (id !== turn) return;
  const out = typeof r === 'string' ? {text: r} : r;
  history.push({role: 'agent', text: out.text});
  const el = bubble('her', out.text); actions(out.actions); $('log').scrollTop = 1e6;
  if (!open) { setState('idle'); return setBadge(unread + 1); } // answered while closed
  await speak(out.text, el, out.audio);
}
// Buttons under her answer, like "Request beta access". Only addresses on this
// site are shown. The page can move without reloading (the chat stays open);
// without a page listening, the browser simply goes there.
function actions(list) {
  const safe = (Array.isArray(list) ? list : []).filter(a => a && typeof a.label === 'string' && typeof a.href === 'string' && /^\/(?!\/)/.test(a.href)).slice(0, 2);
  if (!safe.length) return;
  const row = document.createElement('div'); row.className = 'acts';
  for (const a of safe) {
    const link = document.createElement('a'); link.href = a.href; link.textContent = a.label.slice(0, 40);
    link.onclick = e => {
      const event = new CustomEvent('boreallis-navigate', {detail: a.href, cancelable: true});
      if (!window.dispatchEvent(event)) e.preventDefault();
    };
    row.append(link);
  }
  $('log').append(row);
}
const repeat = () => { const all = root.querySelectorAll('.her'), el = all[all.length - 1]; if (!el) return; speak(el.textContent, el); };

/* ---------- Listening ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null; $('mic').hidden = !SR;
function listen() {
  if (rec) return rec.stop();
  hush(); 
  const r = rec = new SR(); let final = '', failed = false;
  r.interimResults = true; r.lang = 'en-US';
  r.onresult = e => { final = [...e.results].map(x => x[0].transcript).join(''); $('msg').value = final; setLevel(.75); };
  r.onerror = e => {
    failed = true;
    if (e.error === 'aborted') return; // she was closed while listening
    $('note').textContent = e.error === 'no-speech' ? 'I didn’t hear anything. Try again?' : 'Voice input isn’t available here, so type to me instead';
    if (/not-allowed|audio-capture|service/.test(e.error)) $('mic').hidden = true;
  };
  r.onend = () => { rec = null; if (!failed) $('note').textContent = NOTE; if (!open) return $('mic').classList.remove('on'); $('mic').classList.remove('on'); if (state === 'listening') setState('idle'); if (final && !failed) send(final); };
  $('mic').classList.add('on'); setState('listening'); $('note').textContent = 'Listening. Tap the microphone to finish';
  try { r.start(); } catch { r.onerror({error: 'not-allowed'}); r.onend(); }
}
function setLevel(v) { external = v; externalAt = now(); }

$('form').onsubmit = e => { e.preventDefault(); send($('msg').value); };
$('mic').onclick = listen;
$('asks').onclick = e => { if (e.target.tagName === 'BUTTON') send(e.target.textContent); };
$('orb').onclick = () => { if (state === 'speaking') { hush(); setState('idle'); } else if (state !== 'thinking') repeat(); };
$('voice').onclick = () => {
  voiceOn = !voiceOn; $('voice').setAttribute('aria-pressed', voiceOn); $('voice').setAttribute('aria-label', voiceOn ? 'Voice on' : 'Voice off');
  if (!voiceOn && state === 'speaking') { hush(); setState('idle'); }
};

/* ---------- Drawing her ---------- */
const bars = root.querySelectorAll('.wave i'), cv = $('her'), c = cv.getContext('2d'), TAU = Math.PI * 2;
let W = 1, H = 1;
const ro = new ResizeObserver(() => {
  const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
}); ro.observe(cv);
const strip = rgb => { // one curtain of aurora light, reused for every column
  const s = document.createElement('canvas'); s.width = 4; s.height = 128; const x = s.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(.7, `rgba(${rgb},.5)`); g.addColorStop(.92, `rgba(${rgb},1)`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.fillRect(0, 0, 4, 128); return s;
};
const CURTAINS = [[strip('78,233,255'), 0, .1], [strip('98,125,255'), 2.1, .34], [strip('214,100,255'), 4.4, .56]];
const ORBITS = [{rx: 1.62, ry: .42, tilt: -.3, v: .5, beads: [[0, .13, '120,90,255'], [2.6, .075, '78,200,255']]}, {rx: 1.5, ry: .56, tilt: -.12, v: -.36, beads: [[1.2, .16, '60,150,255'], [4.1, .09, '230,110,250']]}];
const glow = (x, y, r, rgb, a) => {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.45, `rgba(${rgb},${a * .35})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
};
let lv = 0, spin = 0, last = now(), blinkAt = 2500, look = [0, 0], aim = [0, 0], rings = [], ringAt = 0;
addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); aim = [(e.clientX - b.x - b.width / 2) / innerWidth, (e.clientY - b.y - b.height / 2) / innerHeight]; });

function orbit(o, R, front) {
  c.save(); c.rotate(o.tilt);
  const g = c.createLinearGradient(-o.rx * R, 0, o.rx * R, 0);
  g.addColorStop(0, '#34edff'); g.addColorStop(.5, '#6385ff'); g.addColorStop(1, '#dc70ff');
  c.strokeStyle = g;
  for (const [w, a] of [[7, .1 + lv * .22], [1.6, front ? .95 : .4]]) {
    c.lineWidth = w; c.globalAlpha = a; c.beginPath(); c.ellipse(0, 0, o.rx * R, o.ry * R, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); c.stroke();
  }
  c.globalAlpha = 1;
  for (const [p, size, rgb] of o.beads) {
    const a = p + spin * o.v, s = Math.sin(a); if (s >= 0 !== front) continue;
    const x = Math.cos(a) * o.rx * R, y = s * o.ry * R, r = size * R * (.85 + .2 * s);
    c.globalCompositeOperation = 'lighter'; glow(x, y, r * 2.6, rgb, .35 + lv * .5); c.globalCompositeOperation = 'source-over';
    const b = c.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r);
    b.addColorStop(0, '#fff'); b.addColorStop(.25, `rgba(${rgb},.95)`); b.addColorStop(.8, '#0b0d2c'); b.addColorStop(1, `rgb(${rgb})`);
    c.fillStyle = b; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  }
  c.restore();
}

function frame() {
  requestAnimationFrame(frame);
  const t = now(), dt = Math.min(.05, (t - last) / 1000), s = t / 1000, still = calm.matches; last = t;
  let target = meter ? levelFromAudio() : cur ? levelFromRhythm() : 0;
  if (t - externalAt < 220) target = Math.max(target, external);
  if (state === 'listening') target = Math.max(target, .2 + .12 * Math.sin(s * 3));
  if (state === 'thinking') target = Math.max(target, .16 + .1 * Math.sin(s * 5));
  lv += (target - lv) * (1 - Math.exp(-dt * (target > lv ? 26 : 9)));
  if (!still) spin += dt * (state === 'thinking' ? 3.4 : .7 + lv * 1.3);
  bars.forEach((e, i) => e.style.transform = `scaleY(${voiceOn ? .25 + lv * [.4, .65, .75, .6, .35][i] : .15})`);
  $('aura').style.opacity = open ? .3 + lv * .7 : 0;

  const R = Math.min(W / 3.7, H / 2.95) * (1 + (still ? 0 : lv * .05));
  c.clearRect(0, 0, W, H); c.save(); c.translate(W / 2, H / 2 + (still ? 0 : Math.sin(s * 1.3) * R * .035));
  const far = Math.min(H / 2, W / 2);

  // halo: this is the part that glows with her voice
  c.globalCompositeOperation = 'lighter';
  const reach = Math.min(far, R * (1.35 + lv * .5));
  glow(-R * .12, 0, reach, '40,190,255', .28 + lv * .62); glow(R * .12, 0, reach, '180,80,255', .28 + lv * .62);
  if (!still && state === 'speaking' && lv > .55 && t - ringAt > 330) { rings.push(0); ringAt = t; }
  if (!still && state === 'listening' && t - ringAt > 900) { rings.push(0); ringAt = t; }
  rings = rings.map(p => p + dt * .95).filter(p => p < 1);
  for (const p of rings) {
    const q = state === 'listening' ? 1 - p : p; // sound flows in while listening, out while speaking
    c.globalAlpha = Math.sin(Math.PI * p) * .55; c.strokeStyle = state === 'listening' ? '#4ee9ff' : '#a98bff'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(0, 0, R * (1.05 + q * .38), 0, TAU); c.stroke();
  }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  ORBITS.forEach(o => orbit(o, R, false));

  // glass body with aurora inside
  c.save(); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.clip();
  const body = c.createRadialGradient(-R * .3, -R * .4, R * .1, 0, 0, R);
  body.addColorStop(0, '#1b2258'); body.addColorStop(.6, '#0b0d2c'); body.addColorStop(1, '#05061a');
  c.fillStyle = body; c.fillRect(-R, -R, R * 2, R * 2);
  c.globalCompositeOperation = 'lighter';
  const drift = still ? 0 : s, cols = 56, cw = R * 2 / cols;
  for (const [img, ph, low] of CURTAINS) for (let i = 0; i < cols; i++) {
    const u = i / cols * TAU, wob = Math.sin(u * 1.1 + drift * .7 + ph) * .16 + Math.sin(u * 2.3 - drift * .5 + ph) * .07;
    const h = R * (.75 + .3 * Math.sin(u * 1.7 + ph + drift * .4) + lv * .75), y = R * (low + wob) + lv * R * .1;
    c.globalAlpha = (.3 + lv * .5) * (.65 + .35 * Math.sin(u * 5 + drift * 1.3 + ph));
    c.drawImage(img, -R + i * cw, y - h, cw + .6, h);
  }
  glow(-R * .55, R * .75, R * .9, '30,150,255', .35 + lv * .4); glow(R * .6, R * .7, R * .9, '210,70,255', .35 + lv * .4);
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.restore();

  // face
  const goal = state === 'thinking' ? [.35, -.5] : state === 'listening' ? [0, .05] : [Math.max(-.5, Math.min(.5, aim[0])), Math.max(-.4, Math.min(.4, aim[1]))];
  look = look.map((v, i) => v + (goal[i] - v) * Math.min(1, dt * 6));
  if (t > blinkAt + 170) blinkAt = t + 2200 + Math.random() * 2800;
  const shut = t > blinkAt ? Math.abs((t - blinkAt) / 85 - 1) : 1;
  const fx = look[0] * R * .3, fy = look[1] * R * .24 - R * .04, ew = R * .115, eh = R * (state === 'listening' ? .23 : .195) * Math.max(.08, shut);
  for (const k of [-1, 1]) {
    const x = fx + k * R * .33, y = fy;
    c.globalCompositeOperation = 'lighter'; glow(x, y, R * .36, '120,215,255', .4 + lv * .35); c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#f7fbff'; c.beginPath(); c.ellipse(x, y, ew, eh, 0, 0, TAU); c.fill();
  }
  // her smile is the WebHub W
  const mw = R * .17, mh = R * (.075 + lv * .15), my = fy + R * .3;
  c.beginPath(); c.moveTo(fx - mw, my); c.quadraticCurveTo(fx - mw * .55, my + mh * 2, fx, my + mh * .25); c.quadraticCurveTo(fx + mw * .55, my + mh * 2, fx + mw, my);
  c.lineCap = c.lineJoin = 'round'; c.strokeStyle = `rgba(120,215,255,${.18 + lv * .3})`; c.lineWidth = R * .13; c.stroke();
  c.strokeStyle = '#f7fbff'; c.lineWidth = R * .048; c.stroke();

  // chrome rim and reflections
  const rim = c.createLinearGradient(-R, -R * .6, R, R * .6);
  rim.addColorStop(0, '#4ee9ff'); rim.addColorStop(.28, '#eef2ff'); rim.addColorStop(.5, '#6385ff'); rim.addColorStop(.75, '#c07bff'); rim.addColorStop(1, '#f28bfa');
  c.strokeStyle = rim; c.lineWidth = R * .035; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = R * .05; c.beginPath(); c.arc(0, 0, R * .86, Math.PI * 1.13, Math.PI * 1.36); c.stroke();
  c.beginPath(); c.arc(0, 0, R * .86, Math.PI * 1.42, Math.PI * 1.44); c.stroke();
  ORBITS.forEach(o => orbit(o, R, true));
  c.restore();
}

/* ---------- Opening and closing ---------- */
let open = false, greeted = false, unread = 1;
function setBadge(n) { // 0 shows the plain chat bubble
  unread = n; $('badge').classList.toggle('new', n > 0); $('badge').querySelector('b').textContent = n > 9 ? '9+' : n;
  $('launch').setAttribute('aria-label', 'Chat with Boreallis' + (n ? `, ${n} new message${n > 1 ? 's' : ''}` : ''));
}
function toggle(want = !open, quiet) {
  if (want === open) return;
  open = want; $('wrap').classList.toggle('open', open);
  $('card').inert = !open; $('launch').inert = open; $('launch').setAttribute('aria-expanded', open);
  $('tease').hidden = true; if (open) setBadge(0);
  if (!open) { rec?.abort(); $('note').textContent = NOTE; if (state !== 'thinking') { hush(); setState('idle'); } $('launch').focus({preventScroll: true}); return; }
  if (matchMedia('(pointer:fine)').matches) $('msg').focus({preventScroll: true}); else $('close').focus({preventScroll: true});
  if (!greeted && !quiet) {
    greeted = true; history.push({role: 'agent', text: HELLO});
    const id = turn, el = bubble('her', HELLO);
    setTimeout(() => { if (open && id === turn) speak(HELLO, el); }, 480); // let her land first
  }
}
$('launch').onclick = $('tease').onclick = () => toggle(true);
$('close').onclick = () => toggle(false);
root.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
// stay above the phone keyboard
const vv = window.visualViewport, fit = () => { if (vv.scale > 1.01) return; $('wrap').style.setProperty('--vh', vv.height + 'px'); $('wrap').style.setProperty('--kb', Math.max(0, innerHeight - vv.height - vv.offsetTop) + 'px'); };
if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit(); }

/* ---------- Controls for your own code ---------- */
window.Boreallis = {
  setBadge,                       // setBadge(3) shows 3 new messages, setBadge(0) clears it
  open: () => toggle(true), close: () => toggle(false),
  setState,                       // 'idle' | 'listening' | 'thinking' | 'speaking'
  setLevel,                       // 0 to 1, call it as often as your voice SDK reports volume
  say(text, audio) { history.push({role: 'agent', text}); return speak(text, bubble('her', text), audio); },
  connectStream(stream) {         // live voice (WebRTC): glow follows this MediaStream
    ac ||= new AudioContext(); ac.resume(); listenTo(ac.createMediaStreamSource(stream)); setState('speaking');
  },
  disconnectStream() { meter = null; setState('idle'); },
};

/* ---------- Start, keeping the chat if the page updates ---------- */
const hot = window.claude?.hot;
const start = d => {
  history = d?.history || []; greeted = history.length > 0;
  for (const m of history) bubble(m.role === 'user' ? 'me' : 'her', m.text);
  if (d?.draft) $('msg').value = d.draft;
  setBadge(d?.unread ?? (greeted ? 0 : 1));
  if (d?.open) toggle(true, true);
  frame();
};
hot?.snapshot(() => ({history, draft: $('msg').value, open, unread}));
hot?.ready ? hot.ready(start) : start(hot?.data);
})();
