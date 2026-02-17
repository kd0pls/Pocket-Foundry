import { track } from '../lib/analytics';

export function bootSimulation(): boolean {
  // minimal placeholder used for unit tests and to prove the simulation entrypoint
  track('simulation_boot', { status: 'ok' });
  return true;
}
