// 03_lemon staging (v4): 16 fast Ricks-Clips-style beats (~2.9s avg) synced 1-to-1 to Hindi script.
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
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], Mt: MeterP[] = [];
  const K: CarP[] = [
    {p: [12.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [32.0, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  ];

  switch (s.name) {
    case 'hook1': {
      const dur = (SHOT_START.hook2 ?? 136) - SHOT_START.hook1;
      const u = cl(lf / Math.max(1, dur - 20));
      const x = 21.2 + 1.4 * u;
      P.push({who: 'youngman', p: [x, 0, 7.4], ...seq(lf, [[0, 'walk', 'smug'], [Math.max(10, dur - 20), 'flex', 'grin']]), gaze: 'cam'});
      break;
    }

    case 'hook2': {
      P.push({who: 'youngman', p: [22.4, 0, 7.4], ...seq(lf, [[0, 'cheer', 'grin'], [25, 'flex', 'happy']]), gaze: [21.2, 2.7, 5.4]});
      break;
    }

    case 'intro': {
      P.push({who: 'youngman', p: [22.4, 0, 7.4], ...seq(lf, [[0, 'talk', 'smug'], [20, 'point', 'proud']]), gaze: 'cam'});
      break;
    }

    case 'idea1': {
      P.push({who: 'shopper2', p: [119.35, 0, 6.95], ...seq(lf, [[0, 'talk', 'smirk'], [35, 'point', 'smug']]), gaze: [120.65, 1.4, 6.95]});
      P.push({who: 'youngman', p: [120.65, 0, 6.95], ...seq(lf, [[0, 'idle', 'neutral'], [45, 'shrug', 'surprised']]), gaze: [119.35, 1.4, 6.95]});
      break;
    }

    case 'idea2a': {
      P.push({who: 'youngman', p: [120.0, 0, 6.95], act: 'point', expr: 'surprised', gaze: 'cam'});
      break;
    }

    case 'idea2b': {
      P.push({who: 'youngman', p: [120.0, 0, 6.95], ...seq(lf, [[0, 'cheer', 'grin'], [30, 'flex', 'happy']]), gaze: 'cam'});
      break;
    }

    case 'test1': {
      P.push({who: 'youngman', p: [120.0, 0, 6.95], ...seq(lf, [[0, 'flex', 'smug'], [35, 'talk', 'happy']]), gaze: [120.1, 1.1, 7.6]});
      break;
    }

    case 'test2': {
      P.push({who: 'youngman', p: [120.0, 0, 6.95], ...seq(lf, [[0, 'talk', 'surprised'], [25, 'cheer', 'grin']]), gaze: [120.38, 0.96, 7.8]});
      break;
    }

    case 'heist1a': {
      P.push({who: 'youngman', p: [138.2, 0, 8.55], act: 'flex', expr: 'smug', gaze: [140.4, 1.4, 6.75]});
      P.push({who: 'woman', p: [140.4, 0, 6.75], act: 'idle', expr: 'neutral', gaze: [138.2, 1.4, 8.55]});
      break;
    }

    case 'heist1b': {
      const dur = (SHOT_START.heist1c ?? 840) - SHOT_START.heist1b;
      const u = cl(lf / Math.max(1, dur - 8));
      const x = 138.2 + 1.0 * u;
      P.push({who: 'youngman', p: [x, 0, 8.55], act: 'walk', expr: 'smug', gaze: [140.4, 1.4, 6.75]});
      P.push({who: 'woman', p: [140.4, 0, 6.75], act: 'idle', expr: 'worried', gaze: [x, 1.4, 8.55]});
      break;
    }

    case 'heist1c': {
      P.push({who: 'youngman', p: [139.2, 0, 8.55], act: 'point', expr: 'grin', gaze: [140.4, 1.4, 6.75]});
      P.push({who: 'woman', p: [140.4, 0, 6.75], act: 'cheer', expr: 'shock', gaze: [139.2, 1.4, 8.55]});
      break;
    }

    case 'busted': {
      const dur = (SHOT_START.interrog1 ?? 1040) - SHOT_START.busted;
      const u = cl(lf / Math.max(1, dur - 40));
      const copX = 23.7 - 0.9 * u;
      P.push({who: 'youngman', p: [21.9, 0, 7.4], ...seq(lf, [[0, 'idle', 'smug'], [40, 'slump', 'worried']]), gaze: [copX, 1.4, 7.4]});
      P.push({who: 'cop', p: [copX, 0, 7.4], ...seq(lf, [[0, 'walk', 'angry'], [Math.max(15, dur - 40), 'point', 'angry']]), gaze: [21.9, 1.4, 7.4]});
      break;
    }

    case 'interrog1': {
      P.push({who: 'cop', p: [160.65, 0, 7.0], act: 'point', expr: 'angry', gaze: [159.4, 1.4, 6.95]});
      P.push({who: 'youngman', p: [159.4, 0, 6.95], act: 'idle', expr: 'worried', gaze: [160.0, 0.78, 7.6]});
      break;
    }

    case 'interrog2': {
      P.push({who: 'cop', p: [160.65, 0, 7.0], act: 'talk', expr: 'angry', gaze: [159.4, 1.4, 6.95]});
      P.push({who: 'youngman', p: [159.4, 0, 6.95], act: 'shrug', expr: 'shock', gaze: [160.65, 1.4, 7.0]});
      break;
    }

    case 'punchline': {
      P.push({who: 'youngman', p: [159.4, 0, 6.95], ...seq(lf, [[0, 'shrug', 'shock'], [25, 'point', 'worried']]), gaze: 'cam'});
      P.push({who: 'cop', p: [160.65, 0, 7.0], act: 'cross', expr: 'tired', gaze: [159.4, 1.4, 6.95]});
      break;
    }

    case 'ending': {
      P.push({who: 'youngman', p: [159.4, 0, 6.95], act: 'slump', expr: 'sad', gaze: 'cam'});
      P.push({who: 'cop', p: [160.65, 0, 7.0], ...seq(lf, [[0, 'cross', 'smug'], [40, 'point', 'proud']]), gaze: 'cam'});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock: 14.5 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
