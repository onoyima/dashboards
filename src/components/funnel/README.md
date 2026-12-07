# `funnel`

Conversion funnel with step-to-step rates.

**Fields:** stages: [{ label, value }], format

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `funnel.css`, `funnel.js`

**Used in 19 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v62](../../../versions/dashboard-v62/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "funnel",
  "span": 4,
  "title": "Conversion",
  "stages": [
    {
      "label": "Lead",
      "value": 33
    },
    {
      "label": "Qualified",
      "value": 30
    },
    {
      "label": "Proposal",
      "value": 27
    },
    {
      "label": "Negotiation",
      "value": 23
    },
    {
      "label": "Won",
      "value": 13
    }
  ]
}
```
