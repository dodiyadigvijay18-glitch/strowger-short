// 11_tomato_town set: 4 Complete 3D Environments (Town Square, School Lane, Honest Town, Election Stage).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {CitySkylineEnv, ForestEnv, StadiumArenaEnv} from '../../engine/kits/world';
import {
  TownBanner,
  TruthMachineTower,
  SchoolBoyLieDesk,
  FruitShopStall,
  ElectionStagePodium,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '11_tomato_town/voice.wav',
  bed: '11_tomato_town/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);

  return (
    <>
      {/* 1. Town Square & Truth Machine (x=22) */}
      <CitySkylineEnv centre={[22, 7.5]} />
      <TownBanner p={[22.0, 2.85, 4.4]} title={['TRUTH TOWN', 'LIE = TOMATO DROP!']} bg="#c8432a" />
      <TruthMachineTower p={[22.0, 0, 6.2]} lf={s.lf} alarm />

      {/* 2. School Lane & Mango Market (x=120) */}
      <ForestEnv centre={[120, 7.5]} />
      <TownBanner
        p={[120.0, 2.85, 4.4]}
        title={s.name === 'shop1' ? ['FRUIT MARKET', 'FRESH MANGOES?!'] : ['SCHOOL LANE', 'NO HOLIDAY!']}
        bg={s.name === 'shop1' ? '#d97706' : '#2a5f9a'}
      />
      {s.name === 'boy1' && <SchoolBoyLieDesk p={[120.0, 0, 6.2]} lf={s.lf} />}
      {s.name === 'shop1' && <FruitShopStall p={[120.0, 0, 6.2]} lf={s.lf} />}

      {/* 3. Honest Town Square Evening (x=150) */}
      <CitySkylineEnv centre={[150, 7.5]} />
      <TownBanner p={[150.0, 2.85, 4.4]} title={['EVERYONE HONEST', 'EXCEPT MAYOR!']} bg="#2f6f73" />
      <TruthMachineTower p={[150.0, 0, 6.2]} lf={s.lf} alarm={false} />

      {/* 4. Election Stage & Tomato Avalanche Finale (x=180) */}
      <StadiumArenaEnv centre={[180, 7.5]} />
      <TownBanner
        p={[180.0, 2.85, 4.4]}
        title={
          s.name === 'finale1'
            ? ['MAYOR CHUTNEY!', 'TOWN LAUGHS!']
            : s.name === 'avalanche1'
              ? ['MEGA LIE DETECTED!', 'TOMATO TRUCK!']
              : ['ELECTION DAY', '100% HONEST?!']
        }
        bg={s.name === 'finale1' ? '#2f9e44' : s.name === 'avalanche1' ? '#e03131' : '#2a5f9a'}
      />
      <ElectionStagePodium
        p={[180.0, 0, 6.3]}
        lf={s.lf}
        avalanche={['avalanche1', 'finale1'].includes(s.name)}
      />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
