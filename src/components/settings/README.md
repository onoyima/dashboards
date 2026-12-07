# `settings`

Settings form with text, select and toggle fields.

**Fields:** fields: [{ label, help, type: text|select|toggle, value, options[] }], save

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `settings.css`, `settings.js`

**Used in 52 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v1](../../../versions/dashboard-v1/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v7](../../../versions/dashboard-v7/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "settings",
  "span": 7,
  "title": "Workspace",
  "fields": [
    {
      "label": "Workspace name",
      "type": "text",
      "value": "My workspace"
    },
    {
      "label": "Currency",
      "type": "select",
      "options": [
        "USD",
        "EUR",
        "GBP",
        "NGN"
      ],
      "value": "USD"
    },
    {
      "label": "Email digests",
      "help": "Weekly summary every Monday",
      "type": "toggle",
      "value": true
    },
    {
      "label": "Two-factor sign-in",
      "type": "toggle",
      "value": true
    },
    {
      "label": "Compact tables",
      "type": "toggle",
      "value": false
    }
  ],
  "save": "Save changes"
}
```
