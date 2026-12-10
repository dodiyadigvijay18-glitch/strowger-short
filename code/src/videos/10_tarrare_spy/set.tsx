// 10_tarrare_spy set: French Army Camp, 15-Person Feast, General War Room, Prussian Checkpoint & Gallows Finale.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {CitySkylineEnv, ForestEnv, StadiumArenaEnv} from '../../engine/kits/world';
import {
  StoryBanner,
  ArmyRationCart,
  Feast15Table,
  WarRoomSpyDesk,
  PrussianCheckpoint,
  GallowsFinaleProp,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '10_tarrare_spy/voice.wav',
  bed: '10_tarrare_spy/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);

  return (
    <>
      {/* 1. French Army Camp (x=22) */}
      <CitySkylineEnv centre={[22, 7.5]} />
      <StoryBanner p={[22.0, 2.85, 4.4]} title={['FRANCE 1792', 'THE HUNGRY SPY!']} bg="#2a5f9a" />
      <ArmyRationCart p={[22.0, 0, 6.2]} lf={s.lf} />

      {/* 2. Medical Feast Test (x=120) */}
      <ForestEnv centre={[120, 7.5]} />
      <StoryBanner p={[120.0, 2.85, 4.4]} title={['DOCTOR TEST', 'ATE FOR 15 MEN!']} bg="#2f6f73" />
      <Feast15Table p={[120.0, 0, 6.2]} lf={s.lf} />

      {/* 3. General's War Room (x=150) */}
      <CitySkylineEnv centre={[150, 7.5]} />
      <StoryBanner p={[150.0, 2.85, 4.4]} title={['SECRET MISSION', 'SWALLOW THE BOX!']} bg="#b2391f" />
      <WarRoomSpyDesk p={[150.0, 0, 6.3]} lf={s.lf} />

      {/* 4. Prussian Border & Gallows Finale (x=180) */}
      <StadiumArenaEnv centre={[180, 7.5]} />
      <StoryBanner
        p={[180.0, 2.85, 4.4]}
        title={
          s.name === 'finale1'
            ? ['SPARED AT LAST!', 'WEIRDEST SPY!']
            : s.name === 'gallows1'
              ? ['CAUGHT!', 'DEATH SENTENCE!']
              : ['PRUSSIAN BORDER', 'SECRET BOX FOUND!']
        }
        bg={s.name === 'finale1' ? '#2f9e44' : '#c8432a'}
        tricolor={s.name === 'finale1'}
      />
      {['caught1', 'boxreveal1'].includes(s.name) && (
        <PrussianCheckpoint p={[180.0, 0, 6.2]} lf={s.lf} boxFound={s.name === 'boxreveal1'} />
      )}
      {['gallows1', 'finale1'].includes(s.name) && <GallowsFinaleProp p={[180.0, 0, 6.3]} lf={s.lf} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
