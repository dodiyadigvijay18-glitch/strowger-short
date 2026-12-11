// 13_cher_ami look: 3-act lighting arc (day forest trench -> dramatic evening gunfire flight -> bright day hero finale).
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [879, 'evening'],  // Act 2: Shot under gunfire in evening sky (29.30s)
  [1413, 'day'],    // Act 3: Hero medal ceremony & cheering soldiers (47.10s)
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
