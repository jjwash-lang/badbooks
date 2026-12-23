// Games written for Claude ask window.claude for a room. On the website this hands them the club's relay instead.
if (!window.claude) window.claude = { use: async n => n === 'room' && window.Relay ? Relay.open().catch(() => null) : null };
