# `cardstack`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `cardstack.css`, `cardstack.js`

**Used in 2 versions:** [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `ai-admin-dashboard`)

```json
{
  "type": "cardstack",
  "span": 4,
  "title": "Cards in wallet",
  "action": "Add new card",
  "items": [
    {
      "last4": "4821",
      "expiry": "08/29",
      "network": "VISA",
      "status": "Active"
    },
    {
      "last4": "1102",
      "expiry": "03/28",
      "network": "MC",
      "status": "Active"
    },
    {
      "last4": "7730",
      "expiry": "11/27",
      "network": "VISA",
      "status": "Frozen"
    }
  ]
}
```
