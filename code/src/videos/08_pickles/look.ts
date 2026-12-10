// 08_pickles look: Rick's Clips 3-act light arc (day setup -> evening/sunset turn -> bright day finale, no pure black).
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [556, 'evening'],   // Act 2 turn: Ransom call & 7-day Scotland Yard hunt
  [801, 'day'],       // South London park discovery
  [1344, 'evening'],  // Police interrogation tension
  [1550, 'day'],      // Bright Dog of the Year finale!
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
