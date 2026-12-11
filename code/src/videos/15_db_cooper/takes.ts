// 15_db_cooper camera: Varied Rick's Clips framings (~2.5-3.5s) across Flight 305, Seattle Tarmac, Night Jump & 1980 Riverbank!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  cabin1: [[22.0, 1.3, 6.2], [1.2, 1.0, 0.7]],
  bomb: [[70.0, 1.1, 6.4], [1.0, 0.9, 0.6]],
  ransom: [[120.0, 1.1, 6.2], [1.2, 1.0, 0.7]],
  jump: [[155.0, 2.0, 6.2], [1.4, 1.4, 0.8]],
  river: [[190.0, 1.2, 6.2], [1.2, 1.0, 0.7]],
};

export const TAKES: Take[] = [
  {
    name: 'cabin1',
    why: 'Hook: Mystery man hijacks Flight 305, takes $200k & vanishes into thin air',
    keys: [
      K(R.cabin1, ['prop:cabin1', 'goldman', 'youngwoman'], 'WS', -16, 12, 47, {move: 'arc', lead: 0, dur: 1.4, push: 1.08, dof: 2}),
      K(R.cabin1 + 4.0, ['goldman', 'youngwoman'], 'FS', 14, 10, 44, {move: 'dolly', dur: 1.3, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'bomb1',
    why: 'Nov 24 1971: Cooper hands note to Air Hostess & opens briefcase showing red bomb sticks',
    keys: [
      K(R.bomb1, ['prop:bomb', 'goldman', 'youngwoman'], 'WS', -18, 11, 46, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.bomb1 + 4.5, ['goldman', 'prop:bomb'], 'FS', 12, 10, 44, {move: 'dolly', dur: 1.3, push: 1.16, dof: 2}),
      K(R.bomb1 + 8.5, ['prop:bomb', 'youngwoman', 'goldman'], 'FS', -14, 10, 45, {move: 'arc', dur: 1.3, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'ransom1',
    why: 'Seattle Tarmac: Angry FBI brings $200,000 + 4 parachutes; 36 passengers released',
    keys: [
      K(R.ransom1, ['prop:ransom', 'cop', 'goldman'], 'WS', -16, 11, 47, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.ransom1 + 4.2, ['prop:ransom', 'cop'], 'FS', 14, 10, 44, {move: 'dolly', dur: 1.3, push: 1.16, dof: 2}),
      K(R.ransom1 + 8.5, ['goldman', 'woman', 'shopper'], 'WS', -12, 11, 46, {move: 'arc', dur: 1.3, push: 1.06, dof: 2}),
    ],
  },
  {
    name: 'jump1',
    why: 'Stormy Night: Rear airstair lowers & Cooper jumps out with parachute & cash!',
    keys: [
      K(R.jump1, ['prop:jump', 'goldman', 'youngwoman'], 'WS', -18, 10, 47, {push: 1.06, dof: 2, track: 0, smooth: 0}),
      K(R.jump1 + 4.0, ['prop:jump', 'goldman'], 'FS', 14, 8, 45, {move: 'dolly', dur: 1.4, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'mystery1',
    why: '1980 Riverbank: $6,000 found in sand, 45-year FBI hunt ends -> Case Unsolved!',
    keys: [
      K(R.mystery1, ['prop:river', 'cop', 'kid'], 'WS', -16, 11, 47, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.mystery1 + 4.5, ['prop:river', 'cop', 'woman'], 'WS', 12, 12, 48, {move: 'dolly', dur: 1.5, push: 0.96, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
