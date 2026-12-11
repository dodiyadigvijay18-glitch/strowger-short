// 14_no_laughing_law camera: Varied Rick's Clips framings (~2.5-3.5s) tracking Mayor, Cop, Boy, Townspeople, Kid, Judge & Banana Peel!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  town_sign: [[22.0, 1.4, 6.2], [1.0, 1.1, 0.6]],
  jail: [[70.0, 1.3, 6.2], [1.1, 1.1, 0.7]],
  gloomy: [[120.0, 1.2, 6.2], [1.1, 0.9, 0.6]],
  court: [[165.0, 1.1, 6.2], [1.2, 1.0, 0.7]],
  peel: [[165.3, 0.2, 7.5], [0.5, 0.4, 0.5]],
};

export const TAKES: Take[] = [
  {
    name: 'law1',
    why: 'Town Square: Mayor announces $500 No Laughing Law with angry red face',
    keys: [
      K(R.law1, ['prop:town_sign', 'goldman', 'woman'], 'WS', -18, 12, 47, {move: 'arc', lead: 0, dur: 1.4, push: 1.06, dof: 2}),
      K(R.law1 + 3.5, ['prop:town_sign'], 'FS', 10, 11, 45, {move: 'dolly', dur: 1.2, push: 1.15, dof: 2}),
      K(R.law1 + 6.4, ['goldman', 'woman'], 'FS', -14, 10, 44, {move: 'dolly', dur: 1.3, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'arrest1',
    why: 'Street Arrest: Boy accidentally smiles -> Angry Cop arrests him into Jail',
    keys: [
      K(R.arrest1, ['prop:jail', 'youngman', 'cop'], 'WS', -16, 11, 47, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.arrest1 + 5.8, ['youngman', 'cop'], 'FS', 14, 10, 44, {move: 'dolly', dur: 1.2, push: 1.18, dof: 2}),
      K(R.arrest1 + 8.8, ['prop:jail', 'cop', 'youngman'], 'FS', -12, 11, 45, {move: 'arc', dur: 1.3, push: 1.10, dof: 2}),
    ],
  },
  {
    name: 'gloomy1',
    why: 'Gloomy Town: Fearful townspeople walk slumped with pale blue sad faces',
    keys: [
      K(R.gloomy1, ['prop:gloomy', 'woman', 'man', 'shopper'], 'WS', -18, 11, 46, {push: 1.06, dof: 2, track: 0, smooth: 0}),
      K(R.gloomy1 + 3.8, ['man', 'shopper'], 'FS', 14, 10, 44, {move: 'dolly', dur: 1.4, push: 1.15, dof: 2}),
    ],
  },
  {
    name: 'court1',
    why: 'Courtroom: Angry Mayor yells at Judge while Kid sneaks banana peel under his foot',
    keys: [
      K(R.court1, ['prop:court', 'magee', 'goldman'], 'WS', -14, 12, 47, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.court1 + 3.2, ['goldman', 'magee'], 'FS', 15, 10, 44, {move: 'dolly', dur: 1.3, push: 1.16, dof: 2}),
      K(R.court1 + 7.5, ['goldman', 'kid', 'prop:peel'], 'FS', -16, 8, 45, {move: 'arc', dur: 1.3, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'slip1',
    why: 'DHADAM! Mayor steps on banana peel, flies into air & crashes on floor!',
    keys: [
      K(R.slip1, ['goldman', 'prop:peel', 'kid'], 'FS', -14, 9, 45, {push: 1.12, dof: 2, track: 0, smooth: 0}),
      K(R.slip1 + 2.4, ['goldman', 'kid', 'cop'], 'WS', 14, 11, 47, {move: 'dolly', dur: 0.9, push: 1.04, dof: 2}),
    ],
  },
  {
    name: 'finale1',
    why: 'Happy Finale: Judge, Cop, Kid & Town laugh uproariously; Mayor cancels law!',
    keys: [
      K(R.finale1, ['magee', 'cop', 'kid', 'goldman'], 'WS', -16, 12, 47, {push: 1.08, dof: 2, track: 0, smooth: 0}),
      K(R.finale1 + 4.2, ['goldman', 'kid', 'woman', 'youngman'], 'WS', 12, 12, 48, {move: 'dolly', dur: 1.5, push: 0.96, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
