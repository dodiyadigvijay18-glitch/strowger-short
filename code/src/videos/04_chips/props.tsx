// 04_chips props: Ricks-Clips-style tiled studio rooms, sunbeams, wall clock, fries, chips, fryer & salt shower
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

function BoxInk({pos, size, color, rot = [0, 0, 0], pad = 0.02}: {pos: V3; size: V3; color: string; rot?: V3; pad?: number}) {
  return (
    <group position={pos} rotation={rot}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.82} />
      </mesh>
      <mesh material={mInk}>
        <boxGeometry args={[size[0] + pad, size[1] + pad, size[2] + pad]} />
      </mesh>
    </group>
  );
}

/** Ricks-Clips-style tiled studio room with golden sunbeam, wall clock & centered plaque */
export const StudioRoom: React.FC<{
  centre: [number, number];
  wallCol: string;
  tileLine: string;
  floorCol: string;
  trimCol: string;
  windowCol?: string;
  title?: string[];
  titleBg?: string;
}> = ({centre, wallCol, tileLine, floorCol, trimCol, windowCol = '#9ad4f5', title, titleBg = '#241726'}) => {
  const [cx, cz] = centre;
  const signTex = useMemo(() => (title ? drawSign(title, {w: 512, h: 128, bg: titleBg, fg: '#fbf3e0'}) : null), [title, titleBg]);
  const wallTex = useMemo(() => makeTileTex(wallCol, tileLine), [wallCol, tileLine]);

  return (
    <group position={[cx, 0, cz]}>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color={floorCol} roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.2, -3.2]} receiveShadow>
        <boxGeometry args={[10, 4.4, 0.2]} />
        <meshStandardMaterial color="#ffffff" map={wallTex ?? undefined} roughness={0.84} />
      </mesh>
      <mesh position={[-4.9, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 7.6]} />
        <meshStandardMaterial color={wallCol} roughness={0.84} />
      </mesh>
      <mesh position={[4.9, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 7.6]} />
        <meshStandardMaterial color={wallCol} roughness={0.84} />
      </mesh>
      <BoxInk pos={[0, 0.16, -3.08]} size={[9.6, 0.3, 0.08]} color={trimCol} pad={0.015} />
      {/* Window + Sunbeam */}
      <group position={[-2.2, 1.95, -3.06]}>
        <BoxInk pos={[0, 0, 0]} size={[1.4, 1.15, 0.06]} color="#ffffff" pad={0.02} />
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[1.22, 0.96]} />
          <meshBasicMaterial color={windowCol} />
        </mesh>
        <BoxInk pos={[0, 0, 0.045]} size={[0.06, 0.98, 0.02]} color="#ffffff" pad={0.01} />
        <BoxInk pos={[0, 0, 0.045]} size={[1.24, 0.06, 0.02]} color="#ffffff" pad={0.01} />
        <mesh position={[1.1, -0.7, 1.2]} rotation={[0.4, 0.2, -0.45]}>
          <planeGeometry args={[1.5, 3.2]} />
          <meshBasicMaterial color="#ffe58a" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Wall Clock */}
      <group position={[2.2, 2.25, -3.05]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.06, 18]} />
          <meshStandardMaterial color="#b2391f" />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <circleGeometry args={[0.26, 18]} />
          <meshBasicMaterial color="#fdf9f0" />
        </mesh>
        <mesh position={[0, 0.07, 0.04]}>
          <boxGeometry args={[0.025, 0.14, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <mesh position={[0.06, 0, 0.04]}>
          <boxGeometry args={[0.12, 0.02, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      </group>
      {signTex && (
        <mesh position={[0, 2.48, -3.06]}>
          <planeGeometry args={[2.35, 0.62]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      )}
    </group>
  );
};

export const StoryTable: React.FC<{p: V3; color?: string; w?: number; d?: number}> = ({
  p,
  color = '#a86b3e',
  w = 2.1,
  d = 0.95,
}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.72, 0]} size={[w, 0.08, d]} color={color} />
    <BoxInk pos={[-w / 2 + 0.14, 0.35, -d / 2 + 0.12]} size={[0.1, 0.7, 0.1]} color="#7a4c2a" />
    <BoxInk pos={[w / 2 - 0.14, 0.35, -d / 2 + 0.12]} size={[0.1, 0.7, 0.1]} color="#7a4c2a" />
    <BoxInk pos={[-w / 2 + 0.14, 0.35, d / 2 - 0.12]} size={[0.1, 0.7, 0.1]} color="#7a4c2a" />
    <BoxInk pos={[w / 2 - 0.14, 0.35, d / 2 - 0.12]} size={[0.1, 0.7, 0.1]} color="#7a4c2a" />
  </group>
);

/** Thick, soggy French fries on a ceramic plate */
export const FriesPlate: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.28, 0.22, 0.05, 18]} />
      <meshStandardMaterial color="#f5f1e8" roughness={0.5} />
    </mesh>
    {[
      [-0.08, 0.07, 0.02, 0.15, 0.25],
      [0.02, 0.08, -0.03, -0.2, 0.5],
      [0.09, 0.07, 0.04, 0.25, -0.3],
      [-0.02, 0.11, 0.01, -0.1, 1.1],
      [0.05, 0.11, -0.01, 0.18, 0.8],
    ].map(([x, y, z, rz, ry], i) => (
      <BoxInk key={i} pos={[x, y, z]} size={[0.24, 0.06, 0.06]} color="#e5b84b" rot={[0, ry, rz]} pad={0.01} />
    ))}
  </group>
);

/** Piled golden crispy Saratoga Potato Chips on a plate */
export const ChipsPlate: React.FC<{p: V3; scale?: number}> = ({p, scale = 1}) => (
  <group position={p} scale={scale}>
    <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.3, 0.24, 0.05, 18]} />
      <meshStandardMaterial color="#fdf9f2" roughness={0.4} />
    </mesh>
    {[
      [-0.09, 0.07, 0.04, 0.2, 0.3],
      [0.08, 0.07, -0.04, -0.25, 1.1],
      [0.0, 0.09, 0.06, 0.15, 2.0],
      [-0.05, 0.11, -0.05, -0.3, 0.6],
      [0.06, 0.12, 0.02, 0.35, 1.5],
      [0.0, 0.15, 0.0, 0.12, 0.9],
      [-0.1, 0.08, -0.06, -0.18, 2.5],
      [0.1, 0.09, 0.05, 0.22, 0.4],
    ].map(([x, y, z, rx, ry], i) => (
      <mesh key={i} position={[x, y, z]} rotation={[rx, ry, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.075, 0.012, 12]} />
        <meshStandardMaterial color={i % 2 === 0 ? '#f4c44e' : '#e6a82e'} roughness={0.6} />
      </mesh>
    ))}
  </group>
);

/** Oversized red-and-gold Saratoga Chips bag for Hook & Finale */
export const ChipsBag: React.FC<{p: V3; rot?: V3}> = ({p, rot = [0, -0.2, 0]}) => {
  const tex = useMemo(() => drawSign(['POTATO', 'CHIPS'], {w: 256, h: 160, bg: '#c92a2a', fg: '#ffd43b'}), []);
  return (
    <group position={p} rotation={rot}>
      <BoxInk pos={[0, 0.28, 0]} size={[0.36, 0.52, 0.18]} color="#d93829" pad={0.02} />
      <BoxInk pos={[0, 0.55, 0]} size={[0.38, 0.05, 0.04]} color="#ffd43b" pad={0.015} />
      <BoxInk pos={[0, 0.02, 0]} size={[0.38, 0.04, 0.04]} color="#ffd43b" pad={0.015} />
      <mesh position={[0, 0.28, 0.095]}>
        <planeGeometry args={[0.3, 0.22]} />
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
        const s = 0.09 + 0.06 * Math.sin(u * Math.PI);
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

/** Kitchen cutting board with potato, razor-thin slices & animated chopping knife */
export const PrepBoard: React.FC<{p: V3; lf: number; chop: boolean}> = ({p, lf, chop}) => {
  const knifeY = chop ? 0.18 + Math.abs(Math.sin(lf * 0.45)) * 0.16 : 0.12;
  return (
    <group position={p}>
      <BoxInk pos={[0, 0.02, 0]} size={[0.56, 0.04, 0.38]} color="#d8a46f" pad={0.015} />
      {/* Whole potato */}
      <mesh position={[-0.14, 0.08, 0]} scale={[1.3, 0.85, 0.9]} castShadow>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#b98955" roughness={0.85} />
      </mesh>
      {/* Razor-thin slices */}
      {[0.02, 0.06, 0.10, 0.14].map((x, i) => (
        <mesh key={i} position={[x, 0.055, (i % 2) * 0.03]} rotation={[0.1, 0.3 * i, Math.PI / 2 - 0.2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.008, 12]} />
          <meshStandardMaterial color="#f5e3a4" roughness={0.7} />
        </mesh>
      ))}
      {/* Chef knife */}
      <group position={[0.02, knifeY, 0]} rotation={[0, 0, chop ? -0.2 : 0]}>
        <BoxInk pos={[0.14, 0, 0]} size={[0.14, 0.035, 0.03]} color="#3a281d" pad={0.01} />
        <BoxInk pos={[-0.04, -0.01, 0]} size={[0.24, 0.07, 0.012]} color="#dce3ea" pad={0.01} />
      </group>
    </group>
  );
};

/** Bubbling hot oil kettle */
export const FryerKettle: React.FC<{p: V3; lf: number; active: boolean}> = ({p, lf, active}) => (
  <group position={p}>
    <mesh position={[0, 0.14, 0]} castShadow>
      <cylinderGeometry args={[0.24, 0.2, 0.28, 18]} />
      <meshStandardMaterial color="#3c434a" roughness={0.45} metalness={0.5} />
    </mesh>
    <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.21, 18]} />
      <meshBasicMaterial color="#f5a623" />
    </mesh>
    {active &&
      [0, 1, 2, 3].map((i) => {
        const u = ((lf * 0.08 + i * 0.25) % 1);
        const angle = i * 1.6;
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.09, 0.28 + u * 0.22, Math.sin(angle) * 0.09]}>
            <sphereGeometry args={[0.035 * (1 - u * 0.5), 8, 8]} />
            <meshBasicMaterial color="#ffe89e" />
          </mesh>
        );
      })}
  </group>
);

/** Oversized salt shaker + pouring white salt shower */
export const SaltShaker: React.FC<{p: V3; lf: number; pouring: boolean}> = ({p, lf, pouring}) => {
  const shakeY = pouring ? 0.36 + Math.sin(lf * 0.7) * 0.06 : 0.14;
  return (
    <group position={p}>
      <group position={[0, shakeY, 0]} rotation={[0, 0, pouring ? 2.4 : 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.09, 0.24, 14]} />
          <meshStandardMaterial color="#eef5fb" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.082, 0.082, 0.05, 14]} />
          <meshStandardMaterial color="#b4bec8" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
      {pouring &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const u = ((lf * 0.12 + i * 0.17) % 1);
          return (
            <mesh key={i} position={[-0.08 - (i % 3) * 0.04, 0.26 - u * 0.24, ((i % 2) - 0.5) * 0.05]}>
              <sphereGeometry args={[0.018, 6, 6]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          );
        })}
    </group>
  );
};
