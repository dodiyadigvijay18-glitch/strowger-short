// 02_strowger hero props (v3): WorkTable (0.72m waist height), DeskPhone, Switchboard, CollarBoxSwitch with visible protruding pins.
import React, {useMemo} from 'react';
import {type V3} from '../../engine/core/clock';

const INK = '#241726';

export const WorkTable: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {/* Tabletop at y = 0.71..0.75 (waist height) */}
    <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.06, 0.7]} />
      <meshToonMaterial color="#a86832" />
    </mesh>
    <mesh position={[0, 0.69, 0]}>
      <boxGeometry args={[1.62, 0.02, 0.72]} />
      <meshToonMaterial color={INK} />
    </mesh>
    {[[-0.72, -0.28], [0.72, -0.28], [-0.72, 0.28], [0.72, 0.28]].map(([lx, lz], i) => (
      <mesh key={i} position={[lx, 0.345, lz]} castShadow receiveShadow>
        <boxGeometry args={[0.07, 0.69, 0.07]} />
        <meshToonMaterial color="#6b4228" />
      </mesh>
    ))}
  </group>
);

export const DeskPhone: React.FC<{p: V3; ry?: number; ring?: number}> = ({p, ry = 0, ring = 0}) => {
  const shake = ring > 0 ? Math.sin(ring * 28) * 0.04 : 0;
  return (
    <group position={p} rotation={[0, ry + shake, 0]}>
      <mesh position={[0, 0.03, 0]} castShadow>
        <boxGeometry args={[0.24, 0.06, 0.2]} />
        <meshToonMaterial color="#7a3b22" />
      </mesh>
      <mesh position={[0, 0.17, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.04, 0.24, 10]} />
        <meshToonMaterial color={INK} />
      </mesh>
      <mesh position={[0, 0.27, 0.06]} rotation={[Math.PI / 2.2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.018, 0.06, 12]} />
        <meshToonMaterial color="#f2b234" />
      </mesh>
      <mesh position={[-0.055, 0.12, -0.05]}>
        <sphereGeometry args={[0.035, 10, 8]} />
        <meshToonMaterial color="#e9b64a" />
      </mesh>
      <mesh position={[0.055, 0.12, -0.05]}>
        <sphereGeometry args={[0.035, 10, 8]} />
        <meshToonMaterial color="#e9b64a" />
      </mesh>
      <mesh position={[-0.1, 0.22, 0]} rotation={[0, 0, 0.15]}>
        <cylinderGeometry args={[0.02, 0.028, 0.16, 10]} />
        <meshToonMaterial color={INK} />
      </mesh>
    </group>
  );
};

export const Switchboard: React.FC<{p: V3; ry?: number; active?: boolean; lf?: number}> = ({p, ry = 0, active = true, lf = 0}) => {
  const plugShift = active ? Math.sin(lf * 0.12) * 0.18 : 0;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 1.3, 0.6]} />
        <meshToonMaterial color="#6b4228" />
      </mesh>
      <mesh position={[0, 1.0, 0.31]}>
        <boxGeometry args={[1.2, 0.55, 0.03]} />
        <meshToonMaterial color={INK} />
      </mesh>
      {[-0.4, -0.2, 0, 0.2, 0.4].map((x, ix) =>
        [0.85, 1.0, 1.15].map((y, iy) => (
          <mesh key={`${ix}-${iy}`} position={[x, y, 0.33]}>
            <cylinderGeometry args={[0.018, 0.018, 0.02, 8]} />
            <meshToonMaterial color={active && ix === 3 && iy === 1 ? '#f2992a' : '#e8d8b0'} />
          </mesh>
        ))
      )}
      <mesh position={[0, 0.68, 0.42]} castShadow>
        <boxGeometry args={[1.38, 0.06, 0.32]} />
        <meshToonMaterial color="#8a5a32" />
      </mesh>
      <mesh position={[plugShift, 0.85, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 0.1, 8]} />
        <meshToonMaterial color="#d0532f" />
      </mesh>
    </group>
  );
};

export const CollarBoxSwitch: React.FC<{p: V3; ry?: number; lf: number; pinsCount?: number}> = ({p, ry = 0, lf, pinsCount = 100}) => {
  // 10 rows of 10 pins protruding slightly through the outer cardboard wall so they are clearly visible
  const pins = useMemo(() => {
    const arr: [number, number, number, number][] = [];
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const idx = row * 10 + col;
        const ang = (col / 10) * Math.PI * 2;
        const y = 0.035 + row * 0.022;
        arr.push([Math.cos(ang) * 0.23, y, Math.sin(ang) * 0.23, idx]);
      }
    }
    return arr;
  }, []);

  const stepRow = Math.floor((lf / 18) % 10);
  const armY = 0.035 + stepRow * 0.022;
  const armAngle = ((lf * 0.09) % (Math.PI * 2));

  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.13, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.26, 24, 1, true]} />
        <meshToonMaterial color="#f2b234" />
      </mesh>
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.02, 24]} />
        <meshToonMaterial color="#d89830" />
      </mesh>
      <mesh position={[0, 0.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.008, 8, 24]} />
        <meshToonMaterial color={INK} />
      </mesh>
      {pins.slice(0, pinsCount).map(([px, py, pz, idx]) => (
        <mesh key={idx} position={[px, py, pz]}>
          <sphereGeometry args={[0.011, 6, 6]} />
          <meshToonMaterial color="#d0532f" />
        </mesh>
      ))}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.32, 10]} />
        <meshToonMaterial color={INK} />
      </mesh>
      <group position={[0, armY, 0]} rotation={[0, armAngle, 0]}>
        <mesh position={[0.09, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.18, 8]} />
          <meshToonMaterial color="#2f6f73" />
        </mesh>
      </group>
    </group>
  );
};
