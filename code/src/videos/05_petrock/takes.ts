// 05_petrock camera: Ricks-Clips-style crisp sharp focus (dof: 2), dynamic 3/4 angles, track/smooth=0 on room cuts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook1', why: 'vibrant 1975 street FS tracking Gary walking toward smooth rock', keys: [K(R.hook1, 'youngman', 'FS', -26, 8, 46, {push: 1.12, dof: 2})]},
  {name: 'hook2', why: 'street MS framing Gary pointing at cash stack', keys: [K(R.hook2, 'youngman', 'MS', 22, 4, 44, {push: 1.14, dof: 2, track: 0, smooth: 0})]},
  {name: 'cafe1', why: 'wide 3/4 arc establishing cafe with Gary and friends', keys: [K(R.cafe1, ['youngman', 'shopper2'], 'FS', -24, 12, 46, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.08, dof: 2})]},
  {name: 'cafe2', why: '3/4 reaction on tired friends complaining about pets', keys: [K(R.cafe2, ['shopper2', 'rancher'], 'FS', 28, 10, 46, {push: 1.10, dof: 2})]},
  {name: 'joke1', why: 'opposite 3/4 MS as Gary smirks and points at rock', keys: [K(R.joke1, ['youngman', 'shopper2'], 'FS', -26, 10, 46, {push: 1.10, dof: 2})]},
  {name: 'joke2', why: 'punchy MCU on Gary shrugging with grin', keys: [K(R.joke2, 'youngman', 'MCU', 18, 4, 42, {push: 1.14, dof: 2})]},
  {name: 'idea1', why: 'tight MCU on Gary as IdeaBulb lights up', keys: [K(R.idea1, 'youngman', 'MCU', -14, -4, 42, {push: 1.16, dof: 2, track: 0, smooth: 0})]},
  {name: 'rocks1', why: '3/4 workshop MS beside beach rock crate', keys: [K(R.rocks1, 'youngman', 'MS', -30, 12, 44, {push: 1.10, dof: 2})]},
  {name: 'box1', why: 'high 3/4 MS showing Pet Rock box with air holes', keys: [K(R.box1, 'youngman', 'MS', 28, 14, 44, {push: 1.12, dof: 2})]},
  {name: 'manual1', why: 'opposite 3/4 MS showing Training Manual booklet', keys: [K(R.manual1, 'youngman', 'MS', -28, 12, 44, {push: 1.12, dof: 2, track: 0, smooth: 0})]},
  {name: 'brand1', why: 'hero MS in store beside $4 Pet Rock display', keys: [K(R.brand1, 'youngman', 'MS', 22, 6, 44, {push: 1.12, dof: 2})]},
  {name: 'crowd1', why: 'wide arc framing excited NPC shoppers lining up', keys: [K(R.crowd1, ['woman', 'shopper2'], 'FS', -22, 10, 46, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.08, dof: 2})]},
  {name: 'rich1', why: 'grand pull-back FS framing Gary, cash stacks and celebrating crowd', keys: [K(R.rich1, ['youngman', 'woman'], 'FS', 8, 10, 46, {push: 0.90, dof: 2})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
