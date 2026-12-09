// 06_railroad set: Detailed Railway Crossing, Gap/Sun-Kink Lab, Cone Wheel Rig & Ballast Finale.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import {
  YardRoom,
  CrossingGate,
  TrainTrack,
  SunKinkTrack,
  CurvedTrack,
  CartoonTrain,
  SunHeat,
  WheelDemo,
  ConcreteSlab,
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
  const trainX = s.name === 'hook1' ? 19.8 + (s.lf / 110) * 4.5 : 22.4;
  const finaleTrainX = 158.0 + ((f % 140) / 140) * 4.5;

  return (
    <>
      {/* Outdoor Railway Crossing (x=22) */}
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      <CrossingGate p={[20.1, 0, 6.9]} lf={s.lf} />
      <TrainTrack p={[22.5, 0, 6.2]} len={11} pulse={s.lf} />
      {['hook1', 'hook2', 'setup1'].includes(s.name) && (
        <CartoonTrain p={[trainX, 0.14, 6.2]} tilt={s.name === 'hook2' ? 0.36 : 0} lf={s.lf} withCoach />
      )}

      {/* Yard 1: Expansion Gap & Sun Kink Lab (x=120) */}
      <YardRoom
        centre={[120, 7.5]}
        wallCol="#f2dec4"
        floorCol="#e2cfa8"
        trimCol="#6e3b2b"
        title={['EXPANSION GAP', 'SUN KINK']}
        titleBg="#7a2e1d"
      />
      {['gap1', 'heat1'].includes(s.name) && <TrainTrack p={[120.0, 0, 6.5]} len={6.5} showGap pulse={s.lf} />}
      {s.name === 'heat1' && <SunHeat p={[120.0, 0, 6.3]} lf={s.lf} />}
      {s.name === 'kink1' && <SunKinkTrack p={[120.0, 0, 6.4]} amount={Math.min(1, 0.25 + s.lf / 22)} lf={s.lf} />}

      {/* Yard 2: Cone Wheel Physics Workshop (x=140) */}
      <YardRoom
        centre={[140, 7.5]}
        wallCol="#cde0d4"
        floorCol="#e8dec4"
        trimCol="#2f5e4e"
        title={['CONE WHEEL', 'PHYSICS']}
        titleBg="#24473b"
      />
      {s.name === 'cone1' && <WheelDemo p={[139.3, 0, 6.6]} cone={false} lf={s.lf} />}
      {s.name === 'cone2' && <WheelDemo p={[139.3, 0, 6.6]} cone={true} lf={s.lf} />}
      {s.name === 'curve1' && (
        <>
          <CurvedTrack p={[140.0, 0, 6.3]} />
          <CartoonTrain
            p={[138.6 + (s.lf / 95) * 2.8, 0.14, 6.45]}
            ry={-0.18 + (s.lf / 95) * 0.36}
            lf={s.lf}
            withCoach
          />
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
      {s.name === 'stone1' ? (
        <>
          <ConcreteSlab p={[160.0, 0, 6.5]} lf={s.lf} />
          <TrainTrack p={[160.0, 0.2, 6.5]} len={6.5} />
        </>
      ) : (
        <>
          <BallastBed p={[160.0, 0, 6.5]} rain={s.name === 'soak1'} lf={s.lf} />
          <TrainTrack p={[160.0, 0.18, 6.5]} len={6.5} showGap pulse={s.lf} />
        </>
      )}
      {['payoff1', 'payoff2'].includes(s.name) && (
        <CartoonTrain p={[finaleTrainX, 0.32, 6.5]} lf={s.lf} withCoach={s.name === 'payoff2'} />
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
