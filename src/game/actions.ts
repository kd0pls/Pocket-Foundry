import { track } from '../lib/analytics';

export function onSessionStart() {
  track('session_start', { source: 'dev' });
}

export function onPrestige() {
  track('prestige', { preservedBlueprints: true });
}
