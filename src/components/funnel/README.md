# `funnel`

Conversion funnel with step-to-step rates.

**Fields:** stages: [{ label, value }], format

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `funnel.css`, `funnel.js`

**Used in 5 versions:** [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v62](../../../versions/dashboard-v62/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `dashboard-v40`)

```json
{
  "type": "funnel",
  "span": 6,
  "title": "Conversion funnel",
  "stages": [
    {
      "label": "Visitors",
      "value": 18400
    },
    {
      "label": "Leads",
      "value": 2310
    },
    {
      "label": "Qualified",
      "value": 840
    },
    {
      "label": "Proposals",
      "value": 310
    },
    {
      "label": "Won",
      "value": 118
    }
  ]
}
```
