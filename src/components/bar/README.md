# `bar`

Grouped or stacked bar chart with per-bar tooltips.

**Fields:** labels[], series: [{ name, data[] }], stacked, highlight (bar index), format, height

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `bar.js` (styles come from `src/styles/charts.css`)

**Used in 33 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "bar",
  "span": 8,
  "title": "Revenue by channel",
  "labels": [
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  "series": [
    {
      "name": "Online store",
      "data": [
        42000,
        46000,
        51000,
        49000,
        58000,
        64000
      ]
    },
    {
      "name": "Marketplace",
      "data": [
        21000,
        24000,
        22000,
        27000,
        29000,
        33000
      ]
    },
    {
      "name": "Retail",
      "data": [
        12000,
        11000,
        13000,
        14000,
        16000,
        21000
      ]
    }
  ],
  "stacked": true,
  "format": "currency"
}
```
