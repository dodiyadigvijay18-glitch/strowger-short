// 08_pickles staging: Rick's Clips cast, ZERO walking while explaining—characters point, talk, and react to each prop!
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
      // Westminster Hall: guard on watch, thief sneaking toward the glass display case (pure movement)
      P.push({who: 'cop', p: [20.7, 0, 7.5], act: 'idle', expr: 'neutral', gaze: [22.0, 1.4, 6.2]});
      P.push({who: 'preacher', p: [23.8 - Math.min(1, lf / 90) * 1.1, 0, 7.2], act: 'walk', expr: 'smirk', gaze: [22.0, 1.4, 6.2]});
      break;
    }

    case 'heist1': {
      // Glass shattered! Thief running away with trophy while guard reacts in shock
      P.push({who: 'cop', p: [20.8, 0, 7.6], act: 'shrug', expr: 'shock', gaze: [22.0, 1.4, 6.2]});
      P.push({who: 'preacher', p: [22.7 + Math.min(1, lf / 100) * 2.2, 0, 7.4], act: 'walk', expr: 'grin', gaze: [25.5, 1.3, 7.4]});
      break;
    }

    case 'heist2': {
      // Narrator pointing at the stolen Jules Rimet Trophy (no walking while explaining!)
      P.push({who: 'youngman', p: [20.8, 0, 7.6], ...seq(lf, [[0, 'point', 'surprised'], [45, 'talk', 'worried']]), gaze: [22.0, 1.4, 6.2]});
      P.push({who: 'cop', p: [23.2, 0, 7.6], act: 'shrug', expr: 'shock', gaze: [22.0, 1.4, 6.2]});
      break;
    }

    case 'stamps1': {
      // Narrator pointing between £3M Rare Stamps Board and £30k broken case (no walking!)
      P.push({who: 'youngman', p: [20.7, 0, 7.6], ...seq(lf, [[0, 'shrug', 'surprised'], [40, 'point', 'proud'], [110, 'talk', 'smirk']]), gaze: [22.9, 1.5, 6.2]});
      P.push({who: 'cop', p: [23.5, 0, 7.6], act: 'idle', expr: 'worried', gaze: [22.0, 1.4, 6.2]});
      break;
    }

    case 'ransom1': {
      // £15,000 ransom call at the Red British Phone Booth
      P.push({who: 'cop', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'point', 'shock'], [35, 'talk', 'worried']]), gaze: [120.0, 1.5, 6.2]});
      P.push({who: 'shopper2', p: [121.2, 0, 7.6], act: 'idle', expr: 'surprised', gaze: [120.0, 1.5, 6.2]});
      break;
    }

    case 'hunt1': {
      // Scotland Yard Detective Board: 7 days, no clue (shrug/talk, no walking!)
      P.push({who: 'cop', p: [118.8, 0, 7.6], ...seq(lf, [[0, 'point', 'worried'], [50, 'shrug', 'tired']]), gaze: [120.0, 1.5, 6.4]});
      P.push({who: 'shopper2', p: [121.2, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [120.0, 1.5, 6.4]});
      break;
    }

    case 'park1': {
      // South London Park: David Corbett & Pickles strolling together (pure movement beat!)
      const walkX = 148.6 + Math.min(1, lf / 150) * 1.4;
      P.push({who: 'youngman', p: [walkX, 0, 7.5], act: 'walk', expr: 'happy', gaze: [walkX + 1.2, 0.8, 7.0]});
      break;
    }

    case 'sniff1': {
      // Pickles sniffs the newspaper-wrapped bundle under the park bush! David points in curiosity (no walk!)
      P.push({who: 'youngman', p: [148.9, 0, 7.5], ...seq(lf, [[0, 'point', 'surprised'], [45, 'talk', 'worried']]), gaze: [150.2, 0.4, 6.3]});
      break;
    }

    case 'bomb1': {
      // "Is it a bomb?!" David jumps back in shock!
      P.push({who: 'youngman', p: [148.7, 0, 7.6], act: 'shrug', expr: 'shock', gaze: [150.2, 0.4, 6.3]});
      break;
    }

    case 'reveal1': {
      // Torn newspaper -> "BRAZIL 1962" Gold World Cup Trophy revealed! David cheers!
      P.push({who: 'youngman', p: [148.9, 0, 7.5], ...seq(lf, [[0, 'point', 'shock'], [45, 'cheer', 'grin']]), gaze: [150.2, 0.6, 6.3]});
      break;
    }

    case 'suspect1': {
      // Police Station: Cop points sternly at David ("SUSPECT?!")
      P.push({who: 'cop', p: [178.7, 0, 7.6], act: 'point', expr: 'angry', gaze: [181.2, 1.4, 7.6]});
      P.push({who: 'youngman', p: [181.2, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [178.7, 1.4, 7.6]});
      break;
    }

    case 'cleared1': {
      // Cleared! £5,000 Reward!
      P.push({who: 'cop', p: [178.7, 0, 7.6], act: 'talk', expr: 'happy', gaze: [181.2, 1.4, 7.6]});
      P.push({who: 'youngman', p: [181.2, 0, 7.6], act: 'cheer', expr: 'grin', gaze: [180.0, 1.4, 6.3]});
      break;
    }

    case 'finale1': {
      // Dog of the Year Podium + 1 Year Free Dog Food + Silver Medal!
      P.push({who: 'youngman', p: [178.7, 0, 7.6], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'cop', p: [181.3, 0, 7.6], act: 'cheer', expr: 'proud', gaze: 'cam'});
      P.push({who: 'kid', p: [182.3, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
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
