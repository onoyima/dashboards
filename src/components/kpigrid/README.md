# `kpigrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `kpigrid.css`, `kpigrid.js`

**Used in 2 versions:** [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v60`)

```json
{
  "type": "kpigrid",
  "span": 6,
  "title": "This quarter",
  "cols": 3,
  "items": [
    {
      "label": "Won",
      "value": 391000,
      "format": "compactCurrency",
      "icon": "trophy",
      "delta": 12,
      "deltaLabel": "19 deals",
      "highlight": true
    },
    {
      "label": "Open pipeline",
      "value": 262000,
      "format": "compactCurrency",
      "icon": "briefcase",
      "delta": 6,
      "deltaLabel": "27 open deals"
    },
    {
      "label": "Win rate",
      "value": 49,
      "format": "percent",
      "icon": "target",
      "delta": 3,
      "deltaLabel": "won vs closed"
    }
  ]
}
```
