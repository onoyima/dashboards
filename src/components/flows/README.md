# `flows`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `flows.css`, `flows.js`

**Used in 6 versions:** [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-dashboard](../../../versions/glassy-dashboard/)

## Example (from `admin-dashboard-v25`)

```json
{
  "type": "flows",
  "span": 8,
  "title": "Workflows",
  "subtitle": "4 running · 67 runs today",
  "cols": 2,
  "items": [
    {
      "name": "Nudge silent deals",
      "when": "A deal has no activity for 7 days",
      "then": "Remind the owner and draft a follow-up",
      "runs": 18,
      "last": "12 min ago",
      "icon": "bell"
    },
    {
      "name": "Welcome new leads",
      "when": "A lead fills in the website form",
      "then": "Send the welcome sequence",
      "runs": 31,
      "last": "3 min ago",
      "icon": "mail"
    },
    {
      "name": "Proposal heads-up",
      "when": "A proposal is opened 3+ times",
      "then": "Ping the owner in Slack",
      "runs": 9,
      "last": "1 h ago",
      "icon": "file"
    },
    {
      "name": "Chase late invoices",
      "when": "An invoice is 5 days overdue",
      "then": "Email a friendly reminder",
      "runs": 9,
      "last": "2 h ago",
      "icon": "invoice"
    },
    {
      "name": "Route billing tickets",
      "when": "A ticket is tagged Billing",
      "then": "Assign to Finance",
      "runs": 0,
      "last": "Paused",
      "on": false,
      "icon": "tag"
    }
  ]
}
```
