# `stats`

A strip of small stat blocks inside one card.

**Fields:** items: [{ label, value, format, delta, invert, icon }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `stats.css`, `stats.js`

**Used in 10 versions:** [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/)

## Example (from `admin-dashboard-v5`)

```json
{
  "type": "stats",
  "span": 4,
  "title": "Reports",
  "items": [
    {
      "label": "Clients",
      "value": 32,
      "delta": 6
    },
    {
      "label": "Retainers",
      "value": 18,
      "delta": 12
    },
    {
      "label": "Churn",
      "value": 1,
      "delta": -50,
      "invert": true
    },
    {
      "label": "MRR",
      "value": 64200,
      "format": "currency",
      "delta": 8
    }
  ]
}
```
