// 03_lemon light story: bright, crisp daytime & clean interiors.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.idea1, 'indoor'],
  [SHOT_REAL.heist1, 'indoor'],
  [SHOT_REAL.busted, 'day'],
  [SHOT_REAL.interrog1, 'indoor'],
];

export const INTERIOR = {
  shots: ['idea1', 'idea2', 'test1', 'test2', 'heist1', 'interrog1', 'punchline', 'ending'],
  centre: [140, 7.5] as [number, number],
  pool: [140, 0, 7.5] as [number, number, number],
  lamp: [140, 3.2, 7.5] as [number, number, number],
  lampPt: [140, 3.0, 7.5] as [number, number, number],
  cool: [140, 2.5, 11.0] as [number, number, number],
  warm: [140, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
