# `balance`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `balance.css`, `balance.js`

**Used in 2 versions:** [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v40`)

```json
{
  "type": "balance",
  "span": 4,
  "label": "Pipeline Value",
  "value": 445747.87,
  "currency": "USD",
  "flag": "🇺🇸",
  "delta": 8,
  "actions": [
    {
      "label": "New Deal",
      "icon": "plus"
    },
    {
      "label": "Add Lead",
      "icon": "user"
    }
  ],
  "wallets": {
    "title": "Pipelines",
    "subtitle": "6 pipelines · 27 open deals",
    "items": [
      {
        "code": "Inbound",
        "flag": "◎",
        "value": "$148,200",
        "limit": "6 deals · target $180k",
        "status": "Active"
      },
      {
        "code": "Enterprise",
        "flag": "◎",
        "value": "$121,400",
        "limit": "3 deals · target $150k",
        "status": "Active"
      },
      {
        "code": "Partners",
        "flag": "◎",
        "value": "$64,800",
        "limit": "4 deals · target $90k",
        "status": "Active"
      },
      {
        "code": "Renewals",
        "flag": "◎",
        "value": "$52,300",
        "limit": "5 deals · target $60k",
        "status": "Paused"
      },
      {
        "code": "SMB",
        "flag": "◎",
        "value": "$38,900",
        "limit": "7 deals · target $50k",
        "status": "Active"
      },
      {
        "code": "Outbound",
        "flag": "◎",
        "value": "$20,100",
        "limit": "2 deals · target $40k",
        "status": "Paused"
      }
    ]
  }
}
```
