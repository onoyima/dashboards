# `daystrip`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `daystrip.css`, `daystrip.js`

**Used in 4 versions:** [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/)

## Example (from `dashboard-v26`)

```json
{
  "type": "daystrip",
  "span": 4,
  "title": "December 2026",
  "today": "2026-12-07",
  "note": "3 events",
  "items": [
    {
      "time": "09:30",
      "title": "Pipeline stand-up",
      "place": "Room 2"
    },
    {
      "time": "11:00",
      "title": "Discovery call · Lumen Labs",
      "place": "Zoom",
      "next": true
    },
    {
      "time": "16:00",
      "title": "Board meeting",
      "place": "4th floor"
    }
  ]
}
```
