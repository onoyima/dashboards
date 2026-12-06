# `cardstack`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `cardstack.css`, `cardstack.js`

**Used in 1 versions:** [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v64`)

```json
{
  "type": "cardstack",
  "span": 4,
  "title": "My Cards",
  "action": "+ Add new",
  "items": [
    {
      "last4": "6782",
      "expiry": "09/29",
      "cvv": "611",
      "network": "MC",
      "status": "Active"
    },
    {
      "last4": "4410",
      "expiry": "02/28",
      "cvv": "208",
      "network": "VISA",
      "status": "Active"
    },
    {
      "last4": "9031",
      "expiry": "11/27",
      "network": "VISA",
      "status": "Frozen"
    }
  ]
}
```
