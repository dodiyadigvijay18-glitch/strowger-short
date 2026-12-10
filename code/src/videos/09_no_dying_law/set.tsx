// 09_no_dying_law set: Authentic French Village, Full Cemetery, Courtroom, Mayor Office, Notice Wall & Comedic Finale.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {CitySkylineEnv, ForestEnv, StadiumArenaEnv} from '../../engine/kits/world';
import {
  FrenchBanner,
  NoDyingSignPost,
  FullCemeteryProp,
  FrenchCourtroomBench,
  MayorOfficeDesk,
  VillageNoticeWall,
  ComedicGraveJailProp,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '09_no_dying_law/voice.wav',
  bed: '09_no_dying_law/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);

  return (
    <>
      {/* 1. Sarpourenx Town Square: Hook & Mockery (x=22) */}
      <CitySkylineEnv centre={[22, 7.5]} />
      <FrenchBanner p={[22.0, 2.85, 4.4]} title={['SARPOURENX 2008', 'NO DYING LAW!']} bg="#2a5f9a" />
      <NoDyingSignPost p={[22.0, 0, 6.2]} lf={s.lf} showPenalty />

      {/* 2. Village Edge & Packed Cemetery (x=120) */}
      <ForestEnv centre={[120, 7.5]} />
      <FrenchBanner p={[120.0, 2.85, 4.4]} title={['260 RESIDENTS', 'CEMETERY FULL!']} bg="#2f6f73" />
      {s.name === 'village1' && <NoDyingSignPost p={[120.0, 0, 6.2]} lf={s.lf} showPenalty={false} />}
      {['cemetery1', 'trapped1'].includes(s.name) && <FullCemeteryProp p={[120.0, 0, 6.2]} lf={s.lf} />}

      {/* 3. French Courtroom & Mayor's Office (x=150) */}
      <CitySkylineEnv centre={[150, 7.5]} />
      <FrenchBanner
        p={[150.0, 2.85, 4.4]}
        title={s.name === 'office1' ? ['MAYOR OFFICE', 'NEW DECREE!'] : ['FRENCH COURT', 'LAND REJECTED!']}
        bg={s.name === 'office1' ? '#2f6f73' : '#b2391f'}
      />
      {s.name === 'court1' && <FrenchCourtroomBench p={[150.0, 0, 6.3]} lf={s.lf} />}
      {s.name === 'office1' && <MayorOfficeDesk p={[150.0, 0, 6.3]} lf={s.lf} stamped />}

      {/* 4. Village Notice Wall & Comedic Finale (x=180) */}
      <StadiumArenaEnv centre={[180, 7.5]} />
      <FrenchBanner
        p={[180.0, 2.85, 4.4]}
        title={s.name === 'finale1' ? ['GOVT ATTENTION!', 'VILLAGE SAVED!'] : ['OFFICIAL NOTICE', 'NO DYING HERE!']}
        bg={s.name === 'finale1' ? '#2f9e44' : '#c8432a'}
      />
      {s.name === 'notice1' && <VillageNoticeWall p={[180.0, 0, 6.2]} lf={s.lf} />}
      {['payoff1', 'finale1'].includes(s.name) && <ComedicGraveJailProp p={[180.0, 0, 6.3]} lf={s.lf} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
