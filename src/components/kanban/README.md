# `kanban`

Drag-and-drop board with per-column counts and totals.

**Fields:** columns: [{ title, onDrop?, cards: [{ title, subtitle, value, owner, due, tags[] }] }], format. Needs features.undo for the Undo button.

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `kanban.css`, `kanban.js`

**Used in 21 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "kanban",
  "span": 12,
  "title": "Deal board",
  "subtitle": "Drag cards between columns",
  "columns": [
    {
      "title": "Lead",
      "cards": [
        {
          "title": "Website revamp",
          "subtitle": "Halden Group",
          "value": 12000,
          "owner": "Tomás Ruiz",
          "due": "Dec 9",
          "tags": [
            "Hot"
          ]
        },
        {
          "title": "Fleet tracking",
          "subtitle": "Northpeak Media",
          "value": 8400,
          "owner": "Hana Sato",
          "due": "Dec 12",
          "tags": [
            "Renewal"
          ]
        },
        {
          "title": "POS hardware",
          "subtitle": "Verde Logistics",
          "value": 26500,
          "owner": "Noah Fischer",
          "due": "Dec 15"
        }
      ]
    },
    {
      "title": "Qualified",
      "cards": [
        {
          "title": "Annual audit",
          "subtitle": "Quillstone",
          "value": 4200,
          "owner": "Amara Diallo",
          "due": "Dec 19",
          "tags": [
            "Hot"
          ]
        },
        {
          "title": "Clinic software",
          "subtitle": "Atlas Dental",
          "value": 61000,
          "owner": "Ivan Petrov",
          "due": "Jan 4"
        }
      ]
    },
    {
      "title": "Proposal",
      "cards": [
        {
          "title": "Brand refresh",
          "subtitle": "Bluefin Studio",
          "value": 17800,
          "owner": "Sofia Marin",
          "due": "Jan 9",
          "tags": [
            "Renewal"
          ]
        },
        {
          "title": "Cloud backup",
          "subtitle": "Cobalt Energy",
          "value": 9300,
          "owner": "Ethan Clarke",
          "due": "Dec 9",
          "tags": [
            "Hot"
          ]
        },
        {
          "title": "Loyalty app",
          "subtitle": "Marigold Retail",
          "value": 33000,
          "owner": "Zara Haddad",
          "due": "Dec 12"
        }
      ]
    },
    {
      "title": "Negotiation",
      "cards": [
        {
          "title": "Solar install",
          "subtitle": "Pinewood Health",
          "value": 74000,
          "owner": "Kenji Mori",
          "due": "Dec 15"
        },
        {
          "title": "Warehouse WMS",
          "subtitle": "Sable Motors",
          "value": 21000,
          "owner": "Lucia Romano",
          "due": "Dec 19",
          "tags": [
            "Hot"
          ]
        }
      ]
    },
    {
      "title": "Won",
      "cards": [
        {
          "title": "Payroll setup",
          "subtitle": "Brightline Labs",
          "value": 6600,
          "owner": "Omar Haidari",
          "due": "Jan 4"
        },
        {
          "title": "Training program",
          "subtitle": "Kestrel Foods",
          "value": 14500,
          "owner": "Grace Lin",
          "due": "Jan 9"
        }
      ]
    }
  ]
}
```
