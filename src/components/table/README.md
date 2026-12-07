# `table`

Sortable table with optional filter box and typed cells.

**Fields:** columns: [{ key, label, type: text|strong|money|number|percent|badge|person|progress|delta|mono, align }], rows[], searchable, badges: { value: good|warn|bad }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `table.css`, `table.js`

**Used in 41 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v1](../../../versions/dashboard-v1/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "table",
  "span": 12,
  "title": "Users",
  "columns": [
    {
      "key": "name",
      "label": "User",
      "type": "person"
    },
    {
      "key": "role",
      "label": "Role",
      "type": "badge"
    },
    {
      "key": "status",
      "label": "Status",
      "type": "chip"
    },
    {
      "key": "orders",
      "label": "Orders",
      "type": "number"
    },
    {
      "key": "spent",
      "label": "Spent",
      "type": "money"
    },
    {
      "key": "last",
      "label": "Last active"
    }
  ],
  "rows": [
    {
      "name": "Clinton Boniface",
      "role": "Owner",
      "status": "Active",
      "orders": 0,
      "spent": 0,
      "last": "Now"
    },
    {
      "name": "Sana Mirza",
      "role": "Admin",
      "status": "Active",
      "orders": 0,
      "spent": 0,
      "last": "5 min"
    },
    {
      "name": "Bilal Khan",
      "role": "Admin",
      "status": "Active",
      "orders": 0,
      "spent": 0,
      "last": "1 h"
    },
    {
      "name": "Hira Aziz",
      "role": "Editor",
      "status": "Active",
      "orders": 0,
      "spent": 0,
      "last": "Today"
    },
    {
      "name": "Omar Farooq",
      "role": "Support",
      "status": "Active",
      "orders": 0,
      "spent": 0,
      "last": "Today"
    },
    {
      "name": "Zoya Ali",
      "role": "Support",
      "status": "Active",
      "orders": 0,
      "spent": 0,
      "last": "Yesterday"
    },
    {
      "name": "Ayesha Raza",
      "role": "Customer",
      "status": "Active",
      "orders": 7,
      "spent": 812,
      "last": "Today"
    },
    {
      "name": "Daniel Ortiz",
      "role": "Customer",
      "status": "Active",
      "orders": 3,
      "spent": 284,
      "last": "Today"
    },
    {
      "name": "Mei Lin",
      "role": "Customer",
      "status": "Active",
      "orders": 11,
      "spent": 1460,
      "last": "Yesterday"
    },
    {
      "name": "Hassan Ali",
      "role": "Customer",
      "status": "Suspended",
      "orders": 2,
      "spent": 78,
      "last": "Nov 2"
    }
  ],
  "tabs": [
    "All",
    "Customers",
    "Staff",
    "Suspended"
  ],
  "searchable": true
}
```
