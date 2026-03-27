# Make.com: Post-Call → CRM Update

## Flow
```
[Webhook] → [JSON Parse] → [Filter: call completed] → [CRM Module: Create/Update Contact]
         → [Google Sheets: Log] → [Telegram: Alert]
```

## Webhook Setup
1. Scenario → Webhooks → Custom webhook → Copy URL
2. Paste URL in voice agent platform post-call settings
3. Run Listen mode → trigger a test call → structure auto-captured
4. Map fields downstream

## Key Fields to Extract
- `transcript` — full conversation text
- `duration` — call length in seconds
- `caller_phone` — caller's phone number
- `agent_id` — which agent handled the call
- `metadata` — custom data passed during call

## Timeout Fix
Add a Webhook Response module IMMEDIATELY after the webhook trigger, returning HTTP 200. This prevents the voice platform from timing out while Make processes downstream steps.
