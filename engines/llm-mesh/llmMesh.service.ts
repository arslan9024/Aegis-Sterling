/**
 * AEGIS Free LLM Mesh — OOP Router Service (AEG-042 / TURING-CENTRAL-SECRETS-018)
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_REQUEST_TIMEOUT_MS,
  SECRETS_ENV_FILENAME,
} from './llmMesh.constants.ts';
import {
  buildOpenAiCompatibleRequest,
  normalizeLlmResponse,
  selectProviderForTask,
} from './llmMesh.fp.ts';
import type {
  LlmCompletionOptions,
  LlmMeshResult,
  LlmNormalizedResponse,
  LlmProviderId,
} from './llmMesh.types.ts';

export class LlmMeshRouterService {
  private readonly envMap: Record<string, string | undefined>;
  private readonly timeoutMs: number;

  constructor(options?: {
    secretsDir?: string;
    envOverride?: Record<string, string | undefined>;
    timeoutMs?: number;
  }) {
    this.timeoutMs = options?.timeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
    const fileEnv = options?.secretsDir
      ? this.loadEnvFile(path.join(options.secretsDir, SECRETS_ENV_FILENAME))
      : this.loadDefaultSecretsEnv();

    this.envMap = {
      ...fileEnv,
      ...process.env,
      ...options?.envOverride,
    };
  }

  private loadDefaultSecretsEnv(): Record<string, string> {
    const defaultPath = path.resolve(
      import.meta.dirname,
      '../../../secrets',
      SECRETS_ENV_FILENAME,
    );
    return this.loadEnvFile(defaultPath);
  }

  private loadEnvFile(filePath: string): Record<string, string> {
    if (!fs.existsSync(filePath)) return {};
    const content = fs.readFileSync(filePath, 'utf8');
    const result: Record<string, string> = {};

    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIdx = line.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = line.slice(0, eqIdx).trim();
      const val = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
      if (key && val) result[key] = val;
    }

    return result;
  }

  async complete(
    options: LlmCompletionOptions,
  ): Promise<LlmMeshResult<LlmNormalizedResponse>> {
    const excluded = new Set<LlmProviderId>();
    let lastError = 'No providers attempted.';

    while (true) {
      const selection = selectProviderForTask(
        options.task,
        this.envMap,
        excluded,
        options.preferredProvider,
      );

      if (!selection.ok || !selection.data) {
        return {
          ok: false,
          status: selection.status,
          error: `${selection.error} Last error: ${lastError}`,
        };
      }

      const provider = selection.data;
      excluded.add(provider.id);

      const apiKey = this.envMap[provider.envKeyName] ?? '';
      const accountId = provider.accountIdEnvKeyName
        ? this.envMap[provider.accountIdEnvKeyName]
        : undefined;

      const req = buildOpenAiCompatibleRequest(
        provider,
        options.task,
        options.messages,
        apiKey,
        {
          accountId,
          temperature: options.temperature,
          maxTokens: options.maxTokens,
        },
      );

      try {
        const response = await fetch(req.url, {
          method: 'POST',
          headers: req.headers,
          body: req.body,
          signal: AbortSignal.timeout(this.timeoutMs),
        });

        if (!response.ok) {
          lastError = `${provider.id} HTTP ${response.status}`;
          continue;
        }

        const json = await response.json();
        const normalized = normalizeLlmResponse(provider.id, req.model, json);
        if (normalized.ok) return normalized;
        lastError = normalized.error ?? normalized.status;
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
      }
    }
  }
}
