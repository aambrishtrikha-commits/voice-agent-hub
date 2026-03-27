# Voice Agent Hub

Open-source reference for building, comparing, and deploying voice AI agents across 8 platforms — with orchestration patterns, prompt templates, and an MCP server for Claude integration.

## Platforms Covered

| Platform | Type | Strengths |
|----------|------|-----------|
| **ElevenLabs** | Full agent | Best web SDK, WhatsApp native, 31 languages |
| **Vapi** | Full agent | Developer-first, BYO everything, function calling |
| **Retell** | Full agent | Low latency, strong API, HIPAA-compliant |
| **Bolna** | Full agent | Open-source (MIT), self-hostable, Indian languages |
| **Ringg** | Full agent | All-inclusive pricing, 20+ Indian languages, batch calling |
| **Sarvam** | STT + TTS | Best Hindi/Hinglish accuracy, 22 Indian languages |
| **Murf** | TTS + Studio | Best voiceover quality, Falcon API at $0.01/min |
| **OmniDim** | Full agent | No-code builder, Exotel native, WebSocket |

## Quick Decision

```
Need web embed?           → ElevenLabs
Need Indian languages?    → Sarvam + Bolna stack
Need self-hosted?         → Bolna (MIT)
Need lowest cost TTS?     → Murf Falcon ($0.01/min)
Need no-code?             → OmniDim or Ringg
Need developer API?       → Vapi or Retell
Need WhatsApp native?     → ElevenLabs
Need batch outbound?      → Ringg (1000/min)
```

## Repository Structure

```
├── platforms/              # Per-platform guides
│   ├── elevenlabs/         # Setup, config, API, troubleshooting
│   ├── vapi/
│   ├── bolna/
│   ├── sarvam/
│   ├── retell/
│   └── ringg/
├── guides/                 # Cross-platform guides
│   ├── DECISION_MATRIX.md  # Full comparison framework
│   ├── INDIA_GUIDE.md      # Indian language + telephony guide
│   ├── COST_CALCULATOR.md  # Real cost comparison methodology
│   └── SECURITY.md         # Voice agent security patterns
├── orchestration/          # Post-call workflow patterns
│   ├── make/               # Make.com scenario templates
│   └── activepieces/       # Activepieces flow templates
├── templates/              # System prompt templates by use case
│   ├── customer-support.md
│   ├── lead-qualifier.md
│   ├── appointment-booking.md
│   └── faq-agent.md
└── mcp-server/             # MCP server for Claude integration
    └── src/
```

## Platform Guides

Each platform folder contains:
- `README.md` — Quick setup and capabilities
- `config.md` — Detailed configuration reference
- `api.md` — API endpoints and SDK methods
- `troubleshooting.md` — Common issues and fixes

## Orchestration Patterns

Post-call webhook → automation platform → downstream actions:

```
[Voice Call Ends]
  → [Webhook fires with transcript + metadata]
    → [Parse + filter]
      → [CRM update] + [Alert] + [Follow-up message]
```

Patterns included for Make.com and Activepieces with JSON templates.

## Prompt Templates

Battle-tested system prompt templates for common voice agent use cases. Each template includes:
- Agent persona and tone
- Guardrails and escalation rules
- Tool-use instructions
- Language handling (English + Hinglish)

## MCP Server

An [MCP (Model Context Protocol)](https://modelcontextprotocol.io) server that gives Claude access to voice agent management tools:
- List and compare platforms
- Generate system prompts
- Calculate costs
- Troubleshoot common issues

## Cost Comparison Methodology

Voice agent costs are notoriously opaque. Most platforms quote "per minute" but stack charges for STT + LLM + TTS + telephony separately.

The `COST_CALCULATOR.md` guide provides:
- True per-minute cost formulas per platform
- Hidden cost identification (telephony markup, LLM passthrough)
- Break-even analysis for different call volumes
- India-specific pricing (Exotel, local SIP, Sarvam)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT

## Author

Built by [Ankit Ambrish Trikha](https://github.com/aambrishtrikha-commits) from patterns shipping voice agents across India and the UK.
