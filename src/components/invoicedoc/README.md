# `invoicedoc`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `invoicedoc.css`, `invoicedoc.js`

**Used in 1 versions:** [dashboard-v40](../../../versions/dashboard-v40/)

## Example (from `dashboard-v40`)

```json
{
  "type": "invoicedoc",
  "span": 5,
  "number": "INV-2207",
  "status": "Overdue",
  "from": {
    "name": "TechDSolution",
    "sub": "billing@techdsolution.com"
  },
  "to": {
    "name": "Lumen Retail",
    "sub": "accounts@lumenretail.com"
  },
  "issued": "Nov 18, 2026",
  "due": "Dec 2, 2026",
  "items": [
    {
      "label": "CRM seats · 40 users",
      "qty": 40,
      "price": 480
    },
    {
      "label": "Onboarding & training",
      "qty": 1,
      "price": 4600
    }
  ],
  "tax": 5
}
```
