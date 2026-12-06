# `segbar`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `segbar.css`, `segbar.js`

**Used in 1 versions:** [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v64`)

```json
{
  "type": "segbar",
  "span": 4,
  "title": "Monthly Spending Limit",
  "subtitle": "25% used · Adjust",
  "format": "currency",
  "max": 5500,
  "items": [
    {
      "label": "Shopping",
      "value": 520
    },
    {
      "label": "Travel",
      "value": 360
    },
    {
      "label": "Bills",
      "value": 300
    },
    {
      "label": "Transfers",
      "value": 220
    }
  ]
}
```
