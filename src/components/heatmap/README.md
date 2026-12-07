# `heatmap`

Grid heatmap (habits, activity by hour).

**Fields:** rows[], cols[], values[][], legend: [low, high]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `heatmap.css`, `heatmap.js`

**Used in 22 versions:** [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/)

## Example (from `admin-dashboard-v2`)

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
      21,
      27,
      24,
      29,
      25,
      28,
      19,
      16,
      8,
      8,
      8
    ],
    [
      15,
      23,
      25,
      31,
      23,
      24,
      22,
      12,
      11,
      4,
      9
    ],
    [
      16,
      21,
      28,
      25,
      29,
      21,
      18,
      13,
      11,
      5,
      6
    ],
    [
      17,
      20,
      27,
      24,
      28,
      23,
      23,
      17,
      7,
      5,
      11
    ],
    [
      17,
      25,
      28,
      29,
      29,
      22,
      21,
      18,
      13,
      5,
      9
    ],
    [
      9,
      10,
      8,
      14,
      14,
      8,
      10,
      7,
      9,
      8,
      2
    ],
    [
      6,
      12,
      11,
      13,
      11,
      13,
      7,
      10,
      9,
      2,
      5
    ]
  ],
  "legend": [
    "Fewer",
    "More"
  ]
}
```
