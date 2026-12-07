# `bankcard`

Payment card visual with balance and action buttons.

**Fields:** label, balance, last4, holder, expiry, network, actions: [{ label, icon }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `bankcard.css`, `bankcard.js`

**Used in 3 versions:** [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v12](../../../versions/dashboard-v12/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/)

## Example (from `dashboard-v11`)

```json
{
  "type": "bankcard",
  "span": 4,
  "label": "Exclusive card · total balance",
  "balance": 678993.98,
  "last4": "2210",
  "holder": "Clinton Boniface",
  "expiry": "08/30",
  "network": "VISA",
  "actions": [
    {
      "label": "Transfer",
      "icon": "send"
    },
    {
      "label": "Receive",
      "icon": "down"
    },
    {
      "label": "Bill",
      "icon": "invoice"
    },
    {
      "label": "Top up",
      "icon": "plus"
    }
  ],
  "rowSpan": 2
}
```
