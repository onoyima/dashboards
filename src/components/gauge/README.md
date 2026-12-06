# `gauge`

Semicircle gauge; optional analog ticks and needle.

**Fields:** value, max (default 100), format, caption, ticks, needle, items: [{ label, value, format }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `gauge.css`, `gauge.js`

**Used in 10 versions:** [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v7](../../../versions/dashboard-v7/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v25`)

```json
{
  "type": "gauge",
  "span": 4,
  "title": "Quota",
  "value": 84,
  "max": 100,
  "format": "percent",
  "caption": "$210k of $250k",
  "items": [
    {
      "label": "Days left",
      "value": 24
    },
    {
      "label": "Deals",
      "value": 11
    }
  ]
}
```
