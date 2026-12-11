// 13_cher_ami staging: Every script action performed on-screen at the exact narrated beat!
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
    case 'trapped1': {
      // Script: Soldiers trapped & ducking under friendly fire, Commander points urgently
      P.push({who: 'cop', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'slump', 'worried'], [120, 'shrug', 'surprised']]), gaze: [22.0, 1.4, 6.2]});
      P.push({who: 'youngman', p: [22.0, 0, 7.7], act: 'slump', expr: 'worried', gaze: [23.2, 1.4, 7.6], bg: true});
      P.push({who: 'preacher', p: [23.2, 0, 7.6], ...seq(lf, [[0, 'point', 'angry'], [120, 'talk', 'worried']]), gaze: [20.8, 1.3, 7.6]});
      break;
    }

    case 'pigeon1': {
      // Script: Commander ties secret note capsule to Cher Ami on field desk
      P.push({who: 'preacher', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'point', 'worried'], [140, 'talk', 'proud']]), gaze: [120.0, 1.1, 6.2]});
      P.push({who: 'cop', p: [121.2, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [120.0, 1.1, 6.2]});
      break;
    }

    case 'flight1': {
      // Script: Enemy shoots at Cher Ami in sky; pigeon staggers & soars again!
      P.push({who: 'rancher', p: [148.8, 0, 7.6], ...seq(lf, [[0, 'point', 'angry'], [150, 'shrug', 'surprised']]), gaze: [150.0, 2.0, 6.2]});
      P.push({who: 'cop', p: [151.2, 0, 7.6], act: 'point', expr: 'worried', gaze: [150.0, 2.0, 6.2]});
      break;
    }

    case 'base1': {
      // Script: Cher Ami reaches US Base -> Commander reads note & halts bombing!
      P.push({who: 'preacher', p: [178.7, 0, 7.6], ...seq(lf, [[0, 'point', 'surprised'], [100, 'cheer', 'happy']]), gaze: [180.0, 1.3, 6.3]});
      P.push({who: 'cop', p: [181.3, 0, 7.6], ...seq(lf, [[0, 'shrug', 'surprised'], [100, 'cheer', 'happy']]), gaze: [180.0, 1.3, 6.3]});
      break;
    }

    case 'finale1': {
      // Script: 194 saved! Soldiers clap & cheer around Hero Pigeon wearing gold medal!
      P.push({who: 'preacher', p: [178.5, 0, 7.6], act: 'cheer', expr: 'proud', gaze: 'cam'});
      P.push({who: 'cop', p: [181.5, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'youngman', p: [177.5, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
      P.push({who: 'woman', p: [182.5, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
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
    clock: 11.0 + f / 30 / 120,
    nStoryCars: 0,
  };
}
