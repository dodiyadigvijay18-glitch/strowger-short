// 15_db_cooper staging: Every character, literal action, mood face, and background NPCs in EVERY shot!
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
    case 'cabin1': {
      // Hook: Cooper in suit inside Flight 305 with Air Hostess & NPC passengers
      P.push({who: 'goldman', p: [21.3, 0, 7.3], act: 'present', expr: 'smirk', gaze: 'cam'});
      P.push({who: 'youngwoman', p: [22.9, 0, 7.3], act: 'shrug', expr: 'worried', gaze: [21.3, 1.4, 7.3]});
      // NPCs
      P.push({who: 'man', p: [20.1, 0, 6.7], sit: true, act: 'idle', expr: 'neutral', gaze: [21.3, 1.4, 7.3], bg: true});
      P.push({who: 'woman', p: [23.8, 0, 6.7], sit: true, act: 'lookSide', expr: 'worried', gaze: [21.3, 1.4, 7.3], bg: true});
      P.push({who: 'shopper', p: [24.6, 0, 7.6], act: 'idle', expr: 'worried', gaze: [21.3, 1.4, 7.3], bg: true});
      break;
    }

    case 'bomb1': {
      // Cooper hands note & opens briefcase showing red bomb sticks -> Air Hostess shocked!
      P.push({who: 'goldman', p: [69.2, 0, 7.4], ...seq(lf, [[0, 'talk', 'smirk'], [200, 'point', 'smirk']]), gaze: [70.9, 1.4, 7.4]});
      P.push({who: 'youngwoman', p: [70.9, 0, 7.4], ...seq(lf, [[0, 'idle', 'neutral'], [210, 'shrug', 'surprised']]), sweat: lf >= 210, gaze: [70.0, 1.0, 6.4]});
      // NPCs
      P.push({who: 'man', p: [68.0, 0, 6.8], sit: true, act: 'lookSide', expr: 'worried', gaze: [70.0, 1.0, 6.4], bg: true});
      P.push({who: 'woman', p: [72.0, 0, 6.8], sit: true, act: 'slump', expr: 'worried', gaze: [70.0, 1.0, 6.4], bg: true});
      P.push({who: 'grandma', p: [73.0, 0, 7.6], act: 'shrug', expr: 'surprised', gaze: [70.0, 1.0, 6.4], bg: true});
      break;
    }

    case 'ransom1': {
      // Seattle Airport: Angry FBI/Cop brings $200k + 4 parachutes; 36 passengers exit!
      const walkOut = cl((lf - 180) / 140);
      P.push({who: 'cop', p: [118.6, 0, 7.5], ...seq(lf, [[0, 'point', 'angry'], [160, 'talk', 'angry']]), gaze: [120.0, 1.2, 6.2]});
      P.push({who: 'goldman', p: [121.3, 0, 7.5], ...seq(lf, [[0, 'present', 'smirk'], [180, 'shrug', 'proud']]), gaze: [120.0, 1.2, 6.2]});
      // NPCs (36 released passengers walking away safely)
      P.push({who: 'woman', p: [122.6 + walkOut * 1.6, 0, 7.7], act: 'walk', expr: 'worried', gaze: [125.0, 1.3, 7.7], bg: true});
      P.push({who: 'shopper', p: [123.5 + walkOut * 1.4, 0, 7.8], act: 'walk', expr: 'happy', gaze: [126.0, 1.3, 7.8], bg: true});
      P.push({who: 'rancher', p: [117.4, 0, 7.8], act: 'idle', expr: 'angry', gaze: [121.3, 1.4, 7.5], bg: true});
      break;
    }

    case 'jump1': {
      // Stormy Night: Boeing 727 rear stair lowers & Cooper jumps out with parachute!
      const dropT = cl((lf - 55) / 160);
      const cooperY = lf < 55 ? 2.1 : Math.max(-0.4, 2.1 - dropT * 2.5);
      const cooperX = 156.7 + dropT * 0.4;
      P.push({who: 'goldman', p: [cooperX, cooperY, 7.3], ...seq(lf, [[0, 'walk', 'smirk'], [55, 'cheer', 'proud']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [153.2, 1.9, 6.4], act: 'shrug', expr: 'surprised', sweat: true, gaze: [cooperX, cooperY + 1.2, 7.3]});
      // NPCs (pilot/crew on ground/cabin)
      P.push({who: 'cop', p: [152.2, 0, 7.8], act: 'point', expr: 'surprised', gaze: [cooperX, cooperY + 1.2, 7.3], bg: true});
      P.push({who: 'man', p: [158.2, 0, 7.8], act: 'lookSide', expr: 'worried', gaze: [cooperX, cooperY + 1.2, 7.3], bg: true});
      break;
    }

    case 'mystery1': {
      // 1980 Riverbank: Kid & FBI find $6,000 in sand -> Case Unsolved!
      P.push({who: 'cop', p: [188.6, 0, 7.5], ...seq(lf, [[0, 'think', 'worried'], [140, 'shrug', 'sad']]), gaze: [190.0, 0.5, 7.0]});
      P.push({who: 'kid', p: [191.2, 0, 7.5], ...seq(lf, [[0, 'point', 'surprised'], [120, 'present', 'happy']]), gaze: [190.0, 0.2, 7.0]});
      // NPCs (FBI search team & locals)
      P.push({who: 'rancher', p: [187.4, 0, 7.7], act: 'lookSide', expr: 'worried', gaze: [190.0, 0.5, 7.0], bg: true});
      P.push({who: 'woman', p: [192.4, 0, 7.7], act: 'think', expr: 'surprised', gaze: 'cam', bg: true});
      P.push({who: 'shopper2', p: [193.3, 0, 7.8], act: 'shrug', expr: 'worried', gaze: 'cam', bg: true});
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
