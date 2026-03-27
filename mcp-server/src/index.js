import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const PLATFORMS = {
  elevenlabs: {
    name: "ElevenLabs",
    type: "full_agent",
    languages: 31,
    indian_langs: ["Hinglish"],
    latency: "300-500ms",
    cost_per_min: "$0.08-0.15",
    pricing_model: "stacked",
    web_embed: true,
    whatsapp_native: true,
    open_source: false,
    sip: true,
    batch_calling: true,
    compliance: ["GDPR", "SOC2"],
  },
  vapi: {
    name: "Vapi",
    type: "full_agent",
    languages: 100,
    indian_langs: ["custom"],
    latency: "500-800ms",
    cost_per_min: "$0.10-0.20",
    pricing_model: "stacked",
    web_embed: true,
    whatsapp_native: false,
    open_source: false,
    sip: false,
    batch_calling: true,
    compliance: ["SOC2", "HIPAA"],
  },
  retell: {
    name: "Retell",
    type: "full_agent",
    languages: 31,
    indian_langs: ["limited"],
    latency: "~600ms",
    cost_per_min: "$0.07-0.31",
    pricing_model: "stacked",
    web_embed: false,
    whatsapp_native: false,
    open_source: false,
    sip: true,
    batch_calling: true,
    compliance: ["SOC2", "HIPAA", "GDPR"],
  },
  bolna: {
    name: "Bolna",
    type: "full_agent",
    languages: "custom",
    indian_langs: ["via Sarvam"],
    latency: "<300ms",
    cost_per_min: "$0.02-0.05 (self-hosted)",
    pricing_model: "infrastructure",
    web_embed: false,
    whatsapp_native: false,
    open_source: true,
    sip: true,
    batch_calling: true,
    compliance: [],
  },
  ringg: {
    name: "Ringg",
    type: "full_agent",
    languages: 20,
    indian_langs: ["20+ Indian languages"],
    latency: "<400ms",
    cost_per_min: "$0.10",
    pricing_model: "all_inclusive",
    web_embed: false,
    whatsapp_native: false,
    open_source: false,
    sip: true,
    batch_calling: true,
    compliance: [],
  },
  sarvam: {
    name: "Sarvam AI",
    type: "stt_tts",
    languages: 22,
    indian_langs: ["22 Indian languages (best accuracy)"],
    latency: "~100ms",
    cost_per_min: "API credits (very low)",
    pricing_model: "per_request",
    web_embed: false,
    whatsapp_native: false,
    open_source: false,
    sip: false,
    batch_calling: false,
    compliance: [],
  },
};

const server = new Server(
  { name: "voice-agent-hub", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler("tools/list", async () => ({
  tools: [
    {
      name: "compare_platforms",
      description: "Compare voice agent platforms based on requirements",
      inputSchema: {
        type: "object",
        properties: {
          use_case: { type: "string", description: "Primary use case" },
          language: { type: "string", description: "Required language support" },
          budget: { type: "string", description: "Budget constraint" },
          must_have: {
            type: "array",
            items: { type: "string" },
            description: "Required features: web_embed, whatsapp, open_source, sip, batch, hipaa",
          },
        },
        required: ["use_case"],
      },
    },
    {
      name: "estimate_cost",
      description: "Estimate monthly cost for a voice agent deployment",
      inputSchema: {
        type: "object",
        properties: {
          platform: { type: "string" },
          monthly_minutes: { type: "number" },
          concurrent_calls: { type: "number" },
        },
        required: ["platform", "monthly_minutes"],
      },
    },
    {
      name: "get_platform_details",
      description: "Get detailed information about a specific platform",
      inputSchema: {
        type: "object",
        properties: {
          platform: {
            type: "string",
            enum: Object.keys(PLATFORMS),
          },
        },
        required: ["platform"],
      },
    },
    {
      name: "troubleshoot",
      description: "Diagnose common voice agent issues",
      inputSchema: {
        type: "object",
        properties: {
          platform: { type: "string" },
          issue: { type: "string", description: "Description of the problem" },
        },
        required: ["issue"],
      },
    },
  ],
}));

server.setRequestHandler("tools/call", async (request) => {
  const { name, arguments: args } = request.params;

  if (name === "compare_platforms") {
    let results = Object.values(PLATFORMS);
    if (args.must_have) {
      for (const feature of args.must_have) {
        results = results.filter((p) => {
          if (feature === "web_embed") return p.web_embed;
          if (feature === "whatsapp") return p.whatsapp_native;
          if (feature === "open_source") return p.open_source;
          if (feature === "sip") return p.sip;
          if (feature === "batch") return p.batch_calling;
          if (feature === "hipaa") return p.compliance.includes("HIPAA");
          return true;
        });
      }
    }
    return { content: [{ type: "text", text: JSON.stringify(results, null, 2) }] };
  }

  if (name === "estimate_cost") {
    const platform = PLATFORMS[args.platform];
    if (!platform) return { content: [{ type: "text", text: "Unknown platform" }] };
    const estimate = `Platform: ${platform.name}\nMonthly minutes: ${args.monthly_minutes}\nEstimated cost/min: ${platform.cost_per_min}\nPricing model: ${platform.pricing_model}`;
    return { content: [{ type: "text", text: estimate }] };
  }

  if (name === "get_platform_details") {
    const platform = PLATFORMS[args.platform];
    if (!platform) return { content: [{ type: "text", text: "Unknown platform" }] };
    return { content: [{ type: "text", text: JSON.stringify(platform, null, 2) }] };
  }

  if (name === "troubleshoot") {
    const issues = {
      "no audio": "Ensure audio is triggered from a user click event (browser autoplay policy). Check microphone permissions.",
      "high latency": "Use Flash/Turbo models. Reduce system prompt length. Check network connectivity.",
      "webhook not firing": "Verify webhook URL returns HTTP 200. Check platform webhook settings are enabled.",
      "sip failing": "Verify TCP ports 5060/5061 are open. Check codec support (G711/G722). Allowlist platform IPs.",
      "wrong language": "Enable language detection. Add explicit language instruction in system prompt.",
    };
    const key = Object.keys(issues).find((k) => args.issue.toLowerCase().includes(k));
    const response = key ? issues[key] : "Check platform-specific troubleshooting guide for this issue.";
    return { content: [{ type: "text", text: response }] };
  }

  return { content: [{ type: "text", text: "Unknown tool" }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
