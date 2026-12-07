# `monthgrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `monthgrid.css`, `monthgrid.js`

**Used in 16 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v62](../../../versions/dashboard-v62/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "monthgrid",
  "span": 8,
  "month": "2026-12",
  "today": "2026-12-06",
  "kinds": {
    "Sale": "#6b5cf5",
    "Payout": "#8b7dff",
    "Launch": "#14b8a6"
  },
  "events": [
    {
      "date": "2026-12-06",
      "time": "9a",
      "title": "Payout · 14 sellers",
      "kind": "Payout"
    },
    {
      "date": "2026-12-11",
      "time": "12a",
      "title": "Winter sale",
      "kind": "Sale"
    },
    {
      "date": "2026-12-15",
      "time": "10a",
      "title": "Orbit Smartwatch 2",
      "kind": "Launch"
    },
    {
      "date": "2026-12-20",
      "time": "9a",
      "title": "Payout",
      "kind": "Payout"
    },
    {
      "date": "2026-12-26",
      "time": "12a",
      "title": "Boxing Day sale",
      "kind": "Sale"
    }
  ]
}
```
