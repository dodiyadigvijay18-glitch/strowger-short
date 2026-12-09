// 05_petrock solids for gates.ts checkers + gate waivers.
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];
const ROOM_SOLIDS: Box[] = [
  [115.0, 0, 4.2, 125.0, 4.4, 4.6, 'r1b'],
  [115.0, 0, 4.2, 115.3, 4.4, 11.8, 'r1l'],
  [124.7, 0, 4.2, 125.0, 4.4, 11.8, 'r1r'],
  [135.0, 0, 4.2, 145.0, 4.4, 4.6, 'r2b'],
  [135.0, 0, 4.2, 135.3, 4.4, 11.8, 'r2l'],
  [144.7, 0, 4.2, 145.0, 4.4, 11.8, 'r2r'],
  [155.0, 0, 4.2, 165.0, 4.4, 4.6, 'r3b'],
  [155.0, 0, 4.2, 155.3, 4.4, 11.8, 'r3l'],
  [164.7, 0, 4.2, 165.0, 4.4, 11.8, 'r3r'],
];

export const SOLIDS: Box[] = [...townSolids(), ...ROOM_SOLIDS];
export const LOGIC_SOLIDS: Box[] = [...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')), ...ROOM_SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
