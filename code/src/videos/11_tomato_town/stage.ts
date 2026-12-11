// 11_tomato_town staging: Consistent cast, continuous seq() moving holds, zero frozen characters!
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
      // Frame 0: Citizen lying/shocked under Truth Machine, Police pointing at red tomato!
      P.push({who: 'youngman', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'shrug', 'surprised'], [80, 'slump', 'worried']]), gaze: [22.0, 1.8, 6.2]});
      P.push({who: 'cop', p: [23.2, 0, 7.6], ...seq(lf, [[0, 'point', 'smug'], [80, 'cheer', 'happy']]), gaze: [20.8, 1.4, 7.6]});
      break;
    }

    case 'machine1': {
      // Mayor proudly introduces the Truth Machine in Town Square
      P.push({who: 'magee', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'point', 'proud'], [110, 'talk', 'smug'], [200, 'cheer', 'happy']]), gaze: [22.0, 1.4, 6.2]});
      P.push({who: 'youngman', p: [23.2, 0, 7.6], ...seq(lf, [[0, 'idle', 'surprised'], [120, 'shrug', 'surprised']]), gaze: [22.0, 1.4, 6.2]});
      P.push({who: 'woman', p: [24.3, 0, 7.7], act: 'idle', expr: 'worried', gaze: [22.0, 1.4, 6.2], bg: true});
      break;
    }

    case 'boy1': {
      // Schoolboy lies to Mom ("No school today!") -> Tomato Splat!
      P.push({who: 'kid', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'talk', 'happy'], [110, 'slump', 'surprised']]), gaze: [121.2, 1.4, 7.6]});
      P.push({who: 'woman', p: [121.2, 0, 7.6], ...seq(lf, [[0, 'cross', 'angry'], [110, 'cheer', 'surprised']]), gaze: [118.8, 1.1, 7.6]});
      break;
    }

    case 'shop1': {
      // Fruit shopkeeper lies ("Fresh sweet mangoes!") -> Double Tomato Splat!
      P.push({who: 'shopper', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'point', 'happy'], [115, 'shrug', 'surprised']]), gaze: [121.2, 1.4, 7.6]});
      P.push({who: 'man', p: [121.2, 0, 7.6], ...seq(lf, [[0, 'idle', 'neutral'], [115, 'cheer', 'happy']]), gaze: [118.8, 1.4, 7.6]});
      break;
    }

    case 'honest1': {
      // Whole town terrified into honesty... except Mayor!
      P.push({who: 'youngman', p: [148.8, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [150.0, 1.2, 6.2]});
      P.push({who: 'magee', p: [151.2, 0, 7.6], ...seq(lf, [[0, 'cross', 'smug'], [100, 'point', 'proud']]), gaze: 'cam'});
      break;
    }

    case 'election1': {
      // Election Day! Arrogant Mayor claims "I have NEVER told a single lie!"
      P.push({who: 'magee', p: [180.0, 0, 7.6], ...seq(lf, [[0, 'talk', 'proud'], [110, 'cheer', 'smug']]), gaze: 'cam'});
      P.push({who: 'youngman', p: [178.2, 0, 7.7], act: 'idle', expr: 'neutral', gaze: [180.0, 1.4, 7.6], bg: true});
      P.push({who: 'woman', p: [181.8, 0, 7.7], act: 'idle', expr: 'surprised', gaze: [180.0, 1.4, 7.6], bg: true});
      break;
    }

    case 'avalanche1': {
      // Needle goes RED! Giant Tomato Truck dumps tomatoes on Mayor!
      P.push({who: 'magee', p: [180.0, 0, 7.6], ...seq(lf, [[0, 'shrug', 'surprised'], [90, 'slump', 'sad']]), gaze: [180.0, 2.2, 6.4]});
      P.push({who: 'cop', p: [178.3, 0, 7.6], act: 'point', expr: 'surprised', gaze: [180.0, 1.4, 7.6]});
      P.push({who: 'youngman', p: [181.7, 0, 7.6], act: 'cheer', expr: 'happy', gaze: [180.0, 1.4, 7.6]});
      break;
    }

    case 'finale1': {
      // Mayor becomes tomato chutney, whole town claps and laughs!
      P.push({who: 'magee', p: [180.0, 0, 7.6], act: 'slump', expr: 'tired', gaze: 'cam'});
      P.push({who: 'youngman', p: [178.4, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'woman', p: [181.6, 0, 7.6], act: 'cheer', expr: 'happy', gaze: 'cam'});
      P.push({who: 'kid', p: [177.3, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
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
