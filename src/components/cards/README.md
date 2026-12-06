# `cards`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `cards.css`, `cards.js`

**Used in 1 versions:** [dashboard-v60](../../../versions/dashboard-v60/)

## Example (from `dashboard-v60`)

```json
{
  "type": "cards",
  "span": 12,
  "cols": 3,
  "filters": [
    "All",
    "Active",
    "In review",
    "Done"
  ],
  "items": [
    {
      "title": "Zenith store rollout",
      "tag": "Zenith Retail",
      "status": "Active",
      "progress": 64,
      "meta": "$96k · due Jan 20",
      "actions": [
        "+10% progress"
      ]
    },
    {
      "title": "Copperfield onboarding",
      "tag": "Copperfield Inc",
      "status": "Active",
      "progress": 38,
      "meta": "$72k · due Jan 6",
      "actions": [
        "+10% progress"
      ]
    },
    {
      "title": "Bloom loyalty app",
      "tag": "Bloom & Co",
      "status": "In review",
      "progress": 86,
      "meta": "$44k · due Dec 19",
      "actions": [
        "+10% progress"
      ]
    },
    {
      "title": "Lumen analytics pilot",
      "tag": "Lumen Labs",
      "status": "Active",
      "progress": 22,
      "meta": "$61k · due Feb 2",
      "actions": [
        "+10% progress"
      ]
    },
    {
      "title": "Northgate advisor tools",
      "tag": "Northgate Bank",
      "status": "In review",
      "progress": 91,
      "meta": "$18k · due Dec 17",
      "actions": [
        "+10% progress"
      ]
    },
    {
      "title": "Kite brand site",
      "tag": "Kite Studio",
      "status": "Done",
      "progress": 100,
      "meta": "$12k · delivered Nov 30",
      "actions": [
        "Delivered"
      ]
    }
  ]
}
```
