// 09_no_dying_law staging: Rick's Clips cast, ZERO walking while explaining, expressive moving holds on every frame!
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
      // Frame 0: Mayor Gerard points at NO DYING! sign, villagers shocked
      P.push({who: 'oldman', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'point', 'proud'], [60, 'talk', 'angry']]), gaze: [22.0, 1.8, 6.2]});
      P.push({who: 'youngman', p: [23.2, 0, 7.6], act: 'shrug', expr: 'shock', gaze: [22.0, 1.8, 6.2]});
      break;
    }

    case 'hook2': {
      // Strict penalty announcement with French gendarme
      P.push({who: 'oldman', p: [20.8, 0, 7.6], act: 'point', expr: 'angry', gaze: [22.0, 1.8, 6.2]});
      P.push({who: 'cop', p: [23.2, 0, 7.6], ...seq(lf, [[0, 'cross', 'angry'], [60, 'point', 'smug']]), gaze: [22.0, 1.8, 6.2]});
      break;
    }

    case 'mock1': {
      // Whole country laughs! "What a joke?!"
      P.push({who: 'youngman', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'cheer', 'grin'], [65, 'shrug', 'happy']]), gaze: [23.2, 1.4, 7.6]});
      P.push({who: 'woman', p: [23.2, 0, 7.6], ...seq(lf, [[0, 'shrug', 'surprised'], [65, 'cheer', 'grin']]), gaze: [20.8, 1.4, 7.6]});
      P.push({who: 'shopper2', p: [24.3, 0, 7.7], act: 'cheer', expr: 'happy', gaze: [22.0, 1.4, 7.6], bg: true});
      break;
    }

    case 'village1': {
      // Sarpourenx, 260 residents (Mayor explains calmly, NO walking!)
      P.push({who: 'oldman', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'point', 'proud'], [70, 'talk', 'neutral']]), gaze: [120.0, 1.7, 6.2]});
      P.push({who: 'woman', p: [121.2, 0, 7.6], act: 'idle', expr: 'neutral', gaze: [118.8, 1.4, 7.6]});
      break;
    }

    case 'cemetery1': {
      // Full Cemetery: 0 plots left!
      P.push({who: 'oldman', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'point', 'worried'], [60, 'shrug', 'sad']]), gaze: [120.0, 1.2, 6.2]});
      P.push({who: 'youngman', p: [121.2, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [120.0, 1.2, 6.2]});
      break;
    }

    case 'court1': {
      // French Courtroom: Judge rejects land request!
      P.push({who: 'preacher', p: [148.8, 0, 7.5], ...seq(lf, [[0, 'point', 'angry'], [90, 'cross', 'smug']]), gaze: [151.2, 1.3, 7.6]});
      P.push({who: 'oldman', p: [151.2, 0, 7.6], ...seq(lf, [[0, 'shrug', 'worried'], [90, 'slump', 'sad']]), gaze: [148.8, 1.4, 7.5]});
      break;
    }

    case 'trapped1': {
      // Evening tension: weeks pass, zero inches left!
      P.push({who: 'oldman', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'shrug', 'worried'], [100, 'point', 'shock'], [180, 'shrug', 'tired']]), gaze: [120.0, 1.2, 6.2]});
      P.push({who: 'youngman', p: [121.2, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [118.8, 1.3, 7.6]});
      break;
    }

    case 'office1': {
      // Mayor sits at office desk, picks up pen & stamps the decree!
      P.push({who: 'oldman', p: [148.8, 0, 7.6], ...seq(lf, [[0, 'talk', 'smug'], [90, 'point', 'proud']]), gaze: [150.0, 1.0, 6.3]});
      break;
    }

    case 'notice1': {
      // Giant NO DYING HERE! poster pinned on wall
      P.push({who: 'oldman', p: [178.7, 0, 7.6], ...seq(lf, [[0, 'point', 'proud'], [110, 'talk', 'angry']]), gaze: [180.0, 1.3, 6.2]});
      P.push({who: 'youngman', p: [181.3, 0, 7.6], act: 'shrug', expr: 'shock', gaze: [180.0, 1.3, 6.2]});
      P.push({who: 'woman', p: [182.3, 0, 7.7], act: 'idle', expr: 'surprised', gaze: [180.0, 1.3, 6.2], bg: true});
      break;
    }

    case 'payoff1': {
      // Comedic gag: Can't put a dead person in jail!
      P.push({who: 'cop', p: [178.7, 0, 7.6], act: 'shrug', expr: 'surprised', gaze: [180.0, 1.0, 6.3]});
      P.push({who: 'youngman', p: [181.3, 0, 7.6], act: 'cheer', expr: 'grin', gaze: [180.0, 1.0, 6.3]});
      break;
    }

    case 'finale1': {
      // Grand celebratory WS: Govt attention gained, village cheered!
      P.push({who: 'oldman', p: [178.7, 0, 7.6], act: 'cheer', expr: 'proud', gaze: 'cam'});
      P.push({who: 'youngman', p: [181.2, 0, 7.6], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'woman', p: [182.2, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
      P.push({who: 'kid', p: [177.7, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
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
