// 13_cher_ami set: Argonne Forest Trench, Field Desk, Battlefield Sky, US Base Hero Podium.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {ForestEnv, CitySkylineEnv, StadiumArenaEnv} from '../../engine/kits/world';
import {
  WarBanner,
  TrenchSandbagsProp,
  CherAmiDeskProp,
  FlyingPigeonProp,
  HeroMedalPodiumProp,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '13_cher_ami/voice.wav',
  bed: '13_cher_ami/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);

  return (
    <>
      {/* 1. Argonne Forest Trench (x=22) */}
      <ForestEnv centre={[22, 7.5]} />
      <WarBanner p={[22.0, 2.85, 4.4]} title={['OCT 1918', 'LOST BATTALION!']} bg="#b2391f" />
      <TrenchSandbagsProp p={[22.0, 0, 6.2]} lf={s.lf} bombing />

      {/* 2. Field Desk & Last Pigeon Cher Ami (x=120) */}
      <ForestEnv centre={[120, 7.5]} />
      <WarBanner p={[120.0, 2.85, 4.4]} title={['LAST HOPE', 'CHER AMI!']} bg="#2a5f9a" />
      <CherAmiDeskProp p={[120.0, 0, 6.2]} lf={s.lf} />

      {/* 3. Battlefield Flight Under Fire (x=150) */}
      <CitySkylineEnv centre={[150, 7.5]} />
      <WarBanner p={[150.0, 2.85, 4.4]} title={['25 MILES TO BASE', 'SHOT IN CHEST!']} bg="#c8432a" />
      <FlyingPigeonProp p={[150.0, 0, 6.2]} lf={s.lf} />

      {/* 4. US Base & Hero Medal Ceremony (x=180) */}
      <StadiumArenaEnv centre={[180, 7.5]} />
      <WarBanner p={[180.0, 2.85, 4.4]} title={['194 SAVED!', 'HERO PIGEON!']} bg="#2f9e44" />
      <HeroMedalPodiumProp p={[180.0, 0, 6.3]} lf={s.lf} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
