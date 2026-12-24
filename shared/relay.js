/* Who else is here. Inside Claude the page uses Claude's own room. On an ordinary website it uses the club's free Firebase
   relay instead, dressed up as the same three functions, so no game needs to know which one it has.
   On the website everyone with the same four-letter club code in the link meets in the same place: …/fictionary/?club=BOOK */
(function () {
  const conf = window.CLUB_RELAY, GAME = document.documentElement.dataset.game || 'game';
  if (window.claude?.use) { window.Relay = { kind: 'claude', open: () => window.claude.use('room') }; return; }
  if (!conf?.databaseURL) { window.Relay = { kind: 'none', open: async () => null }; return; }
  const ok = c => /^[A-Z]{4}$/.test(c || ''), code = () => { const q = (new URLSearchParams(location.search).get('club') || '').toUpperCase(); if (ok(q)) { try { sessionStorage.club = q; } catch { } return q; } try { if (ok(sessionStorage.club)) return sessionStorage.club; } catch { } return conf.club || null; };
  const script = src => new Promise((y, n) => { const s = document.createElement('script'); s.src = src; s.onload = y; s.onerror = () => n(Error('blocked')); document.head.append(s); });
  let opening;
  async function open() {
    const club = code(); if (!club) return null; const v = conf.sdk || 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
    if (!window.firebase) { await script(v + 'app-compat.js'); await script(v + 'database-compat.js'); }
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(conf), db = app.database(), all = db.ref('rooms/' + club + '/peers'), mine = all.push(), me = mine.key;
    const peers = new Map(), fns = new Set(), ups = new Set(); let p = {}, up = false, wait, last = 0;
    const room = { peers: () => list(), presence, onConnection(f) { ups.add(f); queueMicrotask(() => f(up)); return () => ups.delete(f); }, onPeers(f) { fns.add(f); queueMicrotask(fire); return () => fns.delete(f); }, up: false, connected: () => up };
    const list = () => [...peers].map(([peer, presence]) => ({ peer, isMe: peer === me, sameTab: peer === me, kind: 'viewer', presence })), fire = () => { const e = { peers: list() }; fns.forEach(f => { try { f(e); } catch (x) { console.error(x); } }); };
    // Everybody's page writes only its own line. The relay clears the line when the page goes away.
    const write = () => { clearTimeout(wait); wait = 0; last = Date.now(); if (up) mine.set({ j: JSON.stringify({ G: GAME, ...p }) }).catch(() => { }); };
    const read = s => { let v; try { v = JSON.parse(s.val().j); } catch { return; } if (!v || typeof v !== 'object' || GAME !== '*' && v.G !== GAME) return; if (s.key !== me) { peers.set(s.key, v); fire(); } };
    all.on('child_added', read); all.on('child_changed', read); all.on('child_removed', s => { if (peers.delete(s.key)) fire(); });
    await new Promise(y => { const t = setTimeout(y, 9000); db.ref('.info/connected').on('value', s => { up = !!s.val(); ups.forEach(f => f(up)); if (up) { clearTimeout(t); mine.onDisconnect().remove().then(write, write); y(); } room.up = up; }); });
    if (!up) { all.off(); db.ref('.info/connected').off(); throw Error('no connection'); }
    addEventListener('pagehide', () => { mine.remove().catch(() => { }); }); addEventListener('pageshow', e => { if (e.persisted) write(); });
    return room;
    function presence(q) { for (const k in q) q[k] == null ? delete p[k] : p[k] = q[k]; peers.set(me, JSON.parse(JSON.stringify(p))); fire(); if (!wait) wait = setTimeout(write, Math.max(0, 120 - (Date.now() - last))); return Promise.resolve(); }
  }
  window.Relay = { kind: 'website', get club() { return code(); }, open: () => opening ||= open().catch(e => { opening = null; throw e; }) };
})();
