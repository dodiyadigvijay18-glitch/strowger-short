// 05_petrock props: detailed 1975 street, cafe/bar, beach rock workshop, Pet Rock air-hole box, training manual & store
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {INK} from '../../engine/look/ink';
import {drawSign} from '../../engine/look/draw';

const mInk = new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide});

function makeTileTex(base: string, line: string) {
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
  t.repeat.set(4, 2);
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
        <meshStandardMaterial color={color} roughness={0.92} />
      </mesh>
      <mesh material={mInk}>
        <boxGeometry args={[size[0] + pad, size[1] + pad, size[2] + pad]} />
      </mesh>
    </group>
  );
}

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
      <BoxInk pos={[0, 0.45, -3.08]} size={[9.6, 0.9, 0.06]} color={trimCol} pad={0.01} />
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

/** Cafe/Bar back counter, stools & bottles */
export const CafeBackdrop: React.FC<{centre: [number, number]}> = ({centre}) => {
  const [cx, cz] = centre;
  return (
    <group position={[cx, 0, cz - 2.45]}>
      <BoxInk pos={[0, 0.48, 0]} size={[2.8, 0.96, 0.55]} color="#6b3e26" />
      <BoxInk pos={[0, 0.98, 0]} size={[2.9, 0.06, 0.62]} color="#4a2816" />
      {[-0.8, 0, 0.8].map((x, i) => (
        <mesh key={i} position={[x, 1.15, -0.1]}>
          <cylinderGeometry args={[0.06, 0.06, 0.28, 12]} />
          <meshStandardMaterial color={i === 1 ? '#e6a82e' : '#3d8b5e'} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
};

/** Store back shelves stacked with Pet Rock boxes */
export const StoreShelves: React.FC<{centre: [number, number]}> = ({centre}) => {
  const [cx, cz] = centre;
  return (
    <group position={[cx, 0, cz - 2.45]}>
      <BoxInk pos={[0, 0.9, 0]} size={[3.2, 1.8, 0.45]} color="#8b5a2b" />
      {[-1.1, -0.35, 0.4, 1.1].map((x, i) => (
        <BoxInk key={i} pos={[x, 1.35, 0.08]} size={[0.32, 0.24, 0.24]} color="#d4a373" pad={0.01} />
      ))}
      {[-1.1, -0.35, 0.4, 1.1].map((x, i) => (
        <BoxInk key={`b${i}`} pos={[x, 0.72, 0.08]} size={[0.32, 0.24, 0.24]} color="#d4a373" pad={0.01} />
      ))}
    </group>
  );
};

export const CafeTable: React.FC<{p: V3; color?: string; w?: number; d?: number; h?: number}> = ({
  p,
  color = '#a86b3e',
  w = 1.1,
  d = 0.7,
  h = 0.72,
}) => (
  <group position={p}>
    <BoxInk pos={[0, h, 0]} size={[w, 0.06, d]} color={color} pad={0.01} />
    <BoxInk pos={[0, h / 2, 0]} size={[0.12, h, 0.12]} color="#6b4226" pad={0.01} />
    <BoxInk pos={[0, 0.03, 0]} size={[0.5, 0.06, 0.4]} color="#6b4226" pad={0.01} />
  </group>
);

export const Pedestal: React.FC<{p: V3; h?: number; color?: string}> = ({p, h = 0.82, color = '#2f6b4f'}) => (
  <group position={p}>
    <BoxInk pos={[0, h / 2, 0]} size={[0.6, h, 0.6]} color={color} pad={0.012} />
    <BoxInk pos={[0, h + 0.03, 0]} size={[0.7, 0.06, 0.7]} color="#f4c44e" pad={0.012} />
  </group>
);

/** Smooth grey beach rock */
export const SmoothRock: React.FC<{p: V3; scale?: number}> = ({p, scale = 1}) => (
  <mesh position={p} scale={[1.25 * scale, 0.85 * scale, 1.0 * scale]} castShadow>
    <sphereGeometry args={[0.14, 16, 14]} />
    <meshStandardMaterial color="#8c9298" roughness={0.75} />
  </mesh>
);

/** Green Dollar Cash Stacks */
export const CashStack: React.FC<{p: V3; scale?: number}> = ({p, scale = 1}) => (
  <group position={p} scale={scale}>
    <BoxInk pos={[0, 0.07, 0]} size={[0.38, 0.14, 0.22]} color="#2f9e44" pad={0.012} />
    <BoxInk pos={[0.04, 0.21, -0.02]} size={[0.38, 0.14, 0.22]} color="#37b24d" rot={[0, 0.15, 0]} pad={0.012} />
    <BoxInk pos={[-0.03, 0.35, 0.02]} size={[0.38, 0.14, 0.22]} color="#2b8a3e" rot={[0, -0.1, 0]} pad={0.012} />
  </group>
);

/** Pet food bowl + collar for complaining friends */
export const PetProps: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <mesh position={[-0.18, 0.04, 0]} castShadow>
      <cylinderGeometry args={[0.12, 0.14, 0.08, 14]} />
      <meshStandardMaterial color="#e03131" roughness={0.6} />
    </mesh>
    <mesh position={[0.18, 0.03, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.08, 0.02, 8, 16]} />
      <meshStandardMaterial color="#1971c2" roughness={0.7} />
    </mesh>
  </group>
);

/** Crate full of smooth Mexican beach stones */
export const RockCrate: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.16, 0]} size={[0.64, 0.32, 0.46]} color="#b07d4f" pad={0.012} />
    {[
      [-0.15, 0.32, 0.05],
      [0.02, 0.34, -0.06],
      [0.16, 0.32, 0.06],
      [-0.06, 0.36, 0.08],
      [0.10, 0.36, -0.02],
    ].map(([x, y, z], i) => (
      <SmoothRock key={i} p={[x, y, z]} scale={0.75} />
    ))}
  </group>
);

/** Iconic Pet Rock cardboard carrier box with air holes & straw nest */
export const PetRockBox: React.FC<{p: V3; scale?: number}> = ({p, scale = 1}) => {
  const tex = useMemo(() => drawSign(['PET ROCK'], {w: 256, h: 96, bg: '#d4a373', fg: '#2b1b10'}), []);
  return (
    <group position={p} scale={scale}>
      <BoxInk pos={[0, 0.16, 0]} size={[0.42, 0.32, 0.32]} color="#d4a373" pad={0.012} />
      {/* Top carrying handle */}
      <BoxInk pos={[0, 0.36, 0]} size={[0.18, 0.08, 0.04]} color="#bc8a5f" pad={0.01} />
      {/* Front label */}
      <mesh position={[0, 0.14, 0.165]}>
        <planeGeometry args={[0.34, 0.12]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Air holes */}
      {[-0.12, 0, 0.12].map((x, i) => (
        <mesh key={i} position={[x, 0.25, 0.166]}>
          <circleGeometry args={[0.024, 12]} />
          <meshBasicMaterial color="#1e1b18" />
        </mesh>
      ))}
    </group>
  );
};

/** Pet Rock Training Manual booklet */
export const TrainingManual: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => drawSign(['TRAINING', 'MANUAL'], {w: 256, h: 160, bg: '#e6b800', fg: '#1a1a1a'}), []);
  return (
    <group position={p} rotation={[-0.25, -0.2, 0]}>
      <BoxInk pos={[0, 0.16, 0]} size={[0.28, 0.34, 0.04]} color="#f4c44e" pad={0.01} />
      <mesh position={[0, 0.16, 0.025]}>
        <planeGeometry args={[0.24, 0.28]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** Giant $4 Price Tag Display */
export const PriceDisplay: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => drawSign(['PET ROCK', 'ONLY $4!'], {w: 384, h: 192, bg: '#c92a2a', fg: '#ffd43b'}), []);
  return (
    <group position={p}>
      <BoxInk pos={[0, 0.45, 0]} size={[0.08, 0.9, 0.08]} color="#495057" pad={0.01} />
      <BoxInk pos={[0, 0.98, 0]} size={[0.78, 0.44, 0.06]} color="#ffd43b" pad={0.012} />
      <mesh position={[0, 0.98, 0.036]}>
        <planeGeometry args={[0.72, 0.38]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const IdeaBulb: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const s = 1 + Math.sin(lf * 0.25) * 0.08;
  return (
    <group position={p} scale={s}>
      <mesh>
        <sphereGeometry args={[0.14, 14, 14]} />
        <meshBasicMaterial color="#ffe066" />
      </mesh>
      <mesh position={[0, -0.16, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.08, 10]} />
        <meshStandardMaterial color="#adb5bd" />
      </mesh>
    </group>
  );
};
