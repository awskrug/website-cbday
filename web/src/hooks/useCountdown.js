import { EVENT } from '../data.js';
import { eventStartMs, getCountdown } from '../lib/countdown.js';
import { useNow } from './useNow.js';

const START = eventStartMs(EVENT.date, EVENT.start);

export function useCountdown() {
  return getCountdown(START, useNow());
}
