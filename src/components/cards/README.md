# `cards`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `cards.css`, `cards.js`

**Used in 3 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "cards",
  "span": 8,
  "title": "Plans",
  "cols": 3,
  "items": [
    {
      "title": "Brew Box",
      "text": "$24 / month · 1 kg coffee every month",
      "tag": "96 subscribers",
      "actions": [
        "Edit"
      ]
    },
    {
      "title": "Home Ritual",
      "text": "$48 / month · coffee, candle and a ceramic",
      "tag": "51 subscribers",
      "actions": [
        "Edit"
      ]
    },
    {
      "title": "Studio Collector",
      "text": "$89 / month · limited ceramics",
      "tag": "15 subscribers",
      "actions": [
        "Edit"
      ]
    }
  ]
}
```
