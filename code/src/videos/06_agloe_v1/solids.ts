import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

const TABLE_1: Box = [5.85, 7.15, 5.95, 6.85, 0, 0.92, 'drafting table'];
const TABLE_2: Box = [21.35, 22.65, 5.95, 6.85, 0, 0.92, 'rival map table'];
const STORE_BOX: Box = [116.8, 123.2, 2.6, 7.0, 0, 4.7, 'agloe general store'];

export const SOLIDS: Box[] = [...townSolids(), TABLE_1, TABLE_2, STORE_BOX];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  TABLE_1,
  TABLE_2,
  STORE_BOX,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
