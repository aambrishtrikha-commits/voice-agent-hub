# Voice Agent Security Patterns

## Agent Identity Protection
- Never reveal underlying AI model (Claude, GPT, etc.) in agent persona
- Never expose platform name (ElevenLabs, Vapi, etc.) to callers
- Use signed URLs for web embeds (prevents unauthorized usage)
- Set domain allowlists for web SDK deployments

## API Key Security
- Never embed API keys in frontend code
- Use server-side proxy (Cloudflare Workers) for API calls
- Rotate keys periodically
- Use environment variables, not hardcoded values

## Webhook Security
- Validate webhook signatures when available
- Implement idempotency (prevent duplicate processing)
- Return 200 quickly, process async
- Don't expose webhook URLs publicly

## Data Handling
- Transcripts may contain PII — handle accordingly
- Configure data retention policies per platform
- For India: comply with DPDP Act requirements
- For healthcare: ensure HIPAA compliance if applicable

## Call Recording
- Inform callers when recording (legal requirement in most jurisdictions)
- Store recordings encrypted
- Set retention limits
- Provide deletion capability

## Rate Limiting
- Limit concurrent calls per agent
- Limit calls per phone number per time window
- Monitor for abuse patterns (repeated short calls, unusual hours)
