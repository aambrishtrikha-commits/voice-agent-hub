# Voice AI — India Deployment Guide

## Indian Language Support Matrix

| Language | Sarvam STT | Sarvam TTS | ElevenLabs | Ringg | Bolna |
|----------|-----------|-----------|-----------|-------|-------|
| Hindi | Best | Best | Hinglish mode | Yes | Via Sarvam |
| Bengali | Yes | Yes | Limited | Yes | Via Sarvam |
| Tamil | Yes | Yes | Limited | Yes | Via Sarvam |
| Telugu | Yes | Yes | Limited | Yes | Via Sarvam |
| Marathi | Yes | Yes | No | Yes | Via Sarvam |
| Gujarati | Yes | Yes | No | Yes | Via Sarvam |
| Kannada | Yes | Yes | No | Yes | Via Sarvam |
| Malayalam | Yes | Yes | No | Yes | Via Sarvam |
| Punjabi | Yes | Yes | No | Yes | Via Sarvam |
| Odia | Yes | Yes | No | Yes | Via Sarvam |

## Hinglish Code-Mixing

For Indian business deployments, pure Hindi or pure English rarely works. Users naturally code-mix.

**Sarvam approach** (recommended for accuracy):
- Bulbul v3 TTS handles code-mixed input natively
- No special configuration needed — pass mixed text directly
- Pace control: 0.5x-2x, Temperature: 0.01-1.0

**ElevenLabs approach** (recommended for web demos):
- Enable "Hinglish Mode" in agent language settings
- Add prompt instruction: "Respond in Hinglish — mix Hindi and English naturally"
- Works well for demo/showcase agents

## India Telephony Options

### Exotel
- Native integration: OmniDim
- SIP integration: ElevenLabs, Bolna
- Allowlist ElevenLabs static IPs for SIP

### Twilio India
- Works with: ElevenLabs, Retell, Vapi, Bolna, OmniDim
- India DID numbers available
- Higher per-minute cost than Exotel

### Plivo
- Works with: Bolna, Retell (SIP), Ringg
- Competitive India pricing

## Data Residency

For regulated industries in India:
- Sarvam: India-hosted infrastructure
- Ringg: India data residency
- Bolna: Self-host on Indian VPS (AWS Mumbai, DigitalOcean BLR)
- Others: US/EU hosted — check compliance requirements

## Recommended Stacks by Use Case

| Use Case | Stack | Why |
|----------|-------|-----|
| School/EdTech phone bot | Bolna + Sarvam + Exotel | Low cost, Hindi accuracy, India telephony |
| Real estate web demo | ElevenLabs web SDK | Best embed UX, English/Hinglish |
| Outbound sales calls | Ringg | All-inclusive, batch 1000/min, Indian langs |
| Customer support IVR | OmniDim + Exotel | No-code, native Exotel, quick deploy |
| Developer building custom | Vapi or Bolna (self-hosted) | Full control, function calling |
