// 02_strowger camera: 6 continuous takes following 03_CAMERA_GRAMMAR.md (zero OCCL/CAMIN).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  collarbox: [[-0.35, 0.88, 1.95], 0.25],
  phone: [[0.45, 0.85, 1.95], 0.22],
  switchboard: [[1.2, 0.9, 1.5], 0.7],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'workshop MS pushing in onto Almon and the collar-box pins',
    keys: [
      K(R.hook, 'preacher', 'MS', 6, 8, 44, {push: 1.08}),
      K(T('hook', 'pins'), 'preacher', 'MCU', -6, 6, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.1}),
    ],
  },
  {
    name: 'laugh',
    why: 'neighbors outside window laughing, push in to man',
    keys: [
      K(R.laugh, ['man', 'youngman', 'grandma'], 'FS', -8, 6, 46, {push: 1.05}),
      K(T('laugh', 'Almon!'), 'man', 'MCU', 8, 4, 42, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'empty',
    why: 'hard cut to Almon by silent phone, whip along block to smug rival',
    keys: [
      K(R.empty, 'preacher', 'MS', 6, 6, 44, {push: 1.06}),
      K(T('empty', 'rival'), 'shopper2', 'FS', 6, 8, 54, {move: 'whip', lead: 0.2, dur: 0.6, push: 1.08}),
    ],
  },
  {
    name: 'secret',
    why: 'caller on sidewalk, arc into operator at switchboard',
    keys: [
      K(R.secret, 'youngwoman', 'MS', -8, 6, 44, {push: 1.05}),
      K(T('secret', 'operator—'), 'woman', 'MCU', 6, 6, 42, {move: 'arc', lead: 0.3, dur: 0.85, push: 1.1}),
    ],
  },
  {
    name: 'machine',
    why: 'push in on Almon demonstrating the collar-box switch',
    keys: [
      K(R.machine, 'preacher', 'MS', 6, 8, 44, {push: 1.06}),
      K(T('machine', 'pins—'), 'preacher', 'MCU', -6, 8, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.1}),
      K(T('machine', 'elevator'), 'preacher', 'MS', 5, 8, 42, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'karma',
    why: 'golden hour street reveal: Almon proud, rival wife speechless',
    keys: [
      K(R.karma, ['preacher', 'woman'], 'FS', 8, 6, 46, {push: 1.06}),
      K(T('karma', 'wife'), 'woman', 'MCU', -8, 4, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.1}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
