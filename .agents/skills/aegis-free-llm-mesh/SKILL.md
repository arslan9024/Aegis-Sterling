---
name: aegis-free-llm-mesh
description: Discover, evaluate, and integrate verified free online LLM APIs and open-weight OpenAI-compatible inference endpoints into the White Caves ecosystem under TURING-CENTRAL-SECRETS-018.
---

# AEGIS Free LLM & Open-Weight Inference Mesh

Led by **@Hinton** (Director of LLM Discovery & Inference Mesh) and the Open-Weight & Free LLM Mesh (**@Bengio**, **@Sutskever**, **@Vaswani**).

## 1. Governance & Security Invariants

- **`TURING-CENTRAL-SECRETS-018` (Centralized Secrets Vault)**: NEVER hardcode API keys, tokens, or account IDs in source code or `.env` files inside app repos. Store all provider keys exclusively in `White-Caves/secrets/` (e.g., `White-Caves/secrets/llm-mesh.env`) and load them at runtime.
- **No Bypass**: Only use official, documented free tiers and public endpoints. Never bypass rate limits, CAPTCHAs, or access controls.
- **`AEG-042` & `AEG-047`**: Keep inference client/router modules decomposed (`*.constants.ts` for base URLs/limits, `*.types.ts` for contracts, `*.fp.ts` for pure routing/fallback selection, `*.service.ts` for HTTP/SDK calls) and under 350 lines/file.

---

## 2. Verified Free & Open-Weight OpenAI-Compatible Endpoints

| Provider | OpenAI-Compatible Base URL | Auth Header | Free-Tier Rate Limits | Status & Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Google AI Studio (Gemini)** | `https://generativelanguage.googleapis.com/v1beta/openai/` | `Authorization: Bearer $GEMINI_API_KEY` | ~5–15 RPM, ~1.5M TPD (model-dependent) | **Active.** No card required. Free-tier prompts may be used for training; not for EEA/UK/CH prod. |
| **Groq** | `https://api.groq.com/openai/v1` | `Authorization: Bearer $GROQ_API_KEY` | ~10–30 RPM, 100–1,000 RPD, ~8,000 TPM, ~200,000 TPD per model | **Active.** Ultra-low latency LPU inference. Limits are bucketed per model. |
| **OpenRouter (`:free`)** | `https://openrouter.ai/api/v1` | `Authorization: Bearer $OPENROUTER_API_KEY` | 20 RPM; 50 RPD (free) or 1,000 RPD ($10+ lifetime credits) | **Active.** Use `:free` suffix or `openrouter/free` auto-router. |
| **Cloudflare Workers AI** | `https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai/v1/` | `Authorization: Bearer $CF_API_TOKEN` | 10,000 Neurons/day, ~300 RPM | **Active.** No card required. Smaller/quantized models stretch daily Neurons further. |
| **Mistral AI (La Plateforme)** | `https://api.mistral.ai/v1` | `Authorization: Bearer $MISTRAL_API_KEY` | ~1 RPS, minimal TPM baseline | **Active.** "Free Mode" requires no card; opt out of training in Admin Console if needed. |
| **Cerebras Inference** | `https://api.cerebras.ai/v1` | `Authorization: Bearer $CEREBRAS_API_KEY` | $5 free trial credit (30 days); 5–300 RPM, 30k–150k uncached TPM | **Trial.** Requires verified payment method for $5 credit. |
| **Hugging Face Router** | `https://router.huggingface.co/v1` | `Authorization: Bearer $HF_TOKEN` | `None` for free LLM router inference (requires credits or PRO $9/mo) | **Paid/Credits.** Hub APIs remain free (1,000 req/5m), but router LLM inference returns 402 without credits. |
| **GitHub Models** | ~~`https://models.inference.ai.azure.com`~~ | — | — | **Retired** (shut down July 30, 2026). Use Azure AI Foundry or GitHub Copilot. |

---

## 3. Task-Based Model Recommendations

| Workload | Primary Recommendation | Fallback / Alternative | Why |
| :--- | :--- | :--- | :--- |
| **Coding & Agentic** | **DeepSeek V4 / V4.1 Flash** (via OpenRouter `:free`) | **Qwen-Coder / Qwen3** (via OpenRouter `:free` or Cloudflare Workers AI) | Top SWE-bench performance, multi-file editing, tool use, and up to 1M context. |
| **Deep Reasoning & Long-Context** | **Kimi K3.1 Pro** (via OpenRouter `:free`) | **Gemini Flash / Reasoning** (via Google AI Studio) | Strong mathematical/structural reasoning and 1M+ token context for large repo analysis. |
| **General Chat & Low-Latency** | **Llama / Gemma / Phi** (via Groq) | **Mistral Free Mode** or **openrouter/free** | Sub-second LPU token generation on Groq for real-time interactive chat UIs. |

---

## 4. Workflow: Scan, Recommend, & Configure

### Step 1: Store Keys in Central Secrets Vault (`TURING-CENTRAL-SECRETS-018`)
Add your keys to `White-Caves/secrets/llm-mesh.env` (never inside app repos):
```env
GEMINI_API_KEY=...
GROQ_API_KEY=...
OPENROUTER_API_KEY=...
CF_ACCOUNT_ID=...
CF_API_TOKEN=...
MISTRAL_API_KEY=...
```

### Step 2: Configure OpenAI-Compatible Client & Fallback Routing
Use a standard OpenAI SDK (`openai` in Node/TS or Python) with a `*.constants.ts` registry and a pure `*.fp.ts` router that selects the provider by task (`coding` | `reasoning` | `chat`) and falls back on HTTP `429` (rate limit):

```typescript
import OpenAI from "openai";

// Load baseUrl and apiKey from White-Caves/secrets/llm-mesh.env via config
export function createMeshClient(baseURL: string, apiKey: string): OpenAI {
  return new OpenAI({ baseURL, apiKey });
}
```

### Step 3: Verify Live Quotas
- **Google AI Studio**: `aistudio.google.com/rate-limit`
- **Groq**: `console.groq.com/settings/limits`
- **OpenRouter**: Inspect `X-RateLimit-*` response headers
- **Mistral**: `admin.mistral.ai/plateforme/limits`
