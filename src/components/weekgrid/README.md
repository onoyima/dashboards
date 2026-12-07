# `weekgrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `weekgrid.css`, `weekgrid.js`

**Used in 16 versions:** [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/)

## Example (from `admin-dashboard-v25`)

```json
{
  "type": "weekgrid",
  "span": 12,
  "days": [
    "Mon 7",
    "Tue 8",
    "Wed 9",
    "Thu 10",
    "Fri 11"
  ],
  "start": 9,
  "end": 17,
  "kinds": {
    "Demo": "#3b6cf6",
    "Call": "#22c55e",
    "Internal": "#a78bfa",
    "Review": "#ec4899"
  },
  "events": [
    [
      0,
      9,
      1,
      "Pipeline stand-up",
      "Internal"
    ],
    [
      0,
      11,
      1,
      "Acme Corp — pricing",
      "Call"
    ],
    [
      1,
      10,
      2,
      "Monarch Hotels demo",
      "Demo"
    ],
    [
      1,
      14,
      1,
      "Coaching · Theo",
      "Internal"
    ],
    [
      2,
      9,
      1,
      "Pinewood compliance",
      "Review"
    ],
    [
      2,
      13,
      1,
      "Bluepeak follow-up",
      "Call"
    ],
    [
      3,
      11,
      2,
      "Vexa Health pilot demo",
      "Demo"
    ],
    [
      3,
      15,
      1,
      "Forecast review",
      "Review"
    ],
    [
      4,
      10,
      1,
      "Orchid renewal call",
      "Call"
    ],
    [
      4,
      14,
      2,
      "Team retro",
      "Internal"
    ]
  ]
}
```
