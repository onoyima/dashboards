# `actions`

Grid of quick-action buttons.

**Fields:** items: [{ label, icon, toast? }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `actions.css`, `actions.js`

**Used in 6 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v63](../../../versions/dashboard-v63/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "actions",
  "span": 5,
  "title": "Quick actions",
  "variant": "tiles",
  "cols": 2,
  "items": [
    {
      "label": "Ship orders",
      "subtitle": "13 waiting",
      "icon": "truck"
    },
    {
      "label": "Add a product",
      "subtitle": "Catalogue 23/40",
      "icon": "plus"
    },
    {
      "label": "Create a coupon",
      "subtitle": "4 running",
      "icon": "tag"
    },
    {
      "label": "Check reviews",
      "subtitle": "7 waiting",
      "icon": "star"
    },
    {
      "label": "Answer tickets",
      "subtitle": "6 open",
      "icon": "message"
    },
    {
      "label": "Plan the week",
      "subtitle": "3 events",
      "icon": "calendar"
    }
  ]
}
```
