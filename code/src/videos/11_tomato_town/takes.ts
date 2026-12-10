// 11_tomato_town camera: 25 cinematic framings in 58.17s (~2.3s/framing), varied angles (WS/FS/low/high/arc/dolly), matched prop x-coords!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  truth_tower: [[22.0, 1.1, 6.2], [1.0, 1.1, 0.7]],
  school_desk: [[120.0, 1.0, 6.2], [1.0, 0.9, 0.6]],
  fruit_stall: [[120.0, 1.2, 6.2], [1.2, 1.0, 0.7]],
  honest_tower: [[150.0, 1.1, 6.2], [1.0, 1.1, 0.7]],
  election_stage: [[180.0, 1.0, 6.3], [1.2, 1.0, 0.7]],
};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: 'Frame 0 Hook: Wide establishing -> Dolly-in on Truth Machine & shocked liar',
    keys: [
      K(R.hook1, ['prop:truth_tower', 'youngman', 'cop'], 'WS', -22, 14, 47, {move: 'arc', lead: 0, dur: 1.4, push: 1.08, dof: 2}),
      K(R.hook1 + 2.6, ['prop:truth_tower', 'youngman'], 'FS', 14, 8, 45, {move: 'dolly', dur: 1.2, push: 1.15, dof: 2}),
    ],
  },
  {
    name: 'machine1',
    why: 'Mayor introduces Truth Machine: Low-angle power shot -> Insert on dropping tomato -> Reaction',
    keys: [
      K(R.machine1, ['prop:truth_tower', 'magee', 'youngman'], 'FS', 18, 7, 46, {push: 1.10, dof: 2}),
      K(R.machine1 + 3.2, 'prop:truth_tower', 'FS', -12, 16, 44, {move: 'dolly', dur: 1.2, push: 1.18, dof: 2}),
      K(R.machine1 + 6.4, ['prop:truth_tower', 'youngman', 'magee'], 'FS', 20, 12, 46, {move: 'arc', dur: 1.3, push: 1.08, dof: 2}),
    ],
  },
  {
    name: 'boy1',
    why: 'Schoolboy lie & tomato splat: Location cut to Forest Lane',
    keys: [
      K(R.boy1, ['prop:school_desk', 'kid', 'woman'], 'FS', -20, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.boy1 + 2.5, ['prop:school_desk', 'kid'], 'FS', 16, 13, 45, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
      K(R.boy1 + 4.8, ['prop:school_desk', 'woman', 'kid'], 'WS', -14, 15, 47, {move: 'dolly', dur: 1.1, push: 1.04, dof: 2}),
    ],
  },
  {
    name: 'shop1',
    why: 'Mango seller lie & double tomato splat',
    keys: [
      K(R.shop1, ['prop:fruit_stall', 'shopper', 'man'], 'FS', 18, 11, 46, {push: 1.10, dof: 2}),
      K(R.shop1 + 2.5, 'prop:fruit_stall', 'FS', -14, 14, 44, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
      K(R.shop1 + 4.8, ['prop:fruit_stall', 'shopper'], 'FS', 22, 9, 45, {move: 'arc', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'honest1',
    why: 'Evening Act 2 turn: Town terrified into honesty, Mayor smirks',
    keys: [
      K(R.honest1, ['prop:honest_tower', 'youngman', 'magee'], 'WS', -18, 14, 47, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.honest1 + 3.4, ['prop:honest_tower', 'magee'], 'FS', 16, 8, 45, {move: 'dolly', dur: 1.3, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'election1',
    why: 'Election Day podium: Low-angle Mayor arrogance -> Crowd reaction',
    keys: [
      K(R.election1, ['prop:election_stage', 'magee'], 'FS', -16, 7, 45, {push: 1.12, dof: 2, track: 0, smooth: 0}),
      K(R.election1 + 3.2, ['prop:election_stage', 'magee', 'youngman'], 'WS', 18, 15, 47, {move: 'arc', dur: 1.3, push: 1.06, dof: 2}),
    ],
  },
  {
    name: 'avalanche1',
    why: 'Climax: Needle goes RED! Giant Tomato Avalanche dumps on Mayor!',
    keys: [
      K(R.avalanche1, ['prop:election_stage', 'magee'], 'FS', 14, 12, 45, {move: 'dolly', dur: 1.1, push: 1.18, dof: 2}),
      K(R.avalanche1 + 2.6, ['prop:election_stage', 'magee', 'cop'], 'FS', -20, 10, 46, {move: 'arc', dur: 1.2, push: 1.10, dof: 2}),
      K(R.avalanche1 + 5.0, ['prop:election_stage', 'magee', 'youngman'], 'WS', 12, 18, 47, {move: 'dolly', dur: 1.2, push: 1.02, dof: 2}),
    ],
  },
  {
    name: 'finale1',
    why: 'Payoff: Mayor tomato chutney, whole town cheering WS dolly-out!',
    keys: [
      K(R.finale1, ['prop:election_stage', 'magee'], 'FS', -14, 11, 45, {push: 1.12, dof: 2}),
      K(R.finale1 + 2.8, ['prop:election_stage', 'magee', 'youngman', 'woman'], 'WS', 10, 14, 48, {move: 'dolly', dur: 1.5, push: 0.94, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
