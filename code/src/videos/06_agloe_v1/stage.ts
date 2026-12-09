import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  shot: string;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push(
    {p: [-2.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [17.25, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  );
  switch (s.name) {
    case 'hook':
      P.push({who: 'magee', p: [5.75, 0, 5.6], ...seq(lf, [[0, 'idle', 'smirk'], [54, 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'youngman', p: [7.45, 0, 5.9], ...seq(lf, [[0, 'idle', 'surprised'], [70, 'idle', 'happy']])});
      break;
    case 'setup':
      P.push({who: 'magee', p: [5.75, 0, 5.6], ...seq(lf, [[0, 'present', 'worried'], [110, 'idle', 'smirk']]), gaze: 'cam'});
      P.push({who: 'youngman', p: [7.45, 0, 5.9], ...seq(lf, [[0, 'idle', 'worried'], [120, 'present', 'smug']])});
      break;
    case 'trap':
      P.push({who: 'magee', p: [119.0, 0, 11.5], ...seq(lf, [[0, 'present', 'smirk'], [140, 'idle', 'proud']]), gaze: 'cam'});
      P.push({who: 'youngman', p: [121.0, 0, 11.5], ...seq(lf, [[0, 'idle', 'happy'], [130, 'present', 'grin']])});
      break;
    case 'laugh':
      P.push({who: 'magee', p: [6.5, 0, 5.4], ...seq(lf, [[0, 'idle', 'worried'], [120, 'present', 'smirk']]), gaze: 'cam'});
      P.push({who: 'goldman', p: [5.1, 0, 6.7], ...seq(lf, [[0, 'cheer', 'grin'], [100, 'idle', 'smug']])});
      P.push({who: 'shopper2', p: [8.0, 0, 6.7], ...seq(lf, [[0, 'idle', 'grin'], [60, 'cheer', 'smug']])});
      break;
    case 'caught':
      P.push({who: 'magee', p: [21.2, 0, 5.8], ...seq(lf, [[0, 'idle', 'shock'], [90, 'present', 'rage']]), gaze: 'cam'});
      P.push({who: 'preacher', p: [22.8, 0, 5.8], ...seq(lf, [[0, 'idle', 'smug'], [120, 'present', 'smirk']]), gaze: 'cam'});
      break;
    case 'twist':
      P.push({who: 'rancher', p: [120.0, 0, 9.0], ...seq(lf, [[0, 'wave', 'proud'], [140, 'present', 'happy']]), gaze: 'cam'});
      P.push({who: 'preacher', p: [122.0, 0, 10.2], ...seq(lf, [[0, 'idle', 'smirk'], [160, 'cheer', 'grin']]), gaze: 'cam'});
      P.push({who: 'magee', p: [118.0, 0, 10.2], ...seq(lf, [[0, 'idle', 'shock'], [180, 'idle', 'sad']]), gaze: 'cam'});
      break;
  }
  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock: 9.5 + f / 30 / 120,
    nStoryCars: K.length,
    shot: s.name,
  };
}
