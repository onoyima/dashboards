# `gauge`

Semicircle gauge; optional analog ticks and needle.

**Fields:** value, max (default 100), format, caption, ticks, needle, items: [{ label, value, format }]

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `gauge.css`, `gauge.js`

**Used in 23 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v55](../../../versions/dashboard-v55/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-crm-dashboard](../../../versions/glassy-crm-dashboard/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "gauge",
  "span": 4,
  "title": "Monthly target",
  "value": 85,
  "max": 100,
  "format": "percent",
  "caption": "$300,910 of $353,000",
  "stroke": 16
}
```
