// 05_petrock set: 1975 Street, Friends' Cafe/Bar, Beach Rock Workshop & Pet Rock Store.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import {
  StudioRoom,
  CafeBackdrop,
  StoreShelves,
  CafeTable,
  Pedestal,
  SmoothRock,
  CashStack,
  PetProps,
  RockCrate,
  PetRockBox,
  TrainingManual,
  PriceDisplay,
  IdeaBulb,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '05_petrock/voice.wav',
  bed: '05_petrock/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const s = shotAt(f);

  return (
    <>
      {/* Outdoor 1975 Street for Hook1 & Hook2 */}
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      <Pedestal p={[23.1, 0, 7.35]} h={0.82} />
      <SmoothRock p={[23.1, 0.96, 7.35]} scale={1.3} />
      {s.name === 'hook2' && <CashStack p={[23.7, 0.85, 7.35]} scale={1.1} />}

      {/* Room 1: Friends' Cafe / Bar (x=120) */}
      <StudioRoom
        centre={[120, 7.5]}
        wallCol="#f0d9c2"
        tileLine="#d2b190"
        floorCol="#e5cfb0"
        trimCol="#5e3a24"
        windowCol="#9ad4f5"
        title={["FRIENDS' CAFE", '1975']}
        titleBg="#4a2816"
      />
      <CafeBackdrop centre={[120, 7.5]} />
      <CafeTable p={[120.0, 0, 7.0]} color="#8c542e" w={1.1} d={0.7} h={0.72} />
      {['cafe1', 'cafe2'].includes(s.name) && <PetProps p={[120.0, 0.75, 7.0]} />}
      {['joke1', 'joke2', 'idea1'].includes(s.name) && <SmoothRock p={[120.0, 0.85, 7.0]} scale={1.0} />}
      {s.name === 'idea1' && <IdeaBulb p={[119.0, 2.05, 7.0]} lf={s.lf} />}

      {/* Room 2: Beach Rock & Packaging Workshop (x=140) */}
      <StudioRoom
        centre={[140, 7.5]}
        wallCol="#cde3d5"
        tileLine="#9ec4ac"
        floorCol="#efe4ca"
        trimCol="#2f5e4e"
        windowCol="#66b3e8"
        title={['PET ROCK', 'WORKSHOP']}
        titleBg="#24473b"
      />
      <CafeTable p={[140.0, 0, 7.0]} color="#b48356" w={1.3} d={0.7} h={0.72} />
      {s.name === 'rocks1' && <RockCrate p={[140.0, 0.75, 7.0]} />}
      {['box1', 'manual1'].includes(s.name) && <PetRockBox p={[139.85, 0.75, 7.0]} />}
      {s.name === 'manual1' && <TrainingManual p={[140.35, 0.75, 7.0]} />}

      {/* Room 3: Pet Rock Store & Millionaire Finale (x=160) */}
      <StudioRoom
        centre={[160, 7.5]}
        wallCol="#f5d5c8"
        tileLine="#dcab97"
        floorCol="#f7ede2"
        floorCheckCol="#e5cbb0"
        trimCol="#9b2226"
        windowCol="#b5e3fa"
        title={['PET ROCK', '1.5M SOLD!']}
        titleBg="#9b2226"
      />
      <StoreShelves centre={[160, 7.5]} />
      <CafeTable p={[160.0, 0, 7.1]} color="#a86b3e" w={1.25} d={0.7} h={0.72} />
      <PetRockBox p={[159.8, 0.75, 7.1]} scale={0.95} />
      <PriceDisplay p={[160.3, 0.75, 7.1]} />
      {s.name === 'rich1' && <CashStack p={[159.4, 0, 7.4]} scale={1.35} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
