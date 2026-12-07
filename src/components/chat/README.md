# `chat`

Message thread with suggestions and an input (assistant or inbox).

**Fields:** messages: [{ text, me? }], suggestions[], placeholder, autoReply

Plus the shared card fields: `title`, `subtitle`, `span`, `rowSpan`, `action`, `tabs`, `color`, `accent`.

**Files:** `chat.css`, `chat.js`

**Used in 34 versions:** [admin-dashboard-v15](../../../versions/admin-dashboard-v15/), [admin-dashboard-v2](../../../versions/admin-dashboard-v2/), [admin-dashboard-v20](../../../versions/admin-dashboard-v20/), [admin-dashboard-v25](../../../versions/admin-dashboard-v25/), [admin-dashboard-v5](../../../versions/admin-dashboard-v5/), [admin-dashboard-v7](../../../versions/admin-dashboard-v7/), [ai-admin-dashboard](../../../versions/ai-admin-dashboard/), [dashboard-v12](../../../versions/dashboard-v12/), [dashboard-v14](../../../versions/dashboard-v14/), [dashboard-v15](../../../versions/dashboard-v15/), [dashboard-v17](../../../versions/dashboard-v17/), [dashboard-v18](../../../versions/dashboard-v18/), [dashboard-v20](../../../versions/dashboard-v20/), [dashboard-v22](../../../versions/dashboard-v22/), [dashboard-v26](../../../versions/dashboard-v26/), [dashboard-v28](../../../versions/dashboard-v28/), [dashboard-v29](../../../versions/dashboard-v29/), [dashboard-v3](../../../versions/dashboard-v3/), [dashboard-v40](../../../versions/dashboard-v40/), [dashboard-v60](../../../versions/dashboard-v60/), [dashboard-v63](../../../versions/dashboard-v63/), [dashboard-v64](../../../versions/dashboard-v64/), [glassy-analytics-dashboard](../../../versions/glassy-analytics-dashboard/), [glassy-dashboard](../../../versions/glassy-dashboard/), [glassy-dashboard-v2](../../../versions/glassy-dashboard-v2/), [glassy-dashboard-v24](../../../versions/glassy-dashboard-v24/), [glassy-dashboard-v30](../../../versions/glassy-dashboard-v30/), [glassy-dashboard-v31](../../../versions/glassy-dashboard-v31/), [glassy-dashboard-v5](../../../versions/glassy-dashboard-v5/), [glassy-dashboard-v57](../../../versions/glassy-dashboard-v57/), [glassy-dashboard-v58](../../../versions/glassy-dashboard-v58/), [glassy-dashboard-v7](../../../versions/glassy-dashboard-v7/), [glassy-dashboard-v8](../../../versions/glassy-dashboard-v8/), [skeuomorphism-crm-dashboard](../../../versions/skeuomorphism-crm-dashboard/)

## Example (from `admin-dashboard-v15`)

```json
{
  "type": "chat",
  "span": 8,
  "title": "Earbuds not pairing",
  "subtitle": "Ayesha Raza · Order #4830 · Open · High",
  "messages": [
    {
      "text": "Hi, my Pulse earbuds won’t pair with my phone after the update."
    },
    {
      "text": "Sorry about that! Could you hold both buds for 10 seconds until the light flashes white?",
      "me": true
    },
    {
      "text": "Tried it — still nothing on the left one."
    }
  ],
  "suggestions": [
    "✨ Offer a replacement",
    "✨ Share the reset guide",
    "✨ Ask for a video"
  ],
  "placeholder": "Reply to Ayesha…"
}
```
