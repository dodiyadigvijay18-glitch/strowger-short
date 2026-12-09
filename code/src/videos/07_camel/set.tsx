// 07_camel set: Authentic Desert Dunes, Pyramids, Oasis, and Desert Science Stands using World Kit.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {DesertEnv, Bird} from '../../engine/kits/world';
import {
  HeroCamel,
  DesertSun,
  FatVsWaterStand,
  OasisPool100L,
  OvalBloodCells,
  KidneyWaterSaver,
  DesertBanner,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '07_camel/voice.wav',
  bed: '07_camel/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);
  const droopU = s.name === 'droop2' ? Math.min(1, s.lf / 35) : 0;

  return (
    <>
      {/* 1. Desert Hook & Setup (x=22) */}
      <DesertEnv centre={[22, 7.5]} />
      <DesertBanner p={[22.0, 2.6, 4.4]} title={['CAMEL HUMP', 'MYTH BUSTED']} bg="#8c3b1b" />
      <DesertSun p={[23.2, 2.75, 5.2]} lf={s.lf} />
      <Bird p={[20.5 + (s.lf % 90) * 0.04, 3.3, 4.6]} lf={s.lf} color="#f8f9fa" />
      {['hook1', 'hook2', 'setup1'].includes(s.name) && (
        <HeroCamel
          p={[22.0, 0, 6.2]}
          ry={-0.15}
          lf={s.lf}
          walking={s.name === 'hook1' || s.name === 'setup1'}
          showWaterMyth={s.name === 'hook1' || s.name === 'hook2'}
          bustMyth={s.name === 'hook2'}
        />
      )}

      {/* 2. Desert Fat Tank & Drooping Hump (x=120) */}
      <DesertEnv centre={[120, 7.5]} />
      <DesertBanner p={[120.0, 2.6, 4.4]} title={['FAT FUEL TANK', 'NOT WATER!']} bg="#9c5a14" />
      <DesertSun p={[121.8, 2.75, 5.2]} lf={s.lf} />
      {s.name === 'fat1' && <FatVsWaterStand p={[120.0, 0, 6.4]} lf={s.lf} />}
      {['droop1', 'droop2'].includes(s.name) && (
        <HeroCamel
          p={[120.0, 0, 6.3]}
          lf={s.lf}
          walking={s.name === 'droop1'}
          humpScale={1 - droopU * 0.55}
          humpDroop={droopU}
        />
      )}

      {/* 3. Desert Oasis 100L & Oval Blood Cells (x=150) */}
      <DesertEnv centre={[150, 7.5]} />
      <DesertBanner p={[150.0, 2.6, 4.4]} title={['100L WATER', 'OVAL CELLS']} bg="#1864ab" />
      {s.name === 'drink1' && (
        <>
          <OasisPool100L p={[150.2, 0, 6.1]} lf={s.lf} />
          <HeroCamel p={[149.2, 0, 6.2]} ry={0.2} lf={s.lf} drinking />
        </>
      )}
      {s.name === 'blood1' && <OvalBloodCells p={[150.0, 0, 6.4]} lf={s.lf} />}

      {/* 4. Kidney Water-Saver & Finale (x=180) */}
      <DesertEnv centre={[180, 7.5]} />
      <DesertBanner p={[180.0, 2.6, 4.4]} title={['BLOOD =', 'REAL MAGIC!']} bg="#2b4159" />
      <DesertSun p={[181.8, 2.75, 5.2]} lf={s.lf} />
      <Bird p={[178.5 + (s.lf % 90) * 0.04, 3.3, 4.5]} lf={s.lf} />
      {s.name === 'kidney1' && <HeroCamel p={[180.0, 0, 6.2]} lf={s.lf} />}
      {s.name === 'kidney2' && <KidneyWaterSaver p={[180.0, 0, 6.4]} lf={s.lf} />}
      {['payoff1', 'payoff2'].includes(s.name) && (
        <>
          <OasisPool100L p={[182.0, 0, 5.9]} lf={s.lf} />
          <HeroCamel p={[179.9, 0, 6.2]} ry={-0.1} lf={s.lf} />
        </>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
