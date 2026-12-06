# `segbar`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `segbar.css`, `segbar.js`

**Used in 2 versions:** [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v62`)

```json
{
  "type": "segbar",
  "span": 12,
  "title": "Where the portfolio stands",
  "subtitle": "Tap a status to filter the table · 1,520 homes",
  "max": 1520,
  "format": "number",
  "items": [
    {
      "label": "For sale",
      "value": 230
    },
    {
      "label": "For rent",
      "value": 218
    },
    {
      "label": "Sold",
      "value": 219
    },
    {
      "label": "Rented",
      "value": 653
    },
    {
      "label": "Off market",
      "value": 200
    }
  ]
}
```
