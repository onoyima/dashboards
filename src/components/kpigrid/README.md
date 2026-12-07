# `kpigrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `kpigrid.css`, `kpigrid.js`

**Used in 7 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "kpigrid",
  "span": 8,
  "cols": 3,
  "items": [
    {
      "label": "Waiting to ship",
      "value": 13,
      "icon": "truck",
      "deltaLabel": "oldest 2 days ago"
    },
    {
      "label": "New customers · 30d",
      "value": 93,
      "icon": "users",
      "delta": 13.4
    },
    {
      "label": "Subscription MRR",
      "value": 7063,
      "icon": "refresh",
      "format": "currency",
      "delta": 3.2,
      "highlight": true
    }
  ]
}
```
