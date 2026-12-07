# `kpigrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `kpigrid.css`, `kpigrid.js`

**Used in 15 versions:** [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/)

## Example (from `admin-dashboard-v2`)

```json
{
  "type": "kpigrid",
  "span": 12,
  "cols": 4,
  "items": [
    {
      "label": "Active people",
      "value": "11",
      "highlight": false
    },
    {
      "label": "Waiting for review",
      "value": "6",
      "highlight": false
    },
    {
      "label": "Open deals",
      "value": "49 · $4.9M",
      "highlight": false
    },
    {
      "label": "Commission this month",
      "value": 42500,
      "format": "currency",
      "delta": 5,
      "highlight": true
    },
    {
      "label": "New leads · 7d",
      "value": 109,
      "format": null,
      "delta": 22,
      "highlight": false
    },
    {
      "label": "Lead conversion",
      "value": "2.9%",
      "highlight": false
    },
    {
      "label": "Open support",
      "value": "4",
      "highlight": false
    },
    {
      "label": "System uptime",
      "value": "99.96%",
      "highlight": false
    }
  ]
}
```
