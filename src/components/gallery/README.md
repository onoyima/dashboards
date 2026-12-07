# `gallery`

Tiles with gradient artwork (releases, videos, files, team).

**Fields:** items: [{ title, subtitle, meta, badge, icon, tone (0-7) }], cols

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `gallery.css`, `gallery.js`

**Used in 9 versions:** [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `dashboard-v18`)

```json
{
  "type": "gallery",
  "span": 12,
  "cols": 4,
  "title": "All videos",
  "tabs": [
    "All",
    "Surgery",
    "Lectures",
    "Uploads"
  ],
  "items": [
    {
      "title": "Cranial approach · step by step",
      "subtitle": "Dr. Amina Yusuf",
      "icon": "play",
      "tone": 0,
      "badge": "Surgery",
      "meta": "14:22"
    },
    {
      "title": "Spinal fusion planning",
      "subtitle": "Dr. Daniel Osei",
      "icon": "play",
      "tone": 1,
      "badge": "Surgery",
      "meta": "11:08"
    },
    {
      "title": "Neuro-anatomy refresher",
      "subtitle": "Mei Tanaka",
      "icon": "play",
      "tone": 2,
      "badge": "Lectures",
      "meta": "18:40"
    },
    {
      "title": "Microscope set-up checklist",
      "subtitle": "Rafael Costa",
      "icon": "play",
      "tone": 3,
      "badge": "Uploads",
      "meta": "06:15"
    },
    {
      "title": "Case review · tumour resection",
      "subtitle": "Dr. Amina Yusuf",
      "icon": "play",
      "tone": 4,
      "badge": "Surgery",
      "meta": "09:52"
    },
    {
      "title": "Ward rounds handover",
      "subtitle": "Leah Brennan",
      "icon": "play",
      "tone": 5,
      "badge": "Lectures",
      "meta": "07:30"
    },
    {
      "title": "Suturing masterclass",
      "subtitle": "Kofi Mensah",
      "icon": "play",
      "tone": 6,
      "badge": "Lectures",
      "meta": "04:44"
    },
    {
      "title": "Post-op imaging walkthrough",
      "subtitle": "Mei Tanaka",
      "icon": "play",
      "tone": 7,
      "badge": "Uploads",
      "meta": "03:20"
    }
  ]
}
```
