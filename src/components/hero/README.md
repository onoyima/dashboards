# `hero`

Gradient banner with headline, text, inline stats and buttons.

**Fields:** eyebrow, title, text, stats: [{ label, value, format }], cta: { label }, secondary: { label }, icon

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `hero.css`, `hero.js`

**Used in 23 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v7](../../../versions/dashboard-v7/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "hero",
  "span": 8,
  "eyebrow": "4 admins online",
  "title": "Your store is having a *great week*",
  "text": "6 orders are waiting to ship and 3 support tickets need a reply.",
  "stats": [
    {
      "label": "to ship",
      "value": 6
    },
    {
      "label": "open tickets",
      "value": 3
    },
    {
      "label": "orders this week",
      "value": 118
    }
  ],
  "cta": {
    "label": "Invite admin"
  },
  "secondary": {
    "label": "View orders"
  },
  "ring": {
    "value": 82,
    "label": "weekly goal"
  },
  "avatars": [
    "Clinton Boniface",
    "Sana Mirza",
    "Bilal Khan",
    "Hira Aziz",
    "Omar Farooq",
    "Zoya Ali"
  ]
}
```
