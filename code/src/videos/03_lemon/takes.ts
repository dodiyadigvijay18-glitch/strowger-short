// 03_lemon camera: fast 2-4s Ricks-Clips-style cuts, clean framing with zero CROP/OCCL/CAMIN errors.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {
    name: 'hook1',
    why: 'dynamic side tracking FS in front of First National Bank',
    keys: [K(R.hook1, 'man', 'FS', -26, 6, 44, {push: 1.10})],
  },
  {
    name: 'hook2',
    why: 'high-angle CCTV perspective looking down as he smiles at camera',
    keys: [K(R.hook2, 'man', 'MCU', 24, 22, 40, {push: 1.12})],
  },
  {
    name: 'intro',
    why: 'low-angle hero MS intro',
    keys: [K(R.intro, 'man', 'MS', -16, -4, 42, {push: 1.08})],
  },
  {
    name: 'idea1',
    why: 'two-shot arc in kitchen as friend shares the lemon juice myth',
    keys: [K(R.idea1, ['shopper2', 'man'], 'MS', 20, 8, 44, {move: 'arc', lead: 0.3, dur: 1.2, push: 1.06})],
  },
  {
    name: 'idea2',
    why: 'punchy MCU as lightbulb moment hits',
    keys: [K(R.idea2, 'man', 'MCU', -18, 4, 42, {push: 1.10})],
  },
  {
    name: 'test1',
    why: 'over-the-table MS aiming Polaroid camera off-angle',
    keys: [K(R.test1, 'man', 'MS', 26, 10, 42, {push: 1.08})],
  },
  {
    name: 'test2',
    why: 'angled MCU looking down at blank Polaroid photo & proud face',
    keys: [K(R.test2, 'man', 'MCU', -24, 14, 42, {push: 1.10})],
  },
  {
    name: 'heist1',
    why: 'wide two-shot inside bank as robber demands cash from teller',
    keys: [K(R.heist1, ['man', 'woman'], 'FS', 22, 8, 48, {push: 1.08})],
  },
  {
    name: 'busted',
    why: 'dramatic street arc as police officer marches up to arrest him',
    keys: [K(R.busted, ['man', 'cop'], 'FS', 18, 6, 44, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.10})],
  },
  {
    name: 'interrog1',
    why: 'interrogation room two-shot as cop points at CCTV mugshot',
    keys: [K(R.interrog1, ['man', 'cop'], 'MS', -24, 10, 44, {push: 1.06})],
  },
  {
    name: 'punchline',
    why: 'tight comedic MCU on shocked face for the punchline',
    keys: [K(R.punchline, 'man', 'MCU', 12, 4, 42, {push: 1.10})],
  },
  {
    name: 'ending',
    why: 'smooth pull-back MS under Dunning-Kruger Effect plaque',
    keys: [K(R.ending, ['man', 'cop'], 'MS', 16, 10, 44, {push: 0.92})],
  },
];

export const KICKS: Kick[] = [];

export const WHIPS: Whip[] = [];

export const FLASHES: Flash[] = [
  {t: 20.55, dur: 0.28},
];
