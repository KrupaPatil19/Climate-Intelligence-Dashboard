import React from 'react';
import { useClimate } from '../../context/ClimateContext';

export const AtmosphericBackground: React.FC = () => {
  const { activeCityId, atmosphereIntensity } = useClimate();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0">

      {/* ── Base: layered cinematic sky — rendered via body CSS gradient ── */}
      {/* The body background provides the primary sky. This layer adds city-specific depth. */}

      {/* ── City-specific atmosphere overlays ── */}

      {/* 1. Mumbai — coastal rain light: cool teal-blue */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          activeCityId === 'mumbai' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute -top-[25%] -left-[5%] w-[65vw] h-[65vw] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(103,186,224,0.38) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
        <div
          className="absolute -bottom-[20%] -right-[5%] w-[55vw] h-[55vw] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.28) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
        {/* Subtle rain shimmer */}
        <div className="absolute inset-0 opacity-[0.05] overflow-hidden">
          <div className="w-full h-full bg-[linear-gradient(to_bottom,transparent_0%,rgba(100,180,220,0.6)_75%,transparent_100%)] bg-[length:2px_40px] animate-rain" />
        </div>
      </div>

      {/* 2. Delhi — warm continental haze: amber-sky glow */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          activeCityId === 'delhi' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute -top-[15%] right-[5%] w-[60vw] h-[60vw] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.22) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
        <div
          className="absolute -bottom-[15%] -left-[5%] w-[55vw] h-[55vw] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(186,230,253,0.25) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
      </div>

      {/* 3. Bengaluru — highland fresh mint */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          activeCityId === 'bengaluru' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute top-[5%] left-[10%] w-[60vw] h-[60vw] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(52,211,153,0.22) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
        <div
          className="absolute bottom-[5%] right-[10%] w-[50vw] h-[50vw] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(103,232,249,0.22) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
      </div>

      {/* 4. Chennai — tropical coastal turquoise */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          activeCityId === 'chennai' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute -top-[10%] left-[25%] w-[65vw] h-[65vw] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.28) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
        <div
          className="absolute bottom-[0%] left-[0%] w-[50vw] h-[50vw] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.22) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
      </div>

      {/* 5. Kolkata — deltaic soft indigo-sky */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          activeCityId === 'kolkata' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute top-[15%] right-[10%] w-[65vw] h-[65vw] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.22) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
        <div
          className="absolute -bottom-[10%] left-[15%] w-[60vw] h-[60vw] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(147,197,253,0.25) 0%, transparent 70%)', opacity: atmosphereIntensity }}
        />
      </div>

      {/* ── Soft edge vignette — atmospheric depth, sky-toned ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(120,170,205,0.22) 100%)',
        }}
      />
    </div>
  );
};
