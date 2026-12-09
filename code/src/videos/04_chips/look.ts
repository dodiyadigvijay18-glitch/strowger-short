// 04_chips light story (v2): vibrant daytime street hook + bright sunlit restaurant & kitchen interiors.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.hook2, 'indoor'],
];

export const INTERIOR = {
  shots: [
    'hook2',
    'order1',
    'reject1',
    'retry1',
    'angry1',
    'slice1',
    'fry1',
    'salt1',
    'peek1',
    'bite1',
    'shock1',
    'love1',
    'end1',
    'end2',
  ],
  centre: [120, 7.5] as [number, number],
  pool: [120, 0, 7.5] as [number, number, number],
  lamp: [120, 3.2, 7.5] as [number, number, number],
  lampPt: [120, 3.0, 7.5] as [number, number, number],
  cool: [120, 2.5, 11.0] as [number, number, number],
  warm: [120, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
