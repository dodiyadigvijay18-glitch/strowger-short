// 06_railroad camera: ALWAYS full-body FS/WS, prop-focused targets, nonstop motion, track=0/smooth=0 on location cuts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  train_tilted: [[22.4, 0.85, 6.2], [1.2, 0.85, 0.6]],
  exp_gap: [[120.0, 0.25, 6.5], [0.8, 0.5, 0.6]],
  sun_heat: [[120.2, 1.35, 6.3], [0.8, 1.1, 0.5]],
  sun_kink: [[120.0, 0.25, 6.4], [1.2, 0.5, 0.7]],
  flat_wheel: [[139.3, 1.0, 6.6], [0.65, 0.85, 0.5]],
  cone_wheel: [[139.3, 1.0, 6.6], [0.65, 0.85, 0.5]],
  curve_train: [[160.0, 0.75, 6.45], [1.3, 0.8, 0.7]],
  concrete_slab: [[185.0, 0.25, 6.5], [1.1, 0.5, 0.6]],
  ballast_bed: [[185.0, 0.25, 6.5], [1.2, 0.5, 0.6]],
  rain_ballast: [[185.0, 1.15, 6.5], [1.1, 1.1, 0.6]],
};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: 'dynamic 3/4 FS tracking walking Engineer beside straight track, crossing gate & train',
    keys: [K(R.hook1, 'goldman', 'FS', -36, 10, 46, {move: 'arc', lead: 0, dur: 1.5, push: 1.08, dof: 2})],
  },
  {
    name: 'hook2',
    why: 'focus directly on tilted/derailing train + Engineer jumping in shock',
    keys: [K(R.hook2, ['train_tilted', 'goldman'], 'WS', 22, 12, 46, {push: 1.14, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'setup1',
    why: '3/4 FS tracking Engineer and Passenger walking along track',
    keys: [K(R.setup1, ['goldman', 'shopper2'], 'FS', -30, 12, 46, {move: 'arc', lead: 0.2, dur: 1.5, push: 1.10, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'gap1',
    why: 'start on duo then push directly onto glowing Expansion Gap between rails',
    keys: [
      K(R.gap1, ['goldman', 'shopper2'], 'FS', 20, 11, 45, {push: 1.08, dof: 2}),
      K(R.gap1 + 1.3, ['exp_gap', 'goldman', 'shopper2'], 'FS', 14, 14, 45, {move: 'dolly', dur: 0.9, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'heat1',
    why: 'focus directly on blazing 3D Sun + rising Thermometer with Engineer',
    keys: [K(R.heat1, ['sun_heat', 'goldman'], 'FS', -16, 4, 46, {push: 1.14, dof: 2})],
  },
  {
    name: 'kink1',
    why: 'focus directly on live-buckling red Sun Kink track + reactions',
    keys: [K(R.kink1, ['sun_kink', 'goldman', 'shopper2'], 'FS', 18, 15, 45, {move: 'arc', lead: 0.12, dur: 1.2, push: 1.14, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'cone1',
    why: 'start on duo then push directly onto wobbling red Flat Wheel rig',
    keys: [
      K(R.cone1, ['goldman', 'shopper2'], 'FS', -18, 10, 45, {push: 1.08, dof: 2}),
      K(R.cone1 + 1.2, ['flat_wheel', 'goldman', 'shopper2'], 'FS', -12, 10, 45, {move: 'dolly', dur: 0.9, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'cone2',
    why: 'focus directly on smooth green Cone Wheel rig + Engineer',
    keys: [K(R.cone2, ['cone_wheel', 'goldman'], 'FS', 14, 10, 44, {push: 1.16, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'curve1',
    why: 'focus directly on Train smoothly banking on outdoor CurvedTrack',
    keys: [K(R.curve1, ['curve_train', 'goldman', 'shopper2'], 'FS', -16, 14, 46, {move: 'arc', lead: 0.12, dur: 1.2, push: 1.12, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'stone1',
    why: 'focus directly on cracked ConcreteSlab on outdoor embankment',
    keys: [
      K(R.stone1, ['goldman', 'shopper2'], 'FS', 18, 12, 45, {push: 1.08, dof: 2}),
      K(R.stone1 + 1.0, ['concrete_slab', 'goldman', 'shopper2'], 'FS', 12, 15, 45, {move: 'dolly', dur: 0.9, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'ballast1',
    why: 'focus on crushed stone BallastBed as Engineer walks beside it',
    keys: [K(R.ballast1, ['ballast_bed', 'goldman'], 'FS', -26, 14, 46, {push: 1.08, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'soak1',
    why: 'focus directly on 3D Rain Cloud, raindrops & soaking rings on BallastBed',
    keys: [K(R.soak1, ['rain_ballast', 'goldman', 'shopper2'], 'FS', 16, 12, 46, {push: 1.14, dof: 2})],
  },
  {
    name: 'payoff1',
    why: 'FS two-shot pushing in on Engineer, Passenger and rolling locomotive',
    keys: [K(R.payoff1, ['goldman', 'shopper2'], 'FS', -16, 10, 45, {push: 1.10, dof: 2})],
  },
  {
    name: 'payoff2',
    why: 'grand pull-back WS framing all characters, rolling train+coach & IMPERFECT sign',
    keys: [K(R.payoff2, ['goldman', 'shopper2'], 'WS', 10, 12, 48, {push: 0.92, dof: 2})],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
