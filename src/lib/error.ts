export function report(error: unknown) {
  // Lightweight error reporting shim. Replace with Sentry init in production.
  try {
    console.error('[error.report]', error);
    // In production, forward to Sentry/other provider when DSN is configured
    // Sentry.captureException(error);
  } catch (e) {
    // swallow
  }
}
