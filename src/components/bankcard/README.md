# `bankcard`

Payment card visual with balance and action buttons.

**Fields:** label, balance, last4, holder, expiry, network, actions: [{ label, icon }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `bankcard.css`, `bankcard.js`

**Used in 3 versions:** [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/)

## Example (from `dashboard-v12`)

```json
{
  "type": "bankcard",
  "span": 4,
  "label": "Main card",
  "balance": 6240.18,
  "last4": "3318",
  "holder": "CLINTON BONIFACE",
  "expiry": "08/29",
  "network": "VISA",
  "actions": [
    {
      "label": "Pay",
      "icon": "send"
    },
    {
      "label": "Top up",
      "icon": "plus"
    },
    {
      "label": "Freeze",
      "icon": "lock"
    }
  ]
}
```
