// 05_petrock light story: bright daytime 1975 street hook + warm sunlit interiors.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.cafe1, 'indoor'],
];

export const INTERIOR = {
  shots: ['cafe1', 'cafe2', 'joke1', 'joke2', 'idea1', 'rocks1', 'box1', 'manual1', 'brand1', 'crowd1', 'rich1'],
  centre: [120, 7.5] as [number, number],
  pool: [120, 0, 7.5] as [number, number, number],
  lamp: [120, 3.2, 7.5] as [number, number, number],
  lampPt: [120, 3.0, 7.5] as [number, number, number],
  cool: [120, 2.5, 11.0] as [number, number, number],
  warm: [120, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
