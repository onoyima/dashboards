# `note`

Short insight or tip with optional button.

**Fields:** text, icon, cta: { label }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `note.css`, `note.js`

**Used in 3 versions:** [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v5](../../../versions/dashboard-v5/)

## Example (from `ai-admin-dashboard`)

```json
{
  "type": "note",
  "span": 4,
  "icon": "sparkle",
  "title": "Insight",
  "text": "Cash runway is 14 months at the current burn. Moving $40k to the reserve account earns ~$1.6k/yr."
}
```
