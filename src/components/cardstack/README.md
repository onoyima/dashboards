# `cardstack`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `cardstack.css`, `cardstack.js`

**Used in 9 versions:** [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [dashboard-v1](../../../versions/dashboard-v1/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/)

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
