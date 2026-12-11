// 12_nobel_jar props: Exact 1-to-1 Rick's Clips "The Jar That Hid Two Nobel Prizes" 3D props!
import React, {useMemo} from 'react';
import type {V3} from '../../engine/core/clock';
import {drawSign} from '../../engine/look/draw';
import {BoxInk} from '../../engine/kits/world/places';

/** Reusable Crisp Outlined Sign Banner */
export const NobelBanner: React.FC<{p: V3; title: string[]; bg?: string; fg?: string; w?: number; h?: number}> = ({
  p,
  title,
  bg = '#2a5f9a',
  fg = '#fbf3e0',
  w = 3.0,
  h = 0.84,
}) => {
  const tex = useMemo(() => drawSign(title, {w: 640, h: 170, bg, fg}), [title.join('|'), bg, fg]);
  return (
    <group position={p}>
      <BoxInk pos={[-w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[0, 0, -0.02]} size={[w, h, 0.07]} color="#241726" pad={0.014} />
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[w - 0.14, h - 0.12]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 1. Copenhagen Colorful Row Houses + Streetlamp */
export const CopenhagenRowProp: React.FC<{p: V3}> = ({p}) => {
  const houses: [number, string, number][] = [
    [-1.1, '#f59f00', 2.4],
    [-0.35, '#e8590c', 2.7],
    [0.4, '#339af0', 2.5],
    [1.15, '#e03131', 2.6],
  ];
  return (
    <group position={p}>
      {houses.map(([hx, col, hh], i) => (
        <group key={i} position={[hx, hh * 0.5, -0.4]}>
          <BoxInk pos={[0, 0, 0]} size={[0.72, hh, 0.65]} color={col} />
          <BoxInk pos={[0, hh * 0.5 + 0.18, 0]} size={[0.76, 0.36, 0.68]} color="#7c2d12" />
          <BoxInk pos={[-0.16, 0.2, 0.34]} size={[0.18, 0.28, 0.04]} color="#fef3c7" pad={0.003} />
          <BoxInk pos={[0.16, 0.2, 0.34]} size={[0.18, 0.28, 0.04]} color="#fef3c7" pad={0.003} />
        </group>
      ))}
      <BoxInk pos={[-1.45, 1.1, 0.35]} size={[0.08, 2.2, 0.08]} color="#1e293b" />
      <BoxInk pos={[-1.45, 2.22, 0.35]} size={[0.24, 0.22, 0.24]} color="#fef08a" />
    </group>
  );
};

/** 2. Two Gold Nobel Medals in Red Cases + Aqua Regia Jar */
export const NobelJarTableProp: React.FC<{p: V3; lf?: number; orange?: boolean; year?: string}> = ({
  p,
  lf = 0,
  orange = false,
  year = 'APR 1940',
}) => {
  const jarTex = useMemo(() => drawSign(['AQUA REGIA', 'HCl : HNO3  3:1'], {w: 400, h: 140, bg: '#fef3c7', fg: '#241726'}), []);
  const calTex = useMemo(() => drawSign([year, 'COPENHAGEN'], {w: 300, h: 120, bg: '#f8fafc', fg: '#b2391f'}), [year]);
  const bubbleY = (lf * 0.03) % 0.45;

  return (
    <group position={p}>
      {/* Lab Counter */}
      <BoxInk pos={[0, 0.5, 0]} size={[2.3, 1.0, 0.95]} color="#475569" />
      <BoxInk pos={[0, 1.02, 0]} size={[2.4, 0.08, 1.02]} color="#1e293b" />
      {/* Two Red Velvet Nobel Cases */}
      {[-0.72, -0.25].map((cx, i) => (
        <group key={i} position={[cx, 1.1, 0.1]}>
          <BoxInk pos={[0, 0, 0]} size={[0.38, 0.08, 0.38]} color="#b2391f" pad={0.004} />
          <BoxInk pos={[0, 0.06, 0]} size={[0.24, 0.04, 0.24]} color="#fbbf24" pad={0.003} />
        </group>
      ))}
      {/* Glowing AQUA REGIA Glass Jar */}
      <group position={[0.35, 1.42, 0.05]}>
        <BoxInk pos={[0, 0, 0]} size={[0.56, 0.72, 0.56]} color={orange ? '#f97316' : '#fbbf24'} pad={0.008} />
        <BoxInk pos={[0, 0.4, 0]} size={[0.6, 0.08, 0.6]} color="#cbd5e1" pad={0.004} />
        <mesh position={[0, -0.02, 0.29]}>
          <planeGeometry args={[0.44, 0.22]} />
          <meshBasicMaterial map={jarTex} />
        </mesh>
        {/* Rising Bubbles */}
        <BoxInk pos={[-0.1, -0.15 + bubbleY, 0.22]} size={[0.07, 0.07, 0.07]} color="#fef08a" pad={0.002} />
        <BoxInk pos={[0.12, -0.05 + bubbleY * 0.7, 0.22]} size={[0.06, 0.06, 0.06]} color="#fef08a" pad={0.002} />
      </group>
      {/* Calendar Block */}
      <group position={[0.92, 1.24, 0.08]}>
        <BoxInk pos={[0, 0, -0.02]} size={[0.38, 0.36, 0.14]} color="#241726" pad={0.006} />
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[0.34, 0.3]} />
          <meshBasicMaterial map={calTex} />
        </mesh>
      </group>
    </group>
  );
};

/** 3. Lab. 3 Shelf Wall + Chalkboard (Au + HNO3 + 4 HCl) + Portraits */
export const LabShelfWallProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const boardTex = useMemo(
    () => drawSign(['LAB. 3  |  AQUA REGIA', 'Au + HNO3 + 4 HCl'], {w: 480, h: 160, bg: '#1b4332', fg: '#fef3c7'}),
    [],
  );
  const rot = lf * 0.15;

  return (
    <group position={p}>
      {/* Green Lab Wall + Shelf */}
      <BoxInk pos={[0, 1.4, -0.45]} size={[2.8, 2.8, 0.14]} color="#d8f3dc" />
      <BoxInk pos={[0, 1.65, -0.25]} size={[2.4, 0.09, 0.36]} color="#7c4d2b" />
      {/* Colored Lab Bottles on Shelf */}
      {[-0.95, -0.55, -0.15, 0.65, 1.0].map((bx, i) => (
        <BoxInk
          key={i}
          pos={[bx, 1.9, -0.25]}
          size={[0.18, 0.4, 0.18]}
          color={['#339af0', '#e03131', '#f59f00', '#2f9e44', '#ae3ec9'][i]}
          pad={0.004}
        />
      ))}
      {/* Hidden Orange Aqua Regia Jar on Shelf */}
      <BoxInk pos={[0.25, 1.9, -0.25]} size={[0.26, 0.42, 0.26]} color="#f97316" pad={0.005} />
      {/* Chalkboard */}
      <group position={[-0.45, 0.95, -0.34]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.45, 0.62, 0.05]} color="#5c3a21" pad={0.008} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.35, 0.52]} />
          <meshBasicMaterial map={boardTex} />
        </mesh>
      </group>
      {/* Spinning Wall Clock */}
      <group position={[0.82, 0.95, -0.32]}>
        <BoxInk pos={[0, 0, 0]} size={[0.52, 0.52, 0.08]} color="#f8fafc" pad={0.01} />
        <group rotation={[0, 0, -rot]}>
          <BoxInk pos={[0, 0.09, 0.05]} size={[0.04, 0.18, 0.02]} color="#241726" pad={0.002} />
        </group>
      </group>
    </group>
  );
};

/** 4. Border Sign ("NO GOLD LEAVES GERMANY | PENALTY: PRISON") */
export const BorderGoldSignProp: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(
    () => drawSign(['NO GOLD LEAVES GERMANY', 'PENALTY: PRISON!'], {w: 500, h: 140, bg: '#fef3c7', fg: '#b2391f'}),
    [],
  );
  return (
    <group position={p}>
      <BoxInk pos={[-0.75, 0.85, 0]} size={[0.12, 1.7, 0.12]} color="#5c3a21" />
      <BoxInk pos={[0.75, 0.85, 0]} size={[0.12, 1.7, 0.12]} color="#5c3a21" />
      <BoxInk pos={[0, 1.55, 0]} size={[1.85, 0.68, 0.08]} color="#241726" pad={0.012} />
      <mesh position={[0, 1.55, 0.05]}>
        <planeGeometry args={[1.75, 0.58]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 5. Microscopic Atom Battle (Gold Spheres + HNO3 + HCl) */
export const AtomBattleProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['HNO3 + HCl ATTACK!', '1 ATOM AT A TIME!'], {w: 440, h: 120, bg: '#e8590c', fg: '#fef3c7'}), []);
  const hop = Math.abs(Math.sin(lf * 0.18)) * 0.18;

  return (
    <group position={p}>
      {/* Giant Orange Liquid Vat */}
      <BoxInk pos={[0, 0.55, 0]} size={[2.2, 1.1, 1.1]} color="#ea580c" />
      {/* Gold Atom Spheres */}
      {[-0.65, -0.22, 0.22, 0.65].map((gx, i) => (
        <mesh key={i} position={[gx, 1.25, 0.1]}>
          <sphereGeometry args={[0.2, 14, 14]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.25} />
        </mesh>
      ))}
      {/* Angry Red HNO3 & Green HCl Atoms */}
      <mesh position={[-0.35, 1.65 + hop, 0.15]}>
        <sphereGeometry args={[0.22, 14, 14]} />
        <meshStandardMaterial color="#e03131" roughness={0.3} />
      </mesh>
      <mesh position={[0.35, 1.65 + (0.18 - hop), 0.15]}>
        <sphereGeometry args={[0.22, 14, 14]} />
        <meshStandardMaterial color="#2f9e44" roughness={0.3} />
      </mesh>
      {/* Sign */}
      <group position={[0, 0.55, 0.58]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.55, 0.44, 0.05]} color="#241726" pad={0.01} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.45, 0.36]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 6. Nobel Stage Podium (Blue Curtains + Re-cast Gold Medals!) */
export const NobelStageProp: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => drawSign(['NOBEL FOUNDATION', 'MEDALS RETURNED!'], {w: 460, h: 130, bg: '#1e3a8a', fg: '#ffd43b'}), []);
  return (
    <group position={p}>
      {/* Blue Stage Curtain Backdrop */}
      <BoxInk pos={[0, 1.5, -0.55]} size={[2.8, 2.6, 0.16]} color="#1d4ed8" />
      {/* Wooden Stage Floor */}
      <BoxInk pos={[0, 0.2, 0]} size={[2.6, 0.4, 1.2]} color="#92400e" />
      {/* Center Podium */}
      <BoxInk pos={[0, 0.72, 0.2]} size={[0.9, 0.65, 0.5]} color="#7c4d2b" />
      <group position={[0, 0.72, 0.48]}>
        <BoxInk pos={[0, 0, -0.02]} size={[0.82, 0.34, 0.04]} color="#241726" pad={0.008} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.76, 0.28]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};
