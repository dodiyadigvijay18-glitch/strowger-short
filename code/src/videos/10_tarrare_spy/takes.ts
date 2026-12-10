// 10_tarrare_spy camera: Rick's Clips Master Spec (~2.2s per framing, 28 framings in 62.42s, full-body FS/WS, prop: targets, track=0/smooth=0 on location cuts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  ration_cart: [[22.0, 1.0, 6.2], [1.1, 0.9, 0.6]],
  feast_table: [[120.0, 1.0, 6.2], [1.2, 0.9, 0.7]],
  war_desk: [[150.0, 0.95, 6.3], [1.1, 0.9, 0.6]],
  checkpoint: [[180.0, 1.0, 6.2], [1.2, 0.9, 0.6]],
  gallows: [[180.0, 1.1, 6.3], [1.1, 1.0, 0.6]],
};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: 'Frame 0 thumbnail: Tarrare cheering at 4x rations, French officer shocked',
    keys: [
      K(R.hook1, ['prop:ration_cart', 'youngman', 'cop'], 'FS', -20, 11, 46, {move: 'arc', lead: 0, dur: 1.4, push: 1.08, dof: 2}),
      K(R.hook1 + 2.6, ['prop:ration_cart', 'youngman'], 'FS', 14, 12, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
      K(R.hook1 + 5.4, ['prop:ration_cart', 'cop'], 'FS', -14, 11, 45, {move: 'dolly', dur: 1.2, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'hungry1',
    why: '4x rations still not enough for skinny Tarrare',
    keys: [
      K(R.hungry1, ['prop:ration_cart', 'youngman', 'cop'], 'FS', 18, 12, 46, {push: 1.10, dof: 2}),
      K(R.hungry1 + 2.8, ['prop:ration_cart', 'youngman'], 'FS', -16, 11, 45, {move: 'arc', dur: 1.3, push: 1.14, dof: 2}),
      K(R.hungry1 + 5.8, ['prop:ration_cart', 'youngman', 'cop'], 'WS', 12, 12, 47, {move: 'dolly', dur: 1.3, push: 1.04, dof: 2}),
      K(R.hungry1 + 8.8, 'prop:ration_cart', 'FS', -12, 12, 45, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'feast1',
    why: '15-person feast + basket of apples + stones!',
    keys: [
      K(R.feast1, ['prop:feast_table', 'magee', 'youngman'], 'FS', -20, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.feast1 + 2.6, 'prop:feast_table', 'FS', 14, 13, 45, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
      K(R.feast1 + 5.4, ['prop:feast_table', 'youngman', 'magee'], 'WS', -12, 12, 47, {move: 'arc', dur: 1.3, push: 1.06, dof: 2}),
    ],
  },
  {
    name: 'general1',
    why: 'French General ponders using Tarrare in war',
    keys: [
      K(R.general1, ['prop:war_desk', 'preacher', 'youngman'], 'FS', -20, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.general1 + 3.0, ['prop:war_desk', 'preacher'], 'FS', 16, 12, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'spybox1',
    why: 'General orders Tarrare to swallow secret wooden box',
    keys: [
      K(R.spybox1, ['prop:war_desk', 'preacher', 'youngman'], 'FS', 18, 12, 46, {push: 1.12, dof: 2}),
      K(R.spybox1 + 2.4, 'prop:war_desk', 'FS', -14, 13, 45, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
      K(R.spybox1 + 4.8, ['prop:war_desk', 'youngman'], 'FS', 14, 11, 45, {move: 'arc', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'plan1',
    why: 'Plan to cross enemy border and retrieve message',
    keys: [
      K(R.plan1, ['prop:war_desk', 'preacher', 'youngman'], 'WS', -16, 12, 47, {move: 'dolly', dur: 1.3, push: 1.06, dof: 2}),
      K(R.plan1 + 2.8, ['prop:war_desk', 'youngman'], 'FS', 14, 11, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'caught1',
    why: 'Prussian soldiers catch Tarrare at border checkpoint!',
    keys: [
      K(R.caught1, ['prop:checkpoint', 'cop', 'youngman'], 'FS', -20, 11, 46, {push: 1.12, dof: 2, track: 0, smooth: 0}),
    ],
  },
  {
    name: 'boxreveal1',
    why: 'Secret wooden box revealed from his stomach!',
    keys: [
      K(R.boxreveal1, ['prop:checkpoint', 'cop', 'youngman'], 'FS', 18, 12, 46, {push: 1.12, dof: 2}),
      K(R.boxreveal1 + 2.4, 'prop:checkpoint', 'FS', -12, 13, 45, {move: 'dolly', dur: 1.1, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'gallows1',
    why: 'Prussian General sentences Tarrare to hang',
    keys: [
      K(R.gallows1, ['prop:gallows', 'preacher', 'youngman'], 'FS', -18, 11, 46, {push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'finale1',
    why: 'Spared at last second! Grand cheering WS pull-back',
    keys: [
      K(R.finale1, ['prop:gallows', 'youngman'], 'FS', 14, 11, 46, {push: 1.10, dof: 2}),
      K(R.finale1 + 2.6, ['youngman', 'magee', 'woman'], 'WS', -10, 12, 48, {move: 'dolly', dur: 1.4, push: 0.94, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
