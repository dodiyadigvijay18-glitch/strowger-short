// 06_railroad staging: full-body FS/WS tight framing (~1.8-2.2m apart), stride-matched walking, lively NPCs.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_START} from './timeline';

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

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const K: CarP[] = [
    {p: [12.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [32.0, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  ];

  switch (s.name) {
    case 'hook1': {
      // Stride-matched walk (21.2 -> 23.4 = 2.2m) in front of moving train + crossing gate, clear of kid!
      const dur = (SHOT_START.hook2 ?? 113) - SHOT_START.hook1;
      const u = cl(lf / Math.max(1, dur - 15));
      const x = 21.2 + 2.2 * u;
      P.push({who: 'goldman', p: [x, 0, 8.45], pace: 1.35, ...seq(lf, [[0, 'walk', 'proud'], [Math.max(15, dur - 15), 'point', 'surprised']]), gaze: [x + 1.0, 1.2, 6.2]});
      P.push({who: 'kid', p: [26.4 - 1.4 * u, 0, 8.55], act: 'walk', expr: 'happy', pace: 1.3, bg: true});
      break;
    }

    case 'hook2': {
      // Train tilts on "perfect" track while Engineer jumps in shock!
      P.push({who: 'goldman', p: [22.4, 0, 8.45], act: 'shrug', expr: 'shock', gaze: 'cam'});
      P.push({who: 'woman', p: [24.0, 0, 8.55], act: 'cheer', expr: 'surprised', gaze: [22.4, 1.4, 6.2], bg: true});
      break;
    }

    case 'setup1': {
      // Engineer walks smoothly beside Passenger (1.2 m/s stride!) clear of lamps & hydrant!
      const dur = (SHOT_START.gap1 ?? 330) - SHOT_START.setup1;
      const u = cl(lf / Math.max(1, dur - 25));
      const gx = 21.2 + 2.3 * u;
      const sx = 23.8 + 1.2 * u;
      P.push({who: 'goldman', p: [gx, 0, 8.45], pace: 1.35, ...seq(lf, [[0, 'walk', 'smirk'], [Math.max(20, dur - 25), 'talk', 'proud']]), gaze: [sx, 1.4, 8.45]});
      P.push({who: 'shopper2', p: [sx, 0, 8.45], pace: 1.2, ...seq(lf, [[0, 'walk', 'neutral'], [Math.max(20, dur - 25), 'shrug', 'surprised']]), gaze: [gx, 1.4, 8.45]});
      break;
    }

    case 'gap1': {
      // Yard 1 (x=120): Tight duo framing right beside Expansion Gap!
      P.push({who: 'goldman', p: [118.9, 0, 7.6], ...seq(lf, [[0, 'point', 'proud'], [35, 'talk', 'happy']]), gaze: [120.0, 0.2, 6.5]});
      P.push({who: 'shopper2', p: [121.0, 0, 7.6], act: 'idle', expr: 'surprised', gaze: [120.0, 0.2, 6.5]});
      break;
    }

    case 'heat1': {
      // Under blazing animated Sun + rising Thermometer!
      P.push({who: 'goldman', p: [118.9, 0, 7.6], ...seq(lf, [[0, 'shrug', 'tired'], [25, 'point', 'worried']]), gaze: [120.2, 1.8, 6.3]});
      P.push({who: 'shopper2', p: [121.0, 0, 7.6], act: 'shrug', expr: 'tired', gaze: [120.2, 1.8, 6.3]});
      break;
    }

    case 'kink1': {
      // Track visibly buckles into glowing red S-curve Sun Kink!
      P.push({who: 'goldman', p: [118.8, 0, 7.7], act: 'shrug', expr: 'shock', gaze: [120.0, 0.3, 6.4]});
      P.push({who: 'shopper2', p: [121.1, 0, 7.7], act: 'cheer', expr: 'shock', gaze: [120.0, 0.3, 6.4]});
      break;
    }

    case 'cone1': {
      // Workshop (x=140): Both characters frame the wobbling red Flat Wheel rig in center!
      P.push({who: 'goldman', p: [138.2, 0, 7.5], ...seq(lf, [[0, 'cross', 'angry'], [30, 'point', 'smug']]), gaze: [139.3, 1.05, 6.6]});
      P.push({who: 'shopper2', p: [140.4, 0, 7.5], act: 'shrug', expr: 'worried', gaze: [139.3, 1.05, 6.6]});
      break;
    }

    case 'cone2': {
      // Both characters frame the smooth green Cone Wheel rig in center!
      P.push({who: 'goldman', p: [138.2, 0, 7.5], ...seq(lf, [[0, 'point', 'grin'], [28, 'cheer', 'proud']]), gaze: [139.3, 1.05, 6.6]});
      P.push({who: 'shopper2', p: [140.4, 0, 7.5], act: 'cheer', expr: 'surprised', gaze: [139.3, 1.05, 6.6]});
      break;
    }

    case 'curve1': {
      // Train glides smoothly along CurvedTrack!
      P.push({who: 'goldman', p: [138.8, 0, 7.6], act: 'cheer', expr: 'grin', gaze: [140.0, 0.8, 6.4]});
      P.push({who: 'shopper2', p: [141.1, 0, 7.6], act: 'point', expr: 'happy', gaze: [140.0, 0.8, 6.4]});
      break;
    }

    case 'stone1': {
      // Embankment (x=160): Engineer & Passenger react to cracked ConcreteSlab!
      P.push({who: 'goldman', p: [158.9, 0, 7.6], ...seq(lf, [[0, 'cross', 'angry'], [30, 'shrug', 'smug']]), gaze: [160.0, 0.3, 6.5]});
      P.push({who: 'shopper2', p: [161.0, 0, 7.6], act: 'shrug', expr: 'worried', gaze: [160.0, 0.3, 6.5]});
      break;
    }

    case 'ballast1': {
      // Engineer walks smoothly along rich crushed stone ballast bed!
      const dur = (SHOT_START.soak1 ?? 1031) - SHOT_START.ballast1;
      const u = cl(lf / Math.max(1, dur));
      P.push({who: 'goldman', p: [158.6 + 2.2 * u, 0, 7.6], pace: 1.35, act: 'walk', expr: 'happy', gaze: [160.0, 0.2, 6.5]});
      break;
    }

    case 'soak1': {
      // Rain cloud & shocks soak into stones!
      P.push({who: 'goldman', p: [158.9, 0, 7.6], act: 'point', expr: 'proud', gaze: [160.0, 0.5, 6.5]});
      P.push({who: 'shopper2', p: [161.0, 0, 7.6], act: 'idle', expr: 'surprised', gaze: [160.0, 0.5, 6.5]});
      break;
    }

    case 'payoff1': {
      // Engineer & Passenger together beside rolling locomotive!
      P.push({who: 'goldman', p: [159.0, 0, 7.6], act: 'talk', expr: 'proud', gaze: [160.9, 1.4, 7.6]});
      P.push({who: 'shopper2', p: [160.9, 0, 7.6], act: 'cheer', expr: 'grin', gaze: [159.0, 1.4, 7.6]});
      break;
    }

    case 'payoff2': {
      // Grand WS finale with Engineer, Passenger, Kid NPC & rolling Train+Coach!
      P.push({who: 'goldman', p: [158.8, 0, 7.6], act: 'cheer', expr: 'proud', gaze: 'cam'});
      P.push({who: 'shopper2', p: [160.8, 0, 7.6], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'kid', p: [162.0, 0, 7.7], act: 'cheer', expr: 'happy', gaze: 'cam', bg: true});
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: [],
    things: {},
    clock: 14.0 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
