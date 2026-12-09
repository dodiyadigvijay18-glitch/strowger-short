// 07_camel camera: ALWAYS full-body FS/WS, prop-focused targets, camera NEVER rests, track=0/smooth=0 on location cuts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  camel_myth: [[22.0, 1.35, 6.2], [1.1, 0.9, 0.6]],
  fat_stand: [[120.0, 0.85, 6.4], [1.0, 0.8, 0.5]],
  droop_hump: [[120.0, 1.35, 6.3], [1.0, 0.85, 0.6]],
  oasis_100l: [[150.2, 0.95, 6.1], [1.3, 0.95, 0.7]],
  blood_cells: [[150.0, 0.95, 6.4], [1.0, 0.8, 0.5]],
  kidney_saver: [[180.0, 0.95, 6.4], [0.9, 0.8, 0.5]],
};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: 'dynamic 3/4 FS tracking walking Engineer beside HeroCamel with water myth',
    keys: [K(R.hook1, ['camel_myth', 'goldman'], 'FS', -28, 10, 46, {move: 'arc', lead: 0, dur: 1.5, push: 1.08, dof: 2})],
  },
  {
    name: 'hook2',
    why: 'focus on busted water myth X on Camel hump + shocked reactions',
    keys: [K(R.hook2, ['camel_myth', 'goldman', 'shopper2'], 'FS', 20, 12, 46, {push: 1.14, dof: 2})],
  },
  {
    name: 'setup1',
    why: '3/4 FS tracking walking duo beside Camel under blazing DesertSun',
    keys: [K(R.setup1, ['goldman', 'shopper2'], 'FS', -24, 8, 46, {move: 'arc', lead: 0.15, dur: 1.5, push: 1.10, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'fat1',
    why: 'start on duo then dolly onto Water Tank X vs Golden Fat Fuel Tank stand',
    keys: [
      K(R.fat1, ['goldman', 'shopper2'], 'FS', 18, 11, 45, {push: 1.08, dof: 2}),
      K(R.fat1 + 1.5, ['fat_stand', 'goldman', 'shopper2'], 'FS', 10, 13, 45, {move: 'dolly', dur: 0.9, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'droop1',
    why: '3/4 FS tracking Engineer walking beside Camel',
    keys: [K(R.droop1, ['droop_hump', 'goldman'], 'FS', -26, 11, 46, {push: 1.12, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'droop2',
    why: 'push onto deflating/drooping Camel hump + shocked reactions',
    keys: [K(R.droop2, ['droop_hump', 'goldman', 'shopper2'], 'FS', 18, 12, 45, {move: 'arc', lead: 0.12, dur: 1.2, push: 1.14, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'drink1',
    why: 'focus directly on Camel drinking at OasisPool100L + 100L meter',
    keys: [K(R.drink1, ['oasis_100l', 'goldman', 'shopper2'], 'FS', -16, 12, 46, {push: 1.12, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'blood1',
    why: 'focus directly on expanding 3D OvalBloodCells + reactions',
    keys: [K(R.blood1, ['blood_cells', 'goldman', 'shopper2'], 'FS', 16, 11, 45, {push: 1.14, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'kidney1',
    why: 'FS framing Engineer beside Camel under blazing sun',
    keys: [K(R.kidney1, 'goldman', 'FS', -22, 10, 45, {push: 1.12, dof: 2})],
  },
  {
    name: 'kidney2',
    why: 'focus directly on KidneyWaterSaver catching blue water drops',
    keys: [K(R.kidney2, ['kidney_saver', 'goldman', 'shopper2'], 'FS', 16, 12, 45, {push: 1.14, dof: 2})],
  },
  {
    name: 'payoff1',
    why: 'FS two-shot pushing in on Engineer and Passenger beside Camel',
    keys: [K(R.payoff1, ['goldman', 'shopper2'], 'FS', -14, 10, 45, {push: 1.10, dof: 2})],
  },
  {
    name: 'payoff2',
    why: 'grand pull-back WS framing all characters, Camel, Oasis & BLOOD=MAGIC sign',
    keys: [K(R.payoff2, ['goldman', 'shopper2'], 'WS', 10, 12, 48, {push: 0.92, dof: 2})],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
