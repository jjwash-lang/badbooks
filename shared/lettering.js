(function (root) {
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
  /* --- old type, made of pixels: a real serif face drawn very small with hard edges --- */
  const typeCache = new Map(), scale = cv(1, 1).getContext('2d'), widthOf = (t, s) => { scale.font = `700 ${s}px "Playfair Display",Georgia,serif`; return scale.measureText(t).width; }; // the width tells whether the real face is there yet
  // The letters are drawn on one sheet that is kept, looked at once, and written down as squares in one go
  let sheet = null, pen = null; const plain = new Map(), rgb = q => { let v = plain.get(q); if (v === undefined) { scale.fillStyle = '#000'; scale.fillStyle = q; const s = scale.fillStyle, n = /^#[0-9a-f]{6}$/i.test(s) ? parseInt(s.slice(1), 16) : -1; plain.set(q, v = n < 0 ? null : (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0); } return v; };
  function type(text, size, color, under, cut) {
    const wide = widthOf(text, size), id = [text, size, color, under, cut, wide].join('|'); if (typeCache.has(id)) return typeCache.get(id);
    const w = Math.ceil(wide) + 6, h = Math.ceil(size * 1.32); if (!sheet || sheet.width < w || sheet.height < h) { sheet = cv(Math.max(w, sheet?.width || 512), Math.max(h, sheet?.height || 64)); pen = sheet.getContext('2d', { willReadFrequently: true }); } else pen.clearRect(0, 0, sheet.width, sheet.height);
    pen.font = `700 ${size}px "Playfair Display",Georgia,serif`; pen.fillText(text, 2, Math.round(size * .98)); const d = pen.getImageData(0, 0, w, h).data, lim = cut ?? (size > 24 && under == null ? 100 : 66), hit = new Uint8Array(w * h); let l = w, r = 0; for (let j = 0, i = 0; j < h; j++) for (let a = 0; a < w; a++, i++) if (d[i * 4 + 3] > lim) { hit[i] = 1; if (a < l) l = a; if (a > r) r = a; }
    const W = Math.max(1, r - l + 1), H = h + (under ? 2 : 0), t = cv(W, H), y = t.getContext('2d'), top = rgb(color), low = under ? rgb(under) : 0;
    if (top != null && low != null) { const im = y.createImageData(W, H), px = new Uint32Array(im.data.buffer); if (under) for (let j = 0; j < h; j++) for (let a = l; a <= r; a++) if (hit[j * w + a]) px[(j + 1) * W + a - l] = px[(j + 2) * W + a - l] = low; for (let j = 0; j < h; j++) for (let a = l; a <= r; a++) if (hit[j * w + a]) px[j * W + a - l] = top; y.putImageData(im, 0, 0); }
    else { if (under) { y.fillStyle = under; for (let i = 0; i < hit.length; i++) if (hit[i]) y.fillRect(i % w - l, (i / w | 0) + 1, 1, 2); } y.fillStyle = color; for (let i = 0; i < hit.length; i++) if (hit[i]) y.fillRect(i % w - l, i / w | 0, 1, 1); } // a colour one can see through
    typeCache.set(id, t); if (typeCache.size > 60) typeCache.delete(typeCache.keys().next().value); return t;
  }
  // Fit it to a width in whole device pixels, so every square stays square.
  function set(el, text, o) {
    const dpr = root.devicePixelRatio || 1, room = o.width; let size = o.size || 30, c = type(text, size, o.color, o.under, o.cut), k = Math.floor(Math.min(o.max, room / c.width) * dpr) / dpr; if (k < 1 && size > 22) { c = type(text, 22, o.color, o.under, o.cut); k = Math.floor(Math.min(o.max, room / c.width) * dpr) / dpr; } k = Math.max(k, 1 / dpr);
    if (o.ring) { const q = cv(c.width, c.height), y = q.getContext('2d'); y.drawImage(c, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = o.ring; y.fillRect(0, 0, q.width, q.height); const w = cv(c.width + 2, c.height + 2), z = w.getContext('2d'); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) z.drawImage(q, i, j); z.drawImage(c, 1, 1); c = w; } // a dark line round the letters, for busy skies
    let old = el.querySelector('canvas'); const n = cv(c.width, c.height); n.getContext('2d').drawImage(c, 0, 0); n.setAttribute('aria-hidden', 'true'); n.style.cssText = `width:${c.width * k}px;height:${c.height * k}px`; old ? old.replaceWith(n) : el.append(n); let s = el.querySelector('span.sr'); if (!s) { s = document.createElement('span'); s.className = 'sr'; el.prepend(s); } s.textContent = text;
  }

  root.Letters = { set, type };
})(window);
