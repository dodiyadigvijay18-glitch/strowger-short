// 04_chips staging: 15 fast Ricks-Clips-style beats synced 1-to-1 to the Hindi script.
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
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];

  switch (s.name) {
    case 'hook1': {
      P.push({who: 'goldman', p: [159.8, 0, 6.95], ...seq(lf, [[0, 'point', 'proud'], [35, 'cheer', 'grin']]), gaze: 'cam'});
      break;
    }

    case 'hook2': {
      P.push({who: 'goldman', p: [140.0, 0, 6.95], ...seq(lf, [[0, 'flex', 'angry'], [25, 'point', 'angry']]), gaze: 'cam'});
      break;
    }

    case 'order1': {
      P.push({who: 'shopper2', p: [120.6, 0, 6.95], ...seq(lf, [[0, 'idle', 'smug'], [40, 'talk', 'neutral']]), gaze: [119.35, 1.4, 6.95]});
      P.push({who: 'youngman', p: [119.35, 0, 6.95], ...seq(lf, [[0, 'walk', 'happy'], [45, 'talk', 'happy']]), gaze: [120.6, 1.4, 6.95]});
      break;
    }

    case 'reject1': {
      P.push({who: 'shopper2', p: [120.5, 0, 6.95], ...seq(lf, [[0, 'point', 'angry'], [35, 'cross', 'angry']]), gaze: [120.0, 0.85, 7.65]});
      break;
    }

    case 'retry1': {
      P.push({who: 'goldman', p: [119.35, 0, 6.95], ...seq(lf, [[0, 'talk', 'happy'], [45, 'slump', 'worried']]), gaze: [120.6, 1.4, 6.95]});
      P.push({who: 'shopper2', p: [120.6, 0, 6.95], ...seq(lf, [[0, 'cross', 'angry'], [35, 'shrug', 'angry']]), gaze: [119.35, 1.4, 6.95]});
      break;
    }

    case 'angry1': {
      P.push({who: 'goldman', p: [140.0, 0, 6.95], ...seq(lf, [[0, 'flex', 'angry'], [20, 'cheer', 'angry']]), gaze: 'cam'});
      break;
    }

    case 'slice1': {
      P.push({who: 'goldman', p: [139.6, 0, 6.95], ...seq(lf, [[0, 'flex', 'angry'], [30, 'point', 'smug']]), gaze: [139.55, 0.85, 7.65]});
      break;
    }

    case 'fry1': {
      P.push({who: 'goldman', p: [140.1, 0, 6.95], act: 'flex', expr: 'smug', gaze: [140.15, 0.9, 7.65]});
      break;
    }

    case 'salt1': {
      P.push({who: 'goldman', p: [140.45, 0, 6.95], ...seq(lf, [[0, 'cheer', 'grin'], [25, 'flex', 'smug']]), gaze: [140.55, 0.9, 7.65]});
      break;
    }

    case 'peek1': {
      P.push({who: 'goldman', p: [118.4, 0, 6.75], act: 'idle', expr: 'smirk', gaze: [120.6, 1.4, 6.95]});
      P.push({who: 'shopper2', p: [120.6, 0, 6.95], act: 'idle', expr: 'angry', gaze: [120.1, 0.85, 7.65]});
      break;
    }

    case 'bite1': {
      P.push({who: 'shopper2', p: [120.5, 0, 6.95], ...seq(lf, [[0, 'idle', 'neutral'], [20, 'talk', 'surprised']]), gaze: [120.1, 0.85, 7.65]});
      break;
    }

    case 'shock1': {
      P.push({who: 'shopper2', p: [120.5, 0, 6.95], act: 'shrug', expr: 'shock', gaze: 'cam'});
      break;
    }

    case 'love1': {
      P.push({who: 'shopper2', p: [120.6, 0, 6.95], act: 'cheer', expr: 'grin', gaze: [119.35, 1.4, 6.95]});
      P.push({who: 'goldman', p: [119.35, 0, 6.95], act: 'shrug', expr: 'shock', gaze: [120.6, 1.4, 6.95]});
      break;
    }

    case 'end1': {
      P.push({who: 'goldman', p: [159.4, 0, 6.95], act: 'cheer', expr: 'proud', gaze: [160.6, 1.4, 6.95]});
      P.push({who: 'shopper2', p: [160.6, 0, 6.95], act: 'cheer', expr: 'grin', gaze: [159.4, 1.4, 6.95]});
      break;
    }

    case 'end2': {
      P.push({who: 'goldman', p: [159.35, 0, 6.95], act: 'point', expr: 'proud', gaze: 'cam'});
      P.push({who: 'shopper2', p: [160.65, 0, 6.95], act: 'cheer', expr: 'happy', gaze: 'cam'});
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
    clock: 13.0 + f / 30 / 120,
    nStoryCars: 0,
  };
}
