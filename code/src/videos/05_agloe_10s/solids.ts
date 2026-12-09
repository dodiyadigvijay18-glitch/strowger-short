import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

const TABLE_SOLID: Box = [5.85, 7.15, 5.95, 6.85, 0, 0.92, 'drafting table'];

export const SOLIDS: Box[] = [...townSolids(), TABLE_SOLID];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  TABLE_SOLID,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
