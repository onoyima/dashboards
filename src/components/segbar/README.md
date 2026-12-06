# `segbar`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `segbar.css`, `segbar.js`

**Used in 3 versions:** [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v60`)

```json
{
  "type": "segbar",
  "span": 12,
  "title": "Stage share",
  "items": [
    {
      "label": "New lead",
      "value": 20
    },
    {
      "label": "Qualified",
      "value": 16
    },
    {
      "label": "Proposal",
      "value": 23
    },
    {
      "label": "Negotiation",
      "value": 42
    }
  ],
  "max": 100,
  "caption": "27 open deals",
  "format": "percent"
}
```
