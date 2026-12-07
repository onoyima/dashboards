# `funnel`

Conversion funnel with step-to-step rates.

**Fields:** stages: [{ label, value }], format

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `funnel.css`, `funnel.js`

**Used in 8 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v62](../../../versions/dashboard-v62/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "funnel",
  "span": 6,
  "title": "Conversion funnel",
  "stages": [
    {
      "label": "Visits",
      "value": 32400
    },
    {
      "label": "Product views",
      "value": 14800
    },
    {
      "label": "Add to cart",
      "value": 3100
    },
    {
      "label": "Purchased",
      "value": 1430
    }
  ]
}
```
