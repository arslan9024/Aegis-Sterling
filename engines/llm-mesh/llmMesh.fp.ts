/**
 * AEGIS Free LLM Mesh — Pure Functional Helpers (AEG-042)
 * Zero side effects, zero class state, zero direct env/fs reads.
 */

import {
  DEFAULT_MAX_TOKENS,
  DEFAULT_TEMPERATURE,
  LLM_PROVIDERS,
  TASK_PROVIDER_PRIORITY,
} from './llmMesh.constants.ts';
import type {
  LlmChatMessage,
  LlmMeshResult,
  LlmNormalizedResponse,
  LlmOpenAiRequestPayload,
  LlmProviderConfig,
  LlmProviderId,
  LlmTaskCategory,
} from './llmMesh.types.ts';

export function selectProviderForTask(
  task: LlmTaskCategory,
  availableKeys: Readonly<Record<string, string | undefined>>,
  excludedProviders: ReadonlySet<LlmProviderId> = new Set(),
  preferredProvider?: LlmProviderId,
): LlmMeshResult<LlmProviderConfig> {
  const baseOrder = TASK_PROVIDER_PRIORITY[task];
  const orderedIds: LlmProviderId[] = preferredProvider
    ? [preferredProvider, ...baseOrder.filter((id) => id !== preferredProvider)]
    : [...baseOrder];

  for (const id of orderedIds) {
    if (excludedProviders.has(id)) continue;
    const config = LLM_PROVIDERS[id];
    const hasApiKey = Boolean(availableKeys[config.envKeyName]?.trim());
    const hasAccountId = config.accountIdEnvKeyName
      ? Boolean(availableKeys[config.accountIdEnvKeyName]?.trim())
      : true;

    if (hasApiKey && hasAccountId) {
      return {
        ok: true,
        status: 'PROVIDER_SELECTED',
        data: config,
      };
    }
  }

  return {
    ok: false,
    status: 'NO_AVAILABLE_PROVIDER',
    error: `No configured free LLM provider available for task "${task}".`,
  };
}

export function resolveProviderBaseUrl(
  provider: LlmProviderConfig,
  accountId?: string,
): string {
  const cleanBase = provider.baseUrl.replace(/\/+$/, '');
  if (cleanBase.includes('{ACCOUNT_ID}')) {
    return cleanBase.replace('{ACCOUNT_ID}', (accountId ?? '').trim());
  }
  return cleanBase;
}

export function buildOpenAiCompatibleRequest(
  provider: LlmProviderConfig,
  task: LlmTaskCategory,
  messages: readonly LlmChatMessage[],
  apiKey: string,
  options?: {
    accountId?: string;
    temperature?: number;
    maxTokens?: number;
  },
): LlmOpenAiRequestPayload {
  const baseUrl = resolveProviderBaseUrl(provider, options?.accountId);
  const model = provider.defaultModels[task];

  return {
    url: `${baseUrl}/chat/completions`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey.trim()}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: options?.temperature ?? DEFAULT_TEMPERATURE,
      max_tokens: options?.maxTokens ?? DEFAULT_MAX_TOKENS,
    }),
    model,
  };
}

interface RawOpenAiResponse {
  choices?: Array<{
    message?: { content?: string | null };
    finish_reason?: string | null;
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

export function normalizeLlmResponse(
  provider: LlmProviderId,
  model: string,
  rawJson: unknown,
): LlmMeshResult<LlmNormalizedResponse> {
  if (!rawJson || typeof rawJson !== 'object') {
    return {
      ok: false,
      status: 'INVALID_RESPONSE_PAYLOAD',
      error: 'Provider returned a non-object JSON payload.',
    };
  }

  const parsed = rawJson as RawOpenAiResponse;
  const firstChoice = parsed.choices?.[0];
  const content = firstChoice?.message?.content;

  if (typeof content !== 'string') {
    return {
      ok: false,
      status: 'EMPTY_COMPLETION',
      error: `Provider "${provider}" returned no text content.`,
    };
  }

  return {
    ok: true,
    status: 'OK',
    data: {
      provider,
      model,
      content,
      finishReason: firstChoice?.finish_reason ?? null,
      usage: parsed.usage
        ? {
            promptTokens: parsed.usage.prompt_tokens ?? 0,
            completionTokens: parsed.usage.completion_tokens ?? 0,
            totalTokens: parsed.usage.total_tokens ?? 0,
          }
        : undefined,
    },
  };
}
