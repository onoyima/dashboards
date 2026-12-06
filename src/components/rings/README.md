# `rings`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `rings.css`, `rings.js`

**Used in 1 versions:** [dashboard-v63](../../../versions/dashboard-v63/)

## Example (from `dashboard-v63`)

```json
{
  "type": "rings",
  "span": 4,
  "title": "Studio health",
  "subtitle": "From your tasks, invoices and hours",
  "mono": true,
  "items": [
    {
      "label": "On time",
      "value": 95,
      "delta": -5
    },
    {
      "label": "Collected",
      "value": 82,
      "delta": 0
    },
    {
      "label": "Utilised",
      "value": 58,
      "delta": 0
    }
  ]
}
```
