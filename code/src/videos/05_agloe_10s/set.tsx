import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {DraftingTable} from './AgloeProps';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Set m={d} f={f} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    <DraftingTable position={[6.5, 0, 6.4]} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
  </>
);

export const SetAfter: React.FC<P> = () => null;
