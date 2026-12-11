// 12_nobel_jar set: Copenhagen Street, German Border, Lab 3 (Aqua Regia + Shelf + Clock), Atom Vat & Nobel Stage.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {CitySkylineEnv, ForestEnv, StadiumArenaEnv} from '../../engine/kits/world';
import {
  NobelBanner,
  CopenhagenRowProp,
  NobelJarTableProp,
  LabShelfWallProp,
  BorderGoldSignProp,
  AtomBattleProp,
  NobelStageProp,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '12_nobel_jar/voice.wav',
  bed: '12_nobel_jar/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);

  return (
    <>
      {/* 1. Copenhagen Street March (x=22) */}
      <CitySkylineEnv centre={[22, 7.5]} />
      <NobelBanner p={[22.0, 2.85, 4.4]} title={['COPENHAGEN 1940', '2 NOBEL MEDALS HIDDEN!']} bg="#2a5f9a" />
      <CopenhagenRowProp p={[22.0, 0, 6.2]} />

      {/* 2. Award Hall & German Border (x=120) */}
      <ForestEnv centre={[120, 7.5]} />
      <NobelBanner
        p={[120.0, 2.85, 4.4]}
        title={s.name === 'border1' ? ['GERMAN BORDER', 'PENALTY: PRISON!'] : ['M. VON LAUE & J. FRANCK', 'DEFIED HITLER!']}
        bg={s.name === 'border1' ? '#b2391f' : '#2f6f73'}
      />
      {s.name === 'border1' && <BorderGoldSignProp p={[120.0, 0, 6.2]} />}

      {/* 3. Lab. 3: Aqua Regia Counter, Shelf, Soldiers Search & Recast (x=150) */}
      <CitySkylineEnv centre={[150, 7.5]} />
      <NobelBanner p={[150.0, 2.85, 4.4]} title={['LAB. 3 — AQUA REGIA', 'HCl : HNO3 (3:1)']} bg="#e8590c" />
      {['dissolve1', 'recast1'].includes(s.name) && (
        <NobelJarTableProp p={[150.0, 0, 6.2]} lf={s.lf} orange={s.name === 'recast1'} year={s.name === 'recast1' ? 'MAY 1945' : 'APR 1940'} />
      )}
      {['shelf_search1', 'sweden_return1'].includes(s.name) && <LabShelfWallProp p={[150.0, 0, 6.2]} lf={s.lf} />}

      {/* 4. Atom Battle & Nobel Stage Ceremony (x=180) */}
      <StadiumArenaEnv centre={[180, 7.5]} />
      <NobelBanner
        p={[180.0, 2.85, 4.4]}
        title={s.name === 'atoms1' ? ['INSIDE THE JAR', 'HNO3 + HCl ATTACK!'] : ['NOBEL FOUNDATION', 'MEDALS RETURNED!']}
        bg={s.name === 'atoms1' ? '#e8590c' : '#1e3a8a'}
      />
      {s.name === 'atoms1' && <AtomBattleProp p={[180.0, 0, 6.2]} lf={s.lf} />}
      {s.name === 'finale1' && <NobelStageProp p={[180.0, 0, 6.3]} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
