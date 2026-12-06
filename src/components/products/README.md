# `products`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `products.css`, `products.js`

**Used in 1 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "products",
  "span": 8,
  "title": "Top products",
  "cols": 4,
  "items": [
    {
      "name": "Speckled stoneware mug",
      "price": 28,
      "stock": 46,
      "category": "Ceramics",
      "kind": "mug",
      "color": "#6f8fbf",
      "status": "Bestseller",
      "sold": 312
    },
    {
      "name": "House blend · 1 kg",
      "price": 34,
      "stock": 8,
      "category": "Coffee",
      "kind": "bag",
      "color": "#8a5a3c",
      "status": "Low stock",
      "sold": 540
    },
    {
      "name": "Fig & cedar candle",
      "price": 32,
      "stock": 22,
      "category": "Candles",
      "kind": "candle",
      "color": "#e9d7b8",
      "status": "",
      "sold": 188
    },
    {
      "name": "Waffle linen throw",
      "price": 96,
      "stock": 14,
      "category": "Textiles",
      "kind": "throw",
      "color": "#c98d6c",
      "status": "",
      "sold": 74
    }
  ],
  "action": "All products"
}
```
