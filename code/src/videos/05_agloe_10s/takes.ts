import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  map: [[6.5, 0.78, 6.4], [0.62, 0.25, 0.45]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'start tight on the fake AGLOE map, pull back to reveal Otto and Ernest on the 1930s street',
    keys: [
      K(R.hook, 'prop:map', 'MCU', 8, 30, 38, {push: 1.12}),
      K(1.8, ['magee', 'youngman'], 'FS', 14, 8, 42, {move: 'pullpush', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'setup',
    why: 'push in on Otto explaining the copyright trap, then arc to both mapmakers',
    keys: [
      K(R.setup, 'magee', 'MS', 18, 6, 40, {push: 1.06}),
      K(7.0, ['magee', 'youngman'], 'FS', -12, 8, 42, {move: 'arc', dur: 0.9, push: 1.05}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
