# `dialer`

Phone keypad with contact header and call button.

**Fields:** contact: { name, company, phone }

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `dialer.css`, `dialer.js`

**Used in 2 versions:** [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/)

## Example (from `glassy-dashboard-v31`)

```json
{
  "type": "dialer",
  "span": 4,
  "rowSpan": 2,
  "title": "Dialer",
  "contact": {
    "name": "Ethan Clarke",
    "company": "Marigold Retail",
    "phone": "+44 20 7946 0811"
  }
}
```
