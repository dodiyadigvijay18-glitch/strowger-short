// 04_chips camera: 15 fast Ricks-Clips-style cuts, alternating angles & continuous push-ins.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook1', why: 'low-angle MS framing Chef Crum and giant Saratoga Chips bag', keys: [K(R.hook1, 'goldman', 'MS', -18, 6, 44, {push: 1.10, track: 0, smooth: 0})]},
  {name: 'hook2', why: 'punchy kitchen MCU on furious Chef Crum with rising steam', keys: [K(R.hook2, 'goldman', 'MCU', 20, 4, 42, {push: 1.15})]},
  {name: 'order1', why: 'wide arc establishing 1853 restaurant as waiter serves fries', keys: [K(R.order1, ['shopper2', 'youngman'], 'FS', -22, 10, 46, {move: 'arc', lead: 0.25, dur: 1.3, push: 1.08})]},
  {name: 'reject1', why: 'tight MCU on picky customer rejecting thick fries', keys: [K(R.reject1, 'shopper2', 'MCU', 22, 8, 42, {push: 1.12})]},
  {name: 'retry1', why: 'opposite-angle two-shot as Chef Crum offers second batch and gets rejected', keys: [K(R.retry1, ['goldman', 'shopper2'], 'MS', -24, 8, 44, {push: 1.08})]},
  {name: 'angry1', why: 'dramatic low-angle MCU on boiling-mad Chef Crum in kitchen', keys: [K(R.angry1, 'goldman', 'MCU', 14, -4, 42, {push: 1.16})]},
  {name: 'slice1', why: 'side MS over prep counter slicing paper-thin potatoes', keys: [K(R.slice1, 'goldman', 'MS', -26, 12, 44, {push: 1.10})]},
  {name: 'fry1', why: 'tight MCU on bubbling hot oil kettle', keys: [K(R.fry1, 'goldman', 'MCU', 24, 14, 42, {push: 1.12})]},
  {name: 'salt1', why: 'opposite-angle MCU on heavy salt shower', keys: [K(R.salt1, 'goldman', 'MCU', -20, 10, 42, {push: 1.12})]},
  {name: 'peek1', why: 'suspenseful two-shot as Chef Crum peeks from doorway', keys: [K(R.peek1, ['goldman', 'shopper2'], 'FS', 20, 8, 46, {push: 1.08})]},
  {name: 'bite1', why: 'tight MCU as customer takes a bite of crispy chip', keys: [K(R.bite1, 'shopper2', 'MCU', -18, 6, 42, {push: 1.14})]},
  {name: 'shock1', why: 'snap-zoom MCU on customer eyes widening in amazement', keys: [K(R.shock1, 'shopper2', 'MCU', 12, 4, 40, {push: 1.18})]},
  {name: 'love1', why: 'two-shot reaction as customer cheers and Chef Crum is stunned', keys: [K(R.love1, ['shopper2', 'goldman'], 'MS', -22, 8, 44, {push: 1.10})]},
  {name: 'end1', why: 'celebration arc in Saratoga Chips hall', keys: [K(R.end1, ['goldman', 'shopper2'], 'FS', 18, 8, 46, {move: 'arc', lead: 0.2, dur: 1.2, push: 1.06})]},
  {name: 'end2', why: 'pull-back MS framing full Saratoga Chips 1853 plaque and happy diners', keys: [K(R.end2, ['goldman', 'shopper2'], 'MS', 6, 10, 46, {push: 0.90})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
