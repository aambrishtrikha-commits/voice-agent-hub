# Activepieces: Post-Call Processing

## Flow
```
[Webhook Trigger] → [Code: Parse Transcript] → [Branch: Qualified?]
  → Yes: [HTTP: Update CRM] → [Send Email: Sales Team]
  → No: [HTTP: Update CRM as Unqualified] → [End]
```

## MCP Integration
Activepieces supports MCP, enabling Claude to trigger flows:
```json
{"url": "https://your-instance.com/mcp", "type": "url"}
```

## Notes
- Activepieces is open-source (MIT) — self-hostable
- Better for linear flows; Make.com better for complex canvas routing
- 280+ pieces (integrations) available
