# `calendar`

Month grid with event dots and an upcoming list.

**Fields:** month (YYYY-MM), today (YYYY-MM-DD), events: [{ date, title, time }], upcoming (count)

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `calendar.css`, `calendar.js`

**Used in 14 versions:** [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v7](../../../versions/dashboard-v7/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/)

## Example (from `dashboard-v17`)

```json
{
  "type": "calendar",
  "span": 8,
  "month": "2026-12",
  "today": "2026-12-07",
  "events": [
    {
      "date": "2026-12-07",
      "time": "10:00",
      "title": "Landing design meeting"
    },
    {
      "date": "2026-12-09",
      "time": "14:00",
      "title": "Interview"
    },
    {
      "date": "2026-12-11",
      "time": "09:30",
      "title": "Client kickoff"
    },
    {
      "date": "2026-12-14",
      "time": "10:00",
      "title": "Team meeting"
    },
    {
      "date": "2026-12-17",
      "time": "09:00",
      "title": "Meeting with new client"
    },
    {
      "date": "2026-12-20",
      "time": "15:00",
      "title": "Board meeting"
    }
  ],
  "upcoming": 4
}
```
