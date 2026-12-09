// 07_camel props: Hero Animated Camel (with deflating/fat hump), Water vs Fat Stand, Oasis 100L Pool, Expanding Oval Blood Cells, Kidney Water-Saver.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {INK} from '../../engine/look/ink';
import {drawSign} from '../../engine/look/draw';
import {BoxInk} from '../../engine/kits/world/places';

/** Animated Hero Camel with dynamic hump (full fat vs drooping balloon, optional water myth X) */
export const HeroCamel: React.FC<{
  p: V3;
  ry?: number;
  lf?: number;
  walking?: boolean;
  humpScale?: number;
  humpDroop?: number;
  showWaterMyth?: boolean;
  bustMyth?: boolean;
  drinking?: boolean;
}> = ({
  p,
  ry = 0,
  lf = 0,
  walking = false,
  humpScale = 1.0,
  humpDroop = 0,
  showWaterMyth = false,
  bustMyth = false,
  drinking = false,
}) => {
  const swing = walking ? Math.sin(lf * 0.28) * 0.35 : 0;
  const headPitch = drinking ? -0.75 + Math.sin(lf * 0.25) * 0.08 : Math.sin(lf * 0.08) * 0.06;

  return (
    <group position={p} rotation={[0, ry, 0]}>
      {/* Body */}
      <BoxInk pos={[0, 1.05, 0]} size={[1.38, 0.62, 0.58]} color="#d4a373" />

      {/* Dynamic Hump (Fat reserve vs Deflating balloon) */}
      <group position={[0, 1.38, 0]} rotation={[humpDroop * 0.85, 0, humpDroop * 0.2]} scale={[1, humpScale, 1]}>
        <BoxInk pos={[0, 0.22, 0]} size={[0.52, 0.44, 0.46]} color="#c99762" />
        {showWaterMyth && (
          <group position={[0, 0.62, 0]}>
            <mesh>
              <sphereGeometry args={[0.18, 12, 12]} />
              <meshBasicMaterial color="#339af0" />
            </mesh>
            {bustMyth && (
              <>
                <BoxInk pos={[0, 0, 0.2]} size={[0.48, 0.08, 0.06]} color="#ff2a2a" rot={[0, 0, 0.78]} pad={0.006} />
                <BoxInk pos={[0, 0, 0.2]} size={[0.48, 0.08, 0.06]} color="#ff2a2a" rot={[0, 0, -0.78]} pad={0.006} />
              </>
            )}
          </group>
        )}
      </group>

      {/* Neck & Head */}
      <group position={[0.68, 1.15, 0]} rotation={[0, 0, headPitch]}>
        <BoxInk pos={[0.12, 0.32, 0]} size={[0.24, 0.68, 0.24]} color="#d4a373" rot={[0, 0, -0.32]} />
        <group position={[0.3, 0.65, 0]}>
          <BoxInk pos={[0.1, 0, 0]} size={[0.42, 0.24, 0.24]} color="#d4a373" />
          <BoxInk pos={[0.12, 0.05, 0.13]} size={[0.06, 0.06, 0.02]} color={INK} pad={0.002} />
          <BoxInk pos={[0.12, 0.05, -0.13]} size={[0.06, 0.06, 0.02]} color={INK} pad={0.002} />
          <BoxInk pos={[-0.08, 0.14, 0.09]} size={[0.08, 0.1, 0.05]} color="#c99762" pad={0.004} />
          <BoxInk pos={[-0.08, 0.14, -0.09]} size={[0.08, 0.1, 0.05]} color="#c99762" pad={0.004} />
        </group>
      </group>

      {/* 4 Animated Walking Legs */}
      {[
        [-0.48, 0.38, 0.18, swing],
        [0.48, 0.38, 0.18, -swing],
        [-0.48, 0.38, -0.18, -swing],
        [0.48, 0.38, -0.18, swing],
      ].map(([lx, ly, lz, rot], i) => (
        <BoxInk key={i} pos={[lx, ly, lz]} size={[0.15, 0.76, 0.15]} color="#d4a373" rot={[0, 0, rot]} />
      ))}
    </group>
  );
};

/** Blazing Desert Sun with Rotating Rays */
export const DesertSun: React.FC<{p: V3; lf: number}> = ({p, lf}) => (
  <group position={p}>
    <mesh>
      <sphereGeometry args={[0.45, 18, 18]} />
      <meshBasicMaterial color="#ffd43b" />
    </mesh>
    <mesh>
      <sphereGeometry args={[0.58, 16, 16]} />
      <meshBasicMaterial color="#ffa94d" transparent opacity={0.32} />
    </mesh>
    <group rotation={[0, 0, lf * 0.04]}>
      {Array.from({length: 8}).map((_, i) => {
        const ang = (i * Math.PI) / 4;
        return (
          <mesh key={i} position={[Math.cos(ang) * 0.68, Math.sin(ang) * 0.68, 0]} rotation={[0, 0, ang - Math.PI / 2]}>
            <coneGeometry args={[0.09, 0.26, 6]} />
            <meshBasicMaterial color="#ffd43b" />
          </mesh>
        );
      })}
    </group>
  </group>
);

/** Water Tank (Red X) vs Golden Fat Fuel Tank (Green Check) */
export const FatVsWaterStand: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const pulse = 1 + Math.sin(lf * 0.18) * 0.06;
  return (
    <group position={p}>
      <BoxInk pos={[0, 0.25, 0]} size={[1.8, 0.5, 0.65]} color="#6b4226" />
      {/* Left: Water Tank with Red X */}
      <group position={[-0.48, 0.92, 0]}>
        <mesh>
          <cylinderGeometry args={[0.26, 0.26, 0.72, 16]} />
          <meshStandardMaterial color="#339af0" roughness={0.4} />
        </mesh>
        <BoxInk pos={[0, 0.05, 0.28]} size={[0.52, 0.08, 0.06]} color="#ff2a2a" rot={[0, 0, 0.78]} pad={0.006} />
        <BoxInk pos={[0, 0.05, 0.28]} size={[0.52, 0.08, 0.06]} color="#ff2a2a" rot={[0, 0, -0.78]} pad={0.006} />
      </group>
      {/* Right: Golden Fat Fuel Tank with Green Check */}
      <group position={[0.48, 0.92, 0]} scale={[pulse, pulse, pulse]}>
        <mesh>
          <cylinderGeometry args={[0.28, 0.28, 0.78, 16]} />
          <meshStandardMaterial color="#fcc419" roughness={0.4} />
        </mesh>
        <BoxInk pos={[-0.08, 0.52, 0.1]} size={[0.2, 0.07, 0.06]} color="#40c057" rot={[0, 0, -0.7]} pad={0.006} />
        <BoxInk pos={[0.1, 0.6, 0.1]} size={[0.38, 0.07, 0.06]} color="#40c057" rot={[0, 0, 0.75]} pad={0.006} />
      </group>
    </group>
  );
};

/** Desert Oasis Pool + 100L Water Meter */
export const OasisPool100L: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const level = Math.max(0.15, 1 - (lf / 110) * 0.75);
  return (
    <group position={p}>
      {/* Oasis Water Pool */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.45, 22]} />
        <meshStandardMaterial color="#228be6" roughness={0.25} />
      </mesh>
      {/* Palm Tree beside Oasis */}
      <group position={[-1.4, 0, -0.9]}>
        <BoxInk pos={[0, 1.15, 0]} size={[0.2, 2.3, 0.2]} color="#8c5a32" rot={[0, 0, -0.14]} />
        {[0, 1.25, 2.5, 3.75, 5.0].map((a, i) => (
          <BoxInk key={i} pos={[Math.cos(a) * 0.55, 2.35, Math.sin(a) * 0.55]} size={[0.85, 0.07, 0.28]} color="#40c057" rot={[0, -a, -0.24]} />
        ))}
      </group>
      {/* 100L Glass Meter */}
      <group position={[1.15, 0, -0.4]}>
        <BoxInk pos={[0, 0.9, 0]} size={[0.42, 1.6, 0.32]} color="#e7f5ff" pad={0.01} />
        <BoxInk pos={[0, 0.12 + level * 0.72, 0.02]} size={[0.34, level * 1.44, 0.28]} color="#339af0" pad={0.006} />
      </group>
    </group>
  );
};

/** 3 Giant 3D Oval Red Blood Cells expanding 2.4x without bursting */
export const OvalBloodCells: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const expand = 1.0 + Math.min(1, lf / 45) * 0.95;
  return (
    <group position={p}>
      <BoxInk pos={[0, 0.25, 0]} size={[1.8, 0.5, 0.7]} color="#3b4252" />
      {[-0.55, 0, 0.55].map((cx, i) => (
        <mesh key={i} position={[cx, 1.05 + Math.sin(lf * 0.15 + i) * 0.08, 0]} scale={[expand * 0.24, expand * 0.15, expand * 0.14]}>
          <sphereGeometry args={[1, 18, 14]} />
          <meshStandardMaterial color="#e03131" roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 1.05, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1 + ((lf % 20) / 20) * 0.8, 1 + ((lf % 20) / 20) * 0.8, 1]}>
        <ringGeometry args={[0.35, 0.44, 20]} />
        <meshBasicMaterial color="#40c057" transparent opacity={0.85 - ((lf % 20) / 20) * 0.75} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

/** 3D Kidney Water-Saver catching every falling water drop */
export const KidneyWaterSaver: React.FC<{p: V3; lf: number}> = ({p, lf}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.25, 0]} size={[1.4, 0.5, 0.65]} color="#495057" />
    {/* Bean/Kidney shape */}
    <group position={[0, 1.15, 0]}>
      <mesh position={[-0.18, 0.12, 0]}>
        <sphereGeometry args={[0.28, 14, 14]} />
        <meshStandardMaterial color="#a61e4d" roughness={0.5} />
      </mesh>
      <mesh position={[0.18, -0.05, 0]}>
        <sphereGeometry args={[0.26, 14, 14]} />
        <meshStandardMaterial color="#a61e4d" roughness={0.5} />
      </mesh>
    </group>
    {/* Falling Drops Saved into Blue Jar */}
    <BoxInk pos={[0, 0.65, 0.1]} size={[0.45, 0.35, 0.35]} color="#339af0" pad={0.008} />
    {[0, 1, 2].map((i) => {
      const u = (lf * 0.08 + i * 0.33) % 1;
      return (
        <mesh key={i} position={[-0.1 + i * 0.1, 1.05 - u * 0.35, 0.12]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshBasicMaterial color="#74c0fc" />
        </mesh>
      );
    })}
  </group>
);

/** Desert Banner Sign */
export const DesertBanner: React.FC<{p: V3; title: string[]; bg?: string}> = ({p, title, bg = '#7a2e1d'}) => {
  const tex = useMemo(() => drawSign(title, {w: 640, h: 160, bg, fg: '#fbf3e0'}), [title.join('|'), bg]);
  return (
    <group position={p}>
      <BoxInk pos={[-1.1, -1.3, -0.05]} size={[0.12, 2.6, 0.12]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[1.1, -1.3, -0.05]} size={[0.12, 2.6, 0.12]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[0, 0, -0.02]} size={[3.0, 0.84, 0.06]} color="#2b2d42" pad={0.015} />
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[2.86, 0.72]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};
