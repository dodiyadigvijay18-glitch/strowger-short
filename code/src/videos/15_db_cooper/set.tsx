// 15_db_cooper set: Flight 305 Cabin, Briefcase Bomb, Seattle Airport Tarmac, Stormy Night Sky Jump, 1980 Riverbank!
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {CitySkylineEnv, NightMysteryEnv, ForestEnv, QuestionMark3D} from '../../engine/kits/world';
import {
  MysteryBanner,
  PlaneCabinProp,
  BriefcaseBombProp,
  RansomTarmacProp,
  PlaneRearJumpProp,
  RiverbankMysteryProp,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '15_db_cooper/voice.wav',
  bed: '15_db_cooper/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);
  const bombOpen = s.name === 'bomb1' && s.lf >= 200;
  const dropT = s.name === 'jump1' ? Math.min(1, Math.max(0, (s.lf - 55) / 160)) : 0;
  const cooperY = s.name === 'jump1' && s.lf >= 55 ? Math.max(-0.4, 2.1 - dropT * 2.5) : 2.1;

  return (
    <>
      {/* 1. Flight 305 Cabin Hook (x=22) */}
      <CitySkylineEnv centre={[22, 7.5]} />
      <MysteryBanner p={[22.0, 3.25, 4.4]} title={['NOV 24, 1971', 'FLIGHT 305']} bg="#1c3d6e" />
      <PlaneCabinProp p={[22.0, 0, 6.2]} />

      {/* 2. Briefcase Bomb Reveal (x=70) */}
      <CitySkylineEnv centre={[70, 7.5]} />
      <MysteryBanner p={[70.0, 3.25, 4.4]} title={['D.B. COOPER', 'BOMB THREAT!']} bg="#c92a2a" />
      <PlaneCabinProp p={[70.0, 0, 6.2]} />
      <BriefcaseBombProp p={[70.0, 0, 6.4]} open={bombOpen} lf={s.lf} />

      {/* 3. Seattle Airport Tarmac Ransom Exchange (x=120) */}
      <CitySkylineEnv centre={[120, 7.5]} />
      <MysteryBanner p={[120.0, 3.25, 4.4]} title={['SEATTLE AIRPORT', '$200K + 4 CHUTES']} bg="#2b8a3e" />
      <RansomTarmacProp p={[120.0, 0, 6.2]} />

      {/* 4. Stormy Night Rear-Stair Jump (x=155) */}
      <NightMysteryEnv centre={[155, 7.5]} />
      <MysteryBanner p={[155.0, 4.5, 4.4]} title={['10,000 FT JUMP', 'INTO THE STORM']} bg="#343a40" />
      <PlaneRearJumpProp p={[155.0, 0, 6.2]} lf={s.lf} cooperY={cooperY} />

      {/* 5. 1980 Riverbank & FBI Unsolved Mystery (x=190) */}
      <ForestEnv centre={[190, 7.5]} />
      <MysteryBanner p={[190.0, 3.35, 4.4]} title={['45 YEARS LATER', 'STILL UNSOLVED!']} bg="#c92a2a" />
      <RiverbankMysteryProp p={[190.0, 0, 6.2]} />
      <QuestionMark3D p={[190.0, 2.95, 6.3]} lf={s.lf} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
