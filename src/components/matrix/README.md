# `matrix`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `matrix.css`, `matrix.js`

**Used in 1 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "matrix",
  "span": 12,
  "title": "Permissions",
  "rows": [
    "Owner",
    "Admin",
    "Fulfilment",
    "Support"
  ],
  "cols": [
    "View orders",
    "Refund",
    "Edit products",
    "Manage coupons",
    "Billing"
  ],
  "values": [
    [
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      0
    ],
    [
      1,
      0,
      0,
      0,
      0
    ],
    [
      1,
      1,
      0,
      0,
      0
    ]
  ]
}
```
