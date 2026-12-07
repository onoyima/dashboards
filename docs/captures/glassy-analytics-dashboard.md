# glassy-analytics-dashboard — wine-glass gaming launcher (single page)

**Domain:** game library / launcher (popular games, new games, play-time stats, downloads). Despite the name it's a gaming hub. Single page in the source: rail icons don't change the view.

## Look
- Body #0c0b10; panes deep wine glass gradient 135deg rgba(62,33,43,.88)→rgba(38,20,27,.94), radius 26, shadow 0 16px 36px rgba(0,0,0,.4), 0.67px rim white .09. Rail 68px rgba(45,26,33,.85). Accent crimson #d63c46 (tint .12). Font Plus Jakarta Sans. Big cover-art cards (source uses real game art → we use our own gradient/illustrated stand-ins).

## Nav
Rail: Home, Games Library, Rewards & Pass, Messages, Discover, Store, Activity Feed; header Cart, Direct Messages, Squad Party; search "Search games, squads, friends…".

## Home (only view)
- "Good evening, <name>".
- 🔥 Popular hero: featured game card with blurb, reviewer avatars "+53 Reviews"; 3 smaller popular tiles (title + edition/genre).
- New Games (See More): 3 cards (one with description).
- Your Statistic: play-hours chart (3 values like 2,340h / 5,420h / 4,580h) with arrow link.
- Last Downloads (See More): current download (publisher, title, genre, time left, MB of GB progress).

## Build plan
Skin "wine-glass". Use fictional game titles (e.g. "Ember Rift", "Paper Kites 2", "Skyline Dash", "Dust & Iron") and our own cover gradients — no real game names or art. Give every rail item a real page from the same data: Library grid with filters, Rewards & Pass tiers (reuse rewards from glassy-v2), Messages/DMs, Discover, Store with cart, Activity feed, Squad party (friends online).
