# `heatmap`

Grid heatmap (habits, activity by hour).

**Fields:** rows[], cols[], values[][], legend: [low, high]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `heatmap.css`, `heatmap.js`

**Used in 27 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "heatmap",
  "span": 12,
  "title": "Activity by hour",
  "rows": [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun"
  ],
  "cols": [
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18"
  ],
  "values": [
    [
      14,
      22,
      26,
      32,
      30,
      27,
      20,
      11,
      14,
      8,
      9
    ],
    [
      21,
      26,
      26,
      32,
      28,
      24,
      19,
      13,
      9,
      11,
      10
    ],
    [
      14,
      21,
      30,
      26,
      27,
      26,
      20,
      14,
      8,
      7,
      5
    ],
    [
      20,
      26,
      30,
      24,
      28,
      24,
      18,
      12,
      9,
      6,
      12
    ],
    [
      14,
      23,
      24,
      28,
      25,
      22,
      16,
      16,
      14,
      11,
      6
    ],
    [
      8,
      12,
      12,
      14,
      11,
      11,
      5,
      4,
      6,
      5,
      4
    ],
    [
      4,
      7,
      14,
      15,
      13,
      6,
      7,
      11,
      6,
      9,
      7
    ]
  ],
  "legend": [
    "Fewer",
    "More"
  ]
}
```
