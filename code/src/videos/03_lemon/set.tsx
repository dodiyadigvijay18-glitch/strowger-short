// 03_lemon set (v4): Ricks-Clips-style tiled studio rooms with golden light beams & 16-beat prop sync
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
  LemonFaceDrops,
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
  const showBulb = s.name === 'idea2a' || s.name === 'idea2b';
  const showPhoto = s.name === 'test2';
  const flashOn = s.name === 'test1' && s.lf >= 35 && s.lf <= 45;
  const lemonHero = st.people.find((p) => p.who === 'youngman');
  const showLemonFace =
    lemonHero &&
    ['idea2b', 'test1', 'test2', 'heist1a', 'heist1b', 'heist1c', 'busted', 'interrog1', 'interrog2', 'punchline'].includes(s.name);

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
      {s.name === 'busted' && <TvWanted p={[21.1, 0, 6.7]} rot={[0, 0.3, 0]} />}

      {/* Yellow lemon juice drops on youngman's face */}
      {showLemonFace && lemonHero && (
        <LemonFaceDrops p={[lemonHero.p[0], lemonHero.p[1] + 1.38, lemonHero.p[2]]} />
      )}

      {/* Studio Room 1: Kitchen / Polaroid Test Room (x=120) */}
      <StudioRoom centre={[120, 7.5]} wallCol="#b6d7a8" tileLine="#8ab878" floorCol="#f2e4c8" trimCol="#3d7a6e" windowCol="#8fd3f4" />
      <StoryTable p={[120.0, 0, 7.65]} color="#b07244" w={2.2} />
      <LemonProps p={[119.55, 0.76, 7.65]} />
      <PolaroidProps p={[120.25, 0.76, 7.65]} flash={flashOn} showPhoto={showPhoto} />
      {showBulb && <IdeaBulb p={[120.0, 2.25, 6.95]} lf={s.lf} />}

      {/* Studio Room 2: Bank Interior (x=140) */}
      <StudioRoom
        centre={[140, 7.5]}
        wallCol="#cfe0d0"
        tileLine="#9cb89f"
        floorCol="#efe2c4"
        trimCol="#2f5a4a"
        windowCol="#b8e2f8"
        title={['FIRST NATIONAL', 'BANK']}
        titleBg="#27493f"
      />
      <BankCounter p={[140.0, 0, 7.6]} />
      <SecurityCam p={[141.5, 2.9, 5.2]} rot={[0.4, -0.45, 0]} lf={s.lf} />

      {/* Studio Room 3: Police Interrogation Room (x=160) */}
      <StudioRoom
        centre={[160, 7.5]}
        wallCol="#b5c9df"
        tileLine="#89a3bf"
        floorCol="#8fa0b5"
        trimCol="#2b4159"
        windowCol="#7094b8"
        title={['DUNNING-KRUGER', 'EFFECT']}
        titleBg="#241726"
      />
      <StoryTable p={[160.0, 0, 7.6]} color="#6f7b88" w={2.0} />
      <CctvPhoto p={[160.0, 0.76, 7.6]} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
