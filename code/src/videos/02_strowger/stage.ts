// 02_strowger staging: cast from library/characters on the 1930s downtown street & shop interior.
import {TOTAL, shotAt, W} from '../../engine/core/clock';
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
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push(
    {p: [13.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-7.2, 0, 9.45], ry: Math.PI, col: '#a8443a'}
  );

  switch (s.name) {
    case 'hook':
      P.push({
        who: 'preacher',
        p: [0.0, 0, 1.15],
        ry: 0,
        ...seq(lf, [[0, 'point', 'worried'], [60, 'talk', 'proud']]),
        gaze: 'cam',
      });
      break;

    case 'laugh':
      P.push({
        who: 'man',
        p: [-1.1, 0, 6.6],
        ry: Math.PI * 0.12,
        ...seq(lf, [[0, 'point', 'smug'], [45, 'talk', 'happy']]),
        gaze: [0, 1.4, 2.5],
      });
      P.push({
        who: 'youngman',
        p: [0.2, 0, 6.8],
        ry: -Math.PI * 0.15,
        ...seq(lf, [[0, 'talk', 'smirk'], [60, 'cheer', 'happy']]),
        gaze: [0, 1.4, 2.5],
      });
      P.push({
        who: 'grandma',
        p: [1.4, 0, 6.5],
        ry: -Math.PI * 0.2,
        act: 'shrug',
        expr: 'smirk',
        gaze: [0, 1.4, 2.5],
      });
      P.push({
        who: 'preacher',
        p: [0.0, 0, 2.5],
        ry: 0,
        act: 'slump',
        expr: 'sad',
      });
      break;

    case 'empty':
      P.push({
        who: 'preacher',
        p: [0.0, 0, 1.15],
        ry: 0,
        act: 'slump',
        expr: 'sad',
        gaze: 'cam',
      });
      P.push({
        who: 'shopper2',
        p: [6.5, 0, 6.6],
        ry: 0,
        ...seq(lf, [[0, 'cross', 'smug'], [110, 'talk', 'proud']]),
        gaze: 'cam',
      });
      P.push({
        who: 'magee',
        p: [7.3, 0, 6.7],
        ry: -Math.PI * 0.25,
        act: 'talk',
        expr: 'neutral',
        gaze: [6.5, 1.4, 6.6],
      });
      break;

    case 'secret':
      P.push({
        who: 'youngwoman',
        p: [-2.0, 0, 6.6],
        ry: Math.PI * 0.15,
        act: 'talk',
        expr: 'worried',
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [1.2, 0, 2.2],
        ry: 0,
        ...seq(lf, [[0, 'talk', 'smirk'], [120, 'point', 'smug']]),
        gaze: 'cam',
      });
      break;

    case 'machine':
      P.push({
        who: 'preacher',
        p: [0.0, 0, 1.15],
        ry: 0,
        ...seq(lf, [[0, 'point', 'proud'], [W('machine', 'elevator'), 'cheer', 'happy']]),
        gaze: 'cam',
      });
      break;

    case 'karma':
      P.push({
        who: 'preacher',
        p: [-0.9, 0, 6.8],
        ry: 0,
        act: 'cross',
        expr: 'proud',
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [0.9, 0, 6.8],
        ry: -Math.PI * 0.1,
        act: 'slump',
        expr: 'surprised',
        gaze: 'cam',
      });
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
    clock: 9 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
