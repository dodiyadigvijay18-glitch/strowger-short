// 03_lemon staging: 12 fast-paced shots across 4 locations (clear of hydrants, lamps, towers, and passing occlusion).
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
      // Clear of hydrant at x=20.5: walk x=21.2 -> 22.6
      const dur = (SHOT_START.hook2 ?? 136) - SHOT_START.hook1;
      const u = cl(lf / Math.max(1, dur - 25));
      const x = 21.2 + 1.4 * u;
      P.push({
        who: 'man',
        p: [x, 0, 7.4],
        ...seq(lf, [[0, 'walk', 'smug'], [Math.max(10, dur - 25), 'flex', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    case 'hook2': {
      P.push({
        who: 'man',
        p: [22.4, 0, 7.4],
        ...seq(lf, [[0, 'cheer', 'grin'], [30, 'flex', 'happy']]),
        gaze: [21.2, 2.7, 5.4],
      });
      break;
    }

    case 'intro': {
      P.push({
        who: 'man',
        p: [22.4, 0, 7.4],
        ...seq(lf, [[0, 'talk', 'smug'], [25, 'point', 'proud']]),
        gaze: 'cam',
      });
      break;
    }

    case 'idea1': {
      // Room 1 (x=120)
      P.push({
        who: 'shopper2',
        p: [119.35, 0, 6.95],
        ...seq(lf, [[0, 'talk', 'smirk'], [40, 'point', 'smug']]),
        gaze: [120.65, 1.4, 6.95],
      });
      P.push({
        who: 'man',
        p: [120.65, 0, 6.95],
        ...seq(lf, [[0, 'idle', 'neutral'], [50, 'shrug', 'surprised']]),
        gaze: [119.35, 1.4, 6.95],
      });
      break;
    }

    case 'idea2': {
      P.push({
        who: 'man',
        p: [120.0, 0, 6.95],
        ...seq(lf, [[0, 'point', 'surprised'], [20, 'cheer', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    case 'test1': {
      P.push({
        who: 'man',
        p: [120.0, 0, 6.95],
        ...seq(lf, [[0, 'flex', 'smug'], [45, 'talk', 'happy']]),
        gaze: [120.1, 1.1, 7.6],
      });
      break;
    }

    case 'test2': {
      P.push({
        who: 'man',
        p: [120.0, 0, 6.95],
        ...seq(lf, [[0, 'talk', 'surprised'], [25, 'cheer', 'grin']]),
        gaze: [120.35, 0.78, 7.7],
      });
      break;
    }

    case 'heist1': {
      // Room 2 (x=140): man walks on left side (138.2 -> 139.2), never crossing in front of woman (140.4)
      const dur = (SHOT_START.busted ?? 882) - SHOT_START.heist1;
      const u = cl(lf / Math.max(1, dur - 45));
      const x = 138.2 + 1.0 * u;
      P.push({
        who: 'man',
        p: [x, 0, 8.55],
        ...seq(lf, [[0, 'walk', 'smug'], [Math.max(15, dur - 45), 'point', 'grin']]),
        gaze: [140.4, 1.4, 6.75],
      });
      P.push({
        who: 'woman',
        p: [140.4, 0, 6.75],
        ...seq(lf, [[0, 'idle', 'worried'], [35, 'cheer', 'shock']]),
        gaze: [139.2, 1.4, 8.55],
      });
      break;
    }

    case 'busted': {
      // Clear of lamp at x=24.75: cop walks 23.7 -> 22.8
      const dur = (SHOT_START.interrog1 ?? 1040) - SHOT_START.busted;
      const u = cl(lf / Math.max(1, dur - 40));
      const copX = 23.7 - 0.9 * u;
      P.push({
        who: 'man',
        p: [21.9, 0, 7.4],
        ...seq(lf, [[0, 'idle', 'smug'], [40, 'slump', 'worried']]),
        gaze: [copX, 1.4, 7.4],
      });
      P.push({
        who: 'cop',
        p: [copX, 0, 7.4],
        ...seq(lf, [[0, 'walk', 'angry'], [Math.max(15, dur - 40), 'point', 'angry']]),
        gaze: [21.9, 1.4, 7.4],
      });
      break;
    }

    case 'interrog1': {
      // Room 3 (x=160)
      P.push({
        who: 'cop',
        p: [160.65, 0, 7.0],
        ...seq(lf, [[0, 'point', 'angry'], [40, 'talk', 'angry']]),
        gaze: [159.4, 1.4, 6.95],
      });
      P.push({
        who: 'man',
        p: [159.4, 0, 6.95],
        ...seq(lf, [[0, 'idle', 'worried'], [30, 'shrug', 'shock']]),
        gaze: [160.0, 0.78, 7.6],
      });
      break;
    }

    case 'punchline': {
      P.push({
        who: 'man',
        p: [159.4, 0, 6.95],
        ...seq(lf, [[0, 'shrug', 'shock'], [25, 'point', 'worried']]),
        gaze: 'cam',
      });
      P.push({
        who: 'cop',
        p: [160.65, 0, 7.0],
        act: 'cross',
        expr: 'tired',
        gaze: [159.4, 1.4, 6.95],
      });
      break;
    }

    case 'ending': {
      P.push({
        who: 'man',
        p: [159.4, 0, 6.95],
        act: 'slump',
        expr: 'sad',
        gaze: 'cam',
      });
      P.push({
        who: 'cop',
        p: [160.65, 0, 7.0],
        ...seq(lf, [[0, 'cross', 'smug'], [40, 'point', 'proud']]),
        gaze: 'cam',
      });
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
