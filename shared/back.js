// A quiet way back to the island from each game's front page.
(function () {
  const home = document.getElementById('home') || document.getElementById('s-join'), a = document.createElement('a'), s = document.createElement('style');
  s.textContent = '.ngg{position:fixed;left:8px;top:4px;z-index:5;display:flex;align-items:center;gap:8px;min-height:40px;padding:4px 10px;color:#fff3d6;font:22.5px/1 "Jersey 15","Trebuchet MS",sans-serif;text-decoration:none;text-shadow:0 2px 0 #1a1230,2px 0 0 #1a1230,-2px 0 0 #1a1230,0 -2px 0 #1a1230}.ngg::before{content:"";width:9px;height:15px;background:linear-gradient(#fff3d6,#fff3d6) 6px 0/3px 3px,linear-gradient(#fff3d6,#fff3d6) 3px 3px/3px 3px,linear-gradient(#fff3d6,#fff3d6) 0 6px/3px 3px,linear-gradient(#fff3d6,#fff3d6) 3px 9px/3px 3px,linear-gradient(#fff3d6,#fff3d6) 6px 12px/3px 3px;background-repeat:no-repeat;filter:drop-shadow(0 2px 0 #1a1230)}.ngg:hover{color:#ffd257}.ngg:focus-visible{outline:3px solid #ffd257}.ngg[hidden]{display:none}';
  a.className = 'ngg'; a.href = '../'; a.textContent = document.body.dataset.back || 'The island'; document.head.append(s); document.body.append(a); if (!home) return;
  if (window.Me && !Me.known) setTimeout(() => { if (!home.hidden) Me.card({ first: true }); }, 1200); // came straight here from an invitation, so the island hasn't asked yet
  const f = () => a.hidden = home.hidden; new MutationObserver(f).observe(home, { attributes: true, attributeFilter: ['hidden'] }); f();
})();
