# `daystrip`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `daystrip.css`, `daystrip.js`

**Used in 3 versions:** [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/)

## Example (from `dashboard-v29`)

```json
{
  "type": "daystrip",
  "span": 4,
  "title": "Today",
  "today": "2026-12-07",
  "note": "3 meetings",
  "items": [
    {
      "time": "10:00",
      "title": "Zenith Retail · final terms",
      "place": "Google Meet",
      "next": true
    },
    {
      "time": "13:30",
      "title": "Pipeline review",
      "place": "Room 2"
    },
    {
      "time": "16:00",
      "title": "Bloom & Co demo",
      "place": "Zoom"
    }
  ]
}
```
