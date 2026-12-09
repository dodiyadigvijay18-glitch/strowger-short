// 05_petrock staging: detailed NPCs + open-view full-body stickmen across Street, Cafe, Workshop & Store.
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
  const K: CarP[] = [
    {p: [12.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [32.0, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  ];

  switch (s.name) {
    case 'hook1': {
      // 1975 Street with walking NPCs + Gary walking up to glowing rock!
      const dur = (SHOT_START.hook2 ?? 134) - SHOT_START.hook1;
      const u = cl(lf / Math.max(1, dur - 20));
      const x = 21.3 + 0.9 * u;
      P.push({who: 'youngman', p: [x, 0, 7.35], ...seq(lf, [[0, 'walk', 'smug'], [Math.max(15, dur - 20), 'point', 'grin']]), gaze: [23.1, 1.0, 7.35]});
      // Background street NPCs
      P.push({who: 'woman', p: [18.5 + 1.5 * u, 0, 6.2], act: 'walk', expr: 'neutral', bg: true});
      P.push({who: 'kid', p: [26.0 - 1.2 * u, 0, 6.3], act: 'walk', expr: 'happy', bg: true});
      break;
    }

    case 'hook2': {
      // Street reaction pointing at CashStack!
      P.push({who: 'youngman', p: [22.2, 0, 7.35], ...seq(lf, [[0, 'cheer', 'grin'], [20, 'point', 'proud']]), gaze: 'cam'});
      P.push({who: 'shopper2', p: [24.2, 0, 6.2], act: 'idle', expr: 'surprised', gaze: [22.2, 1.4, 7.35], bg: true});
      break;
    }

    case 'cafe1': {
      // Cafe with Gary + 3 friends around table!
      P.push({who: 'youngman', p: [119.0, 0, 7.0], act: 'talk', expr: 'happy', gaze: [121.0, 1.4, 7.0]});
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], act: 'talk', expr: 'tired', gaze: [119.0, 1.4, 7.0]});
      P.push({who: 'rancher', p: [122.2, 0, 6.5], act: 'slump', expr: 'worried', gaze: [120.0, 1.4, 7.0], bg: true});
      P.push({who: 'woman', p: [117.8, 0, 6.5], act: 'cross', expr: 'tired', gaze: [120.0, 1.4, 7.0], bg: true});
      break;
    }

    case 'cafe2': {
      // Friends complaining about pet care!
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], ...seq(lf, [[0, 'slump', 'tired'], [35, 'shrug', 'worried']]), gaze: [119.0, 1.4, 7.0]});
      P.push({who: 'rancher', p: [122.2, 0, 6.5], act: 'cross', expr: 'angry', gaze: [121.0, 1.4, 7.0]});
      P.push({who: 'youngman', p: [119.0, 0, 7.0], act: 'idle', expr: 'smirk', gaze: [121.0, 1.4, 7.0]});
      break;
    }

    case 'joke1': {
      // Gary smirking and pointing at smooth rock on side table!
      P.push({who: 'youngman', p: [119.0, 0, 7.0], ...seq(lf, [[0, 'point', 'smirk'], [40, 'talk', 'grin']]), gaze: [120.0, 0.8, 7.0]});
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], act: 'idle', expr: 'surprised', gaze: [119.0, 1.4, 7.0]});
      break;
    }

    case 'joke2': {
      // Tight Gary reaction shrugging!
      P.push({who: 'youngman', p: [119.0, 0, 7.0], ...seq(lf, [[0, 'shrug', 'grin'], [30, 'cheer', 'happy']]), gaze: 'cam'});
      break;
    }

    case 'idea1': {
      // IdeaBulb pops above Gary's head!
      P.push({who: 'youngman', p: [119.0, 0, 7.0], ...seq(lf, [[0, 'idle', 'surprised'], [35, 'point', 'grin']]), gaze: 'cam'});
      break;
    }

    case 'rocks1': {
      // Workshop (x=140): Gary beside crate of beach stones!
      P.push({who: 'youngman', p: [139.0, 0, 7.0], ...seq(lf, [[0, 'talk', 'happy'], [25, 'point', 'proud']]), gaze: [140.0, 0.8, 7.0]});
      break;
    }

    case 'box1': {
      // Workshop: Gary beside PetRockBox with air holes!
      P.push({who: 'youngman', p: [139.0, 0, 7.0], ...seq(lf, [[0, 'flex', 'grin'], [30, 'point', 'happy']]), gaze: [140.0, 0.85, 7.0]});
      break;
    }

    case 'manual1': {
      // Workshop: Gary beside Training Manual!
      P.push({who: 'youngman', p: [141.0, 0, 7.0], ...seq(lf, [[0, 'talk', 'smirk'], [30, 'cheer', 'grin']]), gaze: [140.2, 0.85, 7.0]});
      break;
    }

    case 'brand1': {
      // Pet Rock Store (x=160): Gary beside giant "$4" PriceDisplay!
      P.push({who: 'youngman', p: [159.0, 0, 7.1], ...seq(lf, [[0, 'point', 'proud'], [35, 'cheer', 'grin']]), gaze: 'cam'});
      P.push({who: 'woman', p: [161.2, 0, 6.7], act: 'idle', expr: 'surprised', gaze: [160.0, 1.0, 7.1], bg: true});
      break;
    }

    case 'crowd1': {
      // Store: excited NPC crowd lining up & cheering!
      const dur = (SHOT_START.rich1 ?? 1168) - SHOT_START.crowd1;
      const u = cl(lf / Math.max(1, dur));
      P.push({who: 'woman', p: [160.9 - 0.3 * u, 0, 7.1], act: 'cheer', expr: 'happy', gaze: [159.8, 1.0, 7.1]});
      P.push({who: 'shopper2', p: [162.0 - 0.3 * u, 0, 7.2], act: 'point', expr: 'grin', gaze: [159.8, 1.0, 7.1]});
      P.push({who: 'kid', p: [162.9 - 0.3 * u, 0, 6.8], act: 'cheer', expr: 'happy', gaze: [159.8, 1.0, 7.1]});
      P.push({who: 'youngman', p: [159.0, 0, 7.1], act: 'talk', expr: 'grin', gaze: [161.0, 1.4, 7.1]});
      break;
    }

    case 'rich1': {
      // Millionaire Finale!
      P.push({who: 'youngman', p: [159.0, 0, 7.1], ...seq(lf, [[0, 'cheer', 'grin'], [40, 'flex', 'proud']]), gaze: 'cam'});
      P.push({who: 'woman', p: [161.0, 0, 7.1], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'shopper2', p: [162.1, 0, 6.7], act: 'cheer', expr: 'grin', gaze: 'cam', bg: true});
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: [],
    things: {},
    clock: 15.0 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
