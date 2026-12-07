# `rings`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `rings.css`, `rings.js`

**Used in 22 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "rings",
  "span": 4,
  "title": "This week",
  "tabs": [
    "Weekly",
    "Monthly"
  ],
  "items": [
    {
      "label": "Orders",
      "value": 18,
      "delta": 18
    },
    {
      "label": "Visitors",
      "value": 42,
      "delta": 42
    },
    {
      "label": "Conversion",
      "value": 9,
      "delta": 9
    }
  ]
}
```
