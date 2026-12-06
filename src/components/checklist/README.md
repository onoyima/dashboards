# `checklist`

Tickable task list; updates the “x of y done” subtitle.

**Fields:** items: [{ title, done, tag, due }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `checklist.css`, `checklist.js`

**Used in 19 versions:** [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v60](../../../versions/dashboard-v60/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v25`)

```json
{
  "type": "checklist",
  "span": 7,
  "title": "My tasks",
  "subtitle": "2 of 6 done",
  "items": [
    {
      "title": "Send proposal to Northpeak Media",
      "done": false,
      "tag": "Sales",
      "due": "Today"
    },
    {
      "title": "Prepare Q1 forecast",
      "done": true,
      "tag": "Finance",
      "due": "Done"
    },
    {
      "title": "Follow up with Noah Fischer",
      "done": false,
      "tag": "Sales",
      "due": "Tomorrow"
    },
    {
      "title": "Review onboarding flow",
      "done": false,
      "tag": "Product",
      "due": "Fri"
    },
    {
      "title": "Update pricing page copy",
      "done": true,
      "tag": "Marketing",
      "due": "Done"
    },
    {
      "title": "Book venue for offsite",
      "done": false,
      "tag": "Ops",
      "due": "Next wk"
    }
  ]
}
```
