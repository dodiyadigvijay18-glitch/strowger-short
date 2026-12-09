// 04_chips props (v2 - Ricks Clips style): distinct dining room, kitchen with stove/pans, showcase hall, zero face occlusion
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {INK} from '../../engine/look/ink';
import {drawSign} from '../../engine/look/draw';

const mInk = new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide});

function makeTileTex(base: string, line: string, repeatX = 4, repeatY = 2) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = line;
  g.lineWidth = 4;
  for (let y = 0; y < 256; y += 64) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(256, y);
    g.stroke();
    const off = (y / 64) % 2 === 0 ? 0 : 64;
    for (let x = off; x < 256; x += 128) {
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x, y + 64);
      g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeCheckTex(c1: string, c2: string) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  for (let y = 0; y < 2; y++) {
    for (let x = 0; x < 2; x++) {
      g.fillStyle = (x + y) % 2 === 0 ? c1 : c2;
      g.fillRect(x * 128, y * 128, 128, 128);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 4);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function BoxInk({pos, size, color, rot = [0, 0, 0], pad = 0.015}: {pos: V3; size: V3; color: string; rot?: V3; pad?: number}) {
  return (
    <group position={pos} rotation={rot}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.92} metalness={0} />
      </mesh>
      <mesh material={mInk}>
        <boxGeometry args={[size[0] + pad, size[1] + pad, size[2] + pad]} />
      </mesh>
    </group>
  );
}

/** Room shell with distinct floor, wainscoting, window sunbeam, wall clock & plaque */
export const StudioRoom: React.FC<{
  centre: [number, number];
  wallCol: string;
  tileLine: string;
  floorCol: string;
  floorCheckCol?: string;
  trimCol: string;
  windowCol?: string;
  title?: string[];
  titleBg?: string;
}> = ({centre, wallCol, tileLine, floorCol, floorCheckCol, trimCol, windowCol = '#9ad4f5', title, titleBg = '#241726'}) => {
  const [cx, cz] = centre;
  const signTex = useMemo(() => (title ? drawSign(title, {w: 512, h: 128, bg: titleBg, fg: '#fbf3e0'}) : null), [title, titleBg]);
  const wallTex = useMemo(() => makeTileTex(wallCol, tileLine), [wallCol, tileLine]);
  const floorTex = useMemo(() => (floorCheckCol ? makeCheckTex(floorCol, floorCheckCol) : null), [floorCol, floorCheckCol]);

  return (
    <group position={[cx, 0, cz]}>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color={floorTex ? '#ffffff' : floorCol} map={floorTex ?? undefined} roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.2, -3.2]} receiveShadow>
        <boxGeometry args={[10, 4.4, 0.2]} />
        <meshStandardMaterial color="#ffffff" map={wallTex ?? undefined} roughness={0.9} />
      </mesh>
      <mesh position={[-4.9, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 7.6]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      <mesh position={[4.9, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 7.6]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      {/* Wainscoting / lower wall panel */}
      <BoxInk pos={[0, 0.45, -3.08]} size={[9.6, 0.9, 0.06]} color={trimCol} pad={0.01} />
      {/* Window + Golden Sunbeam */}
      <group position={[-2.5, 2.1, -3.06]}>
        <BoxInk pos={[0, 0, 0]} size={[1.35, 1.15, 0.05]} color="#ffffff" pad={0.015} />
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.18, 0.96]} />
          <meshBasicMaterial color={windowCol} />
        </mesh>
        <BoxInk pos={[0, 0, 0.04]} size={[0.05, 0.98, 0.02]} color="#ffffff" pad={0.008} />
        <BoxInk pos={[0, 0, 0.04]} size={[1.2, 0.05, 0.02]} color="#ffffff" pad={0.008} />
        <mesh position={[1.1, -0.75, 1.2]} rotation={[0.4, 0.2, -0.45]}>
          <planeGeometry args={[1.6, 3.2]} />
          <meshBasicMaterial color="#ffe58a" transparent opacity={0.13} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Wall Clock */}
      <group position={[2.6, 2.35, -3.05]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 18]} />
          <meshStandardMaterial color="#b2391f" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <circleGeometry args={[0.24, 18]} />
          <meshBasicMaterial color="#fdf9f0" />
        </mesh>
        <mesh position={[0, 0.06, 0.035]}>
          <boxGeometry args={[0.022, 0.13, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <mesh position={[0.05, 0, 0.035]}>
          <boxGeometry args={[0.11, 0.02, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      </group>
      {signTex && (
        <mesh position={[0, 2.65, -3.06]}>
          <planeGeometry args={[2.35, 0.62]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      )}
    </group>
  );
};

/** Kitchen back wall details: cast-iron stove, hood & hanging pans */
export const KitchenBackdrop: React.FC<{centre: [number, number]}> = ({centre}) => {
  const [cx, cz] = centre;
  return (
    <group position={[cx, 0, cz - 2.45]}>
      {/* Cast-iron stove */}
      <BoxInk pos={[0, 0.45, 0]} size={[1.5, 0.9, 0.7]} color="#2f3640" />
      <BoxInk pos={[0, 0.92, 0]} size={[1.56, 0.06, 0.74]} color="#57606f" />
      {/* Exhaust hood */}
      <BoxInk pos={[0, 2.15, -0.1]} size={[1.6, 0.4, 0.65]} color="#95a5a6" />
      {/* Hanging copper pans */}
      {[-1.3, 1.3].map((x, i) => (
        <group key={i} position={[x, 1.7, -0.35]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.04, 16]} />
            <meshStandardMaterial color="#d37c3e" roughness={0.6} />
          </mesh>
          <BoxInk pos={[0, 0.25, 0]} size={[0.04, 0.28, 0.03]} color="#3a281d" pad={0.008} />
        </group>
      ))}
    </group>
  );
};

/** Dining room framed paintings & side buffet */
export const DiningBackdrop: React.FC<{centre: [number, number]}> = ({centre}) => {
  const [cx, cz] = centre;
  return (
    <group position={[cx, 0, cz]}>
      {/* Framed wall pictures */}
      {[-1.3, 1.4].map((x, i) => (
        <group key={i} position={[x, 1.7, -3.05]}>
          <BoxInk pos={[0, 0, 0]} size={[0.7, 0.52, 0.04]} color="#7a4c2a" pad={0.01} />
          <mesh position={[0, 0, 0.025]}>
            <planeGeometry args={[0.56, 0.38]} />
            <meshBasicMaterial color={i === 0 ? '#f6d38c' : '#9cc9e8'} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Compact café/restaurant table placed BETWEEN characters so full bodies stay visible */
export const CafeTable: React.FC<{p: V3; color?: string; w?: number; d?: number; h?: number}> = ({
  p,
  color = '#a86b3e',
  w = 1.15,
  d = 0.7,
  h = 0.72,
}) => (
  <group position={p}>
    <BoxInk pos={[0, h, 0]} size={[w, 0.06, d]} color={color} pad={0.01} />
    <BoxInk pos={[0, h / 2, 0]} size={[0.12, h, 0.12]} color="#6b4226" pad={0.01} />
    <BoxInk pos={[0, 0.03, 0]} size={[0.55, 0.06, 0.45]} color="#6b4226" pad={0.01} />
  </group>
);

/** Sidewalk display pedestal for street hook */
export const Pedestal: React.FC<{p: V3; h?: number}> = ({p, h = 0.82}) => (
  <group position={p}>
    <BoxInk pos={[0, h / 2, 0]} size={[0.62, h, 0.62]} color="#d9483b" pad={0.012} />
    <BoxInk pos={[0, h + 0.03, 0]} size={[0.72, 0.06, 0.72]} color="#ffd43b" pad={0.012} />
  </group>
);

/** Thick, soggy French fries on a ceramic plate */
export const FriesPlate: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.24, 0.19, 0.04, 18]} />
      <meshStandardMaterial color="#f5f1e8" roughness={0.85} />
    </mesh>
    {[
      [-0.07, 0.06, 0.02, 0.15, 0.25],
      [0.02, 0.07, -0.03, -0.2, 0.5],
      [0.08, 0.06, 0.04, 0.25, -0.3],
      [-0.02, 0.10, 0.01, -0.1, 1.1],
      [0.04, 0.10, -0.01, 0.18, 0.8],
    ].map(([x, y, z, rz, ry], i) => (
      <BoxInk key={i} pos={[x, y, z]} size={[0.2, 0.055, 0.055]} color="#e5b84b" rot={[0, ry, rz]} pad={0.008} />
    ))}
  </group>
);

/** Piled golden crispy Saratoga Potato Chips on a plate */
export const ChipsPlate: React.FC<{p: V3; scale?: number}> = ({p, scale = 1}) => (
  <group position={p} scale={scale}>
    <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.26, 0.21, 0.04, 18]} />
      <meshStandardMaterial color="#fdf9f2" roughness={0.8} />
    </mesh>
    {[
      [-0.08, 0.06, 0.04, 0.2, 0.3],
      [0.07, 0.06, -0.04, -0.25, 1.1],
      [0.0, 0.08, 0.05, 0.15, 2.0],
      [-0.04, 0.10, -0.04, -0.3, 0.6],
      [0.05, 0.11, 0.02, 0.35, 1.5],
      [0.0, 0.13, 0.0, 0.12, 0.9],
      [-0.08, 0.07, -0.05, -0.18, 2.5],
      [0.09, 0.08, 0.04, 0.22, 0.4],
    ].map(([x, y, z, rx, ry], i) => (
      <mesh key={i} position={[x, y, z]} rotation={[rx, ry, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.065, 0.012, 12]} />
        <meshStandardMaterial color={i % 2 === 0 ? '#f4c44e' : '#e6a82e'} roughness={0.7} />
      </mesh>
    ))}
  </group>
);

/** Oversized red-and-gold Saratoga Chips bag */
export const ChipsBag: React.FC<{p: V3; rot?: V3; scale?: number}> = ({p, rot = [0, -0.25, 0], scale = 1}) => {
  const tex = useMemo(() => drawSign(['POTATO', 'CHIPS'], {w: 256, h: 160, bg: '#c92a2a', fg: '#ffd43b'}), []);
  return (
    <group position={p} rotation={rot} scale={scale}>
      <BoxInk pos={[0, 0.26, 0]} size={[0.34, 0.48, 0.16]} color="#d93829" pad={0.015} />
      <BoxInk pos={[0, 0.51, 0]} size={[0.36, 0.04, 0.04]} color="#ffd43b" pad={0.01} />
      <BoxInk pos={[0, 0.02, 0]} size={[0.36, 0.04, 0.04]} color="#ffd43b" pad={0.01} />
      <mesh position={[0, 0.26, 0.085]}>
        <planeGeometry args={[0.28, 0.2]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** Animated comic anger steam puffs above Chef Crum's head */
export const AngerSteam: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const rise = (lf % 30) / 30;
  return (
    <group position={p}>
      {[0, 1, 2].map((i) => {
        const u = (rise + i * 0.33) % 1;
        const x = (i - 1) * 0.18;
        const y = u * 0.55;
        const s = 0.085 + 0.055 * Math.sin(u * Math.PI);
        return (
          <mesh key={i} position={[x, y, 0]}>
            <sphereGeometry args={[s, 10, 10]} />
            <meshBasicMaterial color={i === 1 ? '#ff5940' : '#ffffff'} transparent opacity={1 - u * 0.65} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Compact kitchen cutting board with potato, razor-thin slices & chopping knife */
export const PrepBoard: React.FC<{p: V3; lf: number; chop: boolean}> = ({p, lf, chop}) => {
  const knifeY = chop ? 0.16 + Math.abs(Math.sin(lf * 0.45)) * 0.14 : 0.1;
  return (
    <group position={p}>
      <BoxInk pos={[0, 0.02, 0]} size={[0.48, 0.035, 0.32]} color="#d8a46f" pad={0.01} />
      <mesh position={[-0.12, 0.07, 0]} scale={[1.25, 0.85, 0.9]} castShadow>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshStandardMaterial color="#b98955" roughness={0.88} />
      </mesh>
      {[0.02, 0.06, 0.10, 0.14].map((x, i) => (
        <mesh key={i} position={[x, 0.05, (i % 2) * 0.025]} rotation={[0.1, 0.3 * i, Math.PI / 2 - 0.2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.008, 12]} />
          <meshStandardMaterial color="#f5e3a4" roughness={0.75} />
        </mesh>
      ))}
      <group position={[0.02, knifeY, 0]} rotation={[0, 0, chop ? -0.2 : 0]}>
        <BoxInk pos={[0.12, 0, 0]} size={[0.12, 0.03, 0.025]} color="#3a281d" pad={0.008} />
        <BoxInk pos={[-0.03, -0.01, 0]} size={[0.2, 0.06, 0.01]} color="#dce3ea" pad={0.008} />
      </group>
    </group>
  );
};

/** Compact bubbling hot oil kettle (never blocks character faces!) */
export const FryerKettle: React.FC<{p: V3; lf: number; active: boolean}> = ({p, lf, active}) => (
  <group position={p}>
    <mesh position={[0, 0.09, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.13, 0.18, 18]} />
      <meshStandardMaterial color="#3c434a" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.182, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.14, 18]} />
      <meshBasicMaterial color="#f5a623" />
    </mesh>
    {active &&
      [0, 1, 2, 3].map((i) => {
        const u = ((lf * 0.08 + i * 0.25) % 1);
        const angle = i * 1.6;
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.07, 0.20 + u * 0.18, Math.sin(angle) * 0.07]}>
            <sphereGeometry args={[0.028 * (1 - u * 0.5), 8, 8]} />
            <meshBasicMaterial color="#ffe89e" />
          </mesh>
        );
      })}
  </group>
);

/** Compact salt shaker + pouring white salt shower */
export const SaltShaker: React.FC<{p: V3; lf: number; pouring: boolean}> = ({p, lf, pouring}) => {
  const shakeY = pouring ? 0.30 + Math.sin(lf * 0.7) * 0.05 : 0.1;
  return (
    <group position={p}>
      <group position={[0, shakeY, 0]} rotation={[0, 0, pouring ? 2.4 : 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.06, 0.068, 0.18, 14]} />
          <meshStandardMaterial color="#eef5fb" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.105, 0]}>
          <cylinderGeometry args={[0.062, 0.062, 0.04, 14]} />
          <meshStandardMaterial color="#b4bec8" roughness={0.5} />
        </mesh>
      </group>
      {pouring &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const u = ((lf * 0.12 + i * 0.17) % 1);
          return (
            <mesh key={i} position={[-0.06 - (i % 3) * 0.035, 0.22 - u * 0.2, ((i % 2) - 0.5) * 0.04]}>
              <sphereGeometry args={[0.016, 6, 6]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          );
        })}
    </group>
  );
};
