// 09_no_dying_law camera: Rick's Clips Master Spec (~2.3s per framing, 34 framings in 80.04s, full-body FS/WS, prop: targets, track=0/smooth=0 on location cuts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  sign_post: [[22.0, 1.4, 6.2], [0.9, 1.2, 0.6]],
  village_sign: [[120.0, 1.4, 6.2], [0.9, 1.2, 0.6]],
  cemetery: [[120.0, 0.9, 6.2], [1.2, 0.9, 0.8]],
  court_bench: [[150.0, 0.95, 6.3], [1.1, 0.9, 0.6]],
  mayor_desk: [[150.0, 0.95, 6.3], [1.1, 0.9, 0.6]],
  notice_wall: [[180.0, 1.25, 6.2], [1.2, 1.0, 0.6]],
  grave_jail: [[180.0, 0.95, 6.3], [1.0, 0.9, 0.6]],
};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: 'Frame 0 thumbnail: Mayor Gerard pointing at NO DYING! sign, villager shocked',
    keys: [
      K(R.hook1, ['prop:sign_post', 'magee', 'youngman'], 'FS', -22, 11, 46, {move: 'arc', lead: 0, dur: 1.4, push: 1.08, dof: 2}),
      K(R.hook1 + 2.4, ['prop:sign_post', 'magee'], 'FS', 14, 12, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'hook2',
    why: 'Strict penalty announcement with French gendarme',
    keys: [
      K(R.hook2, ['prop:sign_post', 'magee', 'cop'], 'FS', 18, 12, 46, {push: 1.10, dof: 2}),
      K(R.hook2 + 2.6, ['prop:sign_post', 'cop'], 'FS', -14, 11, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'mock1',
    why: 'Villagers laughing at the bizarre law',
    keys: [
      K(R.mock1, ['youngman', 'woman'], 'FS', -18, 11, 46, {move: 'arc', dur: 1.3, push: 1.10, dof: 2}),
      K(R.mock1 + 2.8, ['prop:sign_post', 'youngman', 'woman'], 'WS', 14, 12, 47, {move: 'dolly', dur: 1.2, push: 1.04, dof: 2}),
    ],
  },
  {
    name: 'village1',
    why: 'Sarpourenx 260 residents village setup',
    keys: [
      K(R.village1, ['prop:village_sign', 'magee'], 'FS', -20, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.village1 + 3.0, ['prop:village_sign', 'magee', 'woman'], 'WS', 16, 12, 47, {move: 'dolly', dur: 1.3, push: 1.06, dof: 2}),
    ],
  },
  {
    name: 'cemetery1',
    why: 'Packed cemetery with 0 plots left',
    keys: [
      K(R.cemetery1, ['prop:cemetery', 'magee', 'youngman'], 'FS', 18, 12, 46, {push: 1.12, dof: 2}),
      K(R.cemetery1 + 2.4, 'prop:cemetery', 'FS', -12, 13, 45, {move: 'dolly', dur: 1.1, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'court1',
    why: 'French courtroom judge slamming gavel and rejecting land request',
    keys: [
      K(R.court1, ['prop:court_bench', 'preacher', 'magee'], 'FS', -22, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.court1 + 3.0, ['prop:court_bench', 'preacher'], 'FS', 14, 12, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
      K(R.court1 + 6.0, ['prop:court_bench', 'magee'], 'FS', -16, 11, 45, {move: 'arc', dur: 1.2, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'trapped1',
    why: 'Evening tension at full cemetery: weeks pass, zero inches left',
    keys: [
      K(R.trapped1, ['prop:cemetery', 'magee', 'youngman'], 'FS', 20, 12, 46, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.trapped1 + 3.4, ['prop:cemetery', 'magee'], 'FS', -18, 12, 45, {move: 'arc', dur: 1.4, push: 1.12, dof: 2}),
      K(R.trapped1 + 6.8, ['prop:cemetery', 'magee', 'youngman'], 'WS', 12, 12, 47, {move: 'dolly', dur: 1.3, push: 1.04, dof: 2}),
    ],
  },
  {
    name: 'office1',
    why: 'Mayor sits at office desk & stamps the bizarre 2008 decree',
    keys: [
      K(R.office1, ['prop:mayor_desk', 'magee'], 'FS', -20, 12, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.office1 + 2.8, 'prop:mayor_desk', 'FS', 12, 13, 45, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
      K(R.office1 + 5.6, ['prop:mayor_desk', 'magee'], 'FS', 22, 11, 45, {move: 'arc', dur: 1.2, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'notice1',
    why: 'Giant NO DYING HERE! poster pinned on village wall',
    keys: [
      K(R.notice1, ['prop:notice_wall', 'magee'], 'FS', -18, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.notice1 + 3.0, ['prop:notice_wall', 'youngman'], 'FS', 18, 12, 45, {move: 'dolly', dur: 1.3, push: 1.14, dof: 2}),
      K(R.notice1 + 6.2, ['prop:notice_wall', 'magee', 'youngman'], 'WS', -12, 12, 47, {move: 'arc', dur: 1.3, push: 1.06, dof: 2}),
      K(R.notice1 + 9.2, 'prop:notice_wall', 'FS', 10, 12, 45, {move: 'dolly', dur: 1.1, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'payoff1',
    why: 'Comedic gag: tombstone behind jail bars (cannot jail a dead person!)',
    keys: [
      K(R.payoff1, ['prop:grave_jail', 'cop', 'youngman'], 'FS', -18, 11, 46, {push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'finale1',
    why: 'Grand cheering WS pull-back: Govt attention gained!',
    keys: [
      K(R.finale1, ['prop:grave_jail', 'magee', 'youngman'], 'FS', 14, 11, 46, {push: 1.10, dof: 2}),
      K(R.finale1 + 3.2, ['magee', 'youngman'], 'WS', -10, 12, 48, {move: 'dolly', dur: 1.5, push: 0.94, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
