# glassy-dashboard-v57 — dark-glass designer studio (v3 domain, glass skin)

**Domain:** product designer's workspace (same family as dashboard-v3: profile, projects, invoices, files, team) rebuilt as dark glass with many pages.

## Look
- Body near-black #1c1a19 under a full-bleed wallpaper (source uses an image; we use our own wallpapers). Font Poppins.
- Glass panels: rgba(44,43,47,.36) / rgba(12,12,14,.6–.72) with white rims rgba(255,255,255,.07–.24), radius 30, no shadow, heavy blur (34px). White text.
- Accents: coral rgba(255,112,112,.9), sky rgba(118,180,255,.82); user-selectable accent.
- Sidebar 156px transparent; "All pages" launcher; Mail badge 3; avatar RS.

## Nav
Home, Projects (My Profile, default), Calendar, Invoices, Settings, Mail, Messages, Schedule, Downloads, Saved, Locations, Favorites. Project-card toolbar: Switch project group, New project, Sort, Favorites only, More options; Open messages.

## Pages
- **My Profile (default):** Pending + month pickers; profile card (Time Slots, Meetings 3); Ongoing Projects ×3 (date, name, stage, progress %, avatar stack, days left); Detailed Information; Calendar month (31 days); Inbox ×3.
- **Home:** "Good morning, <name>"; Week/Month/Year + Export; KPIs Active Projects 12 (+2), Revenue $48.2k (+12.4%), Hours Logged 164h (−3.1%), Tasks Done 86% (+6%); Productivity bar chart focused hours Mon–Sun (+8.2%); Today agenda (4 timed items with avatars); Recent activity (View all, 5); Team (4 online, 5 people); Goals Q1 rings (Design quality 82, On-time 68, Client happiness 94).
- **Invoices:** All/Paid/Pending/Overdue + New invoice; KPIs Total billed/Paid/Pending/Overdue; table Invoice (no + issue date), Client (avatar, email), Due, Amount, Status; invoice preview panel (From/Bill to, line items, subtotal, tax 8%, total; PDF, Print, Send receipt).
- **Settings:** sections Appearance / Profile / Notifications / Security / Plan & billing; Appearance has Glass blur slider, Glass tint, Wallpaper dim, Animation speed, Interface size auto-fit/zoom, Accent colour swatches, Wallpaper upload, Reduce motion; Reset appearance.
- **Mail:** Compose; folders Inbox 2/Starred/Sent/Drafts/Archive/Trash; labels Clients/Team/Billing; list + reading pane + Send reply.
- **Messages:** New chat; All/Unread; 6 chats with unread badges; conversation with bubbles; suggested quick replies; profile + shared files panel (Email, Share).
- **Schedule:** month grid March with events per day, Today, New event, Detailed/Compact; selected-day panel; Upcoming meetings (3).
- **Downloads:** filters All/Docs/Images/Videos/Zips + Upload; storage 168/256 GB with type breakdown; In progress (2 with % and speed); Recent files (7).
- **Saved:** All/Articles/Designs/Links + Add link; 8 bookmark cards (type, title, blurb, source · date).
- **Locations:** Add office; "Global team" route map from HQ; 7 office tabs with local times; selected office detail (local time, address, Directions, Copy, team here).
- **Favorites:** favorite projects, favorite people (star to unfavorite), shortcuts to pages.

## Build plan
Skin "obsidian-glass" (dark glass, white rims, coral/sky accents) with Settings exposing glass blur/tint sliders (map onto our Customize panel). Reuse v3 seed data + extra pages.
