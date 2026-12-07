# `checklist`

Tickable task list; updates the “x of y done” subtitle.

**Fields:** items: [{ title, done, tag, due }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `checklist.css`, `checklist.js`

**Used in 21 versions:** [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v2`)

```json
{
  "type": "checklist",
  "span": 12,
  "title": "Tasks",
  "subtitle": "7 open · 1 overdue",
  "tabs": [
    "Open",
    "Overdue",
    "Mine",
    "Done",
    "All"
  ],
  "items": [
    {
      "title": "Renew contract · Podil office lease",
      "tag": "Overdue"
    },
    {
      "title": "Approve 6 listings in review",
      "tag": "High"
    },
    {
      "title": "Pay Taras for the Obolon flat",
      "tag": "High"
    },
    {
      "title": "Fix the HomeBoard API key",
      "tag": "Medium"
    },
    {
      "title": "Onboard Yuri (intern)",
      "tag": "Medium"
    },
    {
      "title": "Publish December announcement",
      "tag": "Low"
    },
    {
      "title": "Back up client documents",
      "tag": "Low"
    }
  ]
}
```
