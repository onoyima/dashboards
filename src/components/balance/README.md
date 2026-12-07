# `balance`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `balance.css`, `balance.js`

**Used in 10 versions:** [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [dashboard-v1](../../../versions/dashboard-v1/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v16](../../../versions/dashboard-v16/), [dashboard-v2](../../../versions/dashboard-v2/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/)

## Example (from `ai-admin-dashboard`)

```json
{
  "type": "balance",
  "span": 4,
  "label": "Balance · on track",
  "value": 62651,
  "format": "currency",
  "delta": 5.47,
  "deltaLabel": "Saves 39.88%",
  "actions": [
    {
      "label": "New transfer",
      "icon": "transfer"
    },
    {
      "label": "Monthly",
      "icon": "calendar"
    }
  ]
}
```
