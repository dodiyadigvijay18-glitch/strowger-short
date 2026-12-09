// 04_chips staging (v2): characters stand IN THE OPEN or BESIDE tables (never trapped behind tables/pots!) + real walking & gestures.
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
      // Outdoors on vibrant Downtown Street! Chef walks up next to giant ChipsBag pedestal.
      const dur = (SHOT_START.hook2 ?? 123) - SHOT_START.hook1;
      const u = cl(lf / Math.max(1, dur - 25));
      const x = 21.3 + 0.9 * u;
      P.push({
        who: 'goldman',
        p: [x, 0, 7.35],
        ...seq(lf, [[0, 'walk', 'proud'], [Math.max(15, dur - 25), 'point', 'grin']]),
        gaze: [23.1, 1.15, 7.35],
      });
      break;
    }

    case 'hook2': {
      // Kitchen (x=140): Chef stands IN THE OPEN at z=7.4 (counter is behind him at z=6.2!)
      P.push({who: 'goldman', p: [140.0, 0, 7.4], ...seq(lf, [[0, 'flex', 'angry'], [25, 'point', 'angry']]), gaze: 'cam'});
      break;
    }

    case 'order1': {
      // Dining Room (x=120): Table sits BETWEEN them at [120.0, 0, 7.0]; waiter walks in from left!
      const dur = (SHOT_START.reject1 ?? 366) - SHOT_START.order1;
      const u = cl(lf / Math.max(1, dur - 30));
      const wx = 117.8 + 1.2 * u;
      P.push({who: 'youngman', p: [wx, 0, 7.0], ...seq(lf, [[0, 'walk', 'happy'], [Math.max(20, dur - 30), 'talk', 'happy']]), gaze: [121.0, 1.4, 7.0]});
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], ...seq(lf, [[0, 'idle', 'smug'], [40, 'talk', 'neutral']]), gaze: [wx, 1.4, 7.0]});
      break;
    }

    case 'reject1': {
      // Customer stands right beside table (x=121.0), full body visible, pointing angrily at fries!
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], ...seq(lf, [[0, 'point', 'angry'], [35, 'cross', 'angry']]), gaze: [120.0, 0.8, 7.0]});
      break;
    }

    case 'retry1': {
      // Chef Crum on left (119.0), Customer on right (121.0), table cleanly between them!
      P.push({who: 'goldman', p: [119.0, 0, 7.0], ...seq(lf, [[0, 'talk', 'happy'], [45, 'slump', 'worried']]), gaze: [121.0, 1.4, 7.0]});
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], ...seq(lf, [[0, 'cross', 'angry'], [35, 'shrug', 'angry']]), gaze: [119.0, 1.4, 7.0]});
      break;
    }

    case 'angry1': {
      // Kitchen (x=140): Chef in the open at z=7.4, boiling mad with red/white steam!
      P.push({who: 'goldman', p: [140.0, 0, 7.4], ...seq(lf, [[0, 'flex', 'angry'], [20, 'cheer', 'angry']]), gaze: 'cam'});
      break;
    }

    case 'slice1': {
      // Kitchen (x=140): Chef stands BESIDE prep counter (x=139.0, z=7.0), facing PrepBoard at x=139.8!
      P.push({who: 'goldman', p: [139.0, 0, 7.0], ...seq(lf, [[0, 'flex', 'angry'], [30, 'point', 'smug']]), gaze: [139.8, 0.85, 7.0]});
      break;
    }

    case 'fry1': {
      // Kitchen (x=140): Chef stands at x=139.3, z=7.1 facing FryerKettle at x=140.2!
      P.push({who: 'goldman', p: [139.3, 0, 7.1], act: 'point', expr: 'smug', gaze: [140.2, 0.85, 7.0]});
      break;
    }

    case 'salt1': {
      // Kitchen (x=140): Chef stands at x=141.0, z=7.1 facing SaltShaker at x=140.4!
      P.push({who: 'goldman', p: [141.0, 0, 7.1], ...seq(lf, [[0, 'cheer', 'grin'], [25, 'flex', 'smug']]), gaze: [140.4, 0.85, 7.0]});
      break;
    }

    case 'peek1': {
      // Dining Room (x=120): Chef peeks from left doorway (118.2), Customer sits/stands by table (121.0)!
      P.push({who: 'goldman', p: [118.2, 0, 6.8], act: 'idle', expr: 'smirk', gaze: [121.0, 1.4, 7.0]});
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], act: 'idle', expr: 'angry', gaze: [120.0, 0.8, 7.0]});
      break;
    }

    case 'bite1': {
      // Customer takes a bite from the plate beside him!
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], ...seq(lf, [[0, 'idle', 'neutral'], [20, 'talk', 'surprised']]), gaze: [120.0, 0.8, 7.0]});
      break;
    }

    case 'shock1': {
      // Tight reaction on customer's shocked/amazed face!
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], act: 'shrug', expr: 'shock', gaze: 'cam'});
      break;
    }

    case 'love1': {
      // Customer cheers on right, stunned Chef on left, table cleanly between them!
      P.push({who: 'shopper2', p: [121.0, 0, 7.0], act: 'cheer', expr: 'grin', gaze: [119.0, 1.4, 7.0]});
      P.push({who: 'goldman', p: [119.0, 0, 7.0], act: 'shrug', expr: 'shock', gaze: [121.0, 1.4, 7.0]});
      break;
    }

    case 'end1': {
      // Showcase Hall (x=160): Both cheering on either side of Saratoga Chips table!
      P.push({who: 'goldman', p: [159.0, 0, 7.1], act: 'cheer', expr: 'proud', gaze: [161.0, 1.4, 7.1]});
      P.push({who: 'shopper2', p: [161.0, 0, 7.1], act: 'cheer', expr: 'grin', gaze: [159.0, 1.4, 7.1]});
      break;
    }

    case 'end2': {
      // Grand finale pull-back with all three characters + Saratoga Chips display!
      P.push({who: 'goldman', p: [159.0, 0, 7.1], act: 'point', expr: 'proud', gaze: 'cam'});
      P.push({who: 'shopper2', p: [161.0, 0, 7.1], act: 'cheer', expr: 'happy', gaze: 'cam'});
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
    clock: 13.0 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
