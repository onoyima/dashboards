# `kpigrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `kpigrid.css`, `kpigrid.js`

**Used in 1 versions:** [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v64`)

```json
{
  "type": "kpigrid",
  "span": 4,
  "items": [
    {
      "label": "Total Earnings",
      "value": 950,
      "format": "currency",
      "delta": 7,
      "icon": "card",
      "highlight": true
    },
    {
      "label": "Total Spending",
      "value": 700,
      "format": "currency",
      "delta": -5,
      "icon": "bag",
      "tone": 1
    },
    {
      "label": "Total Income",
      "value": 1050,
      "format": "currency",
      "delta": 8,
      "icon": "wallet",
      "tone": 2
    },
    {
      "label": "Total Revenue",
      "value": 850,
      "format": "currency",
      "delta": 4,
      "icon": "coins",
      "tone": 3
    }
  ]
}
```
