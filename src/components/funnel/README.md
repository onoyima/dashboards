# `funnel`

Conversion funnel with step-to-step rates.

**Fields:** stages: [{ label, value }], format

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `funnel.css`, `funnel.js`

**Used in 2 versions:** [dashboard-v55](../../../versions/dashboard-v55/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/)

## Example (from `dashboard-v55`)

```json
{
  "type": "funnel",
  "span": 4,
  "title": "Conversion",
  "stages": [
    {
      "label": "Visitors",
      "value": 48200
    },
    {
      "label": "Sign-ups",
      "value": 9800
    },
    {
      "label": "Trials",
      "value": 3100
    },
    {
      "label": "Paid",
      "value": 940
    }
  ]
}
```
