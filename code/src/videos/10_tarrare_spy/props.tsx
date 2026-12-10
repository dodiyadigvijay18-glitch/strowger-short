// 10_tarrare_spy props: Hyper-detailed Rick's Clips 3D props for Tarrare (1792 French Spy Who Ate Everything).
// Follows Rick's Clips Master Spec: saturated palette, #241726 ink outlines, memoized drawSign, zero pure black.
import React, {useMemo} from 'react';
import type {V3} from '../../engine/core/clock';
import {drawSign} from '../../engine/look/draw';
import {BoxInk} from '../../engine/kits/world/places';

/** Reusable Memoized French / Prussian Banner */
export const StoryBanner: React.FC<{
  p: V3;
  title: string[];
  bg?: string;
  fg?: string;
  w?: number;
  h?: number;
  tricolor?: boolean;
}> = ({p, title, bg = '#2a5f9a', fg = '#fbf3e0', w = 3.0, h = 0.84, tricolor = true}) => {
  const tex = useMemo(() => drawSign(title, {w: 640, h: 170, bg, fg}), [title.join('|'), bg, fg]);
  return (
    <group position={p}>
      <BoxInk pos={[-w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      {tricolor && (
        <>
          <BoxInk pos={[-w * 0.32, h * 0.56, -0.01]} size={[w * 0.32, 0.09, 0.06]} color="#2a5f9a" pad={0.004} />
          <BoxInk pos={[0, h * 0.56, -0.01]} size={[w * 0.32, 0.09, 0.06]} color="#fdf9f6" pad={0.004} />
          <BoxInk pos={[w * 0.32, h * 0.56, -0.01]} size={[w * 0.32, 0.09, 0.06]} color="#c8432a" pad={0.004} />
        </>
      )}
      <BoxInk pos={[0, 0, -0.02]} size={[w, h, 0.07]} color="#241726" pad={0.014} />
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[w - 0.14, h - 0.12]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 1. 1792 French Army Ration Stand (4x Rations + Empty Plates) */
export const ArmyRationCart: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['4X ARMY RATIONS', 'STILL HUNGRY!'], {w: 440, h: 130, bg: '#b2391f', fg: '#ffd43b'}), []);
  const bob = Math.sin(lf * 0.16) * 0.03;

  return (
    <group position={p}>
      {/* Wooden supply table */}
      <BoxInk pos={[0, 0.88, 0]} size={[2.1, 0.12, 0.95]} color="#8b5a2b" />
      {[-0.9, 0.9].map((lx, i) =>
        [-0.36, 0.36].map((lz, j) => (
          <BoxInk key={`${i}-${j}`} pos={[lx, 0.44, lz]} size={[0.1, 0.88, 0.1]} color="#5c3a21" />
        )),
      )}
      {/* 4 Stacks of Army Bread Loaves & Ration Crates */}
      {[-0.72, -0.24, 0.24, 0.72].map((rx, i) => (
        <group key={i} position={[rx, 0.96, 0]}>
          <BoxInk pos={[0, 0.08, 0]} size={[0.34, 0.16, 0.32]} color="#d97706" pad={0.006} />
          <BoxInk pos={[0, 0.23, 0]} size={[0.26, 0.14, 0.24]} color="#f59e0b" pad={0.005} />
          <BoxInk pos={[0, 0.35, 0]} size={[0.18, 0.1, 0.18]} color="#fbbf24" pad={0.004} />
        </group>
      ))}
      {/* Floating "4X ARMY RATIONS" Sign */}
      <group position={[0, 1.85 + bob, -0.2]}>
        <BoxInk pos={[0, -0.45, -0.02]} size={[0.1, 0.9, 0.1]} color="#5c3a21" />
        <BoxInk pos={[0, 0, -0.02]} size={[1.55, 0.48, 0.07]} color="#241726" pad={0.012} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.45, 0.4]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 2. 15-Person Feast Table (Meat Pies, Milk Jugs, Apple Basket & Stones) */
export const Feast15Table: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['MEAL FOR 15 MEN', '+ APPLES & STONES!'], {w: 460, h: 130, bg: '#2f6f73', fg: '#fbf3e0'}), []);
  const pulse = 1 + Math.sin(lf * 0.2) * 0.04;

  return (
    <group position={p}>
      {/* Long Banquet Table */}
      <BoxInk pos={[0, 0.88, 0]} size={[2.5, 0.12, 1.05]} color="#7c4d2b" />
      {[-1.1, 1.1].map((lx, i) =>
        [-0.4, 0.4].map((lz, j) => (
          <BoxInk key={`${i}-${j}`} pos={[lx, 0.44, lz]} size={[0.11, 0.88, 0.11]} color="#4a2e19" />
        )),
      )}
      {/* Stacked Plates (left) */}
      {[-0.9, -0.65].map((px, i) => (
        <group key={i} position={[px, 0.95, 0.12]}>
          {[0, 0.06, 0.12, 0.18].map((py, k) => (
            <BoxInk key={k} pos={[0, py, 0]} size={[0.24, 0.04, 0.24]} color="#f8fafc" pad={0.003} />
          ))}
        </group>
      ))}
      {/* Two Giant Golden Meat Pies (center) */}
      {[-0.22, 0.22].map((px, i) => (
        <group key={i} position={[px, 0.98, 0]}>
          <BoxInk pos={[0, 0, 0]} size={[0.38, 0.14, 0.34]} color="#b45309" pad={0.006} />
          <BoxInk pos={[0, 0.1, 0]} size={[0.34, 0.09, 0.3]} color="#f59e0b" pad={0.005} />
        </group>
      ))}
      {/* Overflowing Basket of Red Apples (right) */}
      <group position={[0.72, 0.96, 0.08]}>
        <BoxInk pos={[0, 0.1, 0]} size={[0.42, 0.22, 0.36]} color="#92400e" pad={0.006} />
        {[
          [-0.1, 0.24, 0],
          [0.08, 0.25, 0.05],
          [0, 0.27, -0.06],
          [-0.04, 0.34, 0.02],
        ].map(([ax, ay, az], k) => (
          <BoxInk key={k} pos={[ax, ay, az]} size={[0.13, 0.13, 0.13]} color="#e03131" pad={0.003} />
        ))}
      </group>
      {/* Grey Stones & Milk Jug (far right) */}
      <BoxInk pos={[1.05, 1.06, -0.18]} size={[0.16, 0.28, 0.16]} color="#e2e8f0" pad={0.004} />
      <BoxInk pos={[0.98, 0.99, 0.22]} size={[0.14, 0.11, 0.12]} color="#64748b" pad={0.003} />
      <BoxInk pos={[1.12, 0.98, 0.15]} size={[0.11, 0.09, 0.11]} color="#94a3b8" pad={0.003} />
      {/* Signboard */}
      <group position={[0, 1.82, -0.32]} scale={[pulse, pulse, pulse]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.65, 0.48, 0.07]} color="#241726" pad={0.012} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.55, 0.4]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 3. General's War Room Desk + Battle Map + Secret Wooden Spy Box */
export const WarRoomSpyDesk: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['SECRET ORDERS', 'SWALLOW BOX!'], {w: 440, h: 120, bg: '#b2391f', fg: '#ffd43b'}), []);
  const boxLift = Math.abs(Math.sin(lf * 0.08)) * 0.12;

  return (
    <group position={p}>
      {/* General's Mahogany War Desk */}
      <BoxInk pos={[0, 0.88, 0]} size={[2.0, 0.12, 0.95]} color="#6b4226" />
      <BoxInk pos={[-0.65, 0.42, 0]} size={[0.55, 0.82, 0.82]} color="#52311a" />
      <BoxInk pos={[0.65, 0.42, 0]} size={[0.55, 0.82, 0.82]} color="#52311a" />
      {/* Desk Sign */}
      <group position={[0, 0.48, 0.45]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.45, 0.4, 0.05]} color="#241726" pad={0.008} />
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.38, 0.34]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
      {/* Battle Map & Red Wax-Sealed Letter */}
      <BoxInk pos={[-0.35, 0.95, 0.05]} size={[0.85, 0.02, 0.62]} color="#fef3c7" pad={0.003} />
      <BoxInk pos={[-0.35, 0.97, 0.05]} size={[0.16, 0.03, 0.16]} color="#e03131" pad={0.002} />
      {/* Wooden Spy Message Box (animated hover/focus) */}
      <group position={[0.45, 1.05 + boxLift, 0.08]} rotation={[0, -0.25, 0]}>
        <BoxInk pos={[0, 0, 0]} size={[0.32, 0.22, 0.24]} color="#b45309" pad={0.006} />
        <BoxInk pos={[0, 0.12, 0]} size={[0.34, 0.06, 0.26]} color="#d97706" pad={0.005} />
        <BoxInk pos={[0, 0.02, 0.13]} size={[0.08, 0.08, 0.03]} color="#fbbf24" pad={0.002} />
      </group>
      {/* Brass Desk Lamp */}
      <BoxInk pos={[-0.82, 1.15, -0.28]} size={[0.08, 0.42, 0.08]} color="#d97706" />
      <BoxInk pos={[-0.82, 1.38, -0.22]} size={[0.24, 0.14, 0.24]} color="#fbbf24" />
    </group>
  );
};

/** 4. Prussian Border Checkpoint + Secret Wooden Box Reveal */
export const PrussianCheckpoint: React.FC<{p: V3; lf?: number; boxFound?: boolean}> = ({
  p,
  lf = 0,
  boxFound = true,
}) => {
  const tex = useMemo(
    () =>
      drawSign(
        boxFound ? ['CAUGHT AT BORDER!', 'SECRET BOX FOUND!'] : ['PRUSSIAN BORDER', 'STOP & SEARCH!'],
        {w: 440, h: 130, bg: boxFound ? '#c8432a' : '#334155', fg: '#ffd43b'},
      ),
    [boxFound],
  );
  const pulse = 1 + Math.sin(lf * 0.22) * 0.04;

  return (
    <group position={p}>
      {/* Guard Booth */}
      <BoxInk pos={[-0.85, 1.0, -0.25]} size={[0.75, 2.0, 0.75]} color="#334155" />
      <BoxInk pos={[-0.85, 2.1, -0.25]} size={[0.88, 0.22, 0.88]} color="#1e293b" />
      {/* Striped Border Barrier Gate */}
      <BoxInk pos={[0.2, 0.55, 0.1]} size={[0.16, 1.1, 0.16]} color="#475569" />
      {[-0.2, 0.2, 0.6, 1.0].map((bx, i) => (
        <BoxInk
          key={i}
          pos={[bx, 0.95, 0.1]}
          size={[0.38, 0.14, 0.1]}
          color={i % 2 === 0 ? '#e03131' : '#f8fafc'}
          pad={0.004}
        />
      ))}
      {/* Revealed Wooden Spy Box on Inspection Pedestal */}
      {boxFound && (
        <group position={[0.45, 0.95, -0.15]} scale={[pulse, pulse, pulse]}>
          <BoxInk pos={[0, -0.45, 0]} size={[0.42, 0.9, 0.42]} color="#64748b" />
          <BoxInk pos={[0, 0.12, 0]} size={[0.32, 0.22, 0.24]} color="#d97706" pad={0.006} />
          <BoxInk pos={[0, 0.25, 0]} size={[0.26, 0.04, 0.18]} color="#fef3c7" pad={0.003} />
        </group>
      )}
      {/* Checkpoint Sign */}
      <group position={[0.2, 1.75, -0.25]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.65, 0.48, 0.07]} color="#241726" pad={0.012} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.55, 0.4]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 5. Dramatic Gallows Finale ("SPARED AT LAST SECOND!") */
export const GallowsFinaleProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['SPARED AT LAST SEC!', 'WEIRDEST SPY EVER!'], {w: 460, h: 130, bg: '#2f9e44', fg: '#fbf3e0'}), []);
  const sway = Math.sin(lf * 0.12) * 0.08;

  return (
    <group position={p}>
      {/* Wooden Platform */}
      <BoxInk pos={[0, 0.22, 0]} size={[2.0, 0.44, 1.1]} color="#7c4d2b" />
      <BoxInk pos={[0, 0.46, 0]} size={[2.08, 0.06, 1.16]} color="#92400e" />
      {/* Upright Post & Crossbeam */}
      <BoxInk pos={[-0.65, 1.55, -0.15]} size={[0.16, 2.3, 0.16]} color="#5c3a21" />
      <BoxInk pos={[0.0, 2.65, -0.15]} size={[1.45, 0.16, 0.16]} color="#5c3a21" />
      {/* Cut/Swaying Rope */}
      <group position={[0.35, 2.55, -0.15]} rotation={[0, 0, sway]}>
        <BoxInk pos={[0, -0.35, 0]} size={[0.06, 0.7, 0.06]} color="#d97706" pad={0.003} />
      </group>
      {/* Victory/Spared Sign */}
      <group position={[0, 1.38, 0.15]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.65, 0.48, 0.07]} color="#241726" pad={0.012} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.55, 0.4]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};
