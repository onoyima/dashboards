# `monthgrid`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `monthgrid.css`, `monthgrid.js`

**Used in 2 versions:** [dashboard-v62](../../../versions/dashboard-v62/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `dashboard-v62`)

```json
{
  "type": "monthgrid",
  "span": 8,
  "rowSpan": 2,
  "month": "2026-12",
  "today": "2026-12-06",
  "kinds": {
    "Viewing": "#3e6b50",
    "Inspection": "#c98a1c",
    "Closing": "#161616",
    "Signing": "#7b6fc0"
  },
  "events": [
    {
      "date": "2026-12-01",
      "time": "10 AM",
      "title": "Viewing · Oak Ridge Rd",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-01",
      "time": "3:30 PM",
      "title": "Viewing · Villa St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-02",
      "time": "10:30 AM",
      "title": "Viewing · Villa St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-03",
      "time": "2 PM",
      "title": "Signing · Garden St",
      "kind": "Signing",
      "strong": false
    },
    {
      "date": "2026-12-04",
      "time": "10:30 AM",
      "title": "Viewing · Aspen Ct",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-04",
      "time": "12 PM",
      "title": "Closing · Elm St",
      "kind": "Closing",
      "strong": false
    },
    {
      "date": "2026-12-04",
      "time": "1 PM",
      "title": "Viewing · Oak Ridge Rd",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-05",
      "time": "11:30 AM",
      "title": "Viewing · Elm St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-05",
      "time": "11:30 AM",
      "title": "Inspection · Oak Ridge Rd",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-05",
      "time": "12:30 PM",
      "title": "Closing · Villa St",
      "kind": "Closing",
      "strong": false
    },
    {
      "date": "2026-12-05",
      "time": "2 PM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-05",
      "time": "4 PM",
      "title": "Signing · Aspen Ct",
      "kind": "Signing",
      "strong": false
    },
    {
      "date": "2026-12-07",
      "time": "4 PM",
      "title": "Signing · Villa St",
      "kind": "Signing",
      "strong": false
    },
    {
      "date": "2026-12-08",
      "time": "12:30 PM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-09",
      "time": "10 AM",
      "title": "Inspection · Aspen Ct",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-09",
      "time": "11 AM",
      "title": "Viewing · Elm St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-09",
      "time": "4 PM",
      "title": "Viewing · Oak Ridge Rd",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-10",
      "time": "12 PM",
      "title": "Inspection · Elm St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-10",
      "time": "12:30 PM",
      "title": "Viewing · Oak Ridge Rd",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-11",
      "time": "3 PM",
      "title": "Signing · Oak Ridge Rd",
      "kind": "Signing",
      "strong": false
    },
    {
      "date": "2026-12-12",
      "time": "9:30 AM",
      "title": "Inspection · Villa St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-12",
      "time": "10 AM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-12",
      "time": "12 PM",
      "title": "Viewing · Aspen Ct",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-12",
      "time": "2 PM",
      "title": "Viewing · Elm St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-12",
      "time": "3:30 PM",
      "title": "Signing · Oak Ridge Rd",
      "kind": "Signing",
      "strong": false
    },
    {
      "date": "2026-12-14",
      "time": "1:30 PM",
      "title": "Viewing · Aspen Ct",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-14",
      "time": "4:30 PM",
      "title": "Inspection · Elm St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-15",
      "time": "3:30 PM",
      "title": "Viewing · Elm St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-15",
      "time": "4 PM",
      "title": "Closing · Oak Ridge Rd",
      "kind": "Closing",
      "strong": true
    },
    {
      "date": "2026-12-16",
      "time": "9:30 AM",
      "title": "Signing · Oak Ridge Rd",
      "kind": "Signing",
      "strong": false
    },
    {
      "date": "2026-12-16",
      "time": "1 PM",
      "title": "Viewing · Villa St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-17",
      "time": "10:30 AM",
      "title": "Viewing · Villa St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-17",
      "time": "3 PM",
      "title": "Closing · Garden St",
      "kind": "Closing",
      "strong": true
    },
    {
      "date": "2026-12-18",
      "time": "10:30 AM",
      "title": "Inspection · Garden St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-19",
      "time": "9:30 AM",
      "title": "Viewing · Aspen Ct",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-19",
      "time": "10 AM",
      "title": "Inspection · Elm St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-19",
      "time": "10:30 AM",
      "title": "Closing · Oak Ridge Rd",
      "kind": "Closing",
      "strong": true
    },
    {
      "date": "2026-12-19",
      "time": "1 PM",
      "title": "Viewing · Villa St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-19",
      "time": "3 PM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-21",
      "time": "9 AM",
      "title": "Viewing · Oak Ridge Rd",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-21",
      "time": "11 AM",
      "title": "Inspection · Villa St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-21",
      "time": "11:30 AM",
      "title": "Inspection · Garden St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-22",
      "time": "9 AM",
      "title": "Viewing · Villa St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-22",
      "time": "2:30 PM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-23",
      "time": "10 AM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-23",
      "time": "11 AM",
      "title": "Viewing · Aspen Ct",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-23",
      "time": "12:30 PM",
      "title": "Inspection · Elm St",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-24",
      "time": "11:30 AM",
      "title": "Inspection · Aspen Ct",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-24",
      "time": "2:30 PM",
      "title": "Viewing · Elm St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-24",
      "time": "3 PM",
      "title": "Viewing · Oak Ridge Rd",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-25",
      "time": "1 PM",
      "title": "Viewing · Elm St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-25",
      "time": "3:30 PM",
      "title": "Inspection · Oak Ridge Rd",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-26",
      "time": "9:30 AM",
      "title": "Closing · Oak Ridge Rd",
      "kind": "Closing",
      "strong": true
    },
    {
      "date": "2026-12-26",
      "time": "3 PM",
      "title": "Viewing · Villa St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-26",
      "time": "4:30 PM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-28",
      "time": "9:30 AM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-29",
      "time": "2 PM",
      "title": "Viewing · Aspen Ct",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-30",
      "time": "10 AM",
      "title": "Signing · Elm St",
      "kind": "Signing",
      "strong": false
    },
    {
      "date": "2026-12-30",
      "time": "1:30 PM",
      "title": "Viewing · Oak Ridge Rd",
      "kind": "Viewing",
      "strong": false
    },
    {
      "date": "2026-12-31",
      "time": "9 AM",
      "title": "Inspection · Oak Ridge Rd",
      "kind": "Inspection",
      "strong": false
    },
    {
      "date": "2026-12-31",
      "time": "2 PM",
      "title": "Closing · Villa St",
      "kind": "Closing",
      "strong": true
    },
    {
      "date": "2026-12-31",
      "time": "4:30 PM",
      "title": "Viewing · Garden St",
      "kind": "Viewing",
      "strong": false
    }
  ]
}
```
