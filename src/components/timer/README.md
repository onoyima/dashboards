# `timer`

Start/pause time tracker. Also used by the floating timer pill.

**Fields:** project, task, seconds, running

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `timer.css`, `timer.js`

**Used in 3 versions:** [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v7](../../../versions/dashboard-v7/)

## Example (from `ai-dashboard-v5`)

```json
{
  "type": "timer",
  "span": 3,
  "dark": true,
  "title": "Time tracker",
  "project": "Build dashboard",
  "task": "Layout and charts",
  "seconds": 5050,
  "running": true
}
```
