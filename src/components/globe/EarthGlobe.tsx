
import React, { useRef, useMemo, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Atmosphere } from './Atmosphere';
import { CityMarker } from './CityMarker';
import { WeatherParticles } from './WeatherParticles';
import type { CityId, CityClimateSnapshot } from '../../types/climate';

interface EarthGlobeProps {
  snapshots: CityClimateSnapshot[];
  activeCityId: CityId;
  onCitySelect: (id: CityId) => void;
}

// City geo coordinates
const CITY_COORDS: Record<CityId, { lat: number; lon: number }> = {
  mumbai: { lat: 19.076, lon: 72.877 },
  delhi: { lat: 28.613, lon: 77.209 },
  bengaluru: { lat: 12.972, lon: 77.594 },
  chennai: { lat: 13.083, lon: 80.270 },
  kolkata: { lat: 22.573, lon: 88.363 },
};

// City-specific atmosphere tint
const CITY_COLORS: Record<CityId, string> = {
  mumbai: '#00a8d8',
  delhi: '#f59e0b',
  bengaluru: '#10b981',
  chennai: '#06d6a0',
  kolkata: '#818cf8',
};

export const EarthGlobe: React.FC<EarthGlobeProps> = ({
  snapshots,
  activeCityId,
  onCitySelect,
}) => {
  const earthRef = useRef<THREE.Mesh>(null!);
  const cloudsRef = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  const activeSnapshot = snapshots.find(
    (s) => s.city.id === activeCityId
  );

  // Earth material
  const earthMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;

        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vPosition;
        uniform float time;
        uniform float nightSide;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);

          return mix(
            mix(hash(i), hash(i + vec2(1,0)), f.x),
            mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;

          for(int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = p * 2.1 + vec2(1.7, 9.2);
            a *= 0.5;
          }

          return v;
        }

        void main() {
          float u = vUv.x;
          float v = vUv.y;

          vec3 deepOcean = vec3(0.01, 0.04, 0.14);
          vec3 shallowSea = vec3(0.03, 0.10, 0.28);
          vec3 oceanColor = mix(deepOcean, shallowSea, noise(vUv * 8.0) * 0.5);

          vec2 landCoords = vUv * vec2(3.5, 2.2);
          float landNoise = fbm(landCoords + vec2(2.1, 3.7));
          float land2 = fbm(landCoords * 1.4 + vec2(7.3, 1.2));

          float indiaBoost =
            smoothstep(0.70, 0.75, u) *
            (1.0 - smoothstep(0.84, 0.90, u)) *
            smoothstep(0.35, 0.42, v) *
            (1.0 - smoothstep(0.66, 0.72, v));

          float euroAfricaBoost =
            smoothstep(0.48, 0.54, u) *
            (1.0 - smoothstep(0.62, 0.68, u)) *
            smoothstep(0.22, 0.28, v) *
            (1.0 - smoothstep(0.78, 0.84, v));

          float americasBoost =
            smoothstep(0.14, 0.20, u) *
            (1.0 - smoothstep(0.36, 0.42, u)) *
            smoothstep(0.14, 0.20, v) *
            (1.0 - smoothstep(0.86, 0.92, v));

          float isLand = smoothstep(
            0.52,
            0.58,
            landNoise + land2 * 0.3 +
            indiaBoost * 0.4 +
            euroAfricaBoost * 0.25 +
            americasBoost * 0.25
          );

          vec3 lowland = vec3(0.04, 0.14, 0.06);
          vec3 highland = vec3(0.08, 0.16, 0.09);
          vec3 landColor = mix(lowland, highland, fbm(vUv * 6.0 + 1.3));

          vec3 surfaceColor = mix(oceanColor, landColor, isLand);

          float northPole = smoothstep(0.85, 1.0, v);
          float southPole = smoothstep(0.15, 0.0, v);

          vec3 iceColor = vec3(0.75, 0.90, 1.0);
          surfaceColor = mix(surfaceColor, iceColor, northPole + southPole);

          vec3 lightDir = normalize(vec3(1.8, 0.8, 1.2));
          float diffuse = max(dot(vNormal, lightDir), 0.0);
          float ambient = 0.12;

          vec3 nightColor = surfaceColor * 0.04 + vec3(0.0, 0.02, 0.06) * 0.3;
          float dayNight = smoothstep(0.0, 0.3, diffuse);

          vec3 litSurface = mix(
            nightColor,
            surfaceColor * (ambient + diffuse),
            dayNight
          );

          vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0) - vPosition);
          vec3 halfDir = normalize(lightDir + viewDir);

          float specular =
            pow(max(dot(vNormal, halfDir), 0.0), 80.0) *
            (1.0 - isLand) * 0.5;

          litSurface += vec3(
            specular * 0.6,
            specular * 0.8,
            specular
          );

          gl_FragColor = vec4(litSurface, 1.0);
        }
      `,
      uniforms: {
        time: { value: 0 },
        nightSide: { value: 0.5 },
      },
    });
  }, []);

  // Cloud layer material
  const cloudMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;

        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        uniform float time;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f*f*(3.0-2.0*f);

          return mix(
            mix(hash(i),hash(i+vec2(1,0)),f.x),
            mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float v=0.0,a=0.5;

          for(int i=0;i<4;i++) {
            v+=a*noise(p);
            p=p*2.1+vec2(1.7,9.2);
            a*=0.5;
          }

          return v;
        }

        void main() {
          vec2 uv = vUv + vec2(time * 0.008, 0.0);
          float cloud = fbm(uv * 3.5);
          cloud = smoothstep(0.44, 0.64, cloud);

          vec3 lightDir = normalize(vec3(1.8, 0.8, 1.2));
          float diffuse = max(dot(vNormal, lightDir), 0.0);
          float lit = 0.3 + diffuse * 0.7;

          vec3 cloudColor = vec3(lit * 0.85, lit * 0.90, lit);
          gl_FragColor = vec4(cloudColor, cloud * 0.55);
        }
      `,
      uniforms: {
        time: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (earthRef.current) {
      earthRef.current.rotation.y += 0.0015;
      (earthRef.current.material as THREE.ShaderMaterial).uniforms.time.value = t;
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.0012;
      (cloudsRef.current.material as THREE.ShaderMaterial).uniforms.time.value = t;
    }
  });

  const handleCityClick = useCallback(
    (id: CityId) => {
      onCitySelect(id);
    },
    [onCitySelect]
  );

  return (
    <group ref={groupRef}>
      {/* Main Earth sphere */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 128, 128]} />
        <primitive object={earthMaterial} attach="material" />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.012, 64, 64]} />
        <primitive object={cloudMaterial} attach="material" />
      </mesh>

      {/* Atmospheric glow */}
      <Atmosphere
        radius={1.12}
        cityColor={CITY_COLORS[activeCityId]}
      />

      {/* City markers */}
      {snapshots.map((snap) => {
        const coords = CITY_COORDS[snap.city.id];

        if (!coords) return null;

        return (
          <CityMarker
            key={snap.city.id}
            lat={coords.lat}
            lon={coords.lon}
            name={snap.city.name}
            temp={Math.round(snap.latest.tempAvg)}
            condition={snap.latest.condition}
            humidity={snap.latest.humidity}
            isActive={snap.city.id === activeCityId}
            onClick={() => handleCityClick(snap.city.id)}
          />
        );
      })}

      {/* Weather particles */}
      {activeSnapshot && (
        <WeatherParticles
          condition={activeSnapshot.latest.condition}
          rainfall={activeSnapshot.latest.rainfall}
        />
      )}
    </group>
  );
};
