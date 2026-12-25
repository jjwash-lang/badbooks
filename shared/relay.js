/* Who else is here. Inside Claude the page uses Claude's own room. On an ordinary website it uses the club's free Firebase
   relay instead, dressed up as the same three functions, so no game needs to know which one it has.
   On the website everyone with the same four-letter club code in the link meets in the same place: …/fictionary/?club=BOOK */
(function () {
  // Friends' clocks can be minutes apart. The relay's server tells every page how far off its own is, so whatever is compared between devices uses Relay.now().
  let skew = 0; const now = () => Date.now() + skew; try { skew = +sessionStorage['club-skew'] || 0; } catch { } // what the page before was told, until the relay says it again
  const conf = window.CLUB_RELAY, GAME = document.documentElement.dataset.game || 'game';
  if (window.claude?.use) { window.Relay = { kind: 'claude', now, open: () => window.claude.use('room') }; return; }
  if (!conf?.databaseURL) { window.Relay = { kind: 'none', now, open: async () => null }; return; }
  const ok = c => /^[A-Z]{4}$/.test(c || ''), code = () => { const q = (new URLSearchParams(location.search).get('club') || '').toUpperCase(); if (ok(q)) { try { sessionStorage.club = q; } catch { } return q; } try { if (ok(sessionStorage.club)) return sessionStorage.club; } catch { } return conf.club || null; };
  const script = src => new Promise((y, n) => { const s = document.createElement('script'); s.src = src; s.onload = y; s.onerror = () => n(Error('blocked')); document.head.append(s); });
  /* Each page's line says which build of the site it comes from. A tab that was left open since before an update must never take a newer table away from
     its host, and has to be told to reload; and the others are told whose tab that is. */
  const BUILD = +window.CLUB_BUILD || 0, newer = new Set(), older = new Set(); let bar = null, barT = 0;
  function sign(text, go, ms) { if (!document.body) return; bar?.remove(); clearTimeout(barT); bar = document.createElement('div'); bar.id = 'build'; bar.setAttribute('role', 'status'); bar.style.cssText = 'position:fixed;z-index:70;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);display:flex;align-items:center;gap:14px;width:max-content;max-width:calc(100% - 24px);padding:9px 12px 12px 18px;background:#1a1740;color:#fff3d6;font:22.5px/1.05 "Jersey 15","Trebuchet MS",sans-serif;box-shadow:0 0 0 3px #0f0c24,0 0 0 6px #ffd257'; const s = document.createElement('span'); s.textContent = text; s.style.textWrap = 'balance'; bar.append(s); if (go) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Reload'; b.style.cssText = 'cursor:var(--c-paw,pointer);flex:none;min-height:44px;padding:5px 14px 8px;border:0;font:inherit;color:#fff3d6;background:#8f2a30;box-shadow:inset 0 -4px 0 #5f1820,inset 0 3px 0 #b9484a'; b.onclick = () => location.reload(); bar.append(b); } document.body.append(bar); if (ms) barT = setTimeout(() => { bar?.remove(); bar = null; }, ms); }
  function builds(key, v) { if (!BUILD) return; const V = Number.isInteger(v.V) && v.V > 2e11 && v.V < 21e11 ? v.V : 0, here = GAME === '*' || v.G === GAME; if (V > BUILD) { if (!newer.size) sign('There is a newer version of this page.', true); newer.add(key); } else if (V < BUILD && here && !newer.size) { const n = [v.n, Array.isArray(v.me) ? v.me[0] : v.me, v.nm].find(x => typeof x === 'string' && x.trim()); if (n && !older.has(n)) { older.add(n); sign(n.slice(0, 14) + '\u2019s page is from before an update. Ask them to reload it.', false, 14000); } } }
  let opening;
  async function open() {
    const club = code(); if (!club) return null; const v = conf.sdk || 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
    if (!window.firebase) await script(v + 'app-compat.js'); if (!window.firebase.database) await script(v + 'database-compat.js'); /* one of the two may have failed the time before */
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(conf), db = app.database(), all = db.ref('rooms/' + club + '/peers'), mine = all.push(), me = mine.key;
    const peers = new Map(), fns = new Set(), ups = new Set(); let p = {}, up = false, wait, last = 0, heard = Date.now(), asked = 0, left = false; const back = db.ref('.info/serverTimeOffset'), said = () => { asked = 0; heard = Date.now(); tell(); };
    // A dead connection looks alive for a while. Something written that nobody has answered for five seconds means we are cut off, and the games hold still until it is back.
    const on = () => up && !(asked && Date.now() - asked > 5000), tell = () => { const v = on(); if (v !== told) { told = room.up = v; ups.forEach(f => f(v)); } }; let told = null;
    const room = { peers: () => list(), presence, onConnection(f) { ups.add(f); queueMicrotask(() => f(on())); return () => ups.delete(f); }, onPeers(f) { fns.add(f); queueMicrotask(fire); return () => fns.delete(f); }, up: false, connected: on, now, heard: () => heard };
    // heard(): when the server last said anything at all, on this device's clock. Somebody who has been quiet since before then is away; if nobody has said anything, the trouble is on this side.
    const list = () => [...peers].map(([peer, presence]) => ({ peer, isMe: peer === me, sameTab: peer === me, kind: 'viewer', presence })), fire = () => { const e = { peers: list() }; fns.forEach(f => { try { f(e); } catch (x) { console.error(x); } }); };
    // Everybody's page writes only its own line. The relay clears the line when the page goes away. It can notice that a phone has changed networks long after the
    // phone is back, and then clears the line that is in use again: so a page that sees its own line go writes it once more.
    const write = () => { clearTimeout(wait); wait = 0; last = Date.now(); if (up && !left) { asked ||= last; mine.set({ j: JSON.stringify({ G: GAME, ...(BUILD ? { V: BUILD } : {}), ...p }) }).then(said, said); } };
    const read = s => { if (s.key !== me) said(); /* my own line comes back from my own page, not from the server */ let v; try { v = JSON.parse(s.val().j); } catch { return; } if (!v || typeof v !== 'object') return; if (s.key !== me) builds(s.key, v); if (GAME !== '*' && v.G !== GAME) return; if (s.key !== me) { peers.set(s.key, v); fire(); } };
    all.on('child_added', read); all.on('child_changed', read); all.on('child_removed', s => { if (s.key === me) return write(); newer.delete(s.key); said(); if (peers.delete(s.key)) fire(); }); back.on('value', s => { const v = s.val(); if (Number.isFinite(v)) { skew = Math.round(v); try { sessionStorage['club-skew'] = skew; } catch { } } });
    await new Promise(y => { const t = setTimeout(y, 9000); db.ref('.info/connected').on('value', s => { up = !!s.val(); up ? said() : tell(); if (up) { clearTimeout(t); mine.onDisconnect().remove().then(write, write); y(); } }); });
    if (!up) { all.off(); back.off(); db.ref('.info/connected').off(); throw Error('no connection'); }
    addEventListener('pagehide', () => { left = true; mine.remove().catch(() => { }); }); addEventListener('pageshow', e => { if (e.persisted) { left = false; write(); } });
    // A phone that walks out of the wifi can hold on to a dead connection for minutes without knowing. Whatever is written is answered within moments, so if there is no answer, connect again.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) write(); }); setInterval(tell, 1000); setInterval(() => { if (up && asked && !document.hidden && Date.now() - asked > 10000) { asked = 0; db.goOffline(); db.goOnline(); } }, 2000);
    return room;
    function presence(q) { for (const k in q) q[k] == null ? delete p[k] : p[k] = q[k]; peers.set(me, JSON.parse(JSON.stringify(p))); fire(); if (!wait) wait = setTimeout(write, Math.max(0, 120 - (Date.now() - last))); return Promise.resolve(); }
  }
  window.Relay = { kind: 'website', now, get old() { return newer.size > 0; }, /* this very page is the old one */ get club() { return code(); }, open: () => opening ||= open().catch(e => { opening = null; throw e; }) };
})();
