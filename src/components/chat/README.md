# `chat`

Message thread with suggestions and an input (assistant or inbox).

**Fields:** messages: [{ text, me? }], suggestions[], placeholder, autoReply

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `chat.css`, `chat.js`

**Used in 25 versions:** [3d-dashboard](../../../versions/3d-dashboard/), [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [ai-dashboard-v2](../../../versions/ai-dashboard-v2/), [ai-dashboard-v5](../../../versions/ai-dashboard-v5/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `3d-dashboard`)

```json
{
  "type": "chat",
  "span": 5,
  "title": "Assistant",
  "subtitle": "Ask anything about your data",
  "messages": [
    {
      "text": "What should I focus on today?",
      "me": true
    },
    {
      "text": "Two deals are stalled in Proposal. A quick check-in with Halden Group could unblock $86k."
    }
  ],
  "suggestions": [
    "Summarise this week",
    "Where can I save?",
    "Forecast next month"
  ],
  "autoReply": "Based on your data, spending on subscriptions is up 12% this month. Cancelling two unused plans would save about $34."
}
```
