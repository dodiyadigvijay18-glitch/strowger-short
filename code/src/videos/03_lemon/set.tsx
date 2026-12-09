// 03_lemon set: Downtown Bank exterior + 3 clean open-front studio rooms at x=120, 140, 160
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import {
  StudioRoom,
  StoryTable,
  LemonProps,
  PolaroidProps,
  IdeaBulb,
  BankCounter,
  SecurityCam,
  CashBag,
  TvWanted,
  CctvPhoto,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '03_lemon/voice.wav',
  bed: '03_lemon/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const s = shotAt(f);
  const showBulb = s.name === 'idea2';
  const showPhoto = s.name === 'test2';
  const flashOn = s.name === 'test1' && s.lf >= 45 && s.lf <= 55;

  return (
    <>
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}

      {/* Downtown Bank Exterior Props (x=22.4) */}
      <SecurityCam p={[21.2, 2.7, 5.4]} rot={[0.35, 0.3, 0]} lf={s.lf} />
      {s.name === 'hook1' && <CashBag p={[22.9, 0, 7.6]} />}
      {s.name === 'busted' && <TvWanted p={[20.6, 0, 7.2]} rot={[0, 0.4, 0]} />}

      {/* Studio Room 1: Kitchen / Polaroid Test Room (x=120) */}
      <StudioRoom centre={[120, 7.5]} wallCol="#f6ebd2" floorCol="#d8e4dc" trimCol="#4a7c6f" />
      <StoryTable p={[120.0, 0, 7.65]} color="#b07244" w={2.2} />
      <LemonProps p={[119.55, 0.76, 7.65]} />
      <PolaroidProps p={[120.25, 0.76, 7.65]} flash={flashOn} showPhoto={showPhoto} />
      {showBulb && <IdeaBulb p={[120.0, 2.25, 6.95]} lf={s.lf} />}

      {/* Studio Room 2: Bank Interior (x=140) */}
      <StudioRoom
        centre={[140, 7.5]}
        wallCol="#d6e2d5"
        floorCol="#e8dec6"
        trimCol="#3a5a4a"
        title={['FIRST NATIONAL', 'BANK']}
        titleBg="#27493f"
      />
      <BankCounter p={[140.0, 0, 7.6]} />
      <SecurityCam p={[141.5, 2.9, 5.2]} rot={[0.4, -0.45, 0]} lf={s.lf} />

      {/* Studio Room 3: Police Interrogation Room (x=160) */}
      <StudioRoom
        centre={[160, 7.5]}
        wallCol="#c8d6e5"
        floorCol="#9aa8b8"
        trimCol="#2f435a"
        title={['DUNNING-KRUGER', 'EFFECT']}
        titleBg="#241726"
      />
      <StoryTable p={[160.0, 0, 7.6]} color="#6f7b88" w={2.0} />
      <CctvPhoto p={[160.0, 0.76, 7.6]} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
