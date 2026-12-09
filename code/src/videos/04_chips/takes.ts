// 04_chips camera (v2): Ricks-Clips-style crisp sharp focus (dof: 2), dynamic 3/4 angles, zero face/table occlusion.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook1', why: 'vibrant street FS tracking Chef Crum walking up to giant Saratoga Chips display', keys: [K(R.hook1, 'goldman', 'FS', -28, 8, 46, {push: 1.12, dof: 2, track: 0, smooth: 0})]},
  {name: 'hook2', why: 'low-angle kitchen MCU on furious Chef Crum with steam', keys: [K(R.hook2, 'goldman', 'MCU', 24, -4, 42, {push: 1.15, dof: 2})]},
  {name: 'order1', why: 'wide 3/4 arc establishing 1853 restaurant as waiter serves thick fries', keys: [K(R.order1, ['youngman', 'shopper2'], 'FS', -26, 12, 46, {move: 'arc', lead: 0.25, dur: 1.3, push: 1.08, dof: 2})]},
  {name: 'reject1', why: '3/4 MCU on picky customer beside table rejecting thick fries', keys: [K(R.reject1, 'shopper2', 'MCU', 32, 8, 42, {push: 1.12, dof: 2})]},
  {name: 'retry1', why: 'opposite-angle two-shot across cafe table as Chef Crum gets rejected again', keys: [K(R.retry1, ['goldman', 'shopper2'], 'FS', -24, 10, 46, {push: 1.08, dof: 2, track: 0, smooth: 0})]},
  {name: 'angry1', why: 'dramatic low-angle MCU on boiling-mad Chef Crum in open kitchen', keys: [K(R.angry1, 'goldman', 'MCU', -16, -4, 42, {push: 1.16, dof: 2})]},
  {name: 'slice1', why: '3/4 side MS showing Chef Crum slicing paper-thin potatoes on side counter', keys: [K(R.slice1, 'goldman', 'MS', -34, 12, 44, {push: 1.10, dof: 2})]},
  {name: 'fry1', why: 'high-angle 3/4 MS watching Chef Crum drop chips into bubbling kettle', keys: [K(R.fry1, 'goldman', 'MS', -28, 18, 44, {push: 1.12, dof: 2})]},
  {name: 'salt1', why: 'opposite 3/4 MS as Chef Crum shakes salt shower onto chips', keys: [K(R.salt1, 'goldman', 'MS', 30, 14, 44, {push: 1.12, dof: 2, track: 0, smooth: 0})]},
  {name: 'peek1', why: 'wide two-shot as Chef Crum peeks from left while customer glares at plate', keys: [K(R.peek1, ['goldman', 'shopper2'], 'FS', 16, 10, 46, {push: 1.08, dof: 2})]},
  {name: 'bite1', why: '3/4 MCU as customer reaches for a crispy chip and takes a bite', keys: [K(R.bite1, 'shopper2', 'MCU', -28, 8, 42, {push: 1.14, dof: 2})]},
  {name: 'shock1', why: 'snap-zoom MCU on customer eyes widening in amazement', keys: [K(R.shock1, 'shopper2', 'MCU', 14, 4, 40, {push: 1.18, dof: 2})]},
  {name: 'love1', why: 'two-shot reaction as customer cheers and Chef Crum is stunned', keys: [K(R.love1, ['goldman', 'shopper2'], 'FS', -20, 8, 46, {push: 1.10, dof: 2, track: 0, smooth: 0})]},
  {name: 'end1', why: 'celebration arc in Saratoga Chips 1853 hall', keys: [K(R.end1, ['goldman', 'shopper2'], 'FS', 20, 8, 46, {move: 'arc', lead: 0.2, dur: 1.2, push: 1.06, dof: 2})]},
  {name: 'end2', why: 'pull-back FS framing full Saratoga Chips 1853 plaque, chips bag & happy duo', keys: [K(R.end2, ['goldman', 'shopper2'], 'FS', 6, 10, 46, {push: 0.90, dof: 2})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
