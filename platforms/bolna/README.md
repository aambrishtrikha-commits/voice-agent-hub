# Bolna Voice Agent (Open Source)

## Quick Setup
1. Clone repo: `git clone https://github.com/bolna-ai/bolna`
2. `docker-compose up`
3. Configure via API: STT, LLM, TTS providers
4. Connect telephony: Twilio, Plivo, or Exotel via SIP

## Key Config
- **License**: MIT — fully self-hostable
- **STT**: Deepgram, Sarvam (best for Indian languages)
- **LLM**: Any OpenAI-compatible API
- **TTS**: Sarvam Bulbul, ElevenLabs, or any provider
- **Telephony**: Twilio, Plivo, Exotel

## Strengths
- Open-source (MIT) — no vendor lock-in
- Self-host on any VPS (AWS Mumbai for India latency)
- Sarvam integration for best Hindi/Indian language quality
- Full pipeline control
- Lowest cost at scale (infra cost only)

## Limitations
- Requires DevOps capability to deploy and maintain
- No web embed SDK
- No no-code builder
- Latency depends on your infrastructure

## Recommended India Stack
```
Bolna (self-hosted on AWS Mumbai)
  + Sarvam Saaras v3 (STT — 22 Indian languages)
  + Claude/GPT (LLM)
  + Sarvam Bulbul v3 (TTS — 11 Indian languages)
  + Exotel (telephony — SIP trunk)
```
