// 06_railroad light story: bright sunlit outdoor railway crossing + crisp engineering yards.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.gap1, 'indoor'],
];

export const INTERIOR = {
  shots: ['gap1', 'heat1', 'kink1', 'cone1', 'cone2', 'curve1', 'stone1', 'ballast1', 'soak1', 'payoff1', 'payoff2'],
  centre: [120, 7.5] as [number, number],
  pool: [120, 0, 7.5] as [number, number, number],
  lamp: [120, 3.2, 7.5] as [number, number, number],
  lampPt: [120, 3.0, 7.5] as [number, number, number],
  cool: [120, 2.5, 11.0] as [number, number, number],
  warm: [120, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
