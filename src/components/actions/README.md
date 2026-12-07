# `actions`

Grid of quick-action buttons.

**Fields:** items: [{ label, icon, toast? }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `actions.css`, `actions.js`

**Used in 12 versions:** [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/)

## Example (from `admin-dashboard-v2`)

```json
{
  "type": "actions",
  "span": 4,
  "title": "Quick actions",
  "cols": 2,
  "items": [
    {
      "label": "Review listings",
      "subtitle": "6 waiting",
      "icon": "listing"
    },
    {
      "label": "Pay agents",
      "subtitle": "$8.4K due",
      "icon": "wallet"
    },
    {
      "label": "New announcement",
      "subtitle": "1 scheduled",
      "icon": "send"
    },
    {
      "label": "Answer support",
      "subtitle": "4 open",
      "icon": "help"
    },
    {
      "label": "Download a report",
      "subtitle": "6 ready",
      "icon": "download"
    },
    {
      "label": "Back up now",
      "subtitle": "Last 2 h ago",
      "icon": "refresh"
    }
  ]
}
```
