// 11_tomato_town props: Hyper-detailed Rick's Clips 3D props for "The Lie-Detector Town" (Tomato Drop Comedy).
// Follows Rick's Clips Master Spec: saturated palette, #241726 ink outlines, memoized drawSign, zero pure black.
import React, {useMemo} from 'react';
import type {V3} from '../../engine/core/clock';
import {drawSign} from '../../engine/look/draw';
import {BoxInk} from '../../engine/kits/world/places';

/** Reusable Memoized Town Banner */
export const TownBanner: React.FC<{
  p: V3;
  title: string[];
  bg?: string;
  fg?: string;
  w?: number;
  h?: number;
}> = ({p, title, bg = '#c8432a', fg = '#fbf3e0', w = 3.0, h = 0.84}) => {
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

/** 1. Giant Town Square "TRUTH MACHINE" Tower + Dropping Red Tomato */
export const TruthMachineTower: React.FC<{p: V3; lf?: number; alarm?: boolean}> = ({
  p,
  lf = 0,
  alarm = true,
}) => {
  const tex = useMemo(
    () =>
      drawSign(
        alarm ? ['LIE DETECTED!', 'TOMATO DROP!'] : ['TRUTH MACHINE', 'TELL THE TRUTH!'],
        {w: 440, h: 130, bg: alarm ? '#e03131' : '#2f6f73', fg: '#ffd43b'},
      ),
    [alarm],
  );
  const spin = lf * 0.12;
  const dropY = alarm ? 1.55 + Math.abs(Math.sin(lf * 0.15)) * 0.45 : 2.15;

  return (
    <group position={p}>
      {/* Machine Pedestal & Control Console */}
      <BoxInk pos={[0, 0.55, 0]} size={[1.35, 1.1, 0.85]} color="#334155" />
      <BoxInk pos={[0, 1.15, 0.05]} size={[1.45, 0.12, 0.95]} color="#475569" />
      {/* Glowing Indicator Bulbs */}
      <BoxInk pos={[-0.38, 0.85, 0.45]} size={[0.18, 0.18, 0.06]} color="#2f9e44" pad={0.004} />
      <BoxInk pos={[0.38, 0.85, 0.45]} size={[0.18, 0.18, 0.06]} color={alarm ? '#e03131' : '#64748b'} pad={0.004} />
      {/* Radar Dish / Antenna on Top */}
      <BoxInk pos={[0, 1.55, -0.25]} size={[0.12, 0.8, 0.12]} color="#64748b" />
      <group position={[0, 2.02, -0.25]} rotation={[0, spin, 0]}>
        <BoxInk pos={[0, 0, 0]} size={[0.68, 0.14, 0.14]} color="#fbbf24" pad={0.004} />
      </group>
      {/* Signboard */}
      <group position={[0, 0.58, 0.45]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.15, 0.36, 0.05]} color="#241726" pad={0.008} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.08, 0.3]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
      {/* Giant Juicy Red Tomato + Green Stem Hovering/Dropping */}
      <group position={[0, dropY, 0.25]}>
        <mesh>
          <sphereGeometry args={[0.26, 16, 16]} />
          <meshStandardMaterial color="#e03131" roughness={0.3} />
        </mesh>
        <BoxInk pos={[0, 0.25, 0]} size={[0.12, 0.08, 0.12]} color="#2f9e44" pad={0.003} />
      </group>
    </group>
  );
};

/** 2. School Lie Prop: School Bag + "NO HOLIDAY!" Report + Tomato Splat */
export const SchoolBoyLieDesk: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['LIE: NO SCHOOL!', 'SPLAT!!'], {w: 420, h: 120, bg: '#b2391f', fg: '#ffd43b'}), []);
  const pulse = 1 + Math.sin(lf * 0.2) * 0.04;

  return (
    <group position={p}>
      {/* Desk */}
      <BoxInk pos={[0, 0.82, 0]} size={[1.55, 0.1, 0.78]} color="#8b5a2b" />
      {[-0.65, 0.65].map((lx, i) =>
        [-0.28, 0.28].map((lz, j) => (
          <BoxInk key={`${i}-${j}`} pos={[lx, 0.41, lz]} size={[0.09, 0.82, 0.09]} color="#5c3a21" />
        )),
      )}
      {/* Blue School Backpack */}
      <BoxInk pos={[-0.42, 1.08, 0]} size={[0.36, 0.42, 0.24]} color="#2a5f9a" pad={0.006} />
      {/* Splatted Red Tomato on Desk */}
      <group position={[0.35, 0.9, 0.05]} scale={[pulse, 1, pulse]}>
        <BoxInk pos={[0, 0, 0]} size={[0.45, 0.05, 0.42]} color="#e03131" pad={0.004} />
        <BoxInk pos={[0.05, 0.08, 0]} size={[0.22, 0.12, 0.22]} color="#fa5252" pad={0.003} />
      </group>
      {/* Sign */}
      <group position={[0, 1.65, -0.22]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.45, 0.44, 0.06]} color="#241726" pad={0.01} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.35, 0.36]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 3. Fruit Shop Stall ("FRESH MANGOES?" + Double Tomato Splat) */
export const FruitShopStall: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['FRESH MANGOES?', 'DOUBLE SPLAT!'], {w: 440, h: 120, bg: '#d97706', fg: '#fbf3e0'}), []);
  const bob = Math.sin(lf * 0.18) * 0.05;

  return (
    <group position={p}>
      {/* Stall Counter */}
      <BoxInk pos={[0, 0.5, 0]} size={[2.1, 1.0, 0.88]} color="#7c4d2b" />
      {/* Striped Canopy Poles & Awning */}
      <BoxInk pos={[-0.95, 1.45, -0.35]} size={[0.09, 1.9, 0.09]} color="#5c3a21" />
      <BoxInk pos={[0.95, 1.45, -0.35]} size={[0.09, 1.9, 0.09]} color="#5c3a21" />
      {[-0.75, -0.25, 0.25, 0.75].map((ax, i) => (
        <BoxInk
          key={i}
          pos={[ax, 2.38, -0.05]}
          size={[0.5, 0.14, 0.95]}
          color={i % 2 === 0 ? '#e03131' : '#f8fafc'}
          pad={0.004}
        />
      ))}
      {/* Crates of Yellow Mangoes */}
      {[-0.52, 0.0, 0.52].map((cx, i) => (
        <group key={i} position={[cx, 1.06, 0.05]}>
          <BoxInk pos={[0, 0, 0]} size={[0.42, 0.16, 0.36]} color="#92400e" />
          <BoxInk pos={[-0.08, 0.11, 0]} size={[0.14, 0.11, 0.12]} color="#fbbf24" pad={0.003} />
          <BoxInk pos={[0.09, 0.11, 0.03]} size={[0.14, 0.11, 0.12]} color="#f59e0b" pad={0.003} />
        </group>
      ))}
      {/* Two Falling Tomatoes Above */}
      <group position={[0, 1.88 + bob, 0.15]}>
        <mesh position={[-0.25, 0, 0]}>
          <sphereGeometry args={[0.16, 14, 14]} />
          <meshStandardMaterial color="#e03131" roughness={0.3} />
        </mesh>
        <mesh position={[0.25, 0.12, 0]}>
          <sphereGeometry args={[0.16, 14, 14]} />
          <meshStandardMaterial color="#e03131" roughness={0.3} />
        </mesh>
      </group>
      {/* Sign */}
      <group position={[0, 0.55, 0.46]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.55, 0.44, 0.05]} color="#241726" pad={0.01} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.45, 0.36]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 4. Election Stage Podium + Giant Tomato Dump-Truck Avalanche */
export const ElectionStagePodium: React.FC<{p: V3; lf?: number; avalanche?: boolean}> = ({
  p,
  lf = 0,
  avalanche = false,
}) => {
  const tex = useMemo(
    () =>
      drawSign(
        avalanche ? ['MEGA LIE!!', 'TOMATO TRUCK!'] : ['VOTE MAYOR!', '100% HONEST!'],
        {w: 440, h: 120, bg: avalanche ? '#e03131' : '#2a5f9a', fg: '#ffd43b'},
      ),
    [avalanche],
  );
  const rainY = avalanche ? Math.abs(Math.sin(lf * 0.2)) * 0.25 : 0;

  return (
    <group position={p}>
      {/* Stage Platform */}
      <BoxInk pos={[0, 0.18, 0]} size={[2.4, 0.36, 1.2]} color="#475569" />
      {/* Wooden Podium + Microphone */}
      <BoxInk pos={[0, 0.72, 0.18]} size={[0.85, 0.76, 0.52]} color="#6b4226" />
      <BoxInk pos={[0, 1.22, 0.22]} size={[0.05, 0.28, 0.05]} color="#cbd5e1" />
      <BoxInk pos={[0, 1.38, 0.25]} size={[0.12, 0.1, 0.12]} color="#334155" />
      {/* Podium Sign */}
      <group position={[0, 0.75, 0.46]}>
        <BoxInk pos={[0, 0, -0.02]} size={[0.78, 0.32, 0.04]} color="#241726" pad={0.008} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.72, 0.26]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
      {/* Tomato Avalanche Pile / Falling Tomatoes on Mayor Climax */}
      {avalanche && (
        <group position={[0, 1.95 - rainY, 0.15]}>
          {[
            [-0.5, 0.1, 0],
            [-0.2, 0.3, 0.1],
            [0.15, 0.25, -0.05],
            [0.48, 0.08, 0.08],
            [0, 0.5, 0.05],
            [-0.35, 0.42, -0.05],
            [0.32, 0.45, 0.05],
          ].map(([tx, ty, tz], k) => (
            <mesh key={k} position={[tx, ty, tz]}>
              <sphereGeometry args={[0.18, 12, 12]} />
              <meshStandardMaterial color="#e03131" roughness={0.3} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
