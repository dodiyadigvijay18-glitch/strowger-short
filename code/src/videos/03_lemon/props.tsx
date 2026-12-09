// 03_lemon props (v4 - Ricks Clips Ref-2/Ref-4 style): tiled walls, golden window light beams, wall clock, large readable story props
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

/** Ricks-Clips-style tiled/paneled studio room with golden window light beam & wall clock */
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
      {/* Floor */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color={floorCol} roughness={0.85} />
      </mesh>
      {/* Tiled back & side walls */}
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
      {/* Baseboard trim */}
      <BoxInk pos={[0, 0.16, -3.08]} size={[9.6, 0.3, 0.08]} color={trimCol} pad={0.015} />
      {/* Window + Golden Sunlight Beam (Ref-4 style) */}
      <group position={[-2.2, 1.95, -3.06]}>
        <BoxInk pos={[0, 0, 0]} size={[1.4, 1.15, 0.06]} color="#ffffff" pad={0.02} />
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[1.22, 0.96]} />
          <meshBasicMaterial color={windowCol} />
        </mesh>
        <BoxInk pos={[0, 0, 0.045]} size={[0.06, 0.98, 0.02]} color="#ffffff" pad={0.01} />
        <BoxInk pos={[0, 0, 0.045]} size={[1.24, 0.06, 0.02]} color="#ffffff" pad={0.01} />
        {/* Warm golden sunbeam streaming into the room */}
        <mesh position={[1.1, -0.7, 1.2]} rotation={[0.4, 0.2, -0.45]}>
          <planeGeometry args={[1.5, 3.2]} />
          <meshBasicMaterial color="#ffe58a" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Wall Clock (Ref-4 style) */}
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
          <boxGeometry args={[0.12, 0.025, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      </group>
      {/* Wall shelf & colorful props */}
      <BoxInk pos={[2.2, 1.45, -3.0]} size={[1.3, 0.1, 0.34]} color="#8a5a32" pad={0.015} />
      <BoxInk pos={[1.95, 1.65, -2.96]} size={[0.24, 0.28, 0.18]} color="#d0532f" pad={0.01} />
      <BoxInk pos={[2.35, 1.62, -2.96]} size={[0.22, 0.22, 0.18]} color="#3f9a8c" pad={0.01} />
      {/* Centered wall plaque/sign */}
      {signTex && (
        <group position={[0, 2.35, -3.06]}>
          <mesh>
            <boxGeometry args={[2.35, 0.62, 0.08]} />
            <meshStandardMaterial color={INK} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[2.22, 0.54]} />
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
    <mesh position={[0, 0.16, 0]} castShadow>
      <cylinderGeometry args={[0.08, 0.09, 0.3, 12]} />
      <meshStandardMaterial color="#f5d22c" roughness={0.35} />
    </mesh>
    <mesh position={[0, 0.33, 0]}>
      <cylinderGeometry args={[0.035, 0.045, 0.07, 10]} />
      <meshStandardMaterial color="#2f7a3e" roughness={0.5} />
    </mesh>
    {[[-0.2, 0.06, 0.08], [-0.08, 0.06, 0.18], [0.18, 0.06, 0.1]].map(([lx, ly, lz], i) => (
      <mesh key={i} position={[lx, ly, lz]} scale={[1.35, 0.95, 0.95]} castShadow>
        <sphereGeometry args={[0.065, 12, 10]} />
        <meshStandardMaterial color="#ffe600" roughness={0.5} />
      </mesh>
    ))}
  </group>
);

/** Bright yellow lemon juice droplets on character's face/cheeks */
export const LemonFaceDrops: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    {[[-0.13, -0.01, 0.18], [0.13, -0.01, 0.18], [-0.1, -0.09, 0.19], [0.1, -0.08, 0.19]].map(([dx, dy, dz], i) => (
      <mesh key={i} position={[dx, dy, dz]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#ffee00" />
      </mesh>
    ))}
  </group>
);

/** Polaroid camera + giant clearly visible tilted blank white Polaroid photo */
export const PolaroidProps: React.FC<{p: V3; flash?: boolean; showPhoto?: boolean}> = ({p, flash, showPhoto}) => (
  <group position={p}>
    <group position={[0, 0.11, 0]} rotation={[0, -0.55, 0]}>
      <BoxInk pos={[0, 0, 0]} size={[0.26, 0.2, 0.22]} color="#f4efe4" />
      <BoxInk pos={[0, -0.055, 0.02]} size={[0.27, 0.06, 0.24]} color="#2b2730" />
      <mesh position={[0, 0.02, 0.115]}>
        <boxGeometry args={[0.07, 0.09, 0.01]} />
        <meshBasicMaterial color="#e64c3c" />
      </mesh>
      <mesh position={[0, 0.02, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.06, 0.04, 14]} />
        <meshStandardMaterial color="#1f1c24" roughness={0.3} />
      </mesh>
      <BoxInk pos={[0.065, 0.13, 0.04]} size={[0.09, 0.07, 0.07]} color={flash ? '#ffffff' : '#d8d2c5'} />
    </group>
    {showPhoto && (
      <group position={[0.38, 0.2, 0.18]} rotation={[-0.35, -0.35, 0]}>
        <BoxInk pos={[0, 0, 0]} size={[0.38, 0.46, 0.025]} color="#ffffff" pad={0.018} />
        <mesh position={[0, 0.04, 0.016]}>
          <planeGeometry args={[0.29, 0.29]} />
          <meshBasicMaterial color="#e2ecf5" />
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
        <sphereGeometry args={[0.14, 14, 12]} />
        <meshBasicMaterial color="#ffe45e" />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.08, 10]} />
        <meshStandardMaterial color="#8c8a84" />
      </mesh>
    </group>
  );
};

/** Lowered Bank Teller Counter (0.76m tall so teller's full head & arms are visible!) */
export const BankCounter: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.38, 0]} size={[3.2, 0.76, 0.82]} color="#3e6b58" />
    <BoxInk pos={[0, 0.79, 0]} size={[3.35, 0.07, 0.92]} color="#f4ecd8" />
    <BoxInk pos={[0, 1.72, -0.3]} size={[2.8, 0.07, 0.07]} color="#d4af37" />
    {[-1.2, -0.6, 0, 0.6, 1.2].map((bx, i) => (
      <mesh key={i} position={[bx, 1.25, -0.3]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
        <meshStandardMaterial color="#d4af37" metalness={0.5} roughness={0.3} />
      </mesh>
    ))}
    {[[-0.4, 0.86, 0.1], [-0.15, 0.86, 0.15], [-0.28, 0.93, 0.12]].map(([cx, cy, cz], i) => (
      <BoxInk key={i} pos={[cx, cy, cz]} size={[0.24, 0.08, 0.14]} color="#4f9d54" pad={0.01} />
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
      <mesh position={[0, 0.2, 0]} scale={[1.1, 1.25, 0.9]} castShadow>
        <sphereGeometry args={[0.19, 12, 10]} />
        <meshStandardMaterial color="#c8a86b" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.065, 0.095, 0.08, 10]} />
        <meshStandardMaterial color="#b08e52" />
      </mesh>
      <mesh position={[0, 0.2, 0.172]}>
        <planeGeometry args={[0.18, 0.18]} />
        <meshBasicMaterial map={tex} transparent />
      </mesh>
    </group>
  );
};

/** Large Retro TV Screen showing WANTED */
export const TvWanted: React.FC<{p: V3; rot?: V3}> = ({p, rot = [0, 0, 0]}) => {
  const tex = useMemo(() => drawSign(['WANTED!', 'CCTV LIVE'], {w: 256, h: 192, bg: '#b2391f', fg: '#fff'}), []);
  return (
    <group position={p} rotation={rot}>
      <BoxInk pos={[0, 0.62, 0]} size={[1.25, 0.95, 0.58]} color="#4a3525" />
      <mesh position={[0, 0.65, 0.3]}>
        <planeGeometry args={[1.0, 0.74]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      <BoxInk pos={[0, 0.08, 0]} size={[0.68, 0.16, 0.44]} color="#2b2730" />
    </group>
  );
};

/** Large CCTV Mugshot Photo printout on Interrogation Table */
export const CctvPhoto: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => drawSign(['CCTV', 'BUSTED!'], {w: 128, h: 128, bg: '#d4dce2', fg: '#b2391f'}), []);
  return (
    <group position={p} rotation={[0, -0.2, 0]}>
      <BoxInk pos={[0, 0.012, 0]} size={[0.42, 0.018, 0.48]} color="#f8f6f0" pad={0.012} />
      <mesh position={[0, 0.024, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.34, 0.36]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};
