# `calendar`

Month grid with event dots and an upcoming list.

**Fields:** month (YYYY-MM), today (YYYY-MM-DD), events: [{ date, title, time }], upcoming (count)

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `calendar.css`, `calendar.js`

**Used in 28 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v7](../../../versions/dashboard-v7/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "calendar",
  "span": 5,
  "title": "December",
  "today": "2026-12-07",
  "events": [
    {
      "date": "2026-12-03",
      "title": "Team sync",
      "time": "10:00"
    },
    {
      "date": "2026-12-07",
      "title": "Client demo",
      "time": "14:30"
    },
    {
      "date": "2026-12-09",
      "title": "Design review",
      "time": "11:00"
    },
    {
      "date": "2026-12-12",
      "title": "Quarterly review",
      "time": "09:00"
    },
    {
      "date": "2026-12-15",
      "title": "Launch day",
      "time": "All day"
    },
    {
      "date": "2026-12-18",
      "title": "Board meeting",
      "time": "16:00"
    },
    {
      "date": "2026-12-22",
      "title": "Holiday party",
      "time": "18:00"
    },
    {
      "date": "2026-12-28",
      "title": "Year-end close",
      "time": "12:00"
    }
  ],
  "upcoming": 4
}
```
