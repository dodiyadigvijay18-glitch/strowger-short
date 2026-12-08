// 02_strowger light story (v3): MOOD reduced to 0.05 to keep rich colour saturation (~45% target).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [SHOT_REAL.laugh, 'day'],
  [SHOT_REAL.karma, 'golden'],
];

export const INTERIOR = {
  shots: ['hook', 'empty', 'secret', 'machine'],
  centre: [-0.2, 1.5] as [number, number],
  pool: [-0.8, 0, 1.5] as [number, number, number],
  lamp: [-0.8, 2.3, 1.5] as [number, number, number],
  lampPt: [-0.8, 2.25, 1.5] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [-0.8, 2.7, 1.5] as [number, number, number],
};

/** night mood 0..1 */
export const MOOD = (f: number) => (f < SHOT_REAL.laugh * 30 ? 0.05 : 0);
