// auto: light story generated from story.json (day shots = bright office, night shots = blue night with a warm practical lamp).
import type {Tod} from '../../engine/look/look';
import STORY from './story.json';
export const TOD: [number, Tod][] = [[0, 'day']];
const NIGHT: string[] = (STORY as any).shots.filter((s: any) => s.mood > 0).map((s: any) => s.name);
export const INTERIOR = {shots: NIGHT, centre: [0, -1.4] as [number, number], pool: [0, 0, -1.3] as [number, number, number],
  lamp: [0, 2.9, -1.2] as [number, number, number], lampPt: [0, 2.8, -1.2] as [number, number, number], cool: [-4, 2.2, 0] as [number, number, number], warm: [0, 2.7, -1] as [number, number, number]};
import {shotAt} from '../../engine/core/clock';
const MOODS: Record<string, number> = Object.fromEntries((STORY as any).shots.map((s: any) => [s.name, s.mood]));
/** night mood 0..1 per shot (0 = bright office) */
export const MOOD = (f: number) => MOODS[shotAt(f).name] ?? 0;
