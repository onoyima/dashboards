# `agenda`

Timeline of the day with coloured blocks and attendees.

**Fields:** items: [{ time, title, subtitle, people[] }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `agenda.css`, `agenda.js`

**Used in 31 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v7](../../../versions/dashboard-v7/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "agenda",
  "span": 4,
  "title": "Stand-up",
  "items": [
    {
      "time": "09:00",
      "title": "Stand-up",
      "subtitle": "Daily sync · 15 min"
    },
    {
      "time": "10:30",
      "title": "Discovery call",
      "subtitle": "Verde Logistics",
      "people": [
        "Hana Sato",
        "Amara Diallo"
      ]
    },
    {
      "time": "13:00",
      "title": "Lunch & learn",
      "subtitle": "Pricing strategy"
    }
  ]
}
```
