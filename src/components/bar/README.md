# `bar`

Grouped or stacked bar chart with per-bar tooltips.

**Fields:** labels[], series: [{ name, data[] }], stacked, highlight (bar index), format, height

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `bar.js` (styles come from `src/styles/charts.css`)

**Used in 35 versions:** [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v2`)

```json
{
  "type": "bar",
  "span": 8,
  "title": "Commission by month",
  "labels": [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  "series": [
    {
      "name": "Commission",
      "data": [
        39000,
        44000,
        44000,
        40000,
        34000,
        35000,
        40000,
        50000,
        51000,
        45000,
        42000,
        41000
      ]
    }
  ],
  "format": "currency"
}
```
