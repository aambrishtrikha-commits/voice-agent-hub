# ElevenLabs Voice Agent

## Quick Setup
1. Create agent in ElevenLabs dashboard
2. Configure: Model (eleven_flash_v2_5 for speed, eleven_v3 for quality), Language, Voice
3. Add knowledge base (RAG) if needed
4. Deploy: Web SDK embed, WhatsApp, Twilio SIP, or batch calling

## Key Config
- **Agent ID format**: `agent_XXXXXXXXXXXXXXXX`
- **Models**: `eleven_v3` (70+ lang), `eleven_flash_v2_5` (~75ms), `eleven_turbo_v2_5`
- **Hinglish**: Enable Hinglish Mode + prompt instruction
- **Web SDK**: `<script>` tag embed or React component
- **WhatsApp**: Native Meta Business integration
- **SIP**: `sip-static.rtc.elevenlabs.io` (allowlist IPs for Exotel/Twilio)

## Strengths
- Best web embed SDK (lowest friction for demos)
- Native WhatsApp integration (no bridge needed)
- Knowledge base with RAG
- Client + server + MCP tools
- Post-call webhooks with full transcript
- Expression tags in v3: `[whispers]`, `[sighs]`, `[laughs]`

## Limitations
- Stacked pricing (STT + LLM + TTS billed separately)
- Hinglish quality not as good as Sarvam for pure Hindi
- No native Exotel integration (SIP workaround)

## Common Issues
| Problem | Fix |
|---------|-----|
| NotAllowedError on web | User must grant microphone permission |
| No audio playback | Trigger from user click event (autoplay policy) |
| "Not Public" error | Disable authentication requirement or use signed URLs |
| Webhook not firing | Enable in agent settings, verify endpoint returns 200 |
| SIP connection fails | Check TCP 5060/5061, allowlist static IPs |
