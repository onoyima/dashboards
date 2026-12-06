# `balance`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `balance.css`, `balance.js`

**Used in 1 versions:** [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v64`)

```json
{
  "type": "balance",
  "span": 4,
  "rowSpan": 1,
  "label": "Total Balance",
  "value": 689372,
  "currency": "USD",
  "flag": "🇺🇸",
  "delta": 5,
  "actions": [
    {
      "label": "Transfer",
      "icon": "transfer"
    },
    {
      "label": "Request",
      "icon": "transfer"
    }
  ],
  "wallets": {
    "title": "Wallets",
    "subtitle": "Total 6 wallets",
    "items": [
      {
        "code": "USD",
        "flag": "🇺🇸",
        "value": "$22,678.00",
        "limit": "Limit is $10k a month",
        "status": "Active"
      },
      {
        "code": "EUR",
        "flag": "🇪🇺",
        "value": "€18,345.00",
        "limit": "Limit is €8k a month",
        "status": "Active"
      },
      {
        "code": "GBP",
        "flag": "🇬🇧",
        "value": "£15,000.00",
        "limit": "Limit is £7.5k a month",
        "status": "Inactive"
      },
      {
        "code": "JPY",
        "flag": "🇯🇵",
        "value": "¥125,000",
        "limit": "Limit is ¥1.2m a month",
        "status": "Active"
      },
      {
        "code": "NGN",
        "flag": "🇳🇬",
        "value": "₦4,820,000",
        "limit": "Limit is ₦3m a month",
        "status": "Active"
      }
    ]
  }
}
```
