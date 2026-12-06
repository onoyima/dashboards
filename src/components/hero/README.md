# `hero`

Gradient banner with headline, text, inline stats and buttons.

**Fields:** eyebrow, title, text, stats: [{ label, value, format }], cta: { label }, secondary: { label }, icon

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `hero.css`, `hero.js`

**Used in 9 versions:** [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/)

## Example (from `dashboard-v17`)

```json
{
  "type": "hero",
  "span": 8,
  "eyebrow": "Sunday, December 6",
  "title": "Plan a calm, focused day",
  "text": "3 meetings, 4 tasks and a 2-hour focus block before lunch.",
  "cta": {
    "label": "Start focus"
  },
  "secondary": {
    "label": "Add task"
  },
  "icon": "sun"
}
```
