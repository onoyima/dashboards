# `note`

Short insight or tip with optional button.

**Fields:** text, icon, cta: { label }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `note.css`, `note.js`

**Used in 16 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "note",
  "span": 4,
  "accent": true,
  "icon": "sparkle",
  "title": "Grow without limits",
  "text": "Unlimited admins, marketplace sync and automated payouts.",
  "cta": {
    "label": "Upgrade"
  }
}
```
