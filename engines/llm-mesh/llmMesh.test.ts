/**
 * AEGIS Free LLM Mesh — Unit Tests (AEG-042)
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import { LLM_PROVIDERS } from './llmMesh.constants.ts';
import {
  buildOpenAiCompatibleRequest,
  normalizeLlmResponse,
  selectProviderForTask,
} from './llmMesh.fp.ts';
import { LlmMeshRouterService } from './llmMesh.service.ts';

test('selectProviderForTask prioritizes openrouter for coding and groq for chat', () => {
  const keys = {
    OPENROUTER_API_KEY: 'or-test-key',
    GROQ_API_KEY: 'groq-test-key',
  };

  const coding = selectProviderForTask('coding', keys);
  assert.equal(coding.ok, true);
  assert.equal(coding.data?.id, 'openrouter');

  const chat = selectProviderForTask('chat', keys);
  assert.equal(chat.ok, true);
  assert.equal(chat.data?.id, 'groq');
});

test('selectProviderForTask skips excluded providers and returns error when none left', () => {
  const keys = { GROQ_API_KEY: 'groq-test-key' };
  const excluded = new Set(['groq'] as const);

  const res = selectProviderForTask('chat', keys, excluded);
  assert.equal(res.ok, false);
  assert.equal(res.status, 'NO_AVAILABLE_PROVIDER');
});

test('buildOpenAiCompatibleRequest formats Cloudflare URL with accountId and Bearer header', () => {
  const req = buildOpenAiCompatibleRequest(
    LLM_PROVIDERS.cloudflare,
    'coding',
    [{ role: 'user', content: 'Write a pure function' }],
    'cf-token-123',
    { accountId: 'acc-999' },
  );

  assert.equal(
    req.url,
    'https://api.cloudflare.com/client/v4/accounts/acc-999/ai/v1/chat/completions',
  );
  assert.equal(req.headers.Authorization, 'Bearer cf-token-123');
  assert.equal(req.model, '@cf/qwen/qwen2.5-coder-32b-instruct');
});

test('normalizeLlmResponse extracts content and usage cleanly', () => {
  const res = normalizeLlmResponse('groq', 'llama-3.3-70b-versatile', {
    choices: [{ message: { content: 'Hello from Groq' }, finish_reason: 'stop' }],
    usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
  });

  assert.equal(res.ok, true);
  assert.equal(res.data?.content, 'Hello from Groq');
  assert.equal(res.data?.usage?.totalTokens, 15);
});

test('LlmMeshRouterService falls back to next provider on HTTP 429', async () => {
  const originalFetch = globalThis.fetch;
  let callCount = 0;

  globalThis.fetch = (async (input: string | URL | Request) => {
    callCount += 1;
    const url = String(input);
    if (url.includes('openrouter.ai')) {
      return new Response('Rate limited', { status: 429 });
    }
    return new Response(
      JSON.stringify({
        choices: [{ message: { content: 'Fallback success' }, finish_reason: 'stop' }],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }) as typeof fetch;

  try {
    const router = new LlmMeshRouterService({
      envOverride: {
        OPENROUTER_API_KEY: 'or-key',
        GROQ_API_KEY: 'groq-key',
      },
    });

    const result = await router.complete({
      task: 'coding',
      messages: [{ role: 'user', content: 'Test fallback' }],
    });

    assert.equal(callCount, 2);
    assert.equal(result.ok, true);
    assert.equal(result.data?.provider, 'groq');
    assert.equal(result.data?.content, 'Fallback success');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
