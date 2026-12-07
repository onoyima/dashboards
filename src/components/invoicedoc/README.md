# `invoicedoc`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `invoicedoc.css`, `invoicedoc.js`

**Used in 6 versions:** [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v40](../../../versions/dashboard-v40/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/)

## Example (from `dashboard-v14`)

```json
{
  "type": "invoicedoc",
  "span": 5,
  "number": "INV-1042",
  "status": "Pending",
  "from": {
    "name": "TechDSolution",
    "sub": "billing@techdsolution.com"
  },
  "to": {
    "name": "Halden Studio",
    "sub": "accounts@haldenstudio.com"
  },
  "issued": "Dec 6, 2026",
  "due": "Dec 20, 2026",
  "items": [
    {
      "label": "Brand identity system",
      "qty": 1,
      "price": 5200
    },
    {
      "label": "Web design · 6 pages",
      "qty": 6,
      "price": 400
    },
    {
      "label": "Hosting setup",
      "qty": 1,
      "price": 438
    }
  ],
  "tax": 5
}
```
