// 06_railroad camera: ALWAYS full-body FS/WS, camera NEVER rests (continuous push/arc), dof=2 crisp focus.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'hook1', why: 'dynamic 3/4 FS tracking walking Engineer with train behind', keys: [K(R.hook1, 'goldman', 'FS', -36, 10, 46, {move: 'arc', lead: 0, dur: 1.5, push: 1.08, dof: 2})]},
  {name: 'hook2', why: 'WS framing full Engineer jumping as train tilts', keys: [K(R.hook2, 'goldman', 'WS', 28, 10, 48, {push: 1.14, dof: 2, track: 0, smooth: 0})]},
  {name: 'setup1', why: '3/4 FS tracking Engineer and Passenger walking along track', keys: [K(R.setup1, ['goldman', 'shopper2'], 'FS', -32, 12, 46, {move: 'arc', lead: 0.25, dur: 1.5, push: 1.10, dof: 2, track: 0, smooth: 0})]},
  {name: 'gap1', why: 'FS framing full Engineer and Passenger beside rail expansion gap', keys: [K(R.gap1, ['goldman', 'shopper2'], 'FS', 30, 12, 46, {push: 1.12, dof: 2})]},
  {name: 'heat1', why: 'low-angle FS showing full Engineer under Sun and Thermometer', keys: [K(R.heat1, 'goldman', 'FS', -26, -2, 46, {push: 1.14, dof: 2})]},
  {name: 'kink1', why: 'WS arc framing both full characters and buckled Sun Kink track', keys: [K(R.kink1, ['goldman', 'shopper2'], 'WS', 26, 14, 48, {move: 'arc', lead: 0.2, dur: 1.2, push: 1.12, dof: 2, track: 0, smooth: 0})]},
  {name: 'cone1', why: '3/4 FS framing full Engineer beside flat wheel', keys: [K(R.cone1, 'goldman', 'FS', -30, 10, 46, {push: 1.10, dof: 2})]},
  {name: 'cone2', why: 'opposite 3/4 FS framing full Engineer beside spinning Cone Wheel', keys: [K(R.cone2, 'goldman', 'FS', 32, 10, 46, {push: 1.14, dof: 2})]},
  {name: 'curve1', why: 'WS arc framing full Engineer, Passenger and curving train', keys: [K(R.curve1, ['goldman', 'shopper2'], 'WS', -24, 12, 48, {move: 'arc', lead: 0.2, dur: 1.2, push: 1.10, dof: 2, track: 0, smooth: 0})]},
  {name: 'stone1', why: '3/4 FS framing full Engineer rejecting concrete', keys: [K(R.stone1, 'goldman', 'FS', 28, 10, 46, {push: 1.12, dof: 2})]},
  {name: 'ballast1', why: '3/4 FS tracking walking Engineer along crushed stone ballast', keys: [K(R.ballast1, 'goldman', 'FS', -36, 12, 46, {push: 1.12, dof: 2})]},
  {name: 'soak1', why: 'FS framing full duo watching rain soak into ballast', keys: [K(R.soak1, ['goldman', 'shopper2'], 'FS', 24, 12, 46, {push: 1.14, dof: 2})]},
  {name: 'payoff1', why: 'FS two-shot pushing in on Engineer and Passenger', keys: [K(R.payoff1, ['goldman', 'shopper2'], 'FS', -20, 10, 46, {push: 1.10, dof: 2})]},
  {name: 'payoff2', why: 'grand pull-back WS framing all characters, rolling train & IMPERFECT sign', keys: [K(R.payoff2, ['goldman', 'shopper2'], 'WS', 10, 12, 48, {push: 0.90, dof: 2})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
