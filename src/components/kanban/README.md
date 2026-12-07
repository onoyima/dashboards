# `kanban`

Drag-and-drop board with per-column counts and totals.

**Fields:** columns: [{ title, onDrop?, cards: [{ title, subtitle, value, owner, due, tags[] }] }], format. Needs features.undo for the Undo button.

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `kanban.css`, `kanban.js`

**Used in 23 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [crm-dashboard-v2](../../../versions/crm-dashboard-v2/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "kanban",
  "span": 12,
  "title": "Deals",
  "subtitle": "14 open deals worth $65,780 · drag a card",
  "tabs": [
    "All reps",
    "Ava",
    "Bilal",
    "Chloe",
    "Dev"
  ],
  "format": "currency",
  "columns": [
    {
      "title": "Lead",
      "cards": [
        {
          "title": "Lumen Labs",
          "subtitle": "CRM seats · DL-4120",
          "value": 2400,
          "owner": "Ava Morgan",
          "due": "2 h ago",
          "tags": [
            "“Asked for a case study”"
          ]
        },
        {
          "title": "Orbit Foods",
          "subtitle": "Analytics add-on · DL-4121",
          "value": 3900,
          "owner": "Bilal Khan",
          "due": "Today",
          "tags": [
            "“Asked for a case study”"
          ]
        },
        {
          "title": "Kite Studio",
          "subtitle": "Onboarding pack · DL-4122",
          "value": 5600,
          "owner": "Chloe Dubois",
          "due": "Yesterday",
          "tags": [
            "“Asked for a case study”"
          ]
        }
      ]
    },
    {
      "title": "Qualified",
      "cards": [
        {
          "title": "Fernway Bank",
          "subtitle": "Analytics add-on · DL-4123",
          "value": 4800,
          "owner": "Dev Patel",
          "due": "2 h ago",
          "tags": [
            "“Budget confirmed”"
          ]
        },
        {
          "title": "Atlas Freight",
          "subtitle": "Onboarding pack · DL-4124",
          "value": 7200,
          "owner": "Emeka Obi",
          "due": "Today",
          "tags": [
            "“Budget confirmed”"
          ]
        },
        {
          "title": "Saffron Hotels",
          "subtitle": "Annual plan · DL-4125",
          "value": 3100,
          "owner": "Freya Lund",
          "due": "Yesterday",
          "tags": [
            "“Budget confirmed”"
          ]
        }
      ]
    },
    {
      "title": "Proposal",
      "cards": [
        {
          "title": "Granite Works",
          "subtitle": "Onboarding pack · DL-4126",
          "value": 2600,
          "owner": "Gabe Torres",
          "due": "2 h ago",
          "tags": [
            "“Wants annual billing”"
          ]
        },
        {
          "title": "Pixel Forge",
          "subtitle": "Annual plan · DL-4127",
          "value": 6100,
          "owner": "Hira Malik",
          "due": "Today",
          "tags": [
            "“Wants annual billing”"
          ]
        },
        {
          "title": "Bloom & Co",
          "subtitle": "Support upgrade · DL-4128",
          "value": 4400,
          "owner": "Ivo Novak",
          "due": "Yesterday",
          "tags": [
            "“Wants annual billing”"
          ]
        }
      ]
    },
    {
      "title": "Negotiation",
      "cards": [
        {
          "title": "Northgate",
          "subtitle": "Annual plan · DL-4129",
          "value": 5300,
          "owner": "Ava Morgan",
          "due": "2 h ago",
          "tags": [
            "“Legal reviewing”"
          ]
        },
        {
          "title": "Harbor Dental",
          "subtitle": "Support upgrade · DL-4130",
          "value": 8000,
          "owner": "Bilal Khan",
          "due": "Today",
          "tags": [
            "“Legal reviewing”"
          ]
        },
        {
          "title": "Marble Cafe",
          "subtitle": "CRM seats · DL-4131",
          "value": 3700,
          "owner": "Chloe Dubois",
          "due": "Yesterday",
          "tags": [
            "“Legal reviewing”"
          ]
        }
      ]
    },
    {
      "title": "Won",
      "cards": [
        {
          "title": "Lumen Labs",
          "subtitle": "Support upgrade · DL-4132",
          "value": 2900,
          "owner": "Dev Patel",
          "due": "2 h ago",
          "tags": [
            "“Signed!”"
          ]
        },
        {
          "title": "Orbit Foods",
          "subtitle": "CRM seats · DL-4133",
          "value": 6600,
          "owner": "Emeka Obi",
          "due": "Today",
          "tags": [
            "“Signed!”"
          ]
        }
      ],
      "onDrop": "🎉 {title} won! The rep is celebrating on the floor"
    }
  ]
}
```
