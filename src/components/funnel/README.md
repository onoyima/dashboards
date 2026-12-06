# `funnel`

Conversion funnel with step-to-step rates.

**Fields:** stages: [{ label, value }], format

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `funnel.css`, `funnel.js`

**Used in 6 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v62](../../../versions/dashboard-v62/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "funnel",
  "span": 4,
  "title": "Store funnel",
  "stages": [
    {
      "label": "Visitors",
      "value": 8811
    },
    {
      "label": "Product views",
      "value": 4120
    },
    {
      "label": "Added to cart",
      "value": 812
    },
    {
      "label": "Checkout",
      "value": 346
    },
    {
      "label": "Paid",
      "value": 213
    }
  ]
}
```
