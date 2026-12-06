# `line`

Line or area chart with hover crosshair and tooltip. Also registered as type "area".

**Fields:** labels[], series: [{ name, data[], dashed? }], format, height, smooth (default true), area (default true)

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `line.js` (styles come from `src/styles/charts.css`)

**Used in 26 versions:** [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v1](../../../versions/dashboard-v1/), [dashboard-v10](../../../versions/dashboard-v10/), [dashboard-v11](../../../versions/dashboard-v11/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v62](../../../versions/dashboard-v62/), [dashboard-v7](../../../versions/dashboard-v7/), [dashboard-v8](../../../versions/dashboard-v8/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v4](../../../versions/glassy-dashboard-v4/), [glassy-dashboard-v42](../../../versions/glassy-dashboard-v42/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v20`)

```json
{
  "type": "line",
  "span": 8,
  "title": "Revenue per day",
  "labels": [
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "30",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6"
  ],
  "series": [
    {
      "name": "This period",
      "data": [
        512,
        488,
        604,
        540,
        455,
        620,
        702,
        498,
        530,
        575,
        610,
        642,
        520,
        488,
        996,
        690,
        560,
        505,
        470,
        612,
        588,
        540,
        520,
        498,
        566,
        602,
        545,
        512,
        480,
        242
      ]
    },
    {
      "name": "Period before",
      "data": [
        435,
        439,
        574,
        540,
        478,
        527,
        632,
        473,
        530,
        604,
        519,
        578,
        494,
        488,
        1046,
        587,
        504,
        480,
        470,
        643,
        500,
        486,
        494,
        498,
        594,
        512,
        491,
        486,
        480,
        254
      ],
      "dashed": true
    }
  ],
  "format": "currency",
  "smooth": true,
  "area": true,
  "tabs": [
    "Overview",
    "Traffic",
    "Products",
    "Customers"
  ]
}
```
