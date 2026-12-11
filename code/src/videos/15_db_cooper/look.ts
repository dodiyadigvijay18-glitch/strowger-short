// 15_db_cooper look: Day flight cabin -> evening airport tarmac -> stormy night jump -> day riverbank mystery.
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],       // Act 1: Flight 305 Cabin & Briefcase Bomb
  [630, 'evening'], // Act 2: Seattle Airport Tarmac Ransom Exchange (21.0s)
  [1029, 'night'],  // Act 3: Stormy Night Rear-Stair Jump (34.3s)
  [1284, 'day'],    // Act 4: 1980 Riverbank Cash Discovery & Unsolved Mystery (42.8s)
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [22, 7.5] as [number, number],
  pool: [22, 0, 7.5] as [number, number, number],
  lamp: [22, 3.2, 7.5] as [number, number, number],
  lampPt: [22, 3.0, 7.5] as [number, number, number],
  cool: [22, 2.5, 11.0] as [number, number, number],
  warm: [22, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
