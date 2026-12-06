# `iso`

Isometric CSS scene of labelled blocks (3D office).

**Fields:** blocks: [{ x, y, w, d, h, label, color }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `iso.css`, `iso.js`

**Used in 1 versions:** [3d-dashboard](../../../versions/3d-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "iso",
  "span": 8,
  "title": "Office",
  "blocks": [
    {
      "x": 30,
      "y": 30,
      "w": 90,
      "d": 60,
      "h": 26,
      "label": "Deals desk"
    },
    {
      "x": 200,
      "y": 40,
      "w": 110,
      "d": 70,
      "h": 18,
      "label": "Stand-up"
    },
    {
      "x": 40,
      "y": 200,
      "w": 70,
      "d": 90,
      "h": 40,
      "label": "Assistant"
    },
    {
      "x": 190,
      "y": 210,
      "w": 120,
      "d": 60,
      "h": 30,
      "label": "Design pod"
    },
    {
      "x": 140,
      "y": 130,
      "w": 40,
      "d": 40,
      "h": 60,
      "label": "Coffee"
    }
  ]
}
```
