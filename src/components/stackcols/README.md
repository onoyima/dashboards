# `stackcols`



**Fields:** 

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `stackcols.css`, `stackcols.js`

**Used in 1 versions:** [dashboard-v64](../../../versions/dashboard-v64/)

## Example (from `dashboard-v64`)

```json
{
  "type": "stackcols",
  "span": 4,
  "title": "Lead Sources",
  "subtitle": "Events converts best at 75%",
  "labels": [
    "Referral",
    "Website",
    "Social",
    "Events",
    "Outbound"
  ],
  "captions": [
    "50% won",
    "57% won",
    "44% won",
    "75% won",
    "67% won"
  ],
  "colors": [
    "var(--s1)",
    "var(--s2)",
    "var(--s3)",
    "var(--s4)",
    "var(--ink)"
  ],
  "series": [
    {
      "name": "Won",
      "data": [
        10,
        4,
        5,
        12,
        8
      ],
      "style": "solid"
    },
    {
      "name": "Open",
      "data": [
        6,
        3,
        2,
        3,
        3
      ],
      "style": "hatch"
    },
    {
      "name": "Lost",
      "data": [
        10,
        3,
        6,
        4,
        4
      ],
      "style": "muted"
    }
  ],
  "height": 230
}
```
