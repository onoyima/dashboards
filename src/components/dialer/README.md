# `dialer`

Phone keypad with contact header and call button.

**Fields:** contact: { name, company, phone }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `dialer.css`, `dialer.js`

**Used in 4 versions:** [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v60](../../../versions/dashboard-v60/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/)

## Example (from `dashboard-v29`)

```json
{
  "type": "dialer",
  "span": 4,
  "dark": true,
  "title": "Dialer",
  "contact": {
    "name": "Ana Ruiz",
    "company": "Zenith Retail",
    "phone": "+1 415 555 0182"
  }
}
```
