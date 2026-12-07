# `bankcard`

Payment card visual with balance and action buttons.

**Fields:** label, balance, last4, holder, expiry, network, actions: [{ label, icon }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `bankcard.css`, `bankcard.js`

**Used in 2 versions:** [dashboard-v12](../../../versions/dashboard-v12/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/)

## Example (from `dashboard-v12`)

```json
{
  "type": "bankcard",
  "span": 4,
  "label": "Payment goal",
  "balance": 78989.09,
  "last4": "4092",
  "holder": "Clinton Boniface",
  "expiry": "11/29",
  "network": "VISA",
  "actions": [
    {
      "label": "Send",
      "icon": "up"
    },
    {
      "label": "Receive",
      "icon": "down"
    }
  ]
}
```
