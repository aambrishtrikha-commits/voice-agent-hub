# Sarvam AI — Indian Language STT + TTS

## Overview
Sarvam provides the best speech-to-text and text-to-speech for Indian languages. Not a full voice agent platform — use with Bolna or custom pipeline.

## Products
- **Saaras v3** (STT): 22 Indian languages, 3x faster for <30s audio
- **Bulbul v3** (TTS): 11 Indian languages, 25+ speaker voices, natural Hinglish code-switching

## Key Config
- **Best voices for Hinglish**: Meera (female), Arjun (male) — natural code-mix
- **Pace control**: 0.5x to 2.0x
- **Temperature**: 0.01 (consistent) to 1.0 (varied)
- **Preprocessing**: Automatic for mixed-language content

## API
```python
# TTS example
import requests
response = requests.post(
    "https://api.sarvam.ai/text-to-speech",
    headers={"API-Subscription-Key": "YOUR_KEY"},
    json={
        "inputs": ["Aapka order confirm ho gaya hai"],
        "target_language_code": "hi-IN",
        "speaker": "meera",
        "model": "bulbul:v2"
    }
)
```

## When to Use
- You need the best Hindi/Hinglish accuracy
- You're building a custom pipeline (not using a full-stack agent platform)
- You're pairing with Bolna for a self-hosted Indian language agent
- You need 22 Indian language STT support
