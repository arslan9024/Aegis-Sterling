import type { AegisError, AegisResult } from './result.types.ts';

export function ok<T>(data: T): AegisResult<T, never> {
  return { ok: true, data };
}

export function err<E extends AegisError = AegisError>(
  code: string,
  message: string,
  cause?: unknown,
): AegisResult<never, E> {
  return { ok: false, error: { code, message, cause } as E };
}

export function tryCatchSync<T>(
  code: string,
  fn: () => T,
): AegisResult<T> {
  try {
    return ok(fn());
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    return err(code, message, cause);
  }
}

export async function tryCatchAsync<T>(
  code: string,
  fn: () => Promise<T>,
): Promise<AegisResult<T>> {
  try {
    return ok(await fn());
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    return err(code, message, cause);
  }
}

export function unwrapOr<T>(result: AegisResult<T>, fallback: T): T {
  return result.ok ? result.data : fallback;
}
