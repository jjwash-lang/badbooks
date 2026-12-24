/* What the club has voted, kept from one meeting to the next. Everybody's device writes one line of its own and nothing else, so two people can never
   overwrite each other. The lines live in the club's relay beside the game rooms, but these are not cleared when someone leaves. Without a
   connection a vote stays on this device and goes up the next time. */
(function (root) {
  const KEY = 'club-votes', store = { get(k) { try { return localStorage[k]; } catch { } }, set(k, v) { try { localStorage[k] = v; } catch { } } }, fns = new Set(), all = new Map();
  const isO = o => !!o && typeof o === 'object' && !Array.isArray(o), str = (s, n) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff]/g, '').replace(/\s+/g, ' ').trim().slice(0, n) : '', num = n => Number.isFinite(n) ? n : 0;
  const VID = /^[vw][a-z0-9]{12,24}$/, fresh = c => c + Array.from(crypto.getRandomValues(new Uint8Array(16)), b => (b % 36).toString(36)).join(''); let id = store.get('club-id'); if (!VID.test(id || '')) { id = fresh('v'); store.set('club-id', id); }
  // Anything read from outside is checked before it is believed.
  function tidy(o) { if (!isO(o)) return null; const v = {}, say = {}, add = [], sh = {}; for (const k in isO(o.v) ? o.v : {}) if (/^[\w.-]{1,40}$/.test(k) && /^(up|mid|down|y|n|1|)$/.test(o.v[k])) v[k] = o.v[k]; for (const k in isO(o.say) ? o.say : {}) if (/^[\w.-]{1,40}$/.test(k)) say[k] = str(o.say[k], 48); for (const a of Array.isArray(o.add) ? o.add.slice(0, 6) : []) if (isO(a) && /^x[a-z0-9]{4,16}$/.test(a.id) && str(a.t, 60)) add.push({ id: a.id, t: str(a.t, 60), b: /^[\w-]{1,24}$/.test(a.b) ? a.b : '' }); for (const k in isO(o.sh) ? o.sh : {}) if (/^[\w.-]{1,40}$/.test(k)) { const n = Math.floor(num(o.sh[k])); sh[k] = n > 0 && n < 1e6 ? n : 0; } return { p: VID.test(o.p) ? o.p : '', n: str(o.n, 12), a: root.Me.ok(o.a) ? o.a : 0, v, say, add, sh, up: num(o.up), ...(isO(o.crown) && /^(lifeboat|fictionary|grow)$/.test(o.crown.g) && num(o.crown.t) ? { crown: { g: o.crown.g, t: num(o.crown.t) } } : {}) }; }
  let mine = null; try { mine = tidy(JSON.parse(store.get(KEY))); } catch { } mine ||= { p: '', n: '', a: 0, v: {}, say: {}, add: [], sh: {}, up: 0 }; all.set(id, mine);
  let won, ref = null, late = 0, soon = 0; const tell = () => { if (!soon) soon = setTimeout(() => { soon = 0; fns.forEach(f => f()); }, 30); }, size = o => Object.keys(o.v).length + o.add.length + Object.keys(o.sh).length + (o.crown ? 1 : 0);
  const send = () => { clearTimeout(late); late = setTimeout(() => ref?.(JSON.stringify(mine)), 150); };
  let month = '', up = false, off = Date.now(); const old = k => month && k.includes('.') && !k.startsWith(month + '.');
  // Each write starts from everything this person has said on any of their devices, so the newest line is always the whole of it.
  function put(f) { const w = voters().find(v => v.me); if (w) { mine.v = { ...w.v }; mine.say = { ...w.say }; } f(mine); for (const o of [mine.v, mine.say, mine.sh]) for (const k in o) if (old(k)) delete o[k]; if (month) mine.add = mine.add.filter(a => a.b === month); mine.n = root.Me.name || mine.n; mine.a = root.Me.a; mine.up = Math.max(Date.now(), mine.up + 1); store.set(KEY, JSON.stringify(mine)); send(); tell(); }
  // the votes' own four letters, made from the club's, so they never meet the game rooms
  const room = c => [...c].map((x, i) => String.fromCharCode(65 + (x.charCodeAt(0) - 65 + 7 + i * 5) % 26)).join('');
  async function open() {
    if (root.Relay?.kind !== 'website') return null; const here = await root.Relay.open(); if (!here) return null; const db = root.firebase.app().database(), at = 'rooms/' + room(root.Relay.club) + '/peers';
    const read = s => { let o; try { o = tidy(JSON.parse(s.val().j)); } catch { return; } if (!o) return; if (s.key === id) { if (o.up <= mine.up) return; mine = o; store.set(KEY, JSON.stringify(mine)); } all.set(s.key, s.key === id ? mine : o); tell(); };
    const list = db.ref(at); list.on('child_added', read); list.on('child_changed', read); list.on('child_removed', s => { if (s.key !== id && all.delete(s.key)) tell(); }); here.onConnection?.(f => { up = f; if (!f) { off = Date.now(); setTimeout(tell, 10200); } tell(); }); setTimeout(() => root.Keep.who(), 2500); ref = j => db.ref(at + '/' + id).set({ j }).catch(() => { }); if (mine.up && size(mine)) setTimeout(send, 1500); return here;
  }
  // One line for each person. Somebody on a phone and a laptop who has said so (p points at their first device) counts once, and the later one stands.
  // A p that starts with w is a person who split off again; nobody else follows them there.
  const whose = k => { const s = [k]; for (;;) { const n = all.get(s.at(-1))?.p; if (!n || n === s.at(-1)) return s.at(-1); if (n[0] === 'w') return s[1] ? s.at(-1) : n; if (s.includes(n)) return s.slice(s.indexOf(n)).sort()[0]; s.push(n); } };
  function voters() { const by = new Map(), me = whose(id); for (const [k, o] of all) { if (!o.n) continue; const q = whose(k); let p = by.get(q); if (!p) by.set(q, p = { p: q, id: k, me: q === me, n: '', a: 0, up: -1, v: {}, say: {} }); const newer = o.up > p.up; p.v = newer ? { ...p.v, ...o.v } : { ...o.v, ...p.v }; p.say = newer ? { ...p.say, ...o.say } : { ...o.say, ...p.say }; if (newer) { p.n = o.n; p.a = o.a; p.up = o.up; } } return [...by.values()]; }
  const not = () => { try { const l = JSON.parse(store.get('club-not')); return Array.isArray(l) ? l : []; } catch { return []; } };
  const count = k => { let m = 0; for (const o of all.values()) m = Math.max(m, o.sh[k] || 0); return m; };
  root.Keep = {
    id, open, voters, on(f) { fns.add(f); }, get mine() { return mine; }, linked: () => !!ref && up, lost: () => !up && Date.now() - off > 10000, for(b) { month = b; }, get person() { return whose(id); }, get me() { return voters().find(v => v.me) || { v: {}, say: {} }; },
    // the same name on another device: the page asks whether it is the same person
    twin(room = []) { const n = root.Me.name.toLowerCase(), no = not(), me = whose(id); return n ? [...voters(), ...room].find(v => VID.test(v.p) && whose(v.p) !== me && v.n.toLowerCase() === n && !no.includes(v.p)) || null : null; }, not(p) { store.set('club-not', JSON.stringify([...not(), p].slice(-20))); },
    here() { put(() => { }); }, get joined() { const me = whose(id); return VID.test(mine.p) && mine.p[0] !== 'w' || [...all.keys()].some(k => k !== id && whose(k) === me); }, split() { const p = whose(id); put(m => { m.p = fresh('w'); m.v = {}; m.say = {}; }); root.Keep.not(p); }, // a new person from here on
    join(p) { const t = voters().find(v => v.p === p); if (!t) { put(m => { m.p = p; }); return; } const newer = t.up > mine.up; put(m => { m.p = p; m.v = newer ? { ...m.v, ...t.v } : { ...t.v, ...m.v }; m.say = newer ? { ...m.say, ...t.say } : { ...t.say, ...m.say }; }); },
    vote(k, v) { put(m => { m.v[k] = v ?? ''; }); }, say(k, t) { put(m => { m.say[k] = str(t, 48); }); }, who() { if (mine.up && (mine.n !== root.Me.name || mine.a !== root.Me.a)) put(() => { }); },
    // whoever won last, in any of the games, wears the crown on the island until somebody else wins
    crown(g, people, game) { if (!(people > 1) || won === game) return; won = game; Promise.resolve(ref || open()).catch(() => { }).then(() => put(m => { m.crown = { g, t: Date.now() }; })); },
    holder() { let h = null; const now = Date.now(); for (const o of all.values()) if (o.n && o.crown && o.crown.t < now + 6e5 && o.crown.t > now - 60 * 864e5 && (!h || o.crown.t > h.t)) h = { n: o.n, a: o.a, ...o.crown }; return h; },
    shown: k => count(k) % 2 === 1, show(k, on) { if ((count(k) % 2 === 1) !== on) put(m => { m.sh[k] = count(k) + 1; }); },
    added(b = month) { const l = [], seen = new Set(); for (const o of all.values()) for (const a of o.add) { if (a.b !== b) continue; const q = a.t.toLowerCase(); if (!seen.has(q)) { seen.add(q); l.push({ ...a, by: o.n, mine: o === mine }); } } return l.sort((a, b) => a.id < b.id ? -1 : 1).slice(0, 12); },
    add(t) { t = str(t, 60); if (!t || mine.add.filter(a => a.b === month).length >= 3) return null; const a = { id: 'x' + Date.now().toString(36), t, b: month }; put(m => { m.add.push(a); m.v[month + '.next.' + a.id] = '1'; }); return a; }, drop(i) { put(m => { m.add = m.add.filter(a => a.id !== i); m.v[month + '.next.' + i] = ''; }); },
  };
  setTimeout(() => { if (!up) tell(); }, 10200); root.Me?.on?.(() => { store.set('club-not', '[]'); root.Keep.who(); });
})(window);
