// 14_no_laughing_law look: Bright town day -> gloomy dusk town -> bright courtroom comedy finale.
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],       // Act 1: Town Square Law & Arrest
  [705, 'dusk'],    // Act 2: Gloomy sad town under fear (23.5s)
  [930, 'day'],     // Act 3: Courtroom hearing, banana slip & happy finale (31.0s)
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [165, 7.5] as [number, number],
  pool: [165, 0, 7.5] as [number, number, number],
  lamp: [165, 3.2, 7.5] as [number, number, number],
  lampPt: [165, 3.0, 7.5] as [number, number, number],
  cool: [165, 2.5, 11.0] as [number, number, number],
  warm: [165, 3.2, 7.5] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
