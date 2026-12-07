# `projector`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `projector.css`, `projector.js`

**Used in 1 versions:** [dashboard-v21](../../../versions/dashboard-v21/)

## Example (from `dashboard-v21`)

```json
{
  "type": "projector",
  "span": 12,
  "title": "Projection",
  "start": 12000,
  "monthly": 800,
  "rate": 7,
  "years": 15,
  "fromYear": 2026,
  "presets": [
    {
      "label": "Conservative",
      "rate": 4,
      "monthly": 600
    },
    {
      "label": "Balanced",
      "rate": 7,
      "monthly": 800
    },
    {
      "label": "Aggressive",
      "rate": 10,
      "monthly": 1000
    }
  ],
  "milestones": [
    100000,
    250000,
    500000,
    1000000
  ]
}
```
