# `heatmap`

Grid heatmap (habits, activity by hour).

**Fields:** rows[], cols[], values[][], legend: [low, high]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `heatmap.css`, `heatmap.js`

**Used in 21 versions:** [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/)

## Example (from `admin-dashboard-v7`)

```json
{
  "type": "heatmap",
  "span": 6,
  "title": "When people buy",
  "cols": [
    "6a",
    "9a",
    "12p",
    "3p",
    "6p",
    "9p"
  ],
  "rows": [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun"
  ],
  "values": [
    [
      1,
      4,
      6,
      5,
      4,
      2
    ],
    [
      1,
      5,
      7,
      6,
      5,
      2
    ],
    [
      2,
      4,
      8,
      6,
      4,
      3
    ],
    [
      1,
      5,
      7,
      5,
      6,
      3
    ],
    [
      2,
      3,
      6,
      5,
      7,
      5
    ],
    [
      1,
      2,
      4,
      5,
      6,
      6
    ],
    [
      0,
      2,
      3,
      4,
      5,
      4
    ]
  ],
  "legend": [
    "Fewer",
    "More"
  ]
}
```
