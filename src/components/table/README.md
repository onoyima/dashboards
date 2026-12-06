# `table`

Sortable table with optional filter box and typed cells.

**Fields:** columns: [{ key, label, type: text|strong|money|number|percent|badge|person|progress|delta|mono, align }], rows[], searchable, badges: { value: good|warn|bad }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `table.css`, `table.js`

**Used in 39 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v1](../../../versions/dashboard-v1/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v13](../../../versions/dashboard-v13/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v21](../../../versions/dashboard-v21/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v5](../../../versions/dashboard-v5/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "table",
  "span": 12,
  "title": "All orders",
  "columns": [
    {
      "key": "id",
      "label": "Order",
      "type": "mono"
    },
    {
      "key": "customer",
      "label": "Customer",
      "type": "person"
    },
    {
      "key": "product",
      "label": "Product"
    },
    {
      "key": "date",
      "label": "Date"
    },
    {
      "key": "status",
      "label": "Status",
      "type": "badge"
    },
    {
      "key": "total",
      "label": "Total",
      "type": "money"
    }
  ],
  "rows": [
    {
      "id": "#10482",
      "customer": "Hana Sato",
      "product": "Linen overshirt",
      "date": "Dec 07",
      "total": 128,
      "status": "Processing"
    },
    {
      "id": "#10489",
      "customer": "Noah Fischer",
      "product": "Ceramic pour-over",
      "date": "Dec 07",
      "total": 46,
      "status": "Delivered"
    },
    {
      "id": "#10496",
      "customer": "Amara Diallo",
      "product": "Trail runner 2",
      "date": "Dec 06",
      "total": 189,
      "status": "Pending"
    },
    {
      "id": "#10503",
      "customer": "Ivan Petrov",
      "product": "Wool beanie",
      "date": "Dec 06",
      "total": 32,
      "status": "Delivered"
    },
    {
      "id": "#10510",
      "customer": "Sofia Marin",
      "product": "Desk lamp mini",
      "date": "Dec 05",
      "total": 74,
      "status": "Refunded"
    },
    {
      "id": "#10517",
      "customer": "Ethan Clarke",
      "product": "Canvas tote",
      "date": "Dec 05",
      "total": 28,
      "status": "Delivered"
    },
    {
      "id": "#10524",
      "customer": "Zara Haddad",
      "product": "Bamboo cutlery set",
      "date": "Dec 04",
      "total": 22,
      "status": "Processing"
    },
    {
      "id": "#10531",
      "customer": "Kenji Mori",
      "product": "Weekender bag",
      "date": "Dec 04",
      "total": 240,
      "status": "Cancelled"
    },
    {
      "id": "#10538",
      "customer": "Lucia Romano",
      "product": "Glass water bottle",
      "date": "Dec 07",
      "total": 128,
      "status": "Processing"
    },
    {
      "id": "#10545",
      "customer": "Omar Haidari",
      "product": "Merino socks (3)",
      "date": "Dec 07",
      "total": 46,
      "status": "Delivered"
    }
  ],
  "searchable": true
}
```
