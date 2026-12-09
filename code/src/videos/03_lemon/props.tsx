// 03_lemon custom 3D cartoon props (open studio rooms, lemons, Polaroid, bank counter, CCTV, TV, mugshot)
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {INK} from '../../engine/look/ink';
import {drawSign} from '../../engine/look/draw';

const mFlat = (color: string) => new THREE.MeshStandardMaterial({color, roughness: 0.85, metalness: 0.02});
const mInk = new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide});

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

/** Open-front 3-wall cartoon studio room (no front wall or ceiling blocking camera) */
export const StudioRoom: React.FC<{
  centre: [number, number];
  wallCol: string;
  floorCol: string;
  trimCol: string;
  title?: string[];
  titleBg?: string;
}> = ({centre, wallCol, floorCol, trimCol, title, titleBg = '#241726'}) => {
  const [cx, cz] = centre;
  const signTex = useMemo(() => (title ? drawSign(title, {w: 512, h: 128, bg: titleBg, fg: '#fbf3e0'}) : null), [title, titleBg]);
  return (
    <group position={[cx, 0, cz]}>
      {/* Floor */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color={floorCol} roughness={0.88} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 2.2, -3.2]} receiveShadow>
        <boxGeometry args={[10, 4.4, 0.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.86} />
      </mesh>
      {/* Left & Right walls */}
      <mesh position={[-4.9, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 7.6]} />
        <meshStandardMaterial color={wallCol} roughness={0.86} />
      </mesh>
      <mesh position={[4.9, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 7.6]} />
        <meshStandardMaterial color={wallCol} roughness={0.86} />
      </mesh>
      {/* Baseboard trim */}
      <BoxInk pos={[0, 0.14, -3.08]} size={[9.6, 0.26, 0.08]} color={trimCol} pad={0.015} />
      {/* Optional wall plaque/sign */}
      {signTex && (
        <group position={[0, 2.55, -3.06]}>
          <mesh>
            <boxGeometry args={[3.1, 0.78, 0.08]} />
            <meshStandardMaterial color={INK} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[2.95, 0.68]} />
            <meshBasicMaterial map={signTex} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Wooden table (waist height 0.76m) */
export const StoryTable: React.FC<{p: V3; color?: string; w?: number}> = ({p, color = '#a46538', w = 2.1}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.72, 0]} size={[w, 0.08, 0.9]} color={color} />
    {[[-w / 2 + 0.15, -0.34], [w / 2 - 0.15, -0.34], [-w / 2 + 0.15, 0.34], [w / 2 - 0.15, 0.34]].map(([lx, lz], i) => (
      <BoxInk key={i} pos={[lx, 0.34, lz]} size={[0.09, 0.68, 0.09]} color="#6b3e22" />
    ))}
  </group>
);

/** Bright yellow lemons + lemon juice bottle */
export const LemonProps: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    {/* Lemon juice bottle */}
    <mesh position={[0, 0.14, 0]} castShadow>
      <cylinderGeometry args={[0.07, 0.08, 0.26, 12]} />
      <meshStandardMaterial color="#f5d22c" roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.29, 0]}>
      <cylinderGeometry args={[0.03, 0.04, 0.06, 10]} />
      <meshStandardMaterial color="#2f7a3e" roughness={0.5} />
    </mesh>
    {/* 3 bright yellow lemons */}
    {[[-0.18, 0.05, 0.08], [-0.08, 0.05, 0.16], [0.16, 0.05, 0.1]].map(([lx, ly, lz], i) => (
      <mesh key={i} position={[lx, ly, lz]} scale={[1.3, 0.9, 0.9]} castShadow>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshStandardMaterial color="#ffe033" roughness={0.55} />
      </mesh>
    ))}
  </group>
);

/** Polaroid camera + blank white Polaroid photo */
export const PolaroidProps: React.FC<{p: V3; flash?: boolean; showPhoto?: boolean}> = ({p, flash, showPhoto}) => (
  <group position={p}>
    {/* Camera body angled slightly off-center */}
    <group position={[0, 0.1, 0]} rotation={[0, -0.55, 0]}>
      <BoxInk pos={[0, 0, 0]} size={[0.24, 0.18, 0.2]} color="#f4efe4" />
      <BoxInk pos={[0, -0.05, 0.02]} size={[0.25, 0.06, 0.22]} color="#2b2730" />
      {/* Rainbow stripe */}
      <mesh position={[0, 0.02, 0.105]}>
        <boxGeometry args={[0.06, 0.08, 0.01]} />
        <meshBasicMaterial color="#e64c3c" />
      </mesh>
      {/* Lens */}
      <mesh position={[0, 0.02, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.055, 0.04, 14]} />
        <meshStandardMaterial color="#1f1c24" roughness={0.3} />
      </mesh>
      {/* Flash unit */}
      <BoxInk pos={[0.06, 0.12, 0.04]} size={[0.08, 0.06, 0.06]} color={flash ? '#ffffff' : '#d8d2c5'} />
    </group>
    {/* Blank Polaroid photo on table */}
    {showPhoto && (
      <group position={[0.35, 0.015, 0.12]} rotation={[0, 0.25, 0]}>
        <BoxInk pos={[0, 0, 0]} size={[0.22, 0.015, 0.26]} color="#ffffff" pad={0.01} />
        <mesh position={[0, 0.01, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.17, 0.17]} />
          <meshBasicMaterial color="#e8eef2" />
        </mesh>
      </group>
    )}
  </group>
);

/** Glowing idea lightbulb floating above character */
export const IdeaBulb: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const bob = Math.sin(lf * 0.2) * 0.05;
  return (
    <group position={[p[0], p[1] + bob, p[2]]}>
      <mesh>
        <sphereGeometry args={[0.13, 14, 12]} />
        <meshBasicMaterial color="#ffe45e" />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.08, 10]} />
        <meshStandardMaterial color="#8c8a84" />
      </mesh>
    </group>
  );
};

/** Bank Teller Counter with glass bars & green cash stacks */
export const BankCounter: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.48, 0]} size={[3.2, 0.96, 0.85]} color="#4a6b5b" />
    <BoxInk pos={[0, 0.99, 0]} size={[3.35, 0.08, 0.95]} color="#f2ead8" />
    {/* Teller window frame & vertical bars */}
    <BoxInk pos={[0, 1.85, -0.3]} size={[2.8, 0.08, 0.08]} color="#d4af37" />
    {[-1.2, -0.6, 0, 0.6, 1.2].map((bx, i) => (
      <mesh key={i} position={[bx, 1.42, -0.3]}>
        <cylinderGeometry args={[0.02, 0.02, 0.85, 8]} />
        <meshStandardMaterial color="#d4af37" metalness={0.5} roughness={0.3} />
      </mesh>
    ))}
    {/* Cash stacks on counter */}
    {[[-0.4, 1.07, 0.1], [-0.15, 1.07, 0.15], [-0.28, 1.14, 0.12]].map(([cx, cy, cz], i) => (
      <BoxInk key={i} pos={[cx, cy, cz]} size={[0.22, 0.07, 0.12]} color="#4f9d54" pad={0.01} />
    ))}
  </group>
);

/** Security Camera with blinking red LED */
export const SecurityCam: React.FC<{p: V3; rot?: V3; lf: number}> = ({p, rot = [0.35, 0.4, 0], lf}) => {
  const blink = Math.floor(lf / 10) % 2 === 0;
  return (
    <group position={p} rotation={rot}>
      <BoxInk pos={[0, 0, 0]} size={[0.16, 0.14, 0.34]} color="#e8e4dc" />
      <mesh position={[0, 0, 0.19]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.06, 0.06, 12]} />
        <meshStandardMaterial color="#1f1c24" />
      </mesh>
      <mesh position={[0.05, 0.04, 0.18]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshBasicMaterial color={blink ? '#ff2a2a' : '#550000'} />
      </mesh>
    </group>
  );
};

/** Green Cash Bag with $ sign */
export const CashBag: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => drawSign(['$'], {w: 128, h: 128, bg: '#c8a86b', fg: '#2d6a32'}), []);
  return (
    <group position={p}>
      <mesh position={[0, 0.18, 0]} scale={[1, 1.15, 0.8]} castShadow>
        <sphereGeometry args={[0.18, 12, 10]} />
        <meshStandardMaterial color="#c8a86b" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 0.08, 10]} />
        <meshStandardMaterial color="#b08e52" />
      </mesh>
      <mesh position={[0, 0.18, 0.146]}>
        <planeGeometry args={[0.16, 0.16]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};

/** Retro TV Screen showing WANTED */
export const TvWanted: React.FC<{p: V3; rot?: V3}> = ({p, rot = [0, 0, 0]}) => {
  const tex = useMemo(() => drawSign(['WANTED!', 'CCTV LIVE'], {w: 256, h: 192, bg: '#b2391f', fg: '#fff'}), []);
  return (
    <group position={p} rotation={rot}>
      <BoxInk pos={[0, 0.55, 0]} size={[1.1, 0.85, 0.55]} color="#4a3525" />
      <mesh position={[0, 0.58, 0.285]}>
        <planeGeometry args={[0.88, 0.66]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Stand */}
      <BoxInk pos={[0, 0.08, 0]} size={[0.6, 0.16, 0.4]} color="#2b2730" />
    </group>
  );
};

/** CCTV Mugshot Photo printout on Interrogation Table */
export const CctvPhoto: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => drawSign(['CCTV', 'BUSTED'], {w: 128, h: 128, bg: '#d4dce2', fg: '#b2391f'}), []);
  return (
    <group position={p} rotation={[0, -0.2, 0]}>
      <BoxInk pos={[0, 0.01, 0]} size={[0.32, 0.015, 0.36]} color="#f8f6f0" pad={0.01} />
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.26, 0.28]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};
