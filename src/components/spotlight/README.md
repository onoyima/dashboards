# `spotlight`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `spotlight.css`, `spotlight.js`

**Used in 3 versions:** [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/)

## Example (from `dashboard-v29`)

```json
{
  "type": "spotlight",
  "span": 4,
  "dark": true,
  "title": "Top deal",
  "eyebrow": "Hottest in the pipeline",
  "headline": "Zenith Retail",
  "chip": "Negotiation",
  "text": "Store rollout · $96,000",
  "facts": [
    {
      "label": "Closes",
      "value": "11 Dec"
    },
    {
      "label": "Owner",
      "value": "Amara"
    }
  ],
  "meter": {
    "label": "Likely to close",
    "value": 75
  },
  "steps": [
    {
      "label": "Discovery",
      "done": true
    },
    {
      "label": "Demo",
      "done": true
    },
    {
      "label": "Proposal",
      "done": true
    },
    {
      "label": "Final terms",
      "now": true
    }
  ],
  "actions": [
    "Open deal",
    "Call"
  ]
}
```
