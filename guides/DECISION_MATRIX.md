# Voice Agent Platform Decision Matrix

## Step 1: Filter by Primary Use Case

| Task | Shortlist |
|------|-----------|
| Full voice agent | ElevenLabs, Retell, Vapi, Ringg, Bolna, OmniDim |
| TTS only | Murf Falcon, Sarvam Bulbul, ElevenLabs TTS |
| Indian languages | Sarvam, Ringg, Bolna, OmniDim |
| Web embed | ElevenLabs, OmniDim, Vapi |
| WhatsApp voice+text | ElevenLabs (native), OmniDim, Bolna |
| Phone calls | ElevenLabs, Retell, Vapi, Ringg, Bolna, OmniDim |
| Batch outbound | ElevenLabs, Retell, Vapi, Ringg, Bolna |
| Open-source | Bolna (MIT), Activepieces |
| No-code | OmniDim, Ringg, ElevenLabs dashboard |
| Developer API-first | ElevenLabs, Retell, Vapi, Bolna |

## Step 2: Filter by Language

| Requirement | Best choices |
|-------------|-------------|
| English only | ElevenLabs, Retell, Vapi, OmniDim, Murf, Ringg |
| Hindi+Hinglish | Sarvam (best), Bolna+Sarvam, Ringg, OmniDim |
| 11 Indian languages | Sarvam Bulbul v3, Bolna+Sarvam |
| 22 Indian languages STT | Sarvam Saaras v3 |
| 20+ global | ElevenLabs (31), Retell (31), Murf (20+) |
| Auto language detection | ElevenLabs, Retell, Vapi, OmniDim, Ringg |

## Step 3: Filter by Latency

| Platform | Latency |
|----------|---------|
| Murf Falcon (TTS) | 55ms model, 130ms TTFA |
| Ringg | <400ms end-to-end |
| Bolna | <300ms claimed |
| ElevenLabs | ~300-500ms (Flash) |
| Vapi | ~500-800ms |
| Retell | ~600ms |
| Sarvam STT | 3x faster for <30s |

## Step 4: Filter by Cost

| Platform | Cost/min | Model | Notes |
|----------|----------|-------|-------|
| Murf Falcon | $0.01/min | Per-min | TTS only |
| ElevenLabs | ~$0.05-0.10 | Stacked | STT+LLM+TTS separate |
| Vapi | ~$0.05-0.15 | Stacked | STT+LLM+TTS separate |
| Retell | ~$0.07-0.31 | Stacked | STT+LLM+TTS separate |
| Ringg | $0.10 flex | All-inclusive | Includes telephony |
| Bolna | Contact | India pricing | Self-host = infra cost only |
| OmniDim | Contact | SaaS | |
| Sarvam | API credits | Very low | STT+TTS only |

**Cost trap:** ElevenLabs, Retell, Vapi base rates exclude LLM + telephony. Ringg/Bolna bundle more.

## Step 5: Filter by Telephony

| Need | Platform |
|------|----------|
| Twilio native | ElevenLabs, Retell, Vapi, Bolna, OmniDim |
| Exotel India | OmniDim (native), ElevenLabs (SIP), Bolna |
| SIP trunk | ElevenLabs, Retell, Vapi, Bolna, Ringg |
| Web embed | ElevenLabs, OmniDim, Vapi |
| WhatsApp native | ElevenLabs |
| India data residency | Sarvam, Ringg, Bolna |

## Master Comparison Table

| Criteria | ElevenLabs | Vapi | Retell | Bolna | Ringg | Sarvam | Murf | OmniDim |
|----------|-----------|------|--------|-------|-------|--------|------|---------|
| Full agent | Yes | Yes | Yes | Yes | Yes | No | No | Yes |
| Indian langs | Hinglish | Custom | Limited | Yes | 20+ | Best | Limited | Yes |
| Open source | No | No | No | MIT | No | No | No | No |
| No-code | Yes | Yes | Yes | Yes | Yes | No | Studio | Yes |
| API quality | Excellent | Excellent | Excellent | Excellent | Good | Excellent | Good | Good |
| Web embed | Best | Yes | No | No | No | No | No | Yes |
| WA native | Yes | No | No | No | No | No | No | No |
| Compliance | GDPR,SOC2 | SOC2,HIPAA | SOC2,HIPAA,GDPR | -- | -- | -- | SOC2,HIPAA | -- |
| KB/RAG | Yes | No | Yes | Yes | Yes | No | No | Yes |
| Batch calls | Yes | Yes | Yes | Yes | 1000/min | No | No | Yes |
| Function call | Yes | Native | Yes | Yes | Yes | No | No | Yes |
