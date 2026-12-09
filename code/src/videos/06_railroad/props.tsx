// 06_railroad props: 3D railway tracks, animated train, expansion gaps, sun-kink S-curve, cone wheel & stone ballast
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {INK} from '../../engine/look/ink';
import {drawSign} from '../../engine/look/draw';

const mInk = new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide});

function BoxInk({pos, size, color, rot = [0, 0, 0], pad = 0.015}: {pos: V3; size: V3; color: string; rot?: V3; pad?: number}) {
  return (
    <group position={pos} rotation={rot}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh material={mInk}>
        <boxGeometry args={[size[0] + pad, size[1] + pad, size[2] + pad]} />
      </mesh>
    </group>
  );
}

/** Wide sunlit railway engineering room/yard */
export const YardRoom: React.FC<{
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
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 9]} />
        <meshStandardMaterial color={floorCol} roughness={0.92} />
      </mesh>
      <mesh position={[0, 2.3, -3.7]} receiveShadow>
        <boxGeometry args={[14, 4.6, 0.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      <mesh position={[-6.8, 2.3, 0.4]} receiveShadow>
        <boxGeometry args={[0.2, 4.6, 8.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      <mesh position={[6.8, 2.3, 0.4]} receiveShadow>
        <boxGeometry args={[0.2, 4.6, 8.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      <BoxInk pos={[0, 0.4, -3.58]} size={[13.4, 0.8, 0.06]} color={trimCol} pad={0.01} />
      {/* Sunlit window + golden beam */}
      <group position={[-3.2, 2.3, -3.56]}>
        <BoxInk pos={[0, 0, 0]} size={[1.5, 1.2, 0.05]} color="#ffffff" pad={0.015} />
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.3, 1.0]} />
          <meshBasicMaterial color="#9ad4f5" />
        </mesh>
        <mesh position={[1.1, -0.75, 1.2]} rotation={[0.4, 0.2, -0.45]}>
          <planeGeometry args={[1.8, 3.4]} />
          <meshBasicMaterial color="#ffe58a" transparent opacity={0.13} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Wall Clock */}
      <group position={[3.2, 2.45, -3.55]}>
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
        <mesh position={[0, 2.85, -3.56]}>
          <planeGeometry args={[2.5, 0.65]} />
          <meshBasicMaterial map={signTex} />
        </mesh>
      )}
    </group>
  );
};

/** 3D Railway Track with optional Expansion Gap */
export const TrainTrack: React.FC<{p: V3; len?: number; showGap?: boolean}> = ({p, len = 8, showGap = false}) => {
  const sleepers = Math.floor(len / 0.55);
  return (
    <group position={p}>
      {Array.from({length: sleepers}).map((_, i) => {
        const x = -len / 2 + 0.3 + i * 0.55;
        return <BoxInk key={i} pos={[x, 0.035, 0]} size={[0.18, 0.07, 1.05]} color="#6b4226" pad={0.01} />;
      })}
      {showGap ? (
        <>
          <BoxInk pos={[-len / 4 - 0.12, 0.11, -0.35]} size={[len / 2 - 0.25, 0.09, 0.08]} color="#8d99ae" pad={0.01} />
          <BoxInk pos={[len / 4 + 0.12, 0.11, -0.35]} size={[len / 2 - 0.25, 0.09, 0.08]} color="#8d99ae" pad={0.01} />
          <BoxInk pos={[-len / 4 - 0.12, 0.11, 0.35]} size={[len / 2 - 0.25, 0.09, 0.08]} color="#8d99ae" pad={0.01} />
          <BoxInk pos={[len / 4 + 0.12, 0.11, 0.35]} size={[len / 2 - 0.25, 0.09, 0.08]} color="#8d99ae" pad={0.01} />
        </>
      ) : (
        <>
          <BoxInk pos={[0, 0.11, -0.35]} size={[len, 0.09, 0.08]} color="#8d99ae" pad={0.01} />
          <BoxInk pos={[0, 0.11, 0.35]} size={[len, 0.09, 0.08]} color="#8d99ae" pad={0.01} />
        </>
      )}
    </group>
  );
};

/** Buckled S-curve Sun Kink track */
export const SunKinkTrack: React.FC<{p: V3; amount: number}> = ({p, amount}) => (
  <group position={p}>
    {Array.from({length: 11}).map((_, i) => {
      const u = (i - 5) / 5;
      const x = u * 2.5;
      const z = Math.sin(u * Math.PI) * 0.65 * amount;
      const ry = -Math.cos(u * Math.PI) * 0.45 * amount;
      return (
        <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
          <BoxInk pos={[0, 0.035, 0]} size={[0.18, 0.07, 1.0]} color="#6b4226" pad={0.01} />
          <BoxInk pos={[0, 0.11, -0.35]} size={[0.52, 0.09, 0.08]} color="#e03131" pad={0.01} />
          <BoxInk pos={[0, 0.11, 0.35]} size={[0.52, 0.09, 0.08]} color="#e03131" pad={0.01} />
        </group>
      );
    })}
  </group>
);

/** Bright 3D Cartoon Locomotive */
export const CartoonTrain: React.FC<{p: V3; tilt?: number; lf?: number}> = ({p, tilt = 0, lf = 0}) => (
  <group position={p} rotation={[tilt, 0, tilt * 0.4]}>
    <BoxInk pos={[0, 0.55, 0]} size={[2.2, 0.75, 0.95]} color="#d93829" />
    <BoxInk pos={[-0.65, 1.15, 0]} size={[0.85, 0.65, 0.95]} color="#f4c44e" />
    <BoxInk pos={[0.75, 1.08, 0]} size={[0.22, 0.45, 0.22]} color="#2f3640" />
    {/* Steam puff */}
    <mesh position={[0.75, 1.48 + ((lf % 20) / 20) * 0.35, 0]}>
      <sphereGeometry args={[0.16, 10, 10]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
    </mesh>
    {[-0.75, 0, 0.75].map((x, i) => (
      <group key={i} position={[x, 0.22, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 1.04, 14]} />
          <meshStandardMaterial color="#2b2d42" roughness={0.6} />
        </mesh>
      </group>
    ))}
  </group>
);

/** Blazing Sun + Rising Red Thermometer */
export const SunHeat: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const level = Math.min(1, lf / 40);
  return (
    <group position={p}>
      <mesh position={[0, 2.6, -0.3]}>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshBasicMaterial color="#ffd43b" />
      </mesh>
      <BoxInk pos={[0.85, 1.2, 0]} size={[0.22, 1.3, 0.12]} color="#ffffff" pad={0.01} />
      <BoxInk pos={[0.85, 0.75 + level * 0.45, 0.05]} size={[0.1, 0.4 + level * 0.7, 0.06]} color="#e03131" pad={0.008} />
    </group>
  );
};

/** Giant Train Wheel Demo: flat vs cone-shaped */
export const WheelDemo: React.FC<{p: V3; cone: boolean; lf: number}> = ({p, cone, lf}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.1, 0]} size={[1.4, 0.1, 0.12]} color="#8d99ae" pad={0.01} />
    <mesh position={[0, 0.65, 0]} rotation={[lf * 0.08, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[cone ? 0.32 : 0.42, 0.42, 0.36, 20]} />
      <meshStandardMaterial color={cone ? '#2f9e44' : '#e03131'} roughness={0.5} />
    </mesh>
  </group>
);

/** Crushed Stone Ballast Bed + Raindrops */
export const BallastBed: React.FC<{p: V3; rain?: boolean; lf?: number}> = ({p, rain = false, lf = 0}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.08, 0]} size={[4.8, 0.16, 1.5]} color="#868e96" pad={0.01} />
    {Array.from({length: 16}).map((_, i) => (
      <mesh key={i} position={[-2.1 + i * 0.28, 0.18, (i % 3 - 1) * 0.4]} castShadow>
        <dodecahedronGeometry args={[0.09, 0]} />
        <meshStandardMaterial color={i % 2 === 0 ? '#adb5bd' : '#6c757d'} roughness={0.9} />
      </mesh>
    ))}
    {rain &&
      Array.from({length: 10}).map((_, i) => {
        const u = ((lf * 0.08 + i * 0.1) % 1);
        return (
          <mesh key={i} position={[-1.6 + i * 0.36, 2.2 - u * 2.0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.14, 6]} />
            <meshBasicMaterial color="#4dabf7" />
          </mesh>
        );
      })}
  </group>
);
