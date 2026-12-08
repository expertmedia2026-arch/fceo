const CONNECTION_ERROR_CODES = new Set(["P1001", "P1002", "P1017"]);

export function isDatabaseConnectionError(error: unknown): boolean {
  const err = error as { code?: string; message?: string };
  if (err?.code && CONNECTION_ERROR_CODES.has(err.code)) return true;
  return /can't reach database server|connection terminated|connection timed out|database request timed out/i.test(
    err?.message || ""
  );
}

function withTimeout<T>(operation: () => Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(Object.assign(new Error("Database request timed out"), { code: "P1001" }));
    }, timeoutMs);

    operation()
      .then(resolve, reject)
      .finally(() => clearTimeout(timer));
  });
}

export async function withDatabaseRetry<T>(
  operation: () => Promise<T>,
  attempts = 2,
  delayMs = 400,
  timeoutMs = 5000
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await withTimeout(operation, timeoutMs);
    } catch (error) {
      lastError = error;
      if (!isDatabaseConnectionError(error) || attempt === attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}
