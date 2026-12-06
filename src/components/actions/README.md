# `actions`

Grid of quick-action buttons.

**Fields:** items: [{ label, icon, toast? }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `actions.css`, `actions.js`

**Used in 5 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v63](../../../versions/dashboard-v63/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "actions",
  "span": 4,
  "title": "Quick actions",
  "items": [
    {
      "label": "Add product",
      "icon": "plus"
    },
    {
      "label": "Discount",
      "icon": "tag"
    },
    {
      "label": "Ship",
      "icon": "truck"
    },
    {
      "label": "Refund",
      "icon": "undo"
    }
  ]
}
```
