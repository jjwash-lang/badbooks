// Games written for Claude ask window.claude for a room. On the website this hands them the club's relay instead.
// A first connection can take longer than the relay waits (a phone that was locked while the page loaded): keep trying, and tell the page meanwhile (club-offline).
if (!window.claude) window.claude = { use: async n => { if (n !== 'room' || !window.Relay) return null; for (;;) { const r = await Relay.open().catch(() => null); if (r || Relay.kind !== 'website') return r; dispatchEvent(new Event('club-offline')); await new Promise(y => setTimeout(y, 8000)); } } };
