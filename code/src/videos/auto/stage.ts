// auto: staging read from story.json (written by tools/make_video.py). Each shot lists its cast; an optional second action starts at `at` (0..1 of the shot).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Expr} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import STORY from './story.json';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
type Cast = {who: string; x: number; z: number; act: ActName; expr: Expr; act2?: ActName; expr2?: Expr; at?: number; sit?: boolean; gaze?: string; bg?: boolean; dir?: number; to?: [number, number]};
const SHOTS: Record<string, Cast[]> = Object.fromEntries((STORY as any).shots.map((s: any) => [s.name, s.cast]));
export function stage(f: number): Stage {
  const s = shotAt(f), P: PersonP[] = [];
  for (const c of SHOTS[s.name] ?? []) {
    const list: [number, ActName, Expr?][] = [[0, c.act, c.expr]];
    if (c.act2) list.push([Math.round((c.at ?? 0.55) * s.len), c.act2, c.expr2 ?? c.expr]);
    const u = c.to ? Math.min(1, s.lf / Math.max(1, s.len)) : 0, e = u * u * (3 - 2 * u);
    const x = c.to ? c.x + (c.to[0] - c.x) * e : c.x, z = c.to ? c.z + (c.to[1] - c.z) * e : c.z;
    P.push({who: c.who as any, p: [x, 0, z] as V3, ...seq(s.lf, list), sit: c.sit, bg: c.bg, dir: c.dir as any, gaze: c.gaze === 'cam' ? 'cam' : undefined, view: c.to ? 'auto' : undefined});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
