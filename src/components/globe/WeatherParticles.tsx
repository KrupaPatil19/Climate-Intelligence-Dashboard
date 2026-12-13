import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WeatherParticlesProps {
  condition: string; // e.g. 'Rain', 'Clear', 'Storm', 'Haze'
  rainfall: number;
  humidity: number;
}

export const WeatherParticles: React.FC<WeatherParticlesProps> = ({
  condition,
  rainfall,
  humidity,
}) => {
  const particlesRef = useRef<THREE.Points>(null!);

  const isRainy = rainfall > 5 || condition.toLowerCase().includes('rain');
  const isStormy = condition.toLowerCase().includes('storm') || condition.toLowerCase().includes('thunder');
  const isHazy = condition.toLowerCase().includes('haze') || condition.toLowerCase().includes('fog') || condition.toLowerCase().includes('smoke');

  const count = isRainy ? 600 : isHazy ? 400 : 300;

  const { positions, velocities, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      if (isRainy) {
        // Particles around Earth in a band — simulate rainfall
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const r = 1.05 + Math.random() * 0.6;
        positions[i3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = r * Math.cos(phi);
        positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        velocities[i3] = (Math.random() - 0.5) * 0.002;
        velocities[i3 + 1] = -(0.003 + Math.random() * 0.005);
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;
        sizes[i] = 0.5 + Math.random() * 1.0;
      } else if (isHazy) {
        // Dense fog particles close to earth
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const r = 1.03 + Math.random() * 0.25;
        positions[i3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = r * Math.cos(phi);
        positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        velocities[i3] = (Math.random() - 0.5) * 0.001;
        velocities[i3 + 1] = (Math.random() - 0.5) * 0.001;
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.001;
        sizes[i] = 1.5 + Math.random() * 2.5;
      } else {
        // Floating space dust
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const r = 1.1 + Math.random() * 1.2;
        positions[i3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = r * Math.cos(phi);
        positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        velocities[i3] = (Math.random() - 0.5) * 0.001;
        velocities[i3 + 1] = (Math.random() - 0.5) * 0.001;
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.001;
        sizes[i] = 0.3 + Math.random() * 0.8;
      }
    }

    return { positions, velocities, sizes };
  }, [count, isRainy, isHazy]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  const material = useMemo(() => {
    const color = isRainy
      ? new THREE.Color('#38bdf8')
      : isHazy
      ? new THREE.Color('#a0b4c8')
      : new THREE.Color('#7dd3fc');

    return new THREE.PointsMaterial({
      color,
      size: isRainy ? 0.006 : isHazy ? 0.012 : 0.004,
      transparent: true,
      opacity: isRainy ? 0.55 : isHazy ? 0.25 : 0.35,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [isRainy, isHazy]);

  useFrame(() => {
    if (!particlesRef.current) return;
    const pos = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] += velocities[i3];
      arr[i3 + 1] += velocities[i3 + 1];
      arr[i3 + 2] += velocities[i3 + 2];

      const dx = arr[i3], dy = arr[i3 + 1], dz = arr[i3 + 2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      // Reset particles that escape or fall into the earth
      if (dist < 1.01 || dist > 2.5) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const r = isRainy ? (1.4 + Math.random() * 0.3) : (1.1 + Math.random() * 0.8);
        arr[i3] = r * Math.sin(phi) * Math.cos(theta);
        arr[i3 + 1] = r * Math.cos(phi);
        arr[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }
    }

    pos.needsUpdate = true;
  });

  return (
    <points ref={particlesRef} geometry={geometry} material={material} />
  );
};
