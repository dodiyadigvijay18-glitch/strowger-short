// 12_nobel_jar look: 3-act lighting arc matching "The Jar That Hid Two Nobel Prizes" (day -> tense evening lab/border -> bright Nobel finale).
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [360, 'evening'],  // Act 2: Border threat, Lab dissolution, Nazi search & Sweden escape
  [1440, 'day'],     // Act 3: Gold recovery & Nobel Stage return finale!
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
