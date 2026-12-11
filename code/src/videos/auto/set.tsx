// auto: the office set. Title sign / calendar day come from story.json.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useOffice, Office} from '../../engine/kits/office/office';
import type {V3} from '../../engine/core/clock';
import type {Stage} from './stage';
import STORY from './story.json';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'auto/voice.mp3', bed: null};
export const useSetData = () => useOffice({sign: (STORY as any).sign, day: (STORY as any).day});
type P = {d: ReturnType<typeof useSetData>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, st}) => {
  const chairs: V3[] = st.people.filter((p) => p.sit).map((p) => [p.p[0], 0, p.p[2] + 0.1] as V3);
  return <Office d={d} chairs={chairs} />;
};
export const SetAfter: React.FC<P> = () => null;
