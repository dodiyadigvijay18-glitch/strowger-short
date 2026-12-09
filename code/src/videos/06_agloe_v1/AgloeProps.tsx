import React, {useMemo} from 'react';
import * as THREE from 'three';

function makeMapTexture(title: string, subtitle: string, accent: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e8d4a2';
  ctx.fillRect(0, 0, 512, 384);
  ctx.strokeStyle = '#c8b080';
  ctx.lineWidth = 2;
  for (let x = 32; x < 512; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 384); ctx.stroke(); }
  for (let y = 32; y < 384; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
  ctx.strokeStyle = '#241726';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 360);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(40, 290); ctx.quadraticCurveTo(220, 200, 460, 110); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(140, 40); ctx.quadraticCurveTo(250, 190, 340, 340); ctx.stroke();
  ctx.fillStyle = '#c8432a';
  ctx.beginPath(); ctx.arc(256, 210, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#241726';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#241726';
  ctx.font = 'bold 56px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 155);
  ctx.font = 'bold 24px sans-serif';
  ctx.fillStyle = '#2f6f53';
  ctx.fillText(subtitle, 256, 62);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStoreSignTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#27493f';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#f2e3c0';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.fillStyle = '#fbf3e0';
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AGLOE GENERAL STORE', 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const DraftingTable: React.FC<{
  position?: [number, number, number];
  title?: string;
  subtitle?: string;
  accent?: string;
}> = ({position = [6.5, 0, 6.4], title = 'AGLOE, N.Y.', subtitle = 'NEW YORK STATE', accent = '#b2391f'}) => {
  const mapTex = useMemo(() => makeMapTexture(title, subtitle, accent), [title, subtitle, accent]);
  return (
    <group position={position}>
      {[[-0.52, -0.3], [0.52, -0.3], [-0.52, 0.3], [0.52, 0.3]].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.34, lz]} castShadow receiveShadow>
          <boxGeometry args={[0.07, 0.68, 0.07]} />
          <meshToonMaterial color="#7a3b22" />
        </mesh>
      ))}
      <group position={[0, 0.72, 0]} rotation={[0.36, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.24, 0.06, 0.84]} />
          <meshToonMaterial color="#8a5a32" />
        </mesh>
        <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.1, 0.72]} />
          <meshToonMaterial map={mapTex} />
        </mesh>
        <mesh position={[0, 0.08, 0.04]} castShadow>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshToonMaterial color="#c8432a" />
        </mesh>
      </group>
    </group>
  );
};

export const CrossroadsSet: React.FC<{showStore: boolean}> = ({showStore}) => {
  const signTex = useMemo(() => makeStoreSignTexture(), []);
  const trees: [number, number, number][] = [
    [108, 0, 4], [112, 0, 2], [128, 0, 3], [132, 0, 5],
    [107, 0, 17], [133, 0, 18],
  ];
  return (
    <group>
      {/* Green Catskills meadow */}
      <mesh position={[120, -0.02, 12]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[64, 64]} />
        <meshToonMaterial color="#588c52" />
      </mesh>
      {/* Two intersecting dirt roads */}
      <mesh position={[120, 0.005, 12]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 3.2]} />
        <meshToonMaterial color="#c29b61" />
      </mesh>
      <mesh position={[120, 0.006, 12]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.2, 48]} />
        <meshToonMaterial color="#c29b61" />
      </mesh>
      {/* Background trees */}
      {trees.map(([tx, ty, tz], i) => (
        <group key={i} position={[tx, ty, tz]}>
          <mesh position={[0, 1.1, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.24, 2.2, 8]} />
            <meshToonMaterial color="#6b4428" />
          </mesh>
          <mesh position={[0, 2.8, 0]} castShadow>
            <coneGeometry args={[1.35, 2.6, 8]} />
            <meshToonMaterial color="#2f6f44" />
          </mesh>
        </group>
      ))}
      {/* Agloe General Store (appears in the twist!) */}
      {showStore && (
        <group position={[120, 0, 4.8]}>
          {/* Main cabin */}
          <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[6.2, 3.6, 4.2]} />
            <meshToonMaterial color="#c87d4b" />
          </mesh>
          {/* Roof */}
          <mesh position={[0, 4.1, 0]} castShadow>
            <boxGeometry args={[6.8, 1.0, 4.8]} />
            <meshToonMaterial color="#7a3b22" />
          </mesh>
          {/* Door & warm windows */}
          <mesh position={[0, 1.15, 2.12]}>
            <boxGeometry args={[1.1, 2.3, 0.08]} />
            <meshToonMaterial color="#4a2418" />
          </mesh>
          <mesh position={[-1.8, 1.6, 2.12]}>
            <boxGeometry args={[1.2, 1.1, 0.08]} />
            <meshToonMaterial color="#f6d878" />
          </mesh>
          <mesh position={[1.8, 1.6, 2.12]}>
            <boxGeometry args={[1.2, 1.1, 0.08]} />
            <meshToonMaterial color="#f6d878" />
          </mesh>
          {/* Bold AGLOE GENERAL STORE sign */}
          <mesh position={[0, 3.1, 2.15]}>
            <boxGeometry args={[4.6, 1.1, 0.12]} />
            <meshToonMaterial map={signTex} />
          </mesh>
        </group>
      )}
    </group>
  );
};
