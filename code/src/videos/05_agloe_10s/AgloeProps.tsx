import React, {useMemo} from 'react';
import * as THREE from 'three';

function makeMapTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d')!;
  // Warm parchment paper (not too bright so text stays crisp in sun)
  ctx.fillStyle = '#e8d4a2';
  ctx.fillRect(0, 0, 512, 384);
  // Subtle grid lines
  ctx.strokeStyle = '#c8b080';
  ctx.lineWidth = 2;
  for (let x = 32; x < 512; x += 48) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 384); ctx.stroke();
  }
  for (let y = 32; y < 384; y += 48) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  }
  // Map border
  ctx.strokeStyle = '#241726';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 360);
  // Roads
  ctx.strokeStyle = '#b2391f';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(40, 290); ctx.quadraticCurveTo(220, 200, 460, 110); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(140, 40); ctx.quadraticCurveTo(250, 190, 340, 340); ctx.stroke();
  // Crossroads dot + bold "AGLOE, N.Y." label
  ctx.fillStyle = '#c8432a';
  ctx.beginPath(); ctx.arc(256, 210, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#241726';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#241726';
  ctx.font = 'bold 58px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('AGLOE, N.Y.', 256, 155);
  ctx.font = 'bold 24px sans-serif';
  ctx.fillStyle = '#2f6f53';
  ctx.fillText('NEW YORK STATE', 256, 62);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const DraftingTable: React.FC<{position?: [number, number, number]}> = ({position = [6.5, 0, 6.4]}) => {
  const mapTex = useMemo(() => makeMapTexture(), []);
  return (
    <group position={position}>
      {/* Four wooden legs (lowered height 0.68m so faces above never get blocked) */}
      {[[-0.52, -0.3], [0.52, -0.3], [-0.52, 0.3], [0.52, 0.3]].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.34, lz]} castShadow receiveShadow>
          <boxGeometry args={[0.07, 0.68, 0.07]} />
          <meshToonMaterial color="#7a3b22" />
        </mesh>
      ))}
      {/* Tilted drafting board */}
      <group position={[0, 0.72, 0]} rotation={[0.36, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.24, 0.06, 0.84]} />
          <meshToonMaterial color="#8a5a32" />
        </mesh>
        {/* Map sheet on top */}
        <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.1, 0.72]} />
          <meshToonMaterial map={mapTex} />
        </mesh>
        {/* Red map pin over AGLOE */}
        <mesh position={[0, 0.08, 0.04]} castShadow>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshToonMaterial color="#c8432a" />
        </mesh>
      </group>
    </group>
  );
};
