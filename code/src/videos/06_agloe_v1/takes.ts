import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  map: [[6.5, 0.78, 6.4], [0.62, 0.25, 0.45]],
  rivalMap: [[22.0, 0.78, 6.4], [0.62, 0.25, 0.45]],
  crossroads: [[120.0, 1.2, 12.0], [2.4, 1.2, 2.4]],
  store: [[120.0, 2.1, 6.0], [3.2, 2.0, 2.5]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'tight on fake AGLOE map, pull back to reveal Otto and Ernest',
    keys: [
      K(R.hook, 'prop:map', 'MCU', 8, 30, 38, {push: 1.12}),
      K(1.8, ['magee', 'youngman'], 'FS', 14, 8, 42, {move: 'pullpush', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'setup',
    why: 'push in on Otto, arc to both mapmakers',
    keys: [
      K(R.setup, 'magee', 'MS', 18, 6, 40, {push: 1.06}),
      K(8.2, ['magee', 'youngman'], 'FS', -12, 8, 42, {move: 'arc', dur: 1.0, push: 1.05}),
    ],
  },
  {
    name: 'trap',
    why: 'empty Catskills dirt-road crossroads with Otto and Ernest',
    keys: [
      K(R.trap, ['magee', 'youngman'], 'WS', 14, 10, 44, {push: 1.08}),
      K(17.5, 'magee', 'MS', -16, 6, 40, {move: 'arc', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'laugh',
    why: 'coworkers laughing at Otto on the street',
    keys: [
      K(R.laugh, ['goldman', 'shopper2'], 'FS', 10, 8, 42, {push: 1.08}),
      K(26.2, 'magee', 'MCU', -12, 4, 38, {move: 'pullpush', dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'caught',
    why: 'Rand McNally rival map with AGLOE, Otto furious',
    keys: [
      K(R.caught, 'prop:rivalMap', 'MCU', 6, 30, 38, {push: 1.1}),
      K(35.0, ['magee', 'preacher'], 'FS', 12, 8, 42, {move: 'pullpush', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'twist',
    why: 'reveal AGLOE GENERAL STORE at the crossroads with rancher, smug rival, shocked Otto',
    keys: [
      K(R.twist, ['magee', 'rancher', 'preacher'], 'WS', 10, 10, 44, {push: 1.1}),
      K(47.0, ['rancher', 'preacher'], 'FS', -12, 6, 42, {move: 'arc', dur: 1.0, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
