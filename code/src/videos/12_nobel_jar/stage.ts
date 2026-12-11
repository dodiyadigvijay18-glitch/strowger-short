// 12_nobel_jar staging: 1-to-1 character animations copied from "The Jar That Hid Two Nobel Prizes".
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
    case 'march1': {
      // Copenhagen street march + chemist peeking nervously
      P.push({who: 'cop', p: [20.6, 0, 7.6], act: 'walk', expr: 'angry', gaze: [24.0, 1.4, 7.6]});
      P.push({who: 'rancher', p: [21.8, 0, 7.7], act: 'walk', expr: 'angry', gaze: [24.0, 1.4, 7.6], bg: true});
      P.push({who: 'youngman', p: [23.3, 0, 7.6], ...seq(lf, [[0, 'shrug', 'worried'], [80, 'point', 'surprised']]), gaze: [22.0, 1.3, 6.2]});
      break;
    }

    case 'laue_franck1': {
      // Two German physicists who defied Hitler
      P.push({who: 'magee', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'cheer', 'proud'], [75, 'cross', 'angry']]), gaze: 'cam'});
      P.push({who: 'preacher', p: [121.2, 0, 7.6], ...seq(lf, [[0, 'cheer', 'happy'], [75, 'cross', 'angry']]), gaze: 'cam'});
      break;
    }

    case 'border1': {
      // "NO GOLD LEAVES GERMANY" -> Chemist sweating nervously
      P.push({who: 'youngman', p: [118.8, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [120.0, 1.5, 6.2]});
      P.push({who: 'cop', p: [121.2, 0, 7.6], act: 'point', expr: 'angry', gaze: [118.8, 1.4, 7.6]});
      break;
    }

    case 'dissolve1': {
      // Chemist pours Aqua Regia & waits hours while gold dissolves
      P.push({who: 'youngman', p: [148.8, 0, 7.6], ...seq(lf, [[0, 'point', 'worried'], [120, 'idle', 'tired'], [210, 'cheer', 'surprised']]), gaze: [150.0, 1.3, 6.2]});
      break;
    }

    case 'shelf_search1': {
      // Chemist hides jar on shelf -> Soldiers burst in & walk right past it!
      P.push({who: 'youngman', p: [148.6, 0, 7.6], ...seq(lf, [[0, 'point', 'smug'], [90, 'shrug', 'worried']]), gaze: [150.0, 1.7, 6.2]});
      P.push({who: 'cop', p: [151.2, 0, 7.6], ...seq(lf, [[0, 'point', 'angry'], [100, 'walk', 'angry']]), gaze: [150.0, 1.3, 6.2]});
      P.push({who: 'rancher', p: [152.2, 0, 7.7], act: 'cross', expr: 'angry', gaze: [150.0, 1.3, 6.2], bg: true});
      break;
    }

    case 'sweden_return1': {
      // Flees to Sweden -> Returns in 1945 & finds jar untouched!
      P.push({who: 'youngman', p: [148.8, 0, 7.6], ...seq(lf, [[0, 'walk', 'worried'], [90, 'cheer', 'happy']]), gaze: [150.0, 1.6, 6.2]});
      P.push({who: 'cop', p: [151.4, 0, 7.7], act: 'idle', expr: 'angry', gaze: [148.8, 1.4, 7.6], bg: true});
      break;
    }

    case 'atoms1': {
      // Microscopic HNO3 + HCl atom attack on lazy gold spheres!
      P.push({who: 'youngman', p: [178.7, 0, 7.6], act: 'point', expr: 'proud', gaze: [180.0, 1.3, 6.2]});
      break;
    }

    case 'recast1': {
      // Chemical added -> gold precipitates -> Nobel Foundation recasts medals!
      P.push({who: 'youngman', p: [148.8, 0, 7.6], ...seq(lf, [[0, 'point', 'happy'], [100, 'cheer', 'happy']]), gaze: [150.0, 1.3, 6.2]});
      break;
    }

    case 'finale1': {
      // Two scientists receive recast medals on Nobel stage + cheering crowd!
      P.push({who: 'magee', p: [178.5, 0, 7.6], act: 'cheer', expr: 'proud', gaze: 'cam'});
      P.push({who: 'youngman', p: [180.0, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'preacher', p: [181.5, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'woman', p: [182.5, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
      P.push({who: 'kid', p: [177.5, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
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
