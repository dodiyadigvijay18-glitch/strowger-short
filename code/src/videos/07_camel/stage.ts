// 07_camel staging: full-body FS/WS open framing, stride-matched walking (~1.2 m/s), lively reactions.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_START} from './timeline';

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
};

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];

  switch (s.name) {
    case 'hook1': {
      const dur = (SHOT_START.hook2 ?? 140) - SHOT_START.hook1;
      const u = cl(lf / Math.max(1, dur - 15));
      const x = 20.6 + 2.2 * u;
      P.push({who: 'goldman', p: [x, 0, 7.6], pace: 1.35, ...seq(lf, [[0, 'walk', 'proud'], [Math.max(15, dur - 15), 'point', 'surprised']]), gaze: [22.0, 1.5, 6.2]});
      break;
    }

    case 'hook2': {
      P.push({who: 'goldman', p: [20.9, 0, 7.6], act: 'shrug', expr: 'shock', gaze: [22.0, 1.7, 6.2]});
      P.push({who: 'shopper2', p: [23.1, 0, 7.6], act: 'cheer', expr: 'surprised', gaze: [22.0, 1.7, 6.2]});
      break;
    }

    case 'setup1': {
      const dur = (SHOT_START.fat1 ?? 356) - SHOT_START.setup1;
      const u = cl(lf / Math.max(1, dur - 20));
      const gx = 20.6 + 1.8 * u;
      const sx = 22.8 + 1.2 * u;
      P.push({who: 'goldman', p: [gx, 0, 7.6], pace: 1.35, ...seq(lf, [[0, 'walk', 'smirk'], [Math.max(20, dur - 20), 'talk', 'proud']]), gaze: [sx, 1.4, 7.6]});
      P.push({who: 'shopper2', p: [sx, 0, 7.6], pace: 1.2, ...seq(lf, [[0, 'walk', 'neutral'], [Math.max(20, dur - 20), 'shrug', 'surprised']]), gaze: [gx, 1.4, 7.6]});
      break;
    }

    case 'fat1': {
      P.push({who: 'goldman', p: [118.9, 0, 7.5], ...seq(lf, [[0, 'cross', 'angry'], [35, 'point', 'proud']]), gaze: [120.0, 0.9, 6.4]});
      P.push({who: 'shopper2', p: [121.1, 0, 7.5], act: 'idle', expr: 'surprised', gaze: [120.0, 0.9, 6.4]});
      break;
    }

    case 'droop1': {
      const dur = (SHOT_START.droop2 ?? 618) - SHOT_START.droop1;
      const u = cl(lf / Math.max(1, dur));
      P.push({who: 'goldman', p: [118.6 + 1.8 * u, 0, 7.6], pace: 1.35, act: 'walk', expr: 'happy', gaze: [120.0, 1.4, 6.3]});
      break;
    }

    case 'droop2': {
      P.push({who: 'goldman', p: [118.9, 0, 7.6], act: 'point', expr: 'shock', gaze: [120.0, 1.4, 6.3]});
      P.push({who: 'shopper2', p: [121.1, 0, 7.6], act: 'shrug', expr: 'surprised', gaze: [120.0, 1.4, 6.3]});
      break;
    }

    case 'drink1': {
      P.push({who: 'goldman', p: [148.9, 0, 7.6], ...seq(lf, [[0, 'point', 'grin'], [45, 'cheer', 'shock']]), gaze: [150.2, 0.8, 6.1]});
      P.push({who: 'shopper2', p: [151.3, 0, 7.6], act: 'cheer', expr: 'surprised', gaze: [150.2, 0.8, 6.1]});
      break;
    }

    case 'blood1': {
      P.push({who: 'goldman', p: [148.9, 0, 7.5], ...seq(lf, [[0, 'point', 'proud'], [35, 'talk', 'grin']]), gaze: [150.0, 1.0, 6.4]});
      P.push({who: 'shopper2', p: [151.1, 0, 7.5], act: 'idle', expr: 'surprised', gaze: [150.0, 1.0, 6.4]});
      break;
    }

    case 'kidney1': {
      P.push({who: 'goldman', p: [178.9, 0, 7.6], act: 'talk', expr: 'proud', gaze: [180.0, 1.3, 6.2]});
      break;
    }

    case 'kidney2': {
      P.push({who: 'goldman', p: [178.9, 0, 7.5], act: 'point', expr: 'happy', gaze: [180.0, 1.0, 6.4]});
      P.push({who: 'shopper2', p: [181.1, 0, 7.5], act: 'cheer', expr: 'grin', gaze: [180.0, 1.0, 6.4]});
      break;
    }

    case 'payoff1': {
      P.push({who: 'goldman', p: [178.9, 0, 7.6], act: 'talk', expr: 'proud', gaze: [181.1, 1.4, 7.6]});
      P.push({who: 'shopper2', p: [181.1, 0, 7.6], act: 'cheer', expr: 'grin', gaze: [178.9, 1.4, 7.6]});
      break;
    }

    case 'payoff2': {
      P.push({who: 'goldman', p: [178.8, 0, 7.6], act: 'cheer', expr: 'proud', gaze: 'cam'});
      P.push({who: 'shopper2', p: [181.0, 0, 7.6], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'kid', p: [182.2, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 13.5 + f / 30 / 120,
    nStoryCars: 0,
  };
}
