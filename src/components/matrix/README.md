# `matrix`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `matrix.css`, `matrix.js`

**Used in 2 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "matrix",
  "span": 8,
  "title": "Permissions",
  "rows": [
    "Owner",
    "Admin",
    "Editor",
    "Support"
  ],
  "cols": [
    "View users",
    "Delete users",
    "View orders",
    "Fulfil & ship",
    "Issue refunds",
    "Export data"
  ],
  "values": [
    [
      1,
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
      1,
      1
    ],
    [
      1,
      0,
      1,
      0,
      0,
      0
    ],
    [
      1,
      0,
      1,
      0,
      1,
      0
    ]
  ]
}
```
