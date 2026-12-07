# `products`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `products.css`, `products.js`

**Used in 3 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "products",
  "span": 12,
  "cols": 4,
  "categories": [
    "Audio",
    "Wearables",
    "Home",
    "Accessories"
  ],
  "items": [
    {
      "name": "Loop Magnetic Charger",
      "price": 39,
      "stock": 64,
      "max": 120,
      "category": "Accessories",
      "kind": "box",
      "color": "#2d2474",
      "sold": 412,
      "tone": 0,
      "status": ""
    },
    {
      "name": "Nimbus Travel Mug",
      "price": 29,
      "stock": 88,
      "max": 120,
      "category": "Home",
      "kind": "mug",
      "color": "#6b5cf5",
      "sold": 356,
      "tone": 1,
      "status": ""
    },
    {
      "name": "Pulse Wireless Earbuds",
      "price": 129,
      "stock": 12,
      "max": 120,
      "category": "Audio",
      "kind": "box",
      "color": "#16122f",
      "sold": 298,
      "tone": 2,
      "status": "Low stock"
    },
    {
      "name": "Halo Fitness Band",
      "price": 79,
      "stock": 46,
      "max": 120,
      "category": "Wearables",
      "kind": "box",
      "color": "#c7f25a",
      "sold": 244,
      "tone": 3,
      "status": ""
    },
    {
      "name": "Strata Laptop Sleeve",
      "price": 49,
      "stock": 9,
      "max": 120,
      "category": "Accessories",
      "kind": "throw",
      "color": "#8a8f9e",
      "sold": 190,
      "tone": 4,
      "status": "Low stock"
    },
    {
      "name": "Orbit Smartwatch",
      "price": 249,
      "stock": 31,
      "max": 120,
      "category": "Wearables",
      "kind": "box",
      "color": "#2d2474",
      "sold": 176,
      "tone": 5,
      "status": ""
    },
    {
      "name": "Aurora Desk Lamp",
      "price": 89,
      "stock": 7,
      "max": 120,
      "category": "Home",
      "kind": "candle",
      "color": "#f1e7c8",
      "sold": 132,
      "tone": 0,
      "status": "Low stock"
    },
    {
      "name": "Echo Mini Speaker",
      "price": 69,
      "stock": 54,
      "max": 120,
      "category": "Audio",
      "kind": "bottle",
      "color": "#6b5cf5",
      "sold": 121,
      "tone": 1,
      "status": ""
    }
  ]
}
```
