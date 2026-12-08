// 02_strowger set (v3): WorkTable placed in FRONT of Almon (z=1.95) at waist height (y=0.75).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import {WorkTable, DeskPhone, Switchboard, CollarBoxSwitch} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '02_strowger/voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const s = shotAt(f);
  const showBox = s.name === 'hook' || s.name === 'machine';
  const showSwitchboard = s.name === 'secret';
  const pinsCount = s.name === 'hook' ? Math.min(100, 30 + Math.floor(s.lf * 0.5)) : 100;

  return (
    <>
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      <WorkTable p={[0, 0, 1.95]} />
      <DeskPhone p={[0.45, 0.75, 1.95]} ry={0.2} ring={0} />
      {showBox && <CollarBoxSwitch p={[-0.35, 0.75, 1.95]} lf={s.lf} pinsCount={pinsCount} />}
      {showSwitchboard && <Switchboard p={[1.2, 0, 1.5]} active={true} lf={s.lf} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
