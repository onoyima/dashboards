# `monthgrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `monthgrid.css`, `monthgrid.js`

**Used in 3 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [dashboard-v62](../../../versions/dashboard-v62/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "monthgrid",
  "span": 9,
  "month": "2026-12",
  "today": "2026-12-06",
  "kinds": {
    "Campaign": "#2f5cf5",
    "Launch": "#e8590c",
    "Email": "#14b8a6",
    "Shipment": "#7048e8",
    "Deadline": "#e5484d"
  },
  "events": [
    {
      "date": "2026-12-06",
      "time": "9a",
      "title": "Ship 13 orders",
      "kind": "Shipment"
    },
    {
      "date": "2026-12-08",
      "time": "10a",
      "title": "Holiday email",
      "kind": "Email"
    },
    {
      "date": "2026-12-10",
      "time": "9a",
      "title": "Gift guide live",
      "kind": "Campaign"
    },
    {
      "date": "2026-12-12",
      "time": "12p",
      "title": "Gift box launch",
      "kind": "Launch"
    },
    {
      "date": "2026-12-15",
      "time": "5p",
      "title": "Last wholesale order",
      "kind": "Deadline"
    },
    {
      "date": "2026-12-18",
      "time": "9a",
      "title": "Free gift wrap",
      "kind": "Campaign"
    },
    {
      "date": "2026-12-20",
      "time": "10a",
      "title": "Espresso cups launch",
      "kind": "Launch"
    },
    {
      "date": "2026-12-21",
      "time": "5p",
      "title": "Last shipping day",
      "kind": "Deadline"
    },
    {
      "date": "2026-12-24",
      "time": "9a",
      "title": "Store closes early",
      "kind": "Deadline"
    },
    {
      "date": "2026-12-31",
      "time": "12a",
      "title": "NEWYEAR15 starts",
      "kind": "Campaign"
    }
  ]
}
```
