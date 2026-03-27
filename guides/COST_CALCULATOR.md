# Voice Agent True Cost Calculator

## The Problem

Most platforms quote a "per minute" rate, but the actual cost is higher because charges stack:

```
True Cost/min = STT cost + LLM cost + TTS cost + Telephony cost + Platform markup
```

## Cost Formulas by Platform

### ElevenLabs
```
Per min ≈ $0.02 (STT) + $0.03-0.08 (LLM, varies by model) + $0.03-0.05 (TTS) + telephony
Total ≈ $0.08-0.15/min + telephony ($0.01-0.03/min depending on provider)
```

### Vapi
```
Per min ≈ STT provider cost + LLM provider cost + TTS provider cost + $0.05 Vapi fee
Total ≈ $0.10-0.20/min fully loaded
```

### Retell
```
Per min ≈ $0.07 (base) + LLM passthrough + telephony
Total ≈ $0.10-0.31/min depending on plan
```

### Ringg
```
Per min = $0.10 (flex) or $0.60 (enterprise)
Includes: STT + LLM + TTS + telephony — all bundled
True cost = quoted cost (no stacking)
```

### Bolna (self-hosted)
```
Per min ≈ Sarvam STT credits + LLM API cost + Sarvam TTS credits + VPS cost amortized
Total ≈ $0.02-0.05/min at scale (cheapest option for India)
```

## Break-Even Analysis

| Monthly call minutes | Cheapest platform | Monthly cost |
|---------------------|-------------------|-------------|
| 100 | Any (negligible) | $10-20 |
| 1,000 | Bolna self-hosted | $20-50 |
| 10,000 | Bolna self-hosted or Ringg | $200-1,000 |
| 100,000 | Bolna self-hosted | $2,000-5,000 |

## Hidden Costs to Watch

1. **LLM passthrough markup** — Some platforms mark up the LLM cost 20-50%
2. **Telephony per-minute** — Twilio India DID = ~$0.013/min inbound
3. **Concurrent call limits** — Exceeding limits = dropped calls or queuing
4. **Knowledge base storage** — Some platforms charge for KB hosting
5. **Webhook/API call limits** — Rate limits on post-call webhooks
6. **Number provisioning** — Monthly DID rental fees
