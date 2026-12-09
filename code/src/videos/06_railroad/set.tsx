// 06_railroad set: Downtown Railway Crossing, Gap/Sun-Kink Yard, Cone Wheel Workshop & Ballast Finale.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import {
  YardRoom,
  TrainTrack,
  SunKinkTrack,
  CartoonTrain,
  SunHeat,
  WheelDemo,
  BallastBed,
} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '06_railroad/voice.wav',
  bed: '06_railroad/bed.wav',
};

export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const s = shotAt(f);
  const trainX = s.name === 'hook1' ? 19.5 + (s.lf / 110) * 5.5 : 22.4;
  const finaleTrainX = 157.5 + ((f % 150) / 150) * 5.5;

  return (
    <>
      {/* Outdoor Railway Crossing (x=22) */}
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      <TrainTrack p={[22.5, 0, 6.2]} len={10} />
      {['hook1', 'hook2', 'setup1'].includes(s.name) && (
        <CartoonTrain p={[trainX, 0.14, 6.2]} tilt={s.name === 'hook2' ? 0.35 : 0} lf={s.lf} />
      )}

      {/* Yard 1: Expansion Gap & Sun Kink (x=120) */}
      <YardRoom
        centre={[120, 7.5]}
        wallCol="#f2dec4"
        floorCol="#e2cfa8"
        trimCol="#6e3b2b"
        title={['EXPANSION GAP', 'SUN KINK']}
        titleBg="#7a2e1d"
      />
      {['gap1', 'heat1'].includes(s.name) && <TrainTrack p={[120.0, 0, 6.4]} len={7} showGap />}
      {s.name === 'heat1' && <SunHeat p={[120.0, 0, 6.2]} lf={s.lf} />}
      {s.name === 'kink1' && <SunKinkTrack p={[120.0, 0, 6.3]} amount={1} />}

      {/* Yard 2: Cone Wheel Workshop (x=140) */}
      <YardRoom
        centre={[140, 7.5]}
        wallCol="#cde0d4"
        floorCol="#e8dec4"
        trimCol="#2f5e4e"
        title={['CONE WHEEL', 'PHYSICS']}
        titleBg="#24473b"
      />
      {s.name === 'cone1' && <WheelDemo p={[140.2, 0, 6.6]} cone={false} lf={s.lf} />}
      {s.name === 'cone2' && <WheelDemo p={[140.2, 0, 6.6]} cone={true} lf={s.lf} />}
      {s.name === 'curve1' && (
        <>
          <TrainTrack p={[140.2, 0, 6.2]} len={7} />
          <CartoonTrain p={[139.2 + (s.lf / 100) * 2.5, 0.14, 6.2]} lf={s.lf} />
        </>
      )}

      {/* Yard 3: Stone Ballast & Finale (x=160) */}
      <YardRoom
        centre={[160, 7.5]}
        wallCol="#c9dcf0"
        floorCol="#efe4ca"
        trimCol="#2b4159"
        title={['IMPERFECT', 'GENIUS!']}
        titleBg="#243b55"
      />
      <BallastBed p={[160.0, 0, 6.4]} rain={s.name === 'soak1'} lf={s.lf} />
      <TrainTrack p={[160.0, 0.16, 6.4]} len={7} showGap />
      {['payoff1', 'payoff2'].includes(s.name) && <CartoonTrain p={[finaleTrainX, 0.3, 6.4]} lf={s.lf} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
