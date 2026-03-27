# Vapi Voice Agent

## Quick Setup
1. Create assistant via API or dashboard
2. Configure: STT provider, LLM provider, TTS provider, voice
3. Assign phone number or web embed
4. Add function definitions for tool calling

## Key Config
- **BYO model**: Bring your own STT, LLM, TTS providers
- **Function calling**: Native support, define tools as JSON schema
- **Telephony**: Twilio, SIP trunking
- **Web embed**: Available via Vapi SDK

## Strengths
- Maximum flexibility — choose every component
- Native function calling
- Strong developer API
- 100+ language support via provider choice

## Limitations
- Stacked pricing (platform fee + all provider costs)
- Higher latency (500-800ms typical)
- No native WhatsApp
- WebSocket timeout issues reported

## Common Issues
| Problem | Fix |
|---------|-----|
| High latency | Use faster STT/TTS providers, optimize LLM prompt |
| Call dropping | WebSocket timeout — reduce prompt complexity |
| Function call fails | Verify JSON schema matches expected parameters |
