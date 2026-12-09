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
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push(
    {p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [17.25, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  );
  switch (s.name) {
    case 'hook':
      P.push({
        who: 'magee',
        p: [5.75, 0, 5.6],
        ...seq(lf, [[0, 'idle', 'smirk'], [54, 'present', 'proud']]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [7.45, 0, 5.9],
        ...seq(lf, [[0, 'idle', 'surprised'], [70, 'idle', 'happy']]),
      });
      break;
    case 'setup':
      P.push({
        who: 'magee',
        p: [5.75, 0, 5.6],
        ...seq(lf, [[0, 'present', 'worried'], [80, 'idle', 'smirk']]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [7.45, 0, 5.9],
        ...seq(lf, [[0, 'idle', 'worried'], [90, 'present', 'smug']]),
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
    clock: 9.5 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
