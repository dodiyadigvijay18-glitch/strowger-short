// 04_chips set (v2): Outdoor street hook + 3 distinct sunlit rooms with props placed beside characters (zero occlusion).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import {
  StudioRoom,
  KitchenBackdrop,
  DiningBackdrop,
  CafeTable,
  Pedestal,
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

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const s = shotAt(f);
  const showFries = ['order1', 'reject1', 'retry1'].includes(s.name);
  const showDiningChips = ['peek1', 'bite1', 'shock1', 'love1'].includes(s.name);
  const showSteam = s.name === 'hook2' || s.name === 'angry1';

  return (
    <>
      {/* Outdoor 3D Street for Hook1 (x=22) */}
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      <Pedestal p={[23.1, 0, 7.35]} h={0.82} />
      <ChipsBag p={[23.1, 0.85, 7.35]} rot={[0, -0.35, 0]} scale={1.15} />

      {/* Room 1: 1853 Moon's Lake House Dining Room (x=120) */}
      <StudioRoom
        centre={[120, 7.5]}
        wallCol="#f3d5c0"
        tileLine="#d9ad91"
        floorCol="#e8d6b9"
        floorCheckCol="#dec6a2"
        trimCol="#6e3b2b"
        windowCol="#9ad4f5"
        title={["MOON'S LAKE HOUSE", '1853']}
        titleBg="#5a2d1f"
      />
      <DiningBackdrop centre={[120, 7.5]} />
      <CafeTable p={[120.0, 0, 7.0]} color="#9e6238" w={1.15} d={0.7} h={0.72} />
      {showFries && <FriesPlate p={[120.0, 0.75, 7.0]} />}
      {showDiningChips && <ChipsPlate p={[120.0, 0.75, 7.0]} scale={1.05} />}

      {/* Room 2: Chef George Crum's Kitchen (x=140) */}
      <StudioRoom
        centre={[140, 7.5]}
        wallCol="#c8e0c9"
        tileLine="#95bf97"
        floorCol="#efe4ca"
        floorCheckCol="#dfd1b0"
        trimCol="#2f5e4e"
        windowCol="#a4ddf5"
        title={["CHEF CRUM'S", 'KITCHEN']}
        titleBg="#24473b"
      />
      <KitchenBackdrop centre={[140, 7.5]} />
      <CafeTable p={[140.1, 0, 6.8]} color="#b48356" w={1.35} d={0.65} h={0.72} />
      <PrepBoard p={[139.65, 0.75, 6.8]} lf={s.lf} chop={s.name === 'slice1'} />
      <FryerKettle p={[140.15, 0.75, 6.8]} lf={s.lf} active={s.name === 'fry1'} />
      <SaltShaker p={[140.55, 0.75, 6.8]} lf={s.lf} pouring={s.name === 'salt1'} />
      {showSteam && <AngerSteam p={[140.0, 1.88, 7.4]} lf={s.lf} />}

      {/* Room 3: Saratoga Chips 1853 Showcase Hall (x=160) */}
      <StudioRoom
        centre={[160, 7.5]}
        wallCol="#c4daf0"
        tileLine="#8eb3d9"
        floorCol="#f4e6cc"
        floorCheckCol="#e4d0ad"
        trimCol="#2c4a70"
        windowCol="#b5e3fa"
        title={['SARATOGA CHIPS', '1853']}
        titleBg="#263f61"
      />
      <DiningBackdrop centre={[160, 7.5]} />
      <CafeTable p={[160.0, 0, 7.1]} color="#a86b3e" w={1.25} d={0.7} h={0.72} />
      <ChipsBag p={[160.25, 0.75, 7.1]} scale={0.95} />
      <ChipsPlate p={[159.75, 0.75, 7.1]} scale={1.1} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
