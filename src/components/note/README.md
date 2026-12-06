# `note`

Short insight or tip with optional button.

**Fields:** text, icon, cta: { label }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `note.css`, `note.js`

**Used in 5 versions:** [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v5](../../../versions/dashboard-v5/)

## Example (from `admin-dashboard-v25`)

```json
{
  "type": "note",
  "span": 12,
  "title": "This week’s insight",
  "text": "Deals with a call in the first 48 hours close 2.3× more often. 9 open deals have had no call yet.",
  "icon": "sparkle"
}
```
