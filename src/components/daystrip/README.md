# `daystrip`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `daystrip.css`, `daystrip.js`

**Used in 1 versions:** [dashboard-v63](../../../versions/dashboard-v63/)

## Example (from `dashboard-v63`)

```json
{
  "type": "daystrip",
  "span": 4,
  "today": "2026-12-06",
  "note": "3 events",
  "items": [
    {
      "time": "14:00",
      "title": "Design sync with Lumen",
      "place": "Zoom",
      "next": true
    },
    {
      "time": "15:30",
      "title": "Client call · Globex",
      "place": "Zoom"
    },
    {
      "time": "17:15",
      "title": "Weekly team retro",
      "place": "Lounge"
    }
  ]
}
```
