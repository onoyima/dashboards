# `daystrip`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `daystrip.css`, `daystrip.js`

**Used in 6 versions:** [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/)

## Example (from `dashboard-v18`)

```json
{
  "type": "daystrip",
  "span": 4,
  "title": "December 2026",
  "today": "2026-12-07",
  "note": "4 on the schedule",
  "items": [
    {
      "time": "12:45",
      "title": "Breakthrough Brainstorm",
      "place": "Call · 4 people",
      "next": true
    },
    {
      "time": "14:30",
      "title": "Design Sync",
      "place": "Room B"
    },
    {
      "time": "16:00",
      "title": "Team Retro",
      "place": "Call"
    },
    {
      "time": "17:15",
      "title": "Client Onboarding",
      "place": "Call"
    }
  ]
}
```
