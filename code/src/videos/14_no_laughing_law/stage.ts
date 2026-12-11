// 14_no_laughing_law staging: Every character, literal action, and lively background NPCs in EVERY shot!
import {TOTAL, shotAt} from '../../engine/core/clock';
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

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];

  switch (s.name) {
    case 'law1': {
      // Khadoos Mayor (angry red face) announces $500 No Laughing Law; nervous citizens + NPC crowd watch
      P.push({who: 'goldman', p: [21.1, 0, 7.6], ...seq(lf, [[0, 'point', 'angry'], [150, 'talk', 'angry'], [240, 'flex', 'angry']]), gaze: [22.8, 1.4, 7.6]});
      P.push({who: 'woman', p: [22.8, 0, 7.6], ...seq(lf, [[0, 'idle', 'worried'], [180, 'slump', 'sad']]), gaze: [21.1, 1.4, 7.6]});
      // NPCs
      P.push({who: 'shopper', p: [23.8, 0, 7.7], act: 'slump', expr: 'worried', gaze: [21.1, 1.4, 7.6], bg: true});
      P.push({who: 'man', p: [19.8, 0, 7.8], act: 'idle', expr: 'worried', gaze: [21.1, 1.4, 7.6], bg: true});
      P.push({who: 'grandma', p: [24.6, 0, 7.9], act: 'slump', expr: 'sad', gaze: [21.1, 1.4, 7.6], bg: true});
      break;
    }

    case 'arrest1': {
      // Boy accidentally smiles -> Police Officer rushes in angrily & arrests him while NPC bystanders react!
      const copWalk = cl(lf / 90);
      const copX = 71.5 - copWalk * 1.65;
      P.push({who: 'youngman', p: [69.0, 0, 7.6], ...seq(lf, [[0, 'wave', 'happy'], [160, 'shrug', 'surprised'], [220, 'slump', 'worried']]), sweat: lf >= 160, gaze: [copX, 1.4, 7.6]});
      P.push({who: 'cop', p: [copX, 0, 7.6], ...seq(lf, [[0, 'walk', 'angry'], [90, 'point', 'angry'], [200, 'push', 'angry']]), gaze: [69.0, 1.4, 7.6]});
      // NPCs
      P.push({who: 'woman', p: [67.8, 0, 7.7], act: 'shrug', expr: 'surprised', gaze: [69.0, 1.4, 7.6], bg: true});
      P.push({who: 'shopper2', p: [72.4, 0, 7.8], act: 'lookSide', expr: 'worried', gaze: [69.0, 1.4, 7.6], bg: true});
      P.push({who: 'rancher', p: [66.9, 0, 7.9], act: 'idle', expr: 'worried', gaze: [69.0, 1.4, 7.6], bg: true});
      break;
    }

    case 'gloomy1': {
      // Whole town + background NPCs walk slumped & sad (pale blue faces) in fear
      const drift = Math.sin(lf * 0.03) * 0.35;
      P.push({who: 'woman', p: [118.6 + drift, 0, 7.6], act: 'tired', expr: 'sad', sweat: true, gaze: [120.0, 1.2, 7.6]});
      P.push({who: 'man', p: [120.0 - drift * 0.5, 0, 7.6], act: 'slump', expr: 'sad', gaze: 'cam'});
      P.push({who: 'shopper', p: [121.4 + drift * 0.4, 0, 7.6], act: 'tiredWalk', expr: 'worried', gaze: [120.0, 1.2, 7.6]});
      // NPCs
      P.push({who: 'grandma', p: [117.3 + drift * 0.2, 0, 7.9], act: 'slump', expr: 'sad', gaze: [120.0, 1.2, 7.6], bg: true});
      P.push({who: 'youngwoman', p: [122.7 - drift * 0.3, 0, 7.8], act: 'tired', expr: 'sad', gaze: [120.0, 1.2, 7.6], bg: true});
      break;
    }

    case 'court1': {
      // Courtroom: Angry Mayor yells at Judge; Kid sneaks behind & drops banana peel; courtroom NPC gallery watches!
      const sneak = cl((lf - 140) / 110);
      const kidX = 162.8 + sneak * 1.9;
      P.push({who: 'magee', p: [165.0, 0.35, 5.6], sit: true, ...seq(lf, [[0, 'think', 'neutral'], [180, 'lookSide', 'surprised']]), gaze: [164.3, 1.4, 7.5]});
      P.push({who: 'goldman', p: [164.3, 0, 7.5], ...seq(lf, [[0, 'point', 'angry'], [160, 'talk', 'angry']]), gaze: [165.0, 1.5, 5.6]});
      P.push({who: 'kid', p: [kidX, 0, 7.65], ...seq(lf, [[0, 'idle', 'smirk'], [140, 'walk', 'smirk'], [250, 'shrug', 'happy']]), gaze: [165.3, 0.2, 7.5]});
      // NPCs
      P.push({who: 'cop', p: [166.8, 0, 7.6], act: 'idle', expr: 'neutral', gaze: [164.3, 1.4, 7.5], bg: true});
      P.push({who: 'woman', p: [162.0, 0, 7.8], act: 'idle', expr: 'worried', gaze: [164.3, 1.4, 7.5], bg: true});
      P.push({who: 'shopper2', p: [167.8, 0, 7.8], act: 'lookSide', expr: 'worried', gaze: [164.3, 1.4, 7.5], bg: true});
      break;
    }

    case 'slip1': {
      // Mayor steps forward (0..40), steps on peel -> FLIES UP into the air (40..85) -> DHADAM lands on floor (85+); NPC gallery reacts!
      const walkT = cl(lf / 40);
      const flyT = cl((lf - 40) / 45);
      const mayorX = lf < 40 ? 164.3 + walkT * 1.0 : 165.3 + flyT * 0.35;
      const mayorY = lf >= 40 && lf < 85 ? Math.sin(flyT * Math.PI) * 1.85 : 0;
      P.push({who: 'magee', p: [165.0, 0.35, 5.6], sit: true, ...seq(lf, [[0, 'idle', 'neutral'], [55, 'cheer', 'happy']]), gaze: [mayorX, 1.0, 7.5]});
      P.push({who: 'goldman', p: [mayorX, mayorY, 7.5], ...seq(lf, [[0, 'walk', 'angry'], [40, 'shrug', 'surprised'], [85, 'slump', 'tired']]), sweat: lf >= 40, gaze: 'cam'});
      P.push({who: 'kid', p: [163.9, 0, 7.65], ...seq(lf, [[0, 'idle', 'smirk'], [50, 'cheer', 'happy']]), gaze: [mayorX, 1.0, 7.5]});
      P.push({who: 'cop', p: [166.8, 0, 7.6], ...seq(lf, [[0, 'idle', 'neutral'], [60, 'cheer', 'happy']]), gaze: [mayorX, 1.0, 7.5]});
      // NPCs
      P.push({who: 'woman', p: [162.3, 0, 7.8], ...seq(lf, [[0, 'idle', 'surprised'], [60, 'cheer', 'happy']]), gaze: [mayorX, 1.0, 7.5], bg: true});
      P.push({who: 'youngman', p: [167.8, 0, 7.8], ...seq(lf, [[0, 'idle', 'surprised'], [60, 'bounce', 'happy']]), gaze: [mayorX, 1.0, 7.5], bg: true});
      break;
    }

    case 'finale1': {
      // Judge, Cop, Kid & full NPC crowd laugh uproariously (happy rosy faces); Mayor slumps & cancels law!
      P.push({who: 'magee', p: [165.0, 0.35, 5.6], sit: true, act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'goldman', p: [165.5, 0, 7.5], act: 'slump', expr: 'sad', sweat: true, gaze: 'cam'});
      P.push({who: 'kid', p: [163.8, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'cop', p: [166.8, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      // NPCs
      P.push({who: 'woman', p: [162.7, 0, 7.7], act: 'bounce', expr: 'happy', gaze: 'cam', bg: true});
      P.push({who: 'youngman', p: [167.8, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
      P.push({who: 'grandma', p: [161.8, 0, 7.9], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
      P.push({who: 'shopper2', p: [168.6, 0, 7.9], act: 'bounce', expr: 'happy', gaze: 'cam', bg: true});
      break;
    }
  }

  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {lanes: [], poles: [], posts: [], hydrants: [], trees: [], crates: [], carts: [], people: [], bins: []},
    clock: 0,
    nStoryCars: 0,
  };
}
