// 04_chips set: Ricks-Clips-style tiled rooms with golden sunbeams & 15-beat prop sync
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {
  StudioRoom,
  StoryTable,
  FriesPlate,
  ChipsPlate,
  ChipsBag,
  AngerSteam,
  PrepBoard,
  FryerKettle,
  SaltShaker,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '04_chips/voice.wav',
  bed: '04_chips/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);
  const showFries = ['order1', 'reject1', 'retry1'].includes(s.name);
  const showDiningChips = ['peek1', 'bite1', 'shock1', 'love1'].includes(s.name);
  const showSteam = s.name === 'hook2' || s.name === 'angry1';

  return (
    <>
      {/* Room 1: 1853 Moon's Lake House Dining Room (x=120) */}
      <StudioRoom
        centre={[120, 7.5]}
        wallCol="#f3d5c0"
        tileLine="#d9ad91"
        floorCol="#e8d6b9"
        trimCol="#6e3b2b"
        windowCol="#9ad4f5"
        title={["MOON'S LAKE HOUSE", '1853']}
        titleBg="#5a2d1f"
      />
      <StoryTable p={[120.0, 0, 7.65]} color="#9e6238" w={2.1} />
      {showFries && <FriesPlate p={[120.1, 0.76, 7.65]} />}
      {showDiningChips && <ChipsPlate p={[120.1, 0.76, 7.65]} scale={1.15} />}

      {/* Room 2: Chef George Crum's Kitchen (x=140) */}
      <StudioRoom
        centre={[140, 7.5]}
        wallCol="#c8e0c9"
        tileLine="#95bf97"
        floorCol="#efe4ca"
        trimCol="#2f5e4e"
        windowCol="#a4ddf5"
        title={["CHEF CRUM'S", 'KITCHEN']}
        titleBg="#24473b"
      />
      <StoryTable p={[140.0, 0, 7.65]} color="#b48356" w={2.2} />
      <PrepBoard p={[139.5, 0.76, 7.65]} lf={s.lf} chop={s.name === 'slice1'} />
      <FryerKettle p={[140.15, 0.76, 7.65]} lf={s.lf} active={s.name === 'fry1'} />
      <SaltShaker p={[140.65, 0.76, 7.65]} lf={s.lf} pouring={s.name === 'salt1'} />
      {showSteam && <AngerSteam p={[140.0, 1.88, 6.95]} lf={s.lf} />}

      {/* Room 3: Saratoga Chips 1853 Showcase Hall (x=160) */}
      <StudioRoom
        centre={[160, 7.5]}
        wallCol="#c4daf0"
        tileLine="#8eb3d9"
        floorCol="#f4e6cc"
        trimCol="#2c4a70"
        windowCol="#b5e3fa"
        title={['SARATOGA CHIPS', '1853']}
        titleBg="#263f61"
      />
      <StoryTable p={[160.0, 0, 7.65]} color="#a86b3e" w={2.2} />
      <ChipsBag p={[160.35, 0.76, 7.65]} />
      <ChipsPlate p={[159.75, 0.76, 7.65]} scale={1.25} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
