# `gallery`

Tiles with gradient artwork (releases, videos, files, team).

**Fields:** items: [{ title, subtitle, meta, badge, icon, tone (0-7) }], cols

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `gallery.css`, `gallery.js`

**Used in 9 versions:** [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v2`)

```json
{
  "type": "gallery",
  "span": 12,
  "title": "Team",
  "cols": 4,
  "items": [
    {
      "title": "Maya Okafor",
      "subtitle": "$14.2k earned",
      "icon": "user",
      "tone": 0
    },
    {
      "title": "Leo Brandt",
      "subtitle": "$12.9k earned",
      "icon": "user",
      "tone": 2
    },
    {
      "title": "Priya Raman",
      "subtitle": "$11.3k earned",
      "icon": "user",
      "tone": 4
    },
    {
      "title": "Tomás Ruiz",
      "subtitle": "$9.8k earned",
      "icon": "user",
      "tone": 6
    }
  ]
}
```
