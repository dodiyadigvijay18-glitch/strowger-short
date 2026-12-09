// ENGINE kits/world/animals: Animated 3D Toon-World Animals (Dog, Cat, Cow, Horse, Elephant, Lion, Bird, Fish, Rabbit, Bear, Monkey, Butterfly).
import React from 'react';
import type {V3} from '../../core/clock';
import {BoxInk} from './places';

/** 1. Animated Dog */
export const Dog: React.FC<{p: V3; ry?: number; lf?: number; color?: string}> = ({p, ry = 0, lf = 0, color = '#d98a4e'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.42, 0]} size={[0.62, 0.34, 0.3]} color={color} />
    <BoxInk pos={[0.32, 0.62, 0]} size={[0.28, 0.28, 0.26]} color={color} />
    <BoxInk pos={[0.45, 0.58, 0]} size={[0.14, 0.12, 0.14]} color="#212529" />
    <BoxInk pos={[0.28, 0.72, 0.15]} size={[0.08, 0.16, 0.06]} color="#8c5228" />
    <BoxInk pos={[0.28, 0.72, -0.15]} size={[0.08, 0.16, 0.06]} color="#8c5228" />
    <BoxInk pos={[-0.36, 0.58, 0]} size={[0.22, 0.08, 0.08]} color={color} rot={[0, Math.sin(lf * 0.35) * 0.5, 0.6]} />
    {[[-0.22, 0.15, 0.1], [0.22, 0.15, 0.1], [-0.22, 0.15, -0.1], [0.22, 0.15, -0.1]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.1, 0.3, 0.1]} color={color} />
    ))}
  </group>
);

/** 2. Animated Cat */
export const Cat: React.FC<{p: V3; ry?: number; lf?: number; color?: string}> = ({p, ry = 0, lf = 0, color = '#f4a261'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.3, 0]} size={[0.48, 0.24, 0.22]} color={color} />
    <BoxInk pos={[0.25, 0.48, 0]} size={[0.22, 0.22, 0.22]} color={color} />
    <BoxInk pos={[0.24, 0.62, 0.07]} size={[0.06, 0.1, 0.06]} color={color} />
    <BoxInk pos={[0.24, 0.62, -0.07]} size={[0.06, 0.1, 0.06]} color={color} />
    <BoxInk pos={[-0.28, 0.45, 0]} size={[0.26, 0.06, 0.06]} color={color} rot={[0, Math.sin(lf * 0.2) * 0.4, 0.8]} />
    {[[-0.16, 0.11, 0.07], [0.16, 0.11, 0.07], [-0.16, 0.11, -0.07], [0.16, 0.11, -0.07]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.07, 0.22, 0.07]} color={color} />
    ))}
  </group>
);

/** 3. Spotted Cow */
export const Cow: React.FC<{p: V3; ry?: number; lf?: number}> = ({p, ry = 0, lf = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.72, 0]} size={[1.15, 0.62, 0.56]} color="#f8f9fa" />
    <BoxInk pos={[0.15, 0.8, 0.29]} size={[0.34, 0.28, 0.03]} color="#212529" pad={0.005} />
    <BoxInk pos={[-0.25, 0.68, -0.29]} size={[0.3, 0.24, 0.03]} color="#212529" pad={0.005} />
    <group position={[0.66, 0.92, 0]} rotation={[0, 0, Math.sin(lf * 0.08) * 0.1]}>
      <BoxInk pos={[0, 0, 0]} size={[0.38, 0.36, 0.36]} color="#f8f9fa" />
      <BoxInk pos={[0.18, -0.08, 0]} size={[0.14, 0.16, 0.28]} color="#f4a2a2" />
      <BoxInk pos={[-0.04, 0.22, 0.14]} size={[0.06, 0.14, 0.06]} color="#ffd43b" />
      <BoxInk pos={[-0.04, 0.22, -0.14]} size={[0.06, 0.14, 0.06]} color="#ffd43b" />
    </group>
    {[[-0.42, 0.22, 0.18], [0.42, 0.22, 0.18], [-0.42, 0.22, -0.18], [0.42, 0.22, -0.18]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.14, 0.44, 0.14]} color="#f8f9fa" />
    ))}
  </group>
);

/** 4. Horse */
export const Horse: React.FC<{p: V3; ry?: number; color?: string}> = ({p, ry = 0, color = '#8c4a27'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.92, 0]} size={[1.15, 0.52, 0.48]} color={color} />
    <BoxInk pos={[0.58, 1.28, 0]} size={[0.26, 0.56, 0.26]} color={color} rot={[0, 0, -0.35]} />
    <BoxInk pos={[0.74, 1.48, 0]} size={[0.36, 0.24, 0.24]} color={color} rot={[0, 0, -0.2]} />
    <BoxInk pos={[-0.65, 0.92, 0]} size={[0.16, 0.55, 0.12]} color="#212529" rot={[0, 0, 0.25]} />
    {[[-0.42, 0.35, 0.15], [0.42, 0.35, 0.15], [-0.42, 0.35, -0.15], [0.42, 0.35, -0.15]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.12, 0.7, 0.12]} color={color} />
    ))}
  </group>
);

/** 5. Elephant */
export const Elephant: React.FC<{p: V3; ry?: number; lf?: number}> = ({p, ry = 0, lf = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 1.05, 0]} size={[1.45, 0.95, 0.9]} color="#868e96" />
    <BoxInk pos={[0.82, 1.25, 0]} size={[0.62, 0.62, 0.65]} color="#868e96" />
    <BoxInk pos={[0.7, 1.25, 0.42]} size={[0.1, 0.58, 0.45]} color="#adb5bd" />
    <BoxInk pos={[0.7, 1.25, -0.42]} size={[0.1, 0.58, 0.45]} color="#adb5bd" />
    <BoxInk pos={[1.18, 0.95, 0]} size={[0.18, 0.75, 0.18]} color="#868e96" rot={[0, 0, Math.sin(lf * 0.12) * 0.22 + 0.2]} />
    <BoxInk pos={[1.05, 1.05, 0.22]} size={[0.35, 0.08, 0.08]} color="#f8f9fa" rot={[0, 0, 0.2]} />
    <BoxInk pos={[1.05, 1.05, -0.22]} size={[0.35, 0.08, 0.08]} color="#f8f9fa" rot={[0, 0, 0.2]} />
    {[[-0.48, 0.32, 0.28], [0.48, 0.32, 0.28], [-0.48, 0.32, -0.28], [0.48, 0.32, -0.28]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.26, 0.64, 0.26]} color="#868e96" />
    ))}
  </group>
);

/** 6. Lion */
export const Lion: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.62, 0]} size={[0.98, 0.48, 0.44]} color="#f4a261" />
    <BoxInk pos={[0.48, 0.85, 0]} size={[0.32, 0.52, 0.52]} color="#9c4221" />
    <BoxInk pos={[0.62, 0.85, 0]} size={[0.28, 0.3, 0.3]} color="#f4a261" />
    {[[-0.36, 0.2, 0.14], [0.36, 0.2, 0.14], [-0.36, 0.2, -0.14], [0.36, 0.2, -0.14]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.12, 0.4, 0.12]} color="#f4a261" />
    ))}
  </group>
);

/** 7. Flying Bird */
export const Bird: React.FC<{p: V3; ry?: number; lf?: number; color?: string}> = ({p, ry = 0, lf = 0, color = '#ffffff'}) => {
  const flap = Math.sin(lf * 0.4) * 0.65;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <BoxInk pos={[0, 0, 0]} size={[0.26, 0.14, 0.14]} color={color} pad={0.008} />
      <BoxInk pos={[0.16, 0.02, 0]} size={[0.1, 0.06, 0.06]} color="#ffd43b" pad={0.004} />
      <BoxInk pos={[0, 0.04, 0.16]} size={[0.14, 0.03, 0.28]} color={color} rot={[flap, 0, 0]} pad={0.005} />
      <BoxInk pos={[0, 0.04, -0.16]} size={[0.14, 0.03, 0.28]} color={color} rot={[-flap, 0, 0]} pad={0.005} />
    </group>
  );
};

/** 8. Swimming Fish */
export const Fish: React.FC<{p: V3; ry?: number; lf?: number; color?: string}> = ({p, ry = 0, lf = 0, color = '#ff922b'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0, 0]} size={[0.38, 0.2, 0.12]} color={color} pad={0.008} />
    <BoxInk pos={[-0.24, 0, 0]} size={[0.14, 0.2, 0.04]} color={color} rot={[0, Math.sin(lf * 0.35) * 0.45, 0]} pad={0.005} />
  </group>
);

/** 9. Rabbit */
export const Rabbit: React.FC<{p: V3; ry?: number; lf?: number}> = ({p, ry = 0, lf = 0}) => (
  <group position={[p[0], p[1] + Math.abs(Math.sin(lf * 0.18)) * 0.14, p[2]]} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.18, 0]} size={[0.32, 0.24, 0.24]} color="#f8f9fa" />
    <BoxInk pos={[0.16, 0.32, 0]} size={[0.18, 0.18, 0.18]} color="#f8f9fa" />
    <BoxInk pos={[0.14, 0.5, 0.05]} size={[0.05, 0.2, 0.05]} color="#f8f9fa" />
    <BoxInk pos={[0.14, 0.5, -0.05]} size={[0.05, 0.2, 0.05]} color="#f8f9fa" />
    <BoxInk pos={[-0.18, 0.16, 0]} size={[0.1, 0.1, 0.1]} color="#ffffff" />
  </group>
);

/** 10. Bear */
export const Bear: React.FC<{p: V3; ry?: number; color?: string}> = ({p, ry = 0, color = '#7f4f24'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.65, 0]} size={[0.95, 0.62, 0.58]} color={color} />
    <BoxInk pos={[0.52, 0.85, 0]} size={[0.38, 0.36, 0.38]} color={color} />
    <BoxInk pos={[0.48, 1.06, 0.14]} size={[0.1, 0.1, 0.08]} color={color} />
    <BoxInk pos={[0.48, 1.06, -0.14]} size={[0.1, 0.1, 0.08]} color={color} />
    {[[-0.32, 0.2, 0.18], [0.32, 0.2, 0.18], [-0.32, 0.2, -0.18], [0.32, 0.2, -0.18]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.18, 0.4, 0.18]} color={color} />
    ))}
  </group>
);

/** 11. Monkey */
export const Monkey: React.FC<{p: V3; ry?: number; lf?: number}> = ({p, ry = 0, lf = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.42, 0]} size={[0.34, 0.44, 0.26]} color="#8c5228" />
    <BoxInk pos={[0, 0.74, 0]} size={[0.26, 0.26, 0.26]} color="#8c5228" />
    <BoxInk pos={[0.08, 0.72, 0]} size={[0.14, 0.18, 0.2]} color="#f4c49c" />
    <BoxInk pos={[-0.26, 0.48, 0]} size={[0.32, 0.06, 0.06]} color="#8c5228" rot={[0, 0, Math.sin(lf * 0.2) * 0.3 + 0.6]} />
  </group>
);

/** 12. Colorful Butterfly */
export const Butterfly: React.FC<{p: V3; lf?: number; color?: string}> = ({p, lf = 0, color = '#f06595'}) => {
  const flap = Math.sin(lf * 0.5) * 0.75;
  return (
    <group position={[p[0], p[1] + Math.sin(lf * 0.15) * 0.1, p[2]]}>
      <BoxInk pos={[0, 0, 0]} size={[0.14, 0.04, 0.04]} color="#212529" pad={0.004} />
      <BoxInk pos={[0, 0.02, 0.09]} size={[0.14, 0.02, 0.16]} color={color} rot={[flap, 0, 0]} pad={0.004} />
      <BoxInk pos={[0, 0.02, -0.09]} size={[0.14, 0.02, 0.16]} color={color} rot={[-flap, 0, 0]} pad={0.004} />
    </group>
  );
};
