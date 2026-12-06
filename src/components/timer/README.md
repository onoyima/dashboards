# `timer`

Start/pause time tracker. Also used by the floating timer pill.

**Fields:** project, task, seconds, running

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `timer.css`, `timer.js`

**Used in 3 versions:** [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v63](../../../versions/dashboard-v63/)

## Example (from `ai-dashboard-v5`)

```json
{
  "type": "timer",
  "span": 4,
  "title": "Time tracker",
  "project": "Mobile app v2",
  "task": "Checkout flow",
  "seconds": 5230
}
```
