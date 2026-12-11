// ENGINE kit "office": a modern office cabin in the look of the reference short (green brick walls, blue carpet, white ceiling,
// door with a sign, wall clock, calendar, desks with monitors, window onto a city, shelf, plant, lamp).
// Coordinates: people stand around z -3..1, camera looks toward -z; back wall z=-4.2, left wall x=-6.5, right wall x=6.5.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawBrick, drawSign, drawClock, drawCalendar, drawDay, drawWood, rep} from '../../look/draw';
import type {V3} from '../../core/clock';

export type OfficeOpts = {sign: string[]; day: number};
export const ROOM = {x0: -6.5, x1: 6.5, zBack: -4.2, h: 3.2};
export type OBox = [number, number, number, number, number, number, string];   // x0 x1 y0 y1 z0 z1 name
export const DESKS: V3[] = [[2.6, 0, -2.6], [-0.2, 0, -2.6], [5.2, 0, -2.6]];
/** where a seated person sits at each desk (behind it, facing the camera) */
export const SEATS: V3[] = DESKS.map((d) => [d[0], 0, d[2] - 0.85] as V3);
export const PROPS_OFFICE: Record<string, [V3, number | V3]> = {
  door: [[-3.0, 1.15, -4.1], [0.55, 1.15, 0.2]],
  sign: [[-3.0, 1.75, -4.1], [0.45, 0.28, 0.2]],
  clock: [[2.0, 2.35, -4.1], 0.42],
  calendar: [[0.3, 1.95, -4.1], [0.3, 0.38, 0.2]],
  window: [[6.4, 1.9, -1.0], [0.2, 0.9, 1.4]],
  desk: [[2.6, 0.85, -2.6], [0.8, 0.4, 0.4]],
  shelf: [[-5.3, 1.1, -4.0], [0.8, 1.0, 0.3]],
};
/** boxes the people must not walk into / the camera must not enter (same format as the downtown solids) */
export const officeSolids = (): OBox[] => [
  ...DESKS.map((d, i): OBox => [d[0] - 0.85, d[0] + 0.85, 0, 0.8, d[2] - 0.4, d[2] + 0.4, 'desk' + i]),
  [-6.0, -4.6, 0, 2.0, -4.2, -3.7, 'shelf'], [-6.5, -6.4, 0, 3.2, -4.2, 6, 'wallL'], [6.4, 6.5, 0, 3.2, -4.2, 6, 'wallR'], [-6.5, 6.5, 0, 3.2, -4.3, -4.2, 'wallB'],
];
const box = new THREE.BoxGeometry(1, 1, 1), plane = new THREE.PlaneGeometry(1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14);

export const useOffice = (o: OfficeOpts) => useMemo(() => {
  const T = (c: string) => lookToon({color: c});
  const M = (map: THREE.Texture) => lookToon({map});
  const brick = drawBrick('#a9c9a0', '#e4eedd'); rep(brick, 13, 3.2);
  const brickS = drawBrick('#a9c9a0', '#e4eedd'); rep(brickS, 18, 3.2);
  const carpet = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; g.fillStyle = '#4a69c4'; g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${i % 2 ? '255,255,255' : '10,20,70'},0.07)`; g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return rep(t, 10, 12); })();
  const ceil = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; g.fillStyle = '#f4f6fa'; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#bcc4d4'; g.lineWidth = 3; g.strokeRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return rep(t, 13, 7); })();
  return {
    floor: M(carpet), ceil: lookToon({map: ceil, side: THREE.FrontSide}), wallB: M(brick), wallS: M(brickS),
    desk: M(drawWood('#e7b58a', {planks: 2, seed: 3})), deskD: T('#c98f66'), leg: T('#8a96a8'), screen: new THREE.MeshBasicMaterial({color: '#bfe6ff'}), dark: T('#2a2e3c'),
    door: T('#b5d2ea'), frame: T('#f2f4f8'), glass: T('#cfe8f6'), sign: M(drawSign(o.sign, {w: 512, h: 256, bg: '#f4f6fa', fg: '#2a2e8a', border: '#2a2e8a'})),
    clock: M(drawClock()), cal: M(drawCalendar(o.day)), win: new THREE.MeshBasicMaterial({map: drawDay()}), chair: T('#4a5870'), plant: T('#3f9a5a'), pot: T('#c8643a'),
    red: T('#d0262f'), book: [T('#d0532f'), T('#3f7fc0'), T('#e8b030'), T('#5ba05b'), T('#8f6aa8')], white: T('#f8f8fa'), lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9)}), shade: T('#e8e0cc'),
  };
}, [o.sign.join('|'), o.day]);
type D = ReturnType<typeof useOffice>;
const B: React.FC<{p: V3; s: V3; m: THREE.Material; r?: V3; sh?: boolean}> = ({p, s, m, r, sh = true}) => <mesh geometry={box} material={m} position={p} scale={s} rotation={r as any} castShadow={sh} receiveShadow />;
const Desk: React.FC<{p: V3; d: D; mon?: boolean}> = ({p, d, mon = true}) => (<group position={p}>
  <B p={[0, 0.76, 0]} s={[1.6, 0.06, 0.8]} m={d.desk} />
  {[[-0.74, -0.34], [0.74, -0.34], [-0.74, 0.34], [0.74, 0.34]].map(([x, z], i) => <B key={i} p={[x, 0.37, z]} s={[0.05, 0.74, 0.05]} m={d.leg} />)}
  <B p={[-0.55, 0.45, 0]} s={[0.45, 0.6, 0.7]} m={d.deskD} />
  {mon && <><B p={[0.52, 1.12, 0.2]} s={[0.5, 0.36, 0.04]} m={d.dark} /><B p={[0.52, 1.12, 0.175]} s={[0.45, 0.31, 0.01]} m={d.screen} sh={false} /><B p={[0.52, 0.85, 0.2]} s={[0.1, 0.16, 0.06]} m={d.dark} />
    <B p={[0.52, 0.8, -0.1]} s={[0.4, 0.02, 0.14]} m={d.white} /></>}
</group>);
export const Chair: React.FC<{p: V3; d: D}> = ({p, d}) => (<group position={p}>
  <B p={[0, 0.46, 0]} s={[0.5, 0.07, 0.5]} m={d.chair} /><B p={[0, 0.78, -0.24]} s={[0.46, 0.5, 0.05]} m={d.chair} /><B p={[0, 0.22, 0]} s={[0.06, 0.4, 0.06]} m={d.leg} />
  <B p={[0, 0.03, 0]} s={[0.55, 0.05, 0.05]} m={d.leg} /><B p={[0, 0.03, 0]} s={[0.05, 0.05, 0.55]} m={d.leg} />
</group>);
export const Office: React.FC<{d: D; chairs: V3[]}> = ({d, chairs}) => (<group>
  <mesh geometry={plane} material={d.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]} scale={[13, 14, 1]} receiveShadow />
  <mesh geometry={plane} material={d.ceil} rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM.h, 3]} scale={[13, 14, 1]} />
  <mesh geometry={plane} material={d.wallB} position={[0, ROOM.h / 2, ROOM.zBack]} scale={[13, ROOM.h, 1]} receiveShadow />
  <mesh geometry={plane} material={d.wallS} rotation={[0, Math.PI / 2, 0]} position={[ROOM.x0, ROOM.h / 2, 3]} scale={[14, ROOM.h, 1]} receiveShadow />
  <mesh geometry={plane} material={d.wallS} rotation={[0, -Math.PI / 2, 0]} position={[ROOM.x1, ROOM.h / 2, 3]} scale={[14, ROOM.h, 1]} receiveShadow />
  {/* door + sign */}
  <B p={[-3.0, 1.1, -4.15]} s={[1.3, 2.3, 0.08]} m={d.frame} /><B p={[-3.0, 1.05, -4.1]} s={[1.1, 2.1, 0.06]} m={d.door} /><B p={[-3.0, 1.55, -4.06]} s={[0.4, 0.5, 0.02]} m={d.glass} sh={false} />
  <B p={[-2.55, 1.0, -4.04]} s={[0.12, 0.04, 0.05]} m={d.dark} />
  <mesh geometry={plane} material={d.sign} position={[-3.0, 1.9, -4.04]} scale={[0.9, 0.45, 1]} />
  {/* clock, calendar */}
  <mesh geometry={plane} material={d.clock} position={[2.0, 2.35, -4.15]} scale={[0.8, 0.8, 1]} />
  <mesh geometry={plane} material={d.cal} position={[0.3, 1.95, -4.15]} scale={[0.55, 0.7, 1]} />
  {/* window on the right wall */}
  <B p={[6.42, 1.9, -1.0]} s={[0.05, 1.9, 3.1]} m={d.frame} /><mesh geometry={plane} material={d.win} rotation={[0, -Math.PI / 2, 0]} position={[6.38, 1.9, -1.0]} scale={[2.9, 1.7, 1]} />
  {/* desks */}
  {DESKS.map((p, i) => <Desk key={i} p={p} d={d} />)}
  {/* shelf with books */}
  <B p={[-5.3, 1.0, -4.0]} s={[1.5, 2.0, 0.35]} m={d.dark} />
  {[0.4, 0.95, 1.5].map((y, r) => <React.Fragment key={r}><B p={[-5.3, y, -3.8]} s={[1.4, 0.04, 0.3]} m={d.frame} />{[0, 1, 2, 3, 4, 5].map((k) => <B key={k} p={[-5.85 + k * 0.2, y + 0.2, -3.82]} s={[0.14, 0.34, 0.22]} m={d.book[(k + r) % 5]} />)}</React.Fragment>)}
  {/* plant, water cooler */}
  <mesh geometry={cyl} material={d.pot} position={[4.0, 0.2, -3.7]} scale={[0.22, 0.4, 0.22]} castShadow /><mesh geometry={new THREE.SphereGeometry(0.4, 10, 8)} material={d.plant} position={[4.0, 0.75, -3.7]} castShadow />
  <B p={[-1.6, 0.55, -3.9]} s={[0.4, 1.1, 0.4]} m={d.white} /><B p={[-1.6, 1.3, -3.9]} s={[0.3, 0.4, 0.3]} m={d.glass} />
  {/* hanging lamp (glow is added by the engine's lamp glows + practical spot at night) */}
  <mesh geometry={cyl} material={d.shade} position={[0.8, 2.75, -3.3]} scale={[0.28, 0.2, 0.28]} /><mesh geometry={plane} material={d.lamp} position={[0.8, 2.6, -3.3]} scale={0.001} />
  {chairs.map((p, i) => <Chair key={i} p={p} d={d} />)}
</group>);
