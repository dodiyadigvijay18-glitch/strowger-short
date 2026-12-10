// 10_tarrare_spy staging: Rick's Clips cast, ZERO walking while explaining, expressive moving holds on every frame!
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
      // Frame 0: Tarrare cheering at 4x Army Rations, French Officer shocked!
      P.push({who: 'youngman', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'cheer', 'grin'], [90, 'point', 'happy']]), gaze: [22.0, 1.2, 6.2]});
      P.push({who: 'cop', p: [23.2, 0, 7.6], ...seq(lf, [[0, 'shrug', 'shock'], [110, 'point', 'surprised']]), gaze: [20.8, 1.4, 7.6]});
      break;
    }

    case 'hungry1': {
      // 4x rations still not enough; skinny Tarrare mystifies officer & doctor
      P.push({who: 'youngman', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'shrug', 'worried'], [140, 'point', 'grin']]), gaze: [23.2, 1.4, 7.6]});
      P.push({who: 'cop', p: [23.2, 0, 7.6], ...seq(lf, [[0, 'cross', 'surprised'], [140, 'shrug', 'shock']]), gaze: [20.8, 1.4, 7.6]});
      P.push({who: 'magee', p: [24.3, 0, 7.7], act: 'idle', expr: 'surprised', gaze: [20.8, 1.4, 7.6], bg: true});
      break;
    }

    case 'feast1': {
      // Doctors test Tarrare: 15-person feast + basket of apples + stones!
      P.push({who: 'magee', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'point', 'surprised'], [120, 'shrug', 'shock']]), gaze: [120.0, 1.2, 6.2]});
      P.push({who: 'youngman', p: [121.2, 0, 7.6], ...seq(lf, [[0, 'cheer', 'grin'], [120, 'point', 'happy']]), gaze: [120.0, 1.2, 6.2]});
      P.push({who: 'woman', p: [122.3, 0, 7.7], act: 'shrug', expr: 'shock', gaze: [121.2, 1.4, 7.6], bg: true});
      break;
    }

    case 'general1': {
      // French General Beauharnais ponders: can we use this in war?
      P.push({who: 'preacher', p: [148.8, 0, 7.6], ...seq(lf, [[0, 'talk', 'smug'], [90, 'point', 'proud']]), gaze: [151.2, 1.4, 7.6]});
      P.push({who: 'youngman', p: [151.2, 0, 7.6], act: 'idle', expr: 'neutral', gaze: [148.8, 1.4, 7.6]});
      break;
    }

    case 'spybox1': {
      // General orders Tarrare to swallow the secret wooden message box!
      P.push({who: 'preacher', p: [148.8, 0, 7.6], ...seq(lf, [[0, 'point', 'angry'], [100, 'talk', 'proud']]), gaze: [150.0, 1.1, 6.3]});
      P.push({who: 'youngman', p: [151.2, 0, 7.6], ...seq(lf, [[0, 'shrug', 'surprised'], [100, 'cheer', 'grin']]), gaze: [150.0, 1.1, 6.3]});
      break;
    }

    case 'plan1': {
      // Plan: cross Prussian border & retrieve the secret message
      P.push({who: 'preacher', p: [148.8, 0, 7.6], act: 'point', expr: 'smug', gaze: [150.0, 1.0, 6.3]});
      P.push({who: 'youngman', p: [151.2, 0, 7.6], act: 'point', expr: 'proud', gaze: [150.0, 1.0, 6.3]});
      break;
    }

    case 'caught1': {
      // Prussian soldiers catch Tarrare at border checkpoint!
      P.push({who: 'cop', p: [178.7, 0, 7.6], act: 'point', expr: 'angry', gaze: [181.3, 1.4, 7.6]});
      P.push({who: 'youngman', p: [181.3, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [178.7, 1.4, 7.6]});
      P.push({who: 'rancher', p: [177.6, 0, 7.7], act: 'cross', expr: 'angry', gaze: [181.3, 1.4, 7.6], bg: true});
      break;
    }

    case 'boxreveal1': {
      // Secret wooden box discovered from his stomach!
      P.push({who: 'cop', p: [178.7, 0, 7.6], ...seq(lf, [[0, 'point', 'shock'], [80, 'shrug', 'surprised']]), gaze: [180.0, 1.1, 6.2]});
      P.push({who: 'youngman', p: [181.3, 0, 7.6], act: 'slump', expr: 'worried', gaze: [180.0, 1.1, 6.2]});
      break;
    }

    case 'gallows1': {
      // Angry Prussian General sentences him to hang!
      P.push({who: 'preacher', p: [178.7, 0, 7.6], act: 'point', expr: 'angry', gaze: [181.3, 1.4, 7.6]});
      P.push({who: 'youngman', p: [181.3, 0, 7.6], act: 'slump', expr: 'sad', gaze: [178.7, 1.4, 7.6]});
      break;
    }

    case 'finale1': {
      // Spared at last second! Weirdest spy in history!
      P.push({who: 'youngman', p: [180.0, 0, 7.6], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'magee', p: [178.4, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'woman', p: [181.6, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'kid', p: [177.4, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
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
