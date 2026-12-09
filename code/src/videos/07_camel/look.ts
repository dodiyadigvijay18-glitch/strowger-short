// 07_camel light story: bright sunny desert 'day' throughout.
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [120, 7.5] as [number, number],
  pool: [120, 0, 7.5] as [number, number, number],
  lamp: [120, 3.2, 7.5] as [number, number, number],
  lampPt: [120, 3.0, 7.5] as [number, number, number],
  cool: [120, 2.5, 11.0] as [number, number, number],
  warm: [120, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
