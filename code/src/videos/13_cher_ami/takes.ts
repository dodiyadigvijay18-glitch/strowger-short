// 13_cher_ami camera: 1-to-1 with Visual Preview Sheet (~2.5s framings, WS/FS/Low-angle/Arc/Dolly-in/out, matched prop x-coords).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  trench: [[22.0, 1.0, 6.2], [1.1, 0.9, 0.6]],
  pigeon_desk: [[120.0, 1.0, 6.2], [1.0, 0.9, 0.6]],
  flying_pigeon: [[150.0, 1.5, 6.2], [1.1, 1.1, 0.6]],
  hero_podium: [[180.0, 1.1, 6.3], [1.0, 0.9, 0.6]],
};

export const TAKES: Take[] = [
  {
    name: 'trapped1',
    why: 'Panel 1: Lost Battalion trapped in trench under friendly fire',
    keys: [
      K(R.trapped1, ['prop:trench', 'cop', 'preacher'], 'WS', -22, 13, 47, {move: 'arc', lead: 0, dur: 1.4, push: 1.08, dof: 2}),
      K(R.trapped1 + 4.5, ['prop:trench', 'preacher'], 'FS', 14, 10, 45, {move: 'dolly', dur: 1.3, push: 1.15, dof: 2}),
      K(R.trapped1 + 9.0, ['prop:trench', 'cop'], 'FS', -16, 12, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'pigeon1',
    why: 'Panel 2: Commander ties secret note capsule to Cher Ami',
    keys: [
      K(R.pigeon1, ['prop:pigeon_desk', 'preacher', 'cop'], 'FS', -18, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.pigeon1 + 5.0, 'prop:pigeon_desk', 'FS', 14, 13, 44, {move: 'dolly', dur: 1.3, push: 1.18, dof: 2}),
      K(R.pigeon1 + 10.5, ['prop:pigeon_desk', 'preacher'], 'FS', -14, 11, 45, {move: 'arc', dur: 1.3, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'flight1',
    why: 'Panel 3: Cher Ami shot in chest under gunfire & rises again',
    keys: [
      K(R.flight1, ['prop:flying_pigeon', 'rancher'], 'FS', -16, 7, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.flight1 + 4.0, 'prop:flying_pigeon', 'FS', 18, 8, 45, {move: 'arc', dur: 1.4, push: 1.16, dof: 2}),
      K(R.flight1 + 8.5, ['prop:flying_pigeon', 'cop'], 'WS', -12, 12, 47, {move: 'dolly', dur: 1.2, push: 1.06, dof: 2}),
    ],
  },
  {
    name: 'base1',
    why: 'Message delivered to US Base -> Bombing halted',
    keys: [
      K(R.base1, ['prop:hero_podium', 'preacher', 'cop'], 'FS', -18, 12, 46, {push: 1.12, dof: 2, track: 0, smooth: 0}),
      K(R.base1 + 2.8, ['prop:hero_podium', 'preacher'], 'FS', 14, 11, 45, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'finale1',
    why: 'Panel 4: Hero Pigeon wearing gold medal, 194 saved soldiers cheering!',
    keys: [
      K(R.finale1, ['prop:hero_podium'], 'FS', -10, 12, 44, {push: 1.16, dof: 2}),
      K(R.finale1 + 3.2, ['prop:hero_podium', 'preacher', 'cop'], 'WS', 12, 13, 48, {move: 'dolly', dur: 1.5, push: 0.94, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
