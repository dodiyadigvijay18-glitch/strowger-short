// 10_tarrare_spy look: Rick's Clips 3-act light arc (day setup -> evening spy tension -> bright day spared finale).
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [843, 'evening'],  // Act 2: General's War Room & Prussian Border capture
  [1626, 'day'],     // Act 3: Gallows & Spared at last second finale!
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [150, 7.5] as [number, number],
  pool: [150, 0, 7.5] as [number, number, number],
  lamp: [150, 3.2, 7.5] as [number, number, number],
  lampPt: [150, 3.0, 7.5] as [number, number, number],
  cool: [150, 2.5, 11.0] as [number, number, number],
  warm: [150, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
