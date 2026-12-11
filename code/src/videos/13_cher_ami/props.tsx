// 13_cher_ami props: 1-to-1 with Visual Preview Sheet — Trench Sandbags, Field Desk + Pigeon + Capsule, Flying Shot-in-Flight Pigeon, and Hero Medal Podium.
import React, {useMemo} from 'react';
import type {V3} from '../../engine/core/clock';
import {drawSign} from '../../engine/look/draw';
import {BoxInk} from '../../engine/kits/world/places';

export const WarBanner: React.FC<{p: V3; title: string[]; bg?: string; fg?: string; w?: number; h?: number}> = ({
  p,
  title,
  bg = '#2f6f73',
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

/** 1. Argonne Forest Trench + Sandbags + Friendly-Fire Explosion Puffs */
export const TrenchSandbagsProp: React.FC<{p: V3; lf?: number; bombing?: boolean}> = ({
  p,
  lf = 0,
  bombing = true,
}) => {
  const tex = useMemo(
    () =>
      drawSign(
        bombing ? ['OCT 1918', 'FRIENDLY FIRE!'] : ['LOST BATTALION', 'TRAPPED IN FOREST'],
        {w: 440, h: 130, bg: bombing ? '#b2391f' : '#334155', fg: '#ffd43b'},
      ),
    [bombing],
  );
  const pulse = bombing ? 1 + Math.abs(Math.sin(lf * 0.25)) * 0.18 : 1;

  return (
    <group position={p}>
      {/* Stacked Sandbag Wall */}
      {[-0.7, -0.25, 0.2, 0.65].map((sx, i) => (
        <group key={i} position={[sx, 0, 0]}>
          <BoxInk pos={[0, 0.18, 0.12]} size={[0.42, 0.24, 0.34]} color="#a1886f" pad={0.005} />
          <BoxInk pos={[0.04, 0.42, 0.1]} size={[0.4, 0.22, 0.32]} color="#8d735b" pad={0.005} />
        </group>
      ))}
      {/* Wooden Trench Wall */}
      <BoxInk pos={[0, 0.35, -0.35]} size={[2.2, 0.7, 0.14]} color="#5c3a21" />
      {/* Explosion Smoke Puffs when bombing */}
      {bombing && (
        <group position={[0.4, 1.35, -0.5]} scale={[pulse, pulse, pulse]}>
          <mesh position={[-0.25, 0, 0]}>
            <sphereGeometry args={[0.24, 12, 12]} />
            <meshStandardMaterial color="#f97316" roughness={0.5} />
          </mesh>
          <mesh position={[0.15, 0.2, 0]}>
            <sphereGeometry args={[0.28, 12, 12]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.7} />
          </mesh>
        </group>
      )}
      {/* Trench Sign */}
      <group position={[-0.55, 1.25, -0.25]}>
        <BoxInk pos={[0, -0.45, 0]} size={[0.08, 0.9, 0.08]} color="#5c3a21" />
        <BoxInk pos={[0, 0, -0.02]} size={[1.35, 0.44, 0.06]} color="#241726" pad={0.01} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.25, 0.36]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 2. Cher Ami Pigeon + Map Desk + Red Message Capsule */
export const CherAmiDeskProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['LAST PIGEON:', 'CHER AMI!'], {w: 420, h: 120, bg: '#2a5f9a', fg: '#ffd43b'}), []);
  const flap = Math.sin(lf * 0.35) * 0.28;

  return (
    <group position={p}>
      {/* Wooden Army Field Desk */}
      <BoxInk pos={[0, 0.85, 0]} size={[1.9, 0.1, 0.9]} color="#7c4d2b" />
      {[-0.8, 0.8].map((lx, i) =>
        [-0.35, 0.35].map((lz, j) => (
          <BoxInk key={`${i}-${j}`} pos={[lx, 0.42, lz]} size={[0.1, 0.84, 0.1]} color="#5c3a21" />
        )),
      )}
      {/* Battle Map + Lantern */}
      <BoxInk pos={[-0.25, 0.92, 0.05]} size={[0.85, 0.02, 0.55]} color="#fef3c7" pad={0.003} />
      <BoxInk pos={[-0.75, 1.06, -0.22]} size={[0.18, 0.32, 0.18]} color="#fbbf24" pad={0.004} />
      {/* 3D Cher Ami Pigeon on Desk */}
      <group position={[0.35, 1.12, 0.05]}>
        <BoxInk pos={[0, 0, 0]} size={[0.34, 0.26, 0.26]} color="#cbd5e1" pad={0.005} />
        <BoxInk pos={[0.16, 0.16, 0]} size={[0.18, 0.18, 0.18]} color="#94a3b8" pad={0.004} />
        <BoxInk pos={[0.28, 0.16, 0]} size={[0.08, 0.05, 0.06]} color="#f59f00" pad={0.002} />
        {/* Flapping Wings */}
        <group position={[0, 0.06, 0.14]} rotation={[flap, 0, 0]}>
          <BoxInk pos={[0, 0, 0.12]} size={[0.26, 0.05, 0.22]} color="#94a3b8" pad={0.003} />
        </group>
        <group position={[0, 0.06, -0.14]} rotation={[-flap, 0, 0]}>
          <BoxInk pos={[0, 0, -0.12]} size={[0.26, 0.05, 0.22]} color="#94a3b8" pad={0.003} />
        </group>
        {/* Red Message Capsule on Leg */}
        <BoxInk pos={[0.02, -0.18, 0.04]} size={[0.08, 0.12, 0.06]} color="#e03131" pad={0.002} />
      </group>
      {/* Sign */}
      <group position={[0, 0.48, 0.47]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.35, 0.38, 0.05]} color="#241726" pad={0.008} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.28, 0.32]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 3. Flying Cher Ami Under Gunfire (Shot & Staggering -> Rising Again!) */
export const FlyingPigeonProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['25 MILES!', 'SHOT IN CHEST!'], {w: 440, h: 120, bg: '#c8432a', fg: '#ffd43b'}), []);
  // Script action: dip/stagger around lf=40..90, then soar back up!
  const stagger = lf > 40 && lf < 95 ? -Math.sin(((lf - 40) / 55) * Math.PI) * 0.45 : 0;
  const flyY = 1.95 + Math.sin(lf * 0.14) * 0.14 + stagger;
  const flap = Math.sin(lf * 0.45) * 0.42;

  return (
    <group position={p}>
      {/* Trench & Barbed Wire Below */}
      <BoxInk pos={[0, 0.28, 0]} size={[2.2, 0.56, 0.7]} color="#5c3a21" />
      <group position={[0, 0.95, 0.2]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.45, 0.44, 0.06]} color="#241726" pad={0.01} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.35, 0.36]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
      {/* Hero Pigeon Soaring Overhead */}
      <group position={[0, flyY, 0.1]} rotation={[0, 0, stagger * 0.6]}>
        <BoxInk pos={[0, 0, 0]} size={[0.42, 0.28, 0.28]} color="#cbd5e1" pad={0.006} />
        <BoxInk pos={[0.2, 0.14, 0]} size={[0.2, 0.2, 0.2]} color="#94a3b8" pad={0.004} />
        <group position={[0, 0.06, 0.16]} rotation={[flap, 0, 0]}>
          <BoxInk pos={[0, 0, 0.18]} size={[0.32, 0.05, 0.34]} color="#e2e8f0" pad={0.004} />
        </group>
        <group position={[0, 0.06, -0.16]} rotation={[-flap, 0, 0]}>
          <BoxInk pos={[0, 0, -0.18]} size={[0.32, 0.05, 0.34]} color="#e2e8f0" pad={0.004} />
        </group>
        {/* Red Capsule */}
        <BoxInk pos={[-0.04, -0.18, 0]} size={[0.09, 0.12, 0.06]} color="#e03131" pad={0.002} />
      </group>
    </group>
  );
};

/** 4. Hero Medal Podium ("194 SAVED! CROIX DE GUERRE") */
export const HeroMedalPodiumProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['194 SAVED!', 'HERO PIGEON!'], {w: 440, h: 130, bg: '#2f9e44', fg: '#fbf3e0'}), []);
  const bob = Math.sin(lf * 0.18) * 0.04;

  return (
    <group position={p}>
      {/* Wooden Podium + Cushion */}
      <BoxInk pos={[0, 0.52, 0]} size={[0.95, 1.04, 0.75]} color="#7c4d2b" />
      <BoxInk pos={[0, 1.1, 0]} size={[0.62, 0.14, 0.52]} color="#fef3c7" pad={0.005} />
      {/* Hero Pigeon Wearing Shiny Gold Medal! */}
      <group position={[0, 1.38 + bob, 0]}>
        <BoxInk pos={[0, 0, 0]} size={[0.36, 0.28, 0.28]} color="#cbd5e1" pad={0.005} />
        <BoxInk pos={[0.16, 0.18, 0]} size={[0.2, 0.2, 0.2]} color="#94a3b8" pad={0.004} />
        {/* Gold Croix de Guerre Medal */}
        <BoxInk pos={[0.12, -0.02, 0.16]} size={[0.18, 0.18, 0.05]} color="#fbbf24" pad={0.003} />
      </group>
      {/* Sign */}
      <group position={[0, 0.55, 0.4]}>
        <BoxInk pos={[0, 0, -0.02]} size={[0.88, 0.36, 0.04]} color="#241726" pad={0.008} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[0.82, 0.3]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};
