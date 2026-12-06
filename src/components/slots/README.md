# `slots`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `slots.css`, `slots.js`

**Used in 1 versions:** [dashboard-v55](../../../versions/dashboard-v55/)

## Example (from `dashboard-v55`)

```json
{
  "type": "slots",
  "span": 8,
  "title": "Meeting schedule",
  "subtitle": "December 2026",
  "days": [
    "Mon 7",
    "Tue 8",
    "Wed 9",
    "Thu 10",
    "Fri 11",
    "Sat 12",
    "Sun 13"
  ],
  "selected": 0,
  "hours": [
    "9 AM",
    "10 AM",
    "11 AM",
    "12 PM",
    "1 PM",
    "2 PM",
    "3 PM",
    "4 PM"
  ],
  "booked": [
    [
      0,
      1,
      "soft",
      "Brainstorm · Mazla"
    ],
    [
      0,
      5,
      "solid",
      "Kick-off · Orbit Bank"
    ],
    [
      1,
      0,
      "soft",
      "Stand-up"
    ],
    [
      1,
      3,
      "soft",
      "Design review"
    ],
    [
      2,
      2,
      "solid",
      "Client call · Vela"
    ],
    [
      2,
      6,
      "soft",
      "Quote review"
    ],
    [
      3,
      1,
      "soft",
      "Workshop · Nova"
    ],
    [
      3,
      4,
      "solid",
      "Demo · Harbor"
    ],
    [
      4,
      2,
      "soft",
      "Retro"
    ],
    [
      4,
      5,
      "soft",
      "1:1 Zara"
    ]
  ],
  "action": "+"
}
```
