// 03_lemon camera (v4): 16 fast 2-3s Ricks-Clips-style cuts, alternating angles & continuous push-ins.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook1', why: 'side tracking FS outside bank', keys: [K(R.hook1, 'youngman', 'FS', -26, 6, 44, {push: 1.12})]},
  {name: 'hook2', why: 'high-angle CCTV looking down at grin', keys: [K(R.hook2, 'youngman', 'MCU', 24, 22, 40, {push: 1.14})]},
  {name: 'intro', why: 'low-angle hero MS', keys: [K(R.intro, 'youngman', 'MS', -16, -4, 42, {push: 1.10})]},
  {name: 'idea1', why: 'kitchen two-shot arc on lemon myth', keys: [K(R.idea1, ['shopper2', 'youngman'], 'MS', 20, 8, 44, {move: 'arc', lead: 0.3, dur: 1.2, push: 1.08})]},
  {name: 'idea2a', why: 'tight MCU on sudden idea', keys: [K(R.idea2a, 'youngman', 'MCU', -16, 4, 42, {push: 1.12})]},
  {name: 'idea2b', why: 'opposite angle MCU as lemon drops appear', keys: [K(R.idea2b, 'youngman', 'MCU', 18, 6, 42, {push: 1.14})]},
  {name: 'test1', why: 'over-the-table MS aiming Polaroid off-angle', keys: [K(R.test1, 'youngman', 'MS', 26, 10, 42, {push: 1.10})]},
  {name: 'test2', why: 'angled MCU on tilted blank Polaroid photo', keys: [K(R.test2, 'youngman', 'MCU', -24, 14, 42, {push: 1.12})]},
  {name: 'heist1a', why: 'bank interior wide establishing shot', keys: [K(R.heist1a, ['youngman', 'woman'], 'FS', -14, 8, 48, {push: 1.08})]},
  {name: 'heist1b', why: 'tracking MS as robber walks to counter', keys: [K(R.heist1b, ['youngman', 'woman'], 'FS', 22, 8, 48, {push: 1.10})]},
  {name: 'heist1c', why: 'punchy reaction shot on cash & shocked teller', keys: [K(R.heist1c, 'woman', 'MCU', -16, 6, 42, {push: 1.14})]},
  {name: 'busted', why: 'street arc framing WANTED TV, youngman, and cop', keys: [K(R.busted, ['youngman', 'cop'], 'FS', 18, 6, 46, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.10})]},
  {name: 'interrog1', why: 'interrogation two-shot pointing at CCTV photo', keys: [K(R.interrog1, ['youngman', 'cop'], 'MS', -24, 10, 44, {push: 1.08})]},
  {name: 'interrog2', why: 'reaction angle on stunned robber', keys: [K(R.interrog2, 'youngman', 'MCU', 22, 6, 42, {push: 1.12})]},
  {name: 'punchline', why: 'tight comedic MCU on shocked lemon-stained face', keys: [K(R.punchline, 'youngman', 'MCU', -12, 4, 42, {push: 1.14})]},
  {name: 'ending', why: 'pull-back MS framing full Dunning-Kruger Effect plaque', keys: [K(R.ending, ['youngman', 'cop'], 'MS', 8, 10, 46, {push: 0.90})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 20.55, dur: 0.28}];
