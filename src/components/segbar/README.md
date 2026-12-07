# `segbar`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `segbar.css`, `segbar.js`

**Used in 21 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "segbar",
  "span": 4,
  "title": "Revenue · today",
  "subtitle": "$12.4k across 3 channels",
  "items": [
    {
      "label": "Online store",
      "value": 7200
    },
    {
      "label": "Marketplace",
      "value": 3600
    },
    {
      "label": "Wholesale",
      "value": 1600
    }
  ],
  "max": 12400,
  "format": "currency",
  "usedLabel": "today"
}
```
