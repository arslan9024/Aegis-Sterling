/**
 * AEGIS Free LLM Mesh — Type Definitions (AEG-042 / TURING-RETURN-STATUS-022)
 */

export type LlmProviderId =
  | 'openrouter'
  | 'groq'
  | 'gemini'
  | 'cloudflare'
  | 'mistral';

export type LlmTaskCategory = 'coding' | 'reasoning' | 'chat';

export interface LlmProviderConfig {
  readonly id: LlmProviderId;
  readonly name: string;
  readonly baseUrl: string;
  readonly envKeyName: string;
  readonly accountIdEnvKeyName?: string;
  readonly defaultModels: Readonly<Record<LlmTaskCategory, string>>;
}

export interface LlmChatMessage {
  readonly role: 'system' | 'user' | 'assistant';
  readonly content: string;
}

export interface LlmCompletionOptions {
  readonly task: LlmTaskCategory;
  readonly messages: readonly LlmChatMessage[];
  readonly temperature?: number;
  readonly maxTokens?: number;
  readonly preferredProvider?: LlmProviderId;
}

export interface LlmOpenAiRequestPayload {
  readonly url: string;
  readonly headers: Readonly<Record<string, string>>;
  readonly body: string;
  readonly model: string;
}

export interface LlmNormalizedResponse {
  readonly provider: LlmProviderId;
  readonly model: string;
  readonly content: string;
  readonly finishReason: string | null;
  readonly usage?: {
    readonly promptTokens: number;
    readonly completionTokens: number;
    readonly totalTokens: number;
  };
}

export interface LlmMeshResult<T> {
  readonly ok: boolean;
  readonly status: string;
  readonly data?: T;
  readonly error?: string;
}
