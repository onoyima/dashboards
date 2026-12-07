# `daystrip`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `daystrip.css`, `daystrip.js`

**Used in 8 versions:** [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/)

## Example (from `ai-admin-dashboard`)

```json
{
  "type": "daystrip",
  "span": 8,
  "title": "What’s on today?",
  "today": "2026-12-07",
  "note": "5 events",
  "items": [
    {
      "time": "09:00",
      "title": "Viewing · Canal House",
      "place": "With Lucas Meyer"
    },
    {
      "time": "11:30",
      "title": "Owner meeting",
      "place": "Harbour Loft · video call",
      "next": true
    },
    {
      "time": "13:00",
      "title": "Boiler service",
      "place": "Palm Court · HeatFix"
    },
    {
      "time": "15:30",
      "title": "Viewing · Old Town Suites",
      "place": "With Sara Novak"
    },
    {
      "time": "17:00",
      "title": "Deep clean",
      "place": "Birch Studios · CleanCo"
    }
  ]
}
```
