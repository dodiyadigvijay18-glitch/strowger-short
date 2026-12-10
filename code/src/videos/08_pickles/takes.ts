// 08_pickles camera: Rick's Clips spec (~2.2s per framing, 25 framings in 56.96s, longest <= 4.0s, full-body FS/WS, prop-focused, track=0/smooth=0 on location cuts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  trophy_case: [[22.0, 1.1, 6.2], [1.0, 1.1, 0.7]],
  stamps_board: [[22.7, 1.3, 6.1], [1.1, 1.0, 0.6]],
  phone_booth: [[120.0, 1.35, 6.2], [0.9, 1.2, 0.7]],
  detective_board: [[120.0, 1.35, 6.4], [1.2, 1.0, 0.6]],
  park_bush: [[150.2, 0.55, 6.3], [1.0, 0.7, 0.7]],
  police_desk: [[180.0, 1.0, 6.3], [1.1, 0.9, 0.6]],
  reward_podium: [[180.0, 1.1, 6.3], [1.4, 1.1, 0.8]],
};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: 'Frame 0 thumbnail: FS on Westminster glass case, guard & sneaking thief, then push in',
    keys: [
      K(R.hook1, ['prop:trophy_case', 'cop', 'preacher'], 'FS', -24, 11, 46, {move: 'arc', lead: 0, dur: 1.4, push: 1.06, dof: 2}),
      K(R.hook1 + 1.7, ['prop:trophy_case', 'preacher'], 'FS', -14, 12, 45, {move: 'dolly', dur: 1.1, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'heist1',
    why: 'FS on shattered glass case & shocked guard, then track escaping thief',
    keys: [
      K(R.heist1, ['prop:trophy_case', 'cop'], 'FS', 20, 12, 46, {push: 1.12, dof: 2}),
      K(R.heist1 + 1.9, ['prop:trophy_case', 'preacher', 'cop'], 'WS', 28, 11, 47, {move: 'dolly', dur: 1.1, push: 1.04, dof: 2}),
    ],
  },
  {
    name: 'heist2',
    why: 'FS focusing on stolen Jules Rimet Trophy & narrator, then arc to other side',
    keys: [
      K(R.heist2, ['prop:trophy_case', 'youngman'], 'FS', -18, 11, 45, {move: 'dolly', dur: 1.0, push: 1.12, dof: 2}),
      K(R.heist2 + 2.1, ['prop:trophy_case', 'youngman', 'cop'], 'FS', 14, 12, 46, {move: 'arc', dur: 1.2, push: 1.10, dof: 2}),
    ],
  },
  {
    name: 'stamps1',
    why: '3-step comparison: £3M Rare Stamps Board -> narrator -> £30k broken trophy case',
    keys: [
      K(R.stamps1, ['prop:stamps_board', 'youngman'], 'FS', 18, 11, 46, {push: 1.08, dof: 2}),
      K(R.stamps1 + 2.4, ['prop:stamps_board', 'youngman', 'cop'], 'WS', 6, 12, 47, {move: 'dolly', dur: 1.0, push: 1.05, dof: 2}),
      K(R.stamps1 + 4.9, ['prop:trophy_case', 'youngman', 'cop'], 'FS', -18, 12, 45, {move: 'dolly', dur: 1.1, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'ransom1',
    why: 'FS on Red British Phone Booth ringing with £15,000 ransom call',
    keys: [K(R.ransom1, ['prop:phone_booth', 'cop'], 'FS', -22, 11, 46, {push: 1.14, dof: 2, track: 0, smooth: 0})],
  },
  {
    name: 'hunt1',
    why: 'FS on Scotland Yard Detective Board -> dolly across red-string clues',
    keys: [
      K(R.hunt1, ['prop:detective_board', 'cop', 'shopper2'], 'FS', 18, 12, 46, {move: 'arc', lead: 0.1, dur: 1.4, push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.hunt1 + 2.7, ['prop:detective_board', 'cop'], 'FS', -14, 12, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'park1',
    why: '3/4 FS tracking David Corbett walking Pickles in South London park -> wide reveal',
    keys: [
      K(R.park1, 'youngman', 'FS', -26, 10, 46, {move: 'arc', lead: 0.15, dur: 1.4, push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.park1 + 2.8, 'youngman', 'FS', 16, 11, 46, {move: 'dolly', dur: 1.3, push: 1.12, dof: 2}),
    ],
  },
  {
    name: 'sniff1',
    why: 'FS focusing on Pickles sniffing newspaper bundle under park bush',
    keys: [
      K(R.sniff1, ['prop:park_bush', 'youngman'], 'FS', 20, 12, 45, {push: 1.14, dof: 2}),
      K(R.sniff1 + 1.8, 'prop:park_bush', 'FS', -12, 13, 45, {move: 'dolly', dur: 1.0, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'bomb1',
    why: 'FS on BOMB?! alert above newspaper bundle + David shocked',
    keys: [K(R.bomb1, ['prop:park_bush', 'youngman'], 'FS', -18, 11, 45, {push: 1.16, dof: 2})],
  },
  {
    name: 'reveal1',
    why: 'FS on torn newspaper revealing gleaming BRAZIL 1962 World Cup Trophy -> reaction',
    keys: [
      K(R.reveal1, ['prop:park_bush', 'youngman'], 'FS', 16, 12, 45, {move: 'dolly', dur: 1.1, push: 1.14, dof: 2}),
      K(R.reveal1 + 2.3, 'prop:park_bush', 'FS', -10, 12, 44, {move: 'arc', dur: 1.2, push: 1.16, dof: 2}),
      K(R.reveal1 + 4.6, ['prop:park_bush', 'youngman'], 'FS', 22, 11, 46, {move: 'dolly', dur: 1.1, push: 1.10, dof: 2}),
    ],
  },
  {
    name: 'suspect1',
    why: 'FS on Police Interrogation Desk as cop suspects David',
    keys: [
      K(R.suspect1, ['prop:police_desk', 'cop', 'youngman'], 'FS', -18, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.suspect1 + 1.9, ['prop:police_desk', 'youngman'], 'FS', 14, 11, 45, {move: 'dolly', dur: 1.0, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'cleared1',
    why: 'FS on CLEARED! £5,000 REWARD & cheering David',
    keys: [K(R.cleared1, ['prop:police_desk', 'cop', 'youngman'], 'FS', 16, 11, 45, {push: 1.12, dof: 2})],
  },
  {
    name: 'finale1',
    why: 'Dog of the Year podium push -> grand WS pull-back with Silver Medal Pickles & 1 Year Free Dog Food',
    keys: [
      K(R.finale1, ['prop:reward_podium', 'youngman', 'cop'], 'FS', -14, 11, 46, {push: 1.10, dof: 2}),
      K(R.finale1 + 2.4, ['prop:reward_podium', 'youngman', 'cop'], 'WS', 10, 12, 48, {move: 'dolly', dur: 1.4, push: 0.94, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
