# `checklist`

Tickable task list; updates the “x of y done” subtitle.

**Fields:** items: [{ title, done, tag, due }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `checklist.css`, `checklist.js`

**Used in 21 versions:** [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v25`)

```json
{
  "type": "checklist",
  "span": 8,
  "title": "Today",
  "subtitle": "2 of 6 done",
  "tabs": [
    "Open",
    "Today",
    "Done"
  ],
  "items": [
    {
      "title": "Approve Bluepeak discount",
      "due": "10:00",
      "tag": "Deal"
    },
    {
      "title": "Send Acme final pricing",
      "due": "11:30",
      "tag": "Deal",
      "done": true
    },
    {
      "title": "Prep Monarch demo deck",
      "due": "13:00",
      "tag": "Demo"
    },
    {
      "title": "Chase INV-2040",
      "due": "15:00",
      "tag": "Billing"
    },
    {
      "title": "Review forecast with Dana",
      "due": "16:00",
      "tag": "Internal",
      "done": true
    },
    {
      "title": "Reply to Vexa notes",
      "due": "17:00",
      "tag": "Follow-up"
    }
  ]
}
```
