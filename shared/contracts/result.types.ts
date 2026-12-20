export interface AegisError {
  readonly code: string;
  readonly message: string;
  readonly cause?: unknown;
}

export type AegisResult<T, E extends AegisError = AegisError> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: E };
