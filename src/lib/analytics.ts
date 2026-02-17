export type EventPayload = Record<string, unknown> | null;

const isDev = process.env.NODE_ENV !== 'production';

export function track(eventName: string, payload: EventPayload = null) {
  // Simple shim — replace with PostHog/Amplitude provider later
  const event = { event: eventName, payload, ts: Date.now() };
  if (isDev) {
    console.info('[analytics] event', event);
  } else {
    // TODO: send to analytics provider (PostHog/Amplitude)
    // fetch('https://analytics.example/track', { method: 'POST', body: JSON.stringify(event) })
  }
}
