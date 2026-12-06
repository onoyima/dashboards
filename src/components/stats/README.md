# `stats`

A strip of small stat blocks inside one card.

**Fields:** items: [{ label, value, format, delta, invert, icon }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `stats.css`, `stats.js`

**Used in 11 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "stats",
  "span": 12,
  "items": [
    {
      "label": "New",
      "value": 48,
      "icon": "plus"
    },
    {
      "label": "Processing",
      "value": 23,
      "icon": "clock"
    },
    {
      "label": "Shipped",
      "value": 112,
      "icon": "truck"
    },
    {
      "label": "Refunds",
      "value": 3,
      "icon": "undo"
    }
  ]
}
```
