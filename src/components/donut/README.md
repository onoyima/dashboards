# `donut`

Donut chart with centre total and value/percent legend.

**Fields:** items: [{ label, value }], center: { label, value }, format, size, thickness, legend: "bottom"

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `donut.css`, `donut.js`

**Used in 30 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "donut",
  "span": 4,
  "title": "Revenue by region",
  "items": [
    {
      "label": "North America",
      "value": 48
    },
    {
      "label": "Europe",
      "value": 31
    },
    {
      "label": "Asia Pacific",
      "value": 15
    },
    {
      "label": "Other",
      "value": 6
    }
  ],
  "format": "percent",
  "center": {
    "label": "Share",
    "value": 100
  }
}
```
