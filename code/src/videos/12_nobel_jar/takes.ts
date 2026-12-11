// 12_nobel_jar camera: 1-to-1 camera angles & movements matching "The Jar That Hid Two Nobel Prizes".
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  copenhagen: [[22.0, 1.2, 6.2], [1.2, 1.0, 0.7]],
  border_sign: [[120.0, 1.3, 6.2], [1.1, 1.0, 0.6]],
  nobel_jar: [[150.0, 1.2, 6.2], [1.1, 0.9, 0.6]],
  lab_shelf: [[150.0, 1.4, 6.2], [1.2, 1.0, 0.6]],
  atom_vat: [[180.0, 1.1, 6.2], [1.1, 0.9, 0.6]],
  nobel_stage: [[180.0, 1.2, 6.3], [1.2, 1.0, 0.7]],
};

export const TAKES: Take[] = [
  {
    name: 'march1',
    why: 'Copenhagen street march -> Chemist peeking -> Medals dropped in Aqua Regia',
    keys: [
      K(R.march1, ['prop:copenhagen', 'cop', 'youngman'], 'WS', -22, 12, 47, {move: 'arc', lead: 0, dur: 1.4, push: 1.08, dof: 2}),
      K(R.march1 + 2.6, ['prop:copenhagen', 'youngman'], 'FS', 14, 11, 45, {move: 'dolly', dur: 1.2, push: 1.15, dof: 2}),
    ],
  },
  {
    name: 'laue_franck1',
    why: 'German physicists Max von Laue & James Franck in hall',
    keys: [
      K(R.laue_franck1, ['magee', 'preacher'], 'FS', -16, 10, 45, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.laue_franck1 + 2.6, ['magee', 'preacher'], 'WS', 14, 12, 46, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
    ],
  },
  {
    name: 'border1',
    why: 'No Gold Leaves Germany border sign & nervous chemist',
    keys: [
      K(R.border1, ['prop:border_sign', 'youngman', 'cop'], 'FS', -18, 11, 46, {push: 1.12, dof: 2}),
      K(R.border1 + 2.2, ['prop:border_sign', 'youngman'], 'FS', 14, 12, 45, {move: 'dolly', dur: 1.1, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'dissolve1',
    why: 'Lab counter: chemist pours Aqua Regia & waits hours as medals dissolve',
    keys: [
      K(R.dissolve1, ['prop:nobel_jar', 'youngman'], 'FS', -18, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.dissolve1 + 3.0, 'prop:nobel_jar', 'FS', 12, 13, 44, {move: 'dolly', dur: 1.2, push: 1.18, dof: 2}),
      K(R.dissolve1 + 6.2, ['prop:nobel_jar', 'youngman'], 'WS', -14, 12, 47, {move: 'arc', dur: 1.3, push: 1.06, dof: 2}),
    ],
  },
  {
    name: 'shelf_search1',
    why: 'Jar placed on Lab 3 shelf -> Soldiers burst in & walk right past it',
    keys: [
      K(R.shelf_search1, ['prop:lab_shelf', 'youngman'], 'FS', 18, 11, 46, {push: 1.10, dof: 2}),
      K(R.shelf_search1 + 2.6, ['prop:lab_shelf', 'cop'], 'FS', -16, 12, 45, {move: 'dolly', dur: 1.2, push: 1.14, dof: 2}),
      K(R.shelf_search1 + 5.4, 'prop:lab_shelf', 'FS', 10, 12, 45, {move: 'dolly', dur: 1.1, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'sweden_return1',
    why: 'Chemist flees to Sweden & returns in 1945 to find jar safe',
    keys: [
      K(R.sweden_return1, ['prop:lab_shelf', 'youngman', 'cop'], 'WS', -16, 12, 47, {move: 'arc', dur: 1.3, push: 1.06, dof: 2}),
      K(R.sweden_return1 + 3.0, ['prop:lab_shelf', 'youngman'], 'FS', 14, 11, 45, {move: 'dolly', dur: 1.2, push: 1.16, dof: 2}),
    ],
  },
  {
    name: 'atoms1',
    why: 'Microscopic HNO3 + HCl atom attack on gold spheres',
    keys: [
      K(R.atoms1, ['prop:atom_vat', 'youngman'], 'FS', -14, 13, 45, {push: 1.12, dof: 2, track: 0, smooth: 0}),
      K(R.atoms1 + 3.2, 'prop:atom_vat', 'FS', 16, 12, 44, {move: 'dolly', dur: 1.3, push: 1.18, dof: 2}),
      K(R.atoms1 + 6.4, 'prop:atom_vat', 'WS', -10, 14, 46, {move: 'arc', dur: 1.2, push: 1.06, dof: 2}),
    ],
  },
  {
    name: 'recast1',
    why: 'Gold precipitated as dust & recast into Nobel medals',
    keys: [
      K(R.recast1, ['prop:nobel_jar', 'youngman'], 'FS', 16, 12, 45, {push: 1.12, dof: 2, track: 0, smooth: 0}),
      K(R.recast1 + 3.4, 'prop:nobel_jar', 'FS', -12, 13, 44, {move: 'dolly', dur: 1.2, push: 1.18, dof: 2}),
    ],
  },
  {
    name: 'finale1',
    why: 'Nobel Stage Ceremony: Scientists get medals back, cheering pull-back!',
    keys: [
      K(R.finale1, ['prop:nobel_stage', 'magee', 'youngman', 'preacher'], 'FS', -12, 11, 46, {push: 1.10, dof: 2, track: 0, smooth: 0}),
      K(R.finale1 + 2.6, ['prop:nobel_stage', 'magee', 'youngman', 'preacher'], 'WS', 10, 13, 48, {move: 'dolly', dur: 1.4, push: 0.94, dof: 2}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
