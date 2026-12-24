(function (root) {
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
  /* --- old type, made of pixels: a real serif face drawn very small with hard edges --- */
  const typeCache = new Map(), scale = cv(1, 1).getContext('2d'), widthOf = (t, s) => { scale.font = `700 ${s}px "Playfair Display",Georgia,serif`; return scale.measureText(t).width; }; // the width tells whether the real face is there yet
  function type(text, size, color, under, cut) {
    const id = [text, size, color, under, cut, widthOf(text, size)].join('|'); if (typeCache.has(id)) return typeCache.get(id);
    const f = `700 ${size}px "Playfair Display",Georgia,serif`, m = cv(1, 1).getContext('2d'); m.font = f; const w = Math.ceil(m.measureText(text).width) + 6, h = Math.ceil(size * 1.32), a = cv(w, h), x = a.getContext('2d', { willReadFrequently: true });
    x.font = f; x.fillText(text, 2, Math.round(size * .98)); const d = x.getImageData(0, 0, w, h), hit = new Uint8Array(w * h); for (let i = 0; i < hit.length; i++) hit[i] = d.data[i * 4 + 3] > (cut ?? (size > 24 && under == null ? 100 : 66)) ? 1 : 0;
    const out = cv(w, h + (under ? 2 : 0)), y = out.getContext('2d'); if (under) { y.fillStyle = under; for (let i = 0; i < hit.length; i++) if (hit[i]) y.fillRect(i % w, (i / w | 0) + 1, 1, 2); } y.fillStyle = color; for (let i = 0; i < hit.length; i++) if (hit[i]) y.fillRect(i % w, i / w | 0, 1, 1);
    let l = w, r = 0; for (let i = 0; i < hit.length; i++) if (hit[i]) { l = Math.min(l, i % w); r = Math.max(r, i % w); } const t = cv(r - l + 1, out.height); t.getContext('2d').drawImage(out, -l, 0); typeCache.set(id, t); if (typeCache.size > 60) typeCache.delete(typeCache.keys().next().value); return t;
  }
  // Fit it to a width in whole device pixels, so every square stays square.
  function set(el, text, o) {
    const dpr = root.devicePixelRatio || 1, room = o.width; let size = o.size || 30, c = type(text, size, o.color, o.under, o.cut), k = Math.floor(Math.min(o.max, room / c.width) * dpr) / dpr; if (k < 1 && size > 22) { c = type(text, 22, o.color, o.under, o.cut); k = Math.floor(Math.min(o.max, room / c.width) * dpr) / dpr; } k = Math.max(k, 1 / dpr);
    if (o.ring) { const q = cv(c.width, c.height), y = q.getContext('2d'); y.drawImage(c, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = o.ring; y.fillRect(0, 0, q.width, q.height); const w = cv(c.width + 2, c.height + 2), z = w.getContext('2d'); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) z.drawImage(q, i, j); z.drawImage(c, 1, 1); c = w; } // a dark line round the letters, for busy skies
    let old = el.querySelector('canvas'); const n = cv(c.width, c.height); n.getContext('2d').drawImage(c, 0, 0); n.setAttribute('aria-hidden', 'true'); n.style.cssText = `width:${c.width * k}px;height:${c.height * k}px`; old ? old.replaceWith(n) : el.append(n); let s = el.querySelector('span.sr'); if (!s) { s = document.createElement('span'); s.className = 'sr'; el.prepend(s); } s.textContent = text;
  }

  root.Letters = { set, type };
})(window);
