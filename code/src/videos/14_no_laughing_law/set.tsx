// 14_no_laughing_law set: Town Square, Police Jail Street, Gloomy Town Street, High Courtroom + Banana Peel & Dizzy Stars!
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {CitySkylineEnv, CourtroomEnv} from '../../engine/kits/world';
import {
  LawBanner,
  TownSignProp,
  JailBarsProp,
  GloomyStreetProp,
  CourtBenchProp,
  BananaPeelProp,
  DizzyStarsProp,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '14_no_laughing_law/voice.wav',
  bed: '14_no_laughing_law/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);
  const showPeel = (s.name === 'court1' && s.lf >= 210) || s.name === 'slip1';
  const peelFly = s.name === 'slip1' && s.lf >= 40 ? Math.min(1.5, (s.lf - 40) / 25) : 0;
  const showStars = s.name === 'slip1' && s.lf >= 85;
  const finaleMode = s.name === 'finale1';

  return (
    <>
      {/* 1. Town Square: No Laughing Law (x=22) */}
      <CitySkylineEnv centre={[22, 7.5]} />
      <LawBanner p={[22.0, 3.05, 4.4]} title={['NO LAUGHING!', 'FINE: $500']} bg="#c92a2a" />
      <TownSignProp p={[22.0, 0, 6.2]} lf={s.lf} />

      {/* 2. Police Street & Jail (x=70) */}
      <CitySkylineEnv centre={[70, 7.5]} />
      <LawBanner p={[70.0, 3.25, 4.4]} title={['SMILE = JAIL!', 'POLICE ALERT']} bg="#1c7ed6" />
      <JailBarsProp p={[70.0, 0, 6.2]} lf={s.lf} />

      {/* 3. Gloomy Fearful Town (x=120) */}
      <CitySkylineEnv centre={[120, 7.5]} />
      <LawBanner p={[120.0, 3.05, 4.4]} title={['SAD TOWN', 'NO JOKES ALLOWED']} bg="#495057" />
      <GloomyStreetProp p={[120.0, 0, 6.2]} />

      {/* 4. High Courtroom (x=165) */}
      <CourtroomEnv centre={[165, 7.5]} />
      <LawBanner
        p={[165.0, 3.15, 4.3]}
        title={finaleMode ? ['LAW CANCELED!', 'EVERYONE LAUGHS!'] : ['COURTROOM', 'MAYOR VS TOWN']}
        bg={finaleMode ? '#2f9e44' : '#7f4f24'}
      />
      <CourtBenchProp p={[165.0, 0, 6.2]} />

      {showPeel && <BananaPeelProp p={[165.3, 0.02, 7.5]} fly={peelFly} />}
      {showStars && <DizzyStarsProp p={[165.6, 1.55, 7.5]} lf={s.lf} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
