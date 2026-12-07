# `table`

Sortable table with optional filter box and typed cells.

**Fields:** columns: [{ key, label, type: text|strong|money|number|percent|badge|person|progress|delta|mono, align }], rows[], searchable, badges: { value: good|warn|bad }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `table.css`, `table.js`

**Used in 50 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v1](../../../versions/dashboard-v1/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v7](../../../versions/dashboard-v7/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "table",
  "span": 12,
  "title": "Recent activities",
  "columns": [
    {
      "key": "id",
      "label": "Deal ID",
      "type": "mono"
    },
    {
      "key": "act",
      "label": "Activity",
      "type": "strong"
    },
    {
      "key": "value",
      "label": "Value",
      "type": "money"
    },
    {
      "key": "status",
      "label": "Status",
      "type": "badge"
    },
    {
      "key": "owner",
      "label": "Owner",
      "type": "person"
    },
    {
      "key": "date",
      "label": "Date"
    }
  ],
  "rows": [
    {
      "id": "DL-4141",
      "act": "Proposal · Lumen Labs",
      "value": 4200,
      "status": "In progress",
      "owner": "Ava Morgan",
      "date": "Today"
    },
    {
      "id": "DL-4140",
      "act": "Demo booked · Kite Studio",
      "value": 3900,
      "status": "Qualified",
      "owner": "Bilal Khan",
      "date": "Today"
    },
    {
      "id": "DL-4139",
      "act": "Signed · Granite Works",
      "value": 2600,
      "status": "Completed",
      "owner": "Chloe Dubois",
      "date": "Today"
    },
    {
      "id": "DL-4138",
      "act": "Pricing sent · Fernway Bank",
      "value": 5600,
      "status": "In progress",
      "owner": "Dev Patel",
      "date": "Yesterday"
    },
    {
      "id": "DL-4137",
      "act": "New lead · Atlas Freight",
      "value": 4800,
      "status": "Qualified",
      "owner": "Emeka Obi",
      "date": "Yesterday"
    },
    {
      "id": "DL-4136",
      "act": "Renewal · Pixel Forge",
      "value": 7200,
      "status": "In progress",
      "owner": "Freya Lund",
      "date": "Dec 5"
    },
    {
      "id": "DL-4135",
      "act": "Upsell · Orbit Foods",
      "value": 3100,
      "status": "Completed",
      "owner": "Gabe Torres",
      "date": "Dec 4"
    }
  ],
  "search": true
}
```
