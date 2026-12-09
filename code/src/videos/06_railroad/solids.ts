// 06_railroad solids for gates.ts checkers + gate waivers.
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];
const ROOM_SOLIDS: Box[] = [
  [113.0, 0, 3.6, 127.0, 5.6, 4.0, 'r1b'],
  [113.0, 0, 3.6, 113.3, 5.6, 11.8, 'r1l'],
  [126.7, 0, 3.6, 127.0, 5.6, 11.8, 'r1r'],
  [133.0, 0, 3.6, 147.0, 5.6, 4.0, 'r2b'],
  [133.0, 0, 3.6, 133.3, 5.6, 11.8, 'r2l'],
  [146.7, 0, 3.6, 147.0, 5.6, 11.8, 'r2r'],
  [153.0, 0, 3.6, 167.0, 5.6, 4.0, 'r3b'],
  [153.0, 0, 3.6, 153.3, 5.6, 11.8, 'r3l'],
  [166.7, 0, 3.6, 167.0, 5.6, 11.8, 'r3r'],
];

export const SOLIDS: Box[] = [...townSolids(), ...ROOM_SOLIDS];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...ROOM_SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
