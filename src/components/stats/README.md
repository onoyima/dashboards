# `stats`

A strip of small stat blocks inside one card.

**Fields:** items: [{ label, value, format, delta, invert, icon }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `stats.css`, `stats.js`

**Used in 20 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/)

## Example (from `3d-dashboard`)

```json
{
  "type": "stats",
  "span": 4,
  "title": "Pipeline",
  "items": [
    {
      "label": "Proposal · 4 awaiting reply",
      "value": 19300,
      "format": "currency",
      "icon": "file"
    },
    {
      "label": "Negotiation · 3 closing soon",
      "value": 17600,
      "format": "currency",
      "icon": "chat"
    },
    {
      "label": "Won · 14 closed",
      "value": 80200,
      "format": "currency",
      "icon": "check"
    }
  ]
}
```
