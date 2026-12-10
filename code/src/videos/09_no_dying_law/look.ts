// 09_no_dying_law look: Rick's Clips 3-act light arc (day setup -> evening tension turn -> bright day comedic payoff).
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [1108, 'evening'],  // Act 2 turn: weeks pass, zero land left & Mayor's office
  [1677, 'day'],      // Act 3 reveal & comedic finale!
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
