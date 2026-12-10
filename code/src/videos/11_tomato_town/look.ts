// 11_tomato_town look: 3-act lighting arc (bright day comedy -> evening election tension -> bright day tomato finale).
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [915, 'evening'],  // Act 2: Honest town & Mayor's arrogant election speech
  [1335, 'day'],     // Act 3: Tomato Truck Avalanche & Laughing Finale!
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
