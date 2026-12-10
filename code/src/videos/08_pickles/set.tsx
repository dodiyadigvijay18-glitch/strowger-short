// 08_pickles set: Authentic London Exhibition Hall, Scotland Yard Street, South London Park, and Dog of the Year Podium.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {CitySkylineEnv, ForestEnv, StadiumArenaEnv} from '../../engine/kits/world';
import {
  LondonBanner,
  JulesRimetTrophy,
  TrophyDisplayCase,
  RareStampsBoard,
  BritishPhoneBooth,
  DetectiveBoard,
  PicklesDog,
  ParkBushBundle,
  PoliceInterrogationProp,
  PicklesRewardPodium,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '08_pickles/voice.wav',
  bed: '08_pickles/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f);

  return (
    <>
      {/* 1. Westminster Hall London Exhibition (x=22) */}
      <CitySkylineEnv centre={[22, 7.5]} />
      <LondonBanner p={[22.0, 2.75, 4.4]} title={['LONDON 1966', 'WORLD CUP HEIST']} bg="#2f6f73" />
      {s.name === 'hook1' && <TrophyDisplayCase p={[22.0, 0, 6.2]} lf={s.lf} broken={false} hasTrophy={true} />}
      {s.name === 'heist1' && (
        <>
          <TrophyDisplayCase p={[22.0, 0, 6.2]} lf={s.lf} broken={true} hasTrophy={false} />
          <JulesRimetTrophy p={[22.7 + Math.min(1, s.lf / 100) * 2.2, 1.05, 7.3]} scale={0.75} lf={s.lf} />
        </>
      )}
      {s.name === 'heist2' && (
        <>
          <TrophyDisplayCase p={[22.0, 0, 6.2]} lf={s.lf} broken={true} hasTrophy={false} />
          <JulesRimetTrophy p={[22.0, 1.15, 6.2]} scale={1.15} lf={s.lf} sparkle />
        </>
      )}
      {s.name === 'stamps1' && (
        <>
          <TrophyDisplayCase p={[21.7, 0, 6.2]} lf={s.lf} broken={true} hasTrophy={false} />
          <RareStampsBoard p={[22.9, 0, 6.1]} ry={-0.18} />
        </>
      )}

      {/* 2. London Phone Booth & Scotland Yard Detective Board (x=120) */}
      <CitySkylineEnv centre={[120, 7.5]} />
      <LondonBanner p={[120.0, 2.75, 4.4]} title={['SCOTLAND YARD', '7 DAYS HUNT']} bg="#b2391f" />
      {s.name === 'ransom1' && <BritishPhoneBooth p={[120.0, 0, 6.2]} lf={s.lf} showRansom />}
      {s.name === 'hunt1' && <DetectiveBoard p={[120.0, 0, 6.4]} lf={s.lf} />}

      {/* 3. South London Park & Pickles's Discovery (x=150) */}
      <ForestEnv centre={[150, 7.5]} />
      <LondonBanner p={[150.0, 2.75, 4.4]} title={['SOUTH LONDON', '27 MARCH 1966']} bg="#2f9e44" />
      {s.name === 'park1' && (
        <PicklesDog p={[149.4 + Math.min(1, s.lf / 150) * 1.4, 0, 7.1]} lf={s.lf} walking />
      )}
      {['sniff1', 'bomb1', 'reveal1'].includes(s.name) && (
        <>
          <ParkBushBundle
            p={[150.2, 0, 6.3]}
            lf={s.lf}
            bombScare={s.name === 'bomb1'}
            reveal={s.name === 'reveal1' ? 1 : 0}
          />
          <PicklesDog
            p={[149.55, 0, 6.7]}
            ry={0.35}
            lf={s.lf}
            sniffing={s.name === 'sniff1' || s.name === 'bomb1'}
          />
        </>
      )}

      {/* 4. Police Interrogation & Dog of the Year Finale (x=180) */}
      <StadiumArenaEnv centre={[180, 7.5]} />
      {['suspect1', 'cleared1'].includes(s.name) && (
        <PoliceInterrogationProp p={[180.0, 0, 6.3]} cleared={s.name === 'cleared1'} />
      )}
      {s.name === 'finale1' && (
        <>
          <PicklesRewardPodium p={[180.0, 0, 6.3]} lf={s.lf} />
          <PicklesDog p={[179.9, 0.5, 6.3]} ry={-0.15} lf={s.lf} hasMedal scale={1.1} />
          <JulesRimetTrophy p={[180.45, 0.5, 6.4]} scale={0.9} lf={s.lf} sparkle />
        </>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
