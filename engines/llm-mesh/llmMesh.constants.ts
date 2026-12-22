/**
 * AEGIS Free LLM Mesh — Constants & Provider Registry (AEG-042 / TURING-CENTRAL-SECRETS-018)
 * Zero hardcoded API keys or secrets.
 */

import type {
  LlmProviderConfig,
  LlmProviderId,
  LlmTaskCategory,
} from './llmMesh.types.ts';

export const DEFAULT_REQUEST_TIMEOUT_MS = 15_000;
export const DEFAULT_TEMPERATURE = 0.2;
export const DEFAULT_MAX_TOKENS = 2048;

export const SECRETS_ENV_FILENAME = 'llm-mesh.env';

export const LLM_PROVIDERS: Readonly<Record<LlmProviderId, LlmProviderConfig>> = {
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter (:free)',
    baseUrl: 'https://openrouter.ai/api/v1',
    envKeyName: 'OPENROUTER_API_KEY',
    defaultModels: {
      coding: 'deepseek/deepseek-v4.1-flash:free',
      reasoning: 'moonshotai/kimi-k3.1-pro:free',
      chat: 'openrouter/free',
    },
  },
  groq: {
    id: 'groq',
    name: 'Groq LPU',
    baseUrl: 'https://api.groq.com/openai/v1',
    envKeyName: 'GROQ_API_KEY',
    defaultModels: {
      coding: 'qwen/qwen3-32b',
      reasoning: 'openai/gpt-oss-20b',
      chat: 'llama-3.3-70b-versatile',
    },
  },
  gemini: {
    id: 'gemini',
    name: 'Google AI Studio (Gemini)',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    envKeyName: 'GEMINI_API_KEY',
    defaultModels: {
      coding: 'gemini-2.5-flash',
      reasoning: 'gemini-2.5-flash',
      chat: 'gemini-2.5-flash-lite',
    },
  },
  cloudflare: {
    id: 'cloudflare',
    name: 'Cloudflare Workers AI',
    baseUrl: 'https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai/v1',
    envKeyName: 'CF_API_TOKEN',
    accountIdEnvKeyName: 'CF_ACCOUNT_ID',
    defaultModels: {
      coding: '@cf/qwen/qwen2.5-coder-32b-instruct',
      reasoning: '@cf/deepseek-ai/deepseek-r1-distill-qwen-32b',
      chat: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
    },
  },
  mistral: {
    id: 'mistral',
    name: 'Mistral AI (Free Mode)',
    baseUrl: 'https://api.mistral.ai/v1',
    envKeyName: 'MISTRAL_API_KEY',
    defaultModels: {
      coding: 'codestral-latest',
      reasoning: 'mistral-small-latest',
      chat: 'mistral-small-latest',
    },
  },
};

export const TASK_PROVIDER_PRIORITY: Readonly<
  Record<LlmTaskCategory, readonly LlmProviderId[]>
> = {
  coding: ['openrouter', 'groq', 'gemini', 'cloudflare', 'mistral'],
  reasoning: ['openrouter', 'gemini', 'groq', 'cloudflare', 'mistral'],
  chat: ['groq', 'openrouter', 'gemini', 'cloudflare', 'mistral'],
};
